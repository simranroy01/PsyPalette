import assert from "node:assert/strict"
import test from "node:test"
import fs from "node:fs"
import path from "node:path"
import ts from "typescript"

const modules = new Map()
function loadTs(file) {
  const name = path.resolve(file)
  if (modules.has(name)) return modules.get(name).exports
  const record = { exports: {} }
  modules.set(name, record)
  const output = ts.transpileModule(fs.readFileSync(name, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText
  new Function("require", "module", "exports", output)(
    (specifier) => loadTs(path.resolve(path.dirname(name), specifier + ".ts")), record, record.exports,
  )
  return record.exports
}

const { ifsWheel, emotionWheel, dbtWheel, schemaWheel } = loadTs("lib/therapeutic-wheels/index.ts")
const { flattenWheel, wheelTrail } = loadTs("lib/therapeutic-wheels/model.ts")
const { layoutWheel, sectorPath } = loadTs("lib/therapeutic-wheels/geometry.ts")
const cases = [
  [ifsWheel, [3, 30, 30], ["Managers", "Firefighters", "Exiles"]],
  [emotionWheel, [8, 48, 96], ["Angry", "Anxious", "Afraid", "Happy", "Calm", "Confused", "Sad", "Hurt"]],
  [dbtWheel, [4, 28, 28], ["Distress Tolerance", "Emotion Regulation", "Interpersonal Effectiveness", "Mindfulness"]],
  [schemaWheel, [4, 12, 12, 12], ["Healthy Modes", "Child Modes", "Maladaptive Coping Modes", "Dysfunctional Parent Mode"]],
]
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + " != " + b)

for (const [wheel, counts, labels] of cases) {
  test(wheel.title + " hierarchy and geometry", () => {
    const nodes = flattenWheel(wheel.roots)
    assert.equal(new Set(nodes.map(n => n.id)).size, nodes.length)
    assert.deepEqual(wheel.roots.map(n => n.label), labels)
    const full = layoutWheel(wheel)
    assert.deepEqual(counts.map((_, depth) => full.filter(s => s.depth === depth).length), counts)
    for (const segment of full) {
      const { node } = segment
      const trail = wheelTrail(wheel.roots, node.id)
      assert.equal(trail.at(-1), node)
      assert.equal(trail.at(-2)?.id ?? null, node.parentId)
      assert.equal(node.sourcePage, wheel.sourcePage)
      assert.ok(segment.end > segment.start && segment.outer > segment.inner)
      assert.ok(!/NaN|Infinity/.test(sectorPath(segment)))
      if (node.children.length) {
        const children = full.filter(s => s.node.parentId === node.id)
        close(children[0].start, segment.start)
        close(children.at(-1).end, segment.end)
        children.forEach((child, i) => {
          close(child.inner, segment.outer)
          if (i) close(child.start, children[i - 1].end)
        })
      }
    }
    for (const root of wheel.roots) {
      const focused = layoutWheel(wheel, root.id)
      close(focused[0].end - focused[0].start, 360)
      assert.equal(focused.length, flattenWheel([root]).length)
      assert.ok(focused.every(s => s.rootId === root.id))
      assert.ok(!/NaN|Infinity/.test(sectorPath(focused[0])))
    }
  })
}
test("source-specific ordering and repeated labels", () => {
  assert.deepEqual(ifsWheel.roots[1].children.slice(-3).map(n => n.label), ["Reassurance Seeker", "Comfort Seeker", "Risk Taker"])
  assert.ok(flattenWheel(emotionWheel.roots).filter(n => n.label === "Alarmed").length > 1)
  const please = flattenWheel(dbtWheel.roots).find(n => n.label === "PLEASE")
  assert.match(please.children[0].detail, /sleep,[\s\S]*Sleep,/)
  const [adult, child] = schemaWheel.roots[0].children
  assert.equal(adult.children[0].detail, child.children[0].detail)
})

test("resource thumbnails reproduce wheel geometry without clinical text", () => {
  const { wheelThumbnails } = loadTs("lib/therapeutic-wheels/thumbnails.ts")
  const shapes = [wheelThumbnails["ifs-wheel"], wheelThumbnails["emotion-wheel"], wheelThumbnails["dbt-wheel"], wheelThumbnails["schema-wheel"]]
  const geometry = wheel => layoutWheel(wheel).map(segment => [sectorPath(segment), segment.node.colour])
  cases.forEach(([wheel], index) => assert.deepEqual(geometry(shapes[index]), geometry(wheel)))
})

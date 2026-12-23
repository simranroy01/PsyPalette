import type { WheelDefinition, WheelNode } from "./model"

export const WHEEL_SIZE = 1000
export const WHEEL_CENTER = WHEEL_SIZE / 2

export type WheelSegment = { node: WheelNode; depth: number; rootId: string; start: number; end: number; inner: number; outer: number }

export function layoutWheel(wheel: WheelDefinition, focusedRootId?: string): WheelSegment[] {
  const focused = wheel.roots.find((node) => node.id === focusedRootId)
  const roots = focused ? [focused] : wheel.roots
  const segments: WheelSegment[] = []
  function layout(nodes: WheelNode[], depth: number, start: number, end: number, rootId?: string) {
    const totalWeight = nodes.reduce((sum, node) => sum + node.weight, 0)
    let angle = start
    for (const [index, node] of nodes.entries()) {
      const next = index === nodes.length - 1 ? end : angle + (end - start) * node.weight / totalWeight
      const category = rootId ?? node.id
      segments.push({ node, depth, rootId: category, start: angle, end: next, inner: wheel.radii[depth], outer: wheel.radii[depth + 1] })
      if (node.children.length) layout(node.children, depth + 1, angle, next, category)
      angle = next
    }
  }
  const start = focused ? -90 : wheel.startAngle
  layout(roots, 0, start, start + 360)
  return segments
}

export function wheelPoint(radius: number, degrees: number) {
  const angle = degrees * Math.PI / 180
  return { x: WHEEL_CENTER + radius * Math.cos(angle), y: WHEEL_CENTER + radius * Math.sin(angle) }
}

const point = (radius: number, angle: number) => {
  const { x, y } = wheelPoint(radius, angle)
  return `${x.toFixed(3)} ${y.toFixed(3)}`
}

function arc(radius: number, start: number, end: number) {
  const sweep = end >= start ? 1 : 0
  const length = Math.abs(end - start)
  if (length >= 359.999) return `A ${radius} ${radius} 0 1 ${sweep} ${point(radius, (start + end) / 2)} A ${radius} ${radius} 0 1 ${sweep} ${point(radius, end)}`
  return `A ${radius} ${radius} 0 ${length > 180 ? 1 : 0} ${sweep} ${point(radius, end)}`
}

export function sectorPath({ inner, outer, start, end }: WheelSegment) {
  return `M ${point(outer, start)} ${arc(outer, start, end)} L ${point(inner, end)} ${arc(inner, end, start)} Z`
}

export function curvePath(radius: number, start: number, end: number) {
  const middle = (start + end) / 2
  const bottom = Math.sin(middle * Math.PI / 180) > 0
  return bottom ? `M ${point(radius, end)} ${arc(radius, end, start)}` : `M ${point(radius, start)} ${arc(radius, start, end)}`
}

export function uprightRotation(angle: number) {
  return ((angle + 90) % 180 + 180) % 180 - 90
}

export function wrapWheelText(text: string, width: number, font: number, maxLines: number): string[] {
  const measure = (value: string) => [...value].reduce((total, letter) => total + (/[ilI.,' !]/.test(letter) ? .3 : /[MW@]/.test(letter) ? .9 : .58) * font, 0)
  const lines: string[] = []
  for (const paragraph of text.split("\n")) {
    let line = ""
    for (const word of paragraph.trim().split(/\s+/).filter(Boolean)) {
      if (line && measure(`${line} ${word}`) > width) { lines.push(line); line = "" }
      line = line ? `${line} ${word}` : word
    }
    if (line) lines.push(line)
  }
  if (lines.length <= maxLines && lines.every((line) => measure(line) <= width)) return lines
  const visible = lines.slice(0, maxLines).map((line) => {
    if (measure(line) <= width) return line
    let shortened = line
    while (shortened.length && measure(`${shortened}…`) > width) shortened = shortened.slice(0, -1)
    return `${shortened}…`
  })
  if (lines.length > maxLines && visible.length) {
    let last = visible[visible.length - 1].replace(/…$/, "")
    while (last.length && measure(`${last}…`) > width) last = last.slice(0, -1)
    visible[visible.length - 1] = `${last}…`
  }
  return visible
}

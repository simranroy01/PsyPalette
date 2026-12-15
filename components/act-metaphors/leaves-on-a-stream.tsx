"use client"

import { useRef, useState, type CSSProperties } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { leavesContent } from "@/lib/act-metaphor-data"
import { Frog, Grass, LeafShape, Stone } from "./illustrations"
import { Metaphor, MetaphorControls } from "./metaphor"
import styles from "./metaphors.module.css"

const leafColours = ["#e7edda", "#f7edcf", "#f5e7dc", "#e6edf0"]
type Leaf = { id: number; thought: string }

function Stream({ paused = false, flowing = false, draft, leaves = [], remove }: {
  paused?: boolean; flowing?: boolean; draft?: string; leaves?: Leaf[]; remove?: (id: number) => void
}) {
  return (
    <div className={styles.streamStage} data-paused={paused}>
      <svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" className={styles.landscape} role="img" aria-label="A gentle blue stream curves between grassy banks. A frog sits by the water.">
        <rect width="800" height="340" fill="#e7edda" />
        <path fill="#f7edcf" d="M0 112c157 28 219 13 365-26 178-47 289-44 435-14v238c-162-22-273-24-424 1-139 24-236 28-376-10Z" />
        <path fill="#bdd4de" d="M0 131c151 28 215 14 366-26 178-47 293-42 434-13v197c-151-24-267-25-424 4-141 26-235 28-376-12Z" />
        <path fill="#d4e7ec" d="M0 148c149 27 219 10 361-28 169-45 293-43 439-17v169c-152-25-276-17-429 9-151 26-240 22-371-11Z" />
        <g className={flowing ? styles.waterFlow : undefined} fill="none" stroke="#f9fcfa" strokeWidth="3" strokeLinecap="round" opacity=".72">
          <path d="M40 184q26 4 54 5m35 36q37 1 70-7m105-63 39-8m71 48q30-7 65-11m128-7q29 0 51 4m-87 47q-40 0-65 6m-132 12-40 7M17 239q34 8 65 9m645-94 30 4" />
          <path d="M66 173q22 4 37 3m321 31 20-4m115-55 27-3m117 96 27 3M208 231l18-4" strokeWidth="1.4" />
        </g>
        <Stone x={42} y={136} size={1.35} /><Stone x={77} y={146} size={.65} /><Stone x={698} y={282} size={1.2} />
        <Stone x={726} y={293} size={.68} /><Stone x={427} y={300} size={1.25} /><Stone x={458} y={292} size={.66} />
        <Grass x={40} y={107} size={1.15} flower /><Grass x={257} y={115} size={1.15} flower />
        <Grass x={359} y={92} /><Grass x={650} y={76} size={1.18} flower /><Grass x={741} y={87} />
        <Grass x={102} y={324} /><Grass x={298} y={326} flower /><Grass x={591} y={308} size={1.25} flower />
        <g transform="translate(110 34) scale(.8)"><Frog /></g>
        <g fill="#fdf9ee"><circle cx="329" cy="59" r="3" /><circle cx="683" cy="45" r="4" /><circle cx="67" cy="307" r="3" /></g>
      </svg>
      {draft && <div className={styles.draftLeaf} aria-hidden="true"><LeafShape /><span>{draft}</span></div>}
      <ul className={styles.releasedLeaves} aria-label="Released leaves">
        {leaves.map(({ id, thought }) => (
          <li key={id} className={styles.leafTrack} style={{
            "--leaf-lane": `${47 + (id % 3) * 13}%`,
            "--leaf-duration": `${15 + (id % 3) * 2}s`,
          } as CSSProperties} onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) remove?.(id)
          }}>
            <div className={styles.floatingLeaf} data-shape={id % 2}>
              <LeafShape color={leafColours[id % leafColours.length]} rounded={id % 2 === 1} />
              <span>{thought}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StreamExercise({ restart, finish }: { restart: () => void; finish: () => void }) {
  const [thought, setThought] = useState("")
  const [leaves, setLeaves] = useState<Leaf[]>([])
  const [paused, setPaused] = useState(false)
  const [lastReleased, setLastReleased] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const draft = thought.trim()

  function release() {
    if (!draft) return
    const leaf = { id: lastReleased + 1, thought: draft }
    setLastReleased(leaf.id)
    setLeaves((current) => [...current, leaf])
    setThought("")
    input.current?.focus()
  }

  return (
    <>
      <Stream flowing paused={paused} draft={draft} leaves={leaves}
        remove={(id) => setLeaves((current) => current.filter((leaf) => leaf.id !== id))} />
      <form className={styles.thoughtForm} onSubmit={(event) => { event.preventDefault(); release() }}>
        <label htmlFor="stream-thought">{leavesContent.thoughtLabel}</label>
        <div className={styles.controls}>
          <Input id="stream-thought" ref={input} value={thought} maxLength={160} autoComplete="off"
            spellCheck={false} onChange={(event) => setThought(event.target.value)} aria-describedby="stream-privacy" />
          <Button type="submit" disabled={!draft}>{leavesContent.releaseLabel}</Button>
        </div>
        <p id="stream-privacy" className={styles.caption}>{leavesContent.privacy} Up to 160 characters.</p>
      </form>
      <p className="sr-only" role="status">
        {lastReleased > 0 && <span key={lastReleased}>Leaf released.</span>}
      </p>
      <MetaphorControls paused={paused} togglePause={() => setPaused((previous) => !previous)} restart={restart} finish={finish} />
    </>
  )
}

export function LeavesOnAStream() {
  return (
    <Metaphor id="leaves-on-a-stream" title={leavesContent.title} introduction={leavesContent.introduction} preview={<Stream />}>
      {(controls) => <StreamExercise {...controls} />}
    </Metaphor>
  )
}

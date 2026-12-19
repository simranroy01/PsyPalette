"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { anchorContent } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { OceanScene, type OceanHandle } from "./ocean-scene"
import { startingSnapshot, type AnchorStage, type OceanSnapshot } from "./anchor-motion"
import styles from "./anchor.module.css"

type Step = -1 | 0 | 1 | 2
const stages: readonly AnchorStage[] = ["opening", "acknowledge", "connect", "engage"]

function AcePanel({ step, next, finish }: { step: Step; next: () => void; finish: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const instruction = step === -1 ? undefined : anchorContent.steps[step]

  useEffect(() => {
    if (step >= 0) heading.current?.focus({ preventScroll: true })
  }, [step])

  return (
    <section className={styles.panel} aria-label="Guided ACE exercise">
      <ol className={styles.ace} aria-label="ACE steps">
        {anchorContent.steps.map((item, index) => (
          <li key={item.id} aria-current={step === index ? "step" : undefined} aria-label={`${item.letter} — ${item.title}`}>{item.letter}</li>
        ))}
      </ol>
      <div className={styles.panelCopy}>
        {instruction ? <>
          <p className={styles.counter}>Step {step + 1} of {anchorContent.steps.length}</p>
          <h2 tabIndex={-1} ref={heading} aria-describedby="ace-instruction">{instruction.letter} — {instruction.title}</h2>
          <p id="ace-instruction" className={styles.instruction}>{instruction.instruction}</p>
        </> : <>
          <h2>The boat and the waves</h2>
          <p className={styles.instruction}>{anchorContent.opening}</p>
        </>}
      </div>
      {step === 2 ? <Button onClick={finish}>Finish exercise</Button> :
        <Button onClick={next}>{step === -1 ? anchorContent.drop : "Next step"}</Button>}
    </section>
  )
}

function CompletedOcean({ snapshot, stage, initiallyPaused }: { snapshot: OceanSnapshot; stage: AnchorStage; initiallyPaused: boolean }) {
  const [paused, setPaused] = useState(initiallyPaused)
  return (
    <div className={styles.completedOcean}>
      <OceanScene active paused={paused} stage={stage} initial={snapshot} hold={stage !== "engage"} />
      <Button variant="outline" onClick={() => setPaused((value) => !value)}>{paused ? "Resume animation" : "Pause animation"}</Button>
    </div>
  )
}

function AnchorExercise({ restart, finish }: { restart: () => void; finish: (scene: ReactNode) => void }) {
  const [step, setStep] = useState<Step>(-1)
  const [paused, setPaused] = useState(false)
  const ocean = useRef<OceanHandle>(null)
  const stage = stages[step + 1]

  function next() {
    setStep((previous) => previous === 2 ? previous : (previous + 1) as Step)
  }

  function complete() {
    finish(<CompletedOcean snapshot={ocean.current?.getSnapshot() ?? startingSnapshot(stage)} stage={stage} initiallyPaused={paused} />)
  }

  return (
    <>
      <div className={styles.exerciseArea}>
        <div className={styles.layout}>
          <OceanScene ref={ocean} active paused={paused} stage={stage} />
          <AcePanel step={step} next={next} finish={complete} />
        </div>
      </div>
      <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart} finish={step === 2 ? undefined : complete} />
    </>
  )
}

export function DroppingAnchor() {
  return (
    <Metaphor id="dropping-anchor" title={anchorContent.title} introduction={anchorContent.introduction}
      takeaway={anchorContent.takeaway} preview={<OceanScene />}>
      {(controls) => <AnchorExercise {...controls} />}
    </Metaphor>
  )
}

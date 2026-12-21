"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { fingerTrapContent as content } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { TrapScene } from "./trap-scene"
import type { TrapChoice } from "./trap-motion"
import styles from "./finger-trap.module.css"

function TrapExercise({ restart, finish }: { restart: () => void; finish: (scene?: ReactNode) => void }) {
  const [choice, setChoice] = useState<TrapChoice>("neutral")
  const [paused, setPaused] = useState(false)
  const [released, setReleased] = useState(false)
  const feedback = choice === "pull" ? content.tighter : choice === "together" ? released ? content.released : content.looser : content.neutral

  return <>
    <div className={styles.exerciseArea}>
      <div className={styles.layout}>
        <TrapScene active paused={paused} choice={choice} onReleased={setReleased} />
        <section className={styles.panel} aria-label="Explore the woven trap">
          <div className={styles.panelCopy}>
            <h2>The woven trap</h2>
            <p>{content.context}</p>
            <p className={styles.feedback} role="status">{feedback}</p>
          </div>
          <div className={styles.choices} role="group" aria-label="Response choices">
            <Button variant="outline" aria-pressed={choice === "pull"} onClick={() => setChoice("pull")}>{content.pull}</Button>
            <Button variant="outline" aria-pressed={choice === "together"} onClick={() => setChoice("together")}>{content.together}</Button>
          </div>
        </section>
      </div>
    </div>
    <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart} finish={() => finish()} />
  </>
}

export function FingerTrap() {
  return <Metaphor id="chinese-finger-trap" title={content.title} introduction={content.introduction} takeaway={content.takeaway}
    preview={<TrapScene />} completedPreview={<div className={styles.finalScene}><TrapScene choice="together" /></div>}>
    {(controls) => <TrapExercise {...controls} />}
  </Metaphor>
}

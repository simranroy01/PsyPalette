"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { chessboardContent as content } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { ChessboardScene, type ChessStage } from "./chessboard-scene"
import styles from "./chessboard.module.css"

const stageCopy = {
  notice: { heading: content.notice, message: content.observing },
  reflect: { heading: content.reflect, message: content.question },
  reveal: { heading: content.reveal, message: content.revealing },
  steady: { heading: content.steady, message: content.steadyDescription },
}

function ChessExercise({ restart, finish }: { restart: () => void; finish: (scene?: ReactNode) => void }) {
  const [stage, setStage] = useState<ChessStage>("notice")
  const [reveal, setReveal] = useState(false)
  const [paused, setPaused] = useState(false)
  const copy = stageCopy[stage]

  return <>
    <div className={styles.exerciseArea}>
      <div className={styles.layout}>
        <ChessboardScene active paused={paused} reveal={reveal} onStage={setStage} />
        <section className={styles.panel} aria-label="Explore the chessboard perspective">
          <div className={styles.panelCopy} role="status">
            <h2>{copy.heading}</h2>
            <p className={`${styles.feedback} ${stage === "reflect" ? styles.question : ""}`}>{copy.message}</p>
          </div>
          {stage === "reflect" && <Button onClick={() => { setReveal(true); setStage("reveal") }}>{content.reveal}</Button>}
        </section>
      </div>
    </div>
    <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart} finish={() => finish()} />
  </>
}

export function ChessboardMetaphor() {
  return <Metaphor id="the-chessboard" title={content.title} introduction={content.introduction} takeaway={content.takeaway}
    preview={<ChessboardScene />} completedPreview={<div className={styles.finalScene}><ChessboardScene reveal /></div>}>
    {(controls) => <ChessExercise {...controls} />}
  </Metaphor>
}

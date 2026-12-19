"use client"

import { useCallback, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { quicksandContent } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { QuicksandScene, type QuicksandHandle } from "./quicksand-scene"
import type { QuicksandResponse } from "./quicksand-motion"
import styles from "./quicksand.module.css"

function QuicksandExercise({ restart, finish }: { restart: () => void; finish: (scene: ReactNode) => void }) {
  const [response, setResponse] = useState<QuicksandResponse>("observe")
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const markReady = useCallback(() => setReady(true), [])
  const scene = useRef<QuicksandHandle>(null)
  const feedback = response === "struggle" ? quicksandContent.struggling : response === "stop" ? quicksandContent.settled : ready ? quicksandContent.encounter : quicksandContent.observe

  return (
    <>
      <div className={styles.exerciseArea}>
        <div className={styles.layout}>
          <QuicksandScene ref={scene} active paused={paused} response={response} onReady={markReady} />
          <section className={styles.panel} aria-label="Choose how the fox responds">
            <div className={styles.panelCopy}>
              <h2>The quicksand</h2>
              <p>{quicksandContent.context}</p>
              <p className={styles.feedback} role="status">{feedback}</p>
            </div>
            <div className={styles.choices} role="group" aria-label="Response choices">
              <Button variant="outline" disabled={!ready} aria-pressed={response === "struggle"} onClick={() => setResponse("struggle")}>{quicksandContent.struggle}</Button>
              <Button variant="outline" disabled={!ready} aria-pressed={response === "stop"} onClick={() => setResponse("stop")}>{quicksandContent.stop}</Button>
            </div>
          </section>
        </div>
      </div>
      <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart}
        finish={() => finish(<div className={styles.finalScene}><QuicksandScene response={response} initial={scene.current?.getSnapshot()} /></div>)} />
    </>
  )
}

export function Quicksand() {
  return (
    <Metaphor id="quicksand" title={quicksandContent.title} introduction={quicksandContent.introduction}
      takeaway={quicksandContent.takeaway} preview={<QuicksandScene />}>
      {(controls) => <QuicksandExercise {...controls} />}
    </Metaphor>
  )
}

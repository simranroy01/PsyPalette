"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { busContent } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { BusScene, type BusMode } from "./bus-scene"
import styles from "./bus.module.css"

function BusExercise({ restart, finish }: { restart: () => void; finish: () => void }) {
  const [mode, setMode] = useState<BusMode>("driving")
  const [paused, setPaused] = useState(false)
  return (
    <>
      <BusScene active mode={mode} paused={paused} />
      <div className={styles.choices} aria-label="Choose how the driver responds" role="group">
        <Button variant="outline" aria-pressed={mode === "stopped"} onClick={() => setMode("stopped")}>{busContent.argue}</Button>
        <Button variant="outline" aria-pressed={mode === "driving"} onClick={() => setMode("driving")}>{busContent.continue}</Button>
      </div>
      <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart} finish={finish} />
    </>
  )
}

export function PassengersOnTheBus() {
  return (
    <Metaphor id="passengers-on-the-bus" title={busContent.title} introduction={busContent.introduction}
      takeaway={busContent.takeaway} preview={<BusScene />}>
      {(controls) => <BusExercise {...controls} />}
    </Metaphor>
  )
}

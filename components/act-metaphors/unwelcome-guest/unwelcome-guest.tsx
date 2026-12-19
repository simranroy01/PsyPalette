"use client"

import { useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { unwelcomeGuestContent as content } from "@/lib/act-metaphor-data"
import { Metaphor, MetaphorControls } from "../metaphor"
import { GuestScene, type PartyStage } from "./guest-scene"
import { staticGuestStory, type GuestChoice } from "./guest-motion"
import styles from "./guest.module.css"

function GuestExercise({ restart, finish }: { restart: () => void; finish: (scene?: ReactNode) => void }) {
  const [choice, setChoice] = useState<GuestChoice>("observe")
  const [stage, setStage] = useState<PartyStage>("party")
  const [paused, setPaused] = useState(false)
  const feedback = stage === "party" ? content.opening : content[stage]

  return <>
    <div className={styles.exerciseArea}>
      <div className={styles.layout}>
        <GuestScene active choice={choice} paused={paused} onStage={setStage} />
        <section className={styles.panel} aria-label="Choose how the host responds">
          <div className={styles.panelCopy}>
            <h2>The gathering</h2>
            <p>{content.context}</p>
            <p className={styles.feedback} role="status">{feedback}</p>
          </div>
          <div className={styles.choices} role="group" aria-label="Response choices">
            <Button variant="outline" aria-pressed={choice === "keep"} onClick={() => setChoice("keep")}>{content.keep}</Button>
            <Button variant="outline" aria-pressed={choice === "allow"} onClick={() => setChoice("allow")}>{content.allow}</Button>
          </div>
        </section>
      </div>
    </div>
    <MetaphorControls paused={paused} togglePause={() => setPaused((value) => !value)} restart={restart} finish={() => finish()} />
  </>
}

export function UnwelcomeGuest() {
  return <Metaphor id="the-unwelcome-guest" title={content.title} introduction={content.introduction} takeaway={content.takeaway}
    preview={<GuestScene />} completedPreview={<div className={styles.finalScene}><GuestScene choice="allow" still={staticGuestStory("allow")} /></div>}>
    {(controls) => <GuestExercise {...controls} />}
  </Metaphor>
}

"use client"

import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useConfirmation } from "@/components/ui/confirmation-dialog"
import { SectionHeader } from "@/components/ui/section-header"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { libraryHref, type ActivityCategory } from "@/lib/resource-library"
import { TherapeuticTakeaway } from "./therapeutic-takeaway"
import styles from "./metaphors.module.css"

type MetaphorProps = {
  id: string
  title: string
  introduction: string
  takeaway: string
  preview: ReactNode
  completedPreview?: ReactNode
  category?: ActivityCategory
  introNotice?: string
  completionNotice?: string
  children: (controls: { finish: (scene?: ReactNode) => void; restart: () => void }) => ReactNode
}

export function Metaphor({ id, title, introduction, takeaway, preview, completedPreview = preview, category = "ACT", introNotice, completionNotice, children }: MetaphorProps) {
  const { recordOpened } = useActivityState()
  const { confirm } = useConfirmation()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [phase, setPhase] = useState<"intro" | "playing" | "complete">("intro")
  const [run, setRun] = useState(0)
  const [finishedScene, setFinishedScene] = useState<ReactNode>()
  const phaseHeading = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    // The App Router can hide the page without unmounting its state.
    const clearRun = () => {
      setPhase("intro")
      setFinishedScene(undefined)
    }
    window.addEventListener("pagehide", clearRun)
    window.addEventListener("pageshow", clearRun)
    return () => {
      window.removeEventListener("pagehide", clearRun)
      window.removeEventListener("pageshow", clearRun)
      clearRun()
    }
  }, [])

  useEffect(() => { recordOpened(id) }, [id, recordOpened])
  useEffect(() => {
    if (phase !== "intro") phaseHeading.current?.focus()
  }, [phase, run])

  async function restart() {
    if (await confirm({ title: "Restart this exercise?", description: "Your current exercise will be cleared and you can begin again.", confirmLabel: "Restart exercise", destructive: true })) {
      setRun((previous) => previous + 1)
    }
  }

  return (
    <section ref={sectionRef} aria-labelledby={`${id}-title`}>
      <SectionHeader id={`${id}-title`} title={title} as="h1">
        <div className={styles.controls}>
          <Button variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href={libraryHref({ category })} />}>{category} activities</Button>
        </div>
      </SectionHeader>
      {phase === "intro" && (
        <div className={styles.intro}>
          <p>{introduction}</p>
          {introNotice && <p>{introNotice}</p>}
          <Button onClick={() => setPhase("playing")}>Start exercise</Button>
          {preview}
        </div>
      )}
      {phase === "playing" && (
        <div className={styles.exercise} key={run}>
          <h2 className="sr-only" tabIndex={-1} ref={phaseHeading}>{title} exercise</h2>
          {children({ finish: (scene) => {
            setFinishedScene(scene)
            setPhase("complete")
          }, restart })}
        </div>
      )}
      {phase === "complete" && (
        <TherapeuticTakeaway heading="Something to remember" takeaway={takeaway} scene={finishedScene ?? completedPreview} category={category} notice={completionNotice}
          takeawayRef={phaseHeading} onReplay={() => {
            setFinishedScene(undefined)
            setPhase("playing")
          }} />
      )}
    </section>
  )
}

export function MetaphorControls({ paused, togglePause, restart, finish, disabled = false }: {
  paused: boolean; togglePause: () => void; restart: () => void; finish?: () => void; disabled?: boolean
}) {
  return (
    <div className={styles.controls}>
      <Button variant="outline" onClick={togglePause}>{paused ? "Resume animation" : "Pause animation"}</Button>
      <Button variant="ghost" disabled={disabled} onClick={restart}>Restart exercise</Button>
      {finish && <Button disabled={disabled} onClick={() => finish()}>Finish exercise</Button>}
    </div>
  )
}

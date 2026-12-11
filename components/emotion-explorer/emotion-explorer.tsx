"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CategoryPill } from "@/components/ui/category-pill"
import { SectionHeader } from "@/components/ui/section-header"
import { useActivityState } from "@/components/studio/activity-state"
import { emotionExplorer } from "@/lib/activity-catalog"
import { emotions } from "@/lib/emotion-data"
import type { WheelLevel } from "@/lib/emotion-wheel-geometry"
import { EmotionWheel, type EmotionRing } from "./emotion-wheel"
import { EmotionPanel } from "./emotion-panel"
import styles from "./emotion-explorer.module.css"

const defaultIntensity = 5

export function EmotionExplorer() {
  const { recordOpened } = useActivityState()
  const [path, setPath] = useState<string[]>([])
  const [intensity, setIntensity] = useState(defaultIntensity)
  const [inputMode, setInputMode] = useState<"wheel" | "list">("wheel")
  const [sessionView, setSessionView] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const chooserRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    recordOpened(emotionExplorer.id)
  }, [recordOpened])

  useEffect(() => {
    if (!sessionView) return
    const shell = sectionRef.current?.closest<HTMLElement>("[data-studio-shell]")
    if (!shell) return
    shell.dataset.sessionView = "true"
    return () => { delete shell.dataset.sessionView }
  }, [sessionView])

  const primary = emotions.find((emotion) => emotion.id === path[0])
  const related = primary?.related.find((emotion) => emotion.id === path[1])
  const specific = related?.words.find((emotion) => emotion.id === path[2])
  const trail = [primary, related, specific].filter((emotion) => emotion !== undefined)

  const rings: EmotionRing[] = [
    { level: 0, label: "Primary emotions", entries: emotions, selected: primary?.id },
    { level: 1, label: "Related emotions", entries: primary?.related ?? [], selected: related?.id, tone: primary?.tone },
    { level: 2, label: "Specific emotions", entries: related?.words ?? [], selected: specific?.id, tone: primary?.tone },
  ]

  function select(level: WheelLevel, id: string) {
    setPath((previous) => [...previous.slice(0, level), id])
    setIntensity(defaultIntensity)
  }

  function goBack() {
    setPath((previous) => previous.slice(0, -1))
    setIntensity(defaultIntensity)
    chooserRef.current?.focus()
  }

  function reset() {
    setPath([])
    setIntensity(defaultIntensity)
    chooserRef.current?.focus()
  }

  return (
    <section ref={sectionRef} aria-labelledby="emotion-explorer-title">
      <SectionHeader id="emotion-explorer-title" title={emotionExplorer.title} as="h1">
        <div className={styles.headerActions}>
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={() => setSessionView((active) => !active)}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All activities</Button>
        </div>
      </SectionHeader>
      <p className={styles.notice}>Interactive prototype · Sample emotion words awaiting client approval.</p>

      <div className={styles.workspace}>
        <div className={styles.chooser} ref={chooserRef} tabIndex={-1}>
          <div className={styles.toolbar}>
            <h2>Explore the wheel</h2>
            <div className={styles.mode} role="group" aria-label="Emotion selection format">
              <CategoryPill selected={inputMode === "wheel"} onClick={() => setInputMode("wheel")}>Wheel</CategoryPill>
              <CategoryPill selected={inputMode === "list"} onClick={() => setInputMode("list")}>List</CategoryPill>
            </div>
          </div>
          <p className={styles.instructions}>
            {related ? "Choose a more specific word or revisit an earlier level." : primary
              ? "Choose a related emotion to see more specific words."
              : "Start by choosing a primary emotion."}
          </p>
          {inputMode === "wheel" ? (
            <EmotionWheel rings={rings} onSelect={select} />
          ) : (
            <div className={styles.list}>
              {rings.filter((ring) => ring.entries.length > 0).map((ring) => (
                <fieldset key={ring.level}>
                  <legend>{ring.label}</legend>
                  <ul>
                    {ring.entries.map((entry) => (
                      <li key={entry.id}>
                        <CategoryPill selected={ring.selected === entry.id} onClick={() => select(ring.level, entry.id)}>
                          {entry.label}
                        </CategoryPill>
                      </li>
                    ))}
                  </ul>
                </fieldset>
              ))}
            </div>
          )}
        </div>
        <EmotionPanel
          primary={primary}
          trail={trail}
          intensity={intensity}
          onIntensityChange={setIntensity}
          onBack={goBack}
          onReset={reset}
        />
      </div>

      <p className={styles.privacy}>Emotion choices and intensity stay in this activity and aren’t saved.</p>
    </section>
  )
}

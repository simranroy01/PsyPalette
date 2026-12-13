"use client"

import { PaletteMascot } from "@/components/ui/palette-mascot"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ActivityCard } from "@/components/ui/activity-card"
import { SectionHeader } from "@/components/ui/section-header"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { sortingStudio } from "@/lib/activity-catalog"
import { sortingExercises, type SortingExercise } from "@/lib/sorting-data"
import { SortingBoard } from "./sorting-board"
import styles from "./sorting-studio.module.css"

export function SortingStudio() {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [exercise, setExercise] = useState<SortingExercise>()
  const chooser = useRef<HTMLHeadingElement>(null)
  const returning = useRef(false)

  useEffect(() => {
    recordOpened(sortingStudio.id)
  }, [recordOpened])

  useEffect(() => {
    if (!exercise && returning.current) {
      chooser.current?.focus()
      returning.current = false
    }
  }, [exercise])

  return (
    <section ref={sectionRef} aria-labelledby="sorting-studio-title">
      <SectionHeader id="sorting-studio-title" title={sortingStudio.title} as="h1">
        <div className={styles.headerActions}>
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
        </div>
      </SectionHeader>
      <p className={styles.intro}>Nonclinical demonstrations · Arrange illustrated pieces into collections.</p>
      {exercise ? (
        <SortingBoard key={exercise.id} exercise={exercise} onChooseExercise={() => {
          returning.current = true
          setExercise(undefined)
        }} />
      ) : (
        <div>
          <h2 ref={chooser} className={styles.chooserTitle} tabIndex={-1}>Choose a sorting activity</h2>
          <ul className={styles.exerciseGrid}>
            {sortingExercises.map((item) => (
              <li key={item.id}>
                <ActivityCard
                  title={item.title}
                  category={`${item.items.length} pieces`}
                  format={item.description}
                  tone={item.tone}
                  artwork={<PaletteMascot kind={item.id === "my-colour-palette" ? "cat" : "frog"} prop={item.id === "my-colour-palette" ? "star" : "basket"} scene />}
                  action={{ onOpen: () => setExercise(item), label: `Open activity: ${item.title}` }}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

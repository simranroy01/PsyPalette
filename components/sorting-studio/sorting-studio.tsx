"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Illustration } from "@/components/ui/illustration"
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
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All activities</Button>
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
                <Card className={styles.exerciseCard}>
                  <Illustration className={styles.cover} tone={item.tone}>
                    <Image {...item.cover} alt="" sizes="(max-width: 600px) 240px, 300px" />
                  </Illustration>
                  <CardContent className={styles.exerciseContent}>
                    <p className={styles.itemCount}>{item.items.length} pieces</p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Button type="button" aria-label={`Open activity: ${item.title}`} onClick={() => setExercise(item)}>
                      Open activity
                    </Button>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

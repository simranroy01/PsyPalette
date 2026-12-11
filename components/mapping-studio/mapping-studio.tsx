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
import { mappingStudio } from "@/lib/activity-catalog"
import { mappingExercises } from "@/lib/mapping-data"
import type { MapExercise } from "@/lib/mapping-model"
import { MappingBoard } from "./mapping-board"
import styles from "./mapping-studio.module.css"

export function MappingStudio() {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [exercise, setExercise] = useState<MapExercise>()
  const chooser = useRef<HTMLHeadingElement>(null)
  const returning = useRef(false)

  useEffect(() => { recordOpened(mappingStudio.id) }, [recordOpened])

  useEffect(() => {
    if (!exercise && returning.current) {
      chooser.current?.focus()
      returning.current = false
    }
  }, [exercise])

  return (
    <section ref={sectionRef} aria-labelledby="mapping-studio-title">
      <SectionHeader id="mapping-studio-title" title={mappingStudio.title} as="h1">
        <div className={styles.headerActions}>
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All activities</Button>
        </div>
      </SectionHeader>
      <p className={styles.intro}>Nonclinical demonstrations · Arrange and connect illustrated ideas.</p>

      {exercise ? (
        <MappingBoard key={exercise.id} exercise={exercise} onChoose={() => {
          returning.current = true
          setExercise(undefined)
        }} />
      ) : (
        <div>
          <h2 className={styles.chooserTitle} ref={chooser} tabIndex={-1}>Choose a map</h2>
          <ul className={styles.exerciseGrid}>
            {mappingExercises.map((item) => (
              <li key={item.id}>
                <Card className={styles.exerciseCard}>
                  <Illustration tone={item.tone} className={styles.cover}>
                    <Image {...item.cover} alt="" sizes="(max-width: 600px) 240px, 300px" />
                  </Illustration>
                  <CardContent className={styles.exerciseContent}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Button type="button" aria-label={`Open map: ${item.title}`} onClick={() => setExercise(item)}>Open map</Button>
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

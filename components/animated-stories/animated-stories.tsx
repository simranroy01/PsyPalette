"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Illustration } from "@/components/ui/illustration"
import { SectionHeader } from "@/components/ui/section-header"
import { animatedStoriesActivity } from "@/lib/activity-catalog"
import { animatedStories, type AnimatedStory } from "@/lib/story-data"
import { StoryPlayer } from "./story-player"
import styles from "./animated-stories.module.css"

export function AnimatedStories() {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [story, setStory] = useState<AnimatedStory>()
  const picker = useRef<HTMLHeadingElement>(null)
  const returning = useRef(false)

  useEffect(() => {
    recordOpened(animatedStoriesActivity.id)
  }, [recordOpened])

  useEffect(() => {
    if (!story && returning.current) {
      picker.current?.focus()
      returning.current = false
    }
  }, [story])

  return (
    <section ref={sectionRef} aria-labelledby="animated-stories-title">
      <SectionHeader id="animated-stories-title" title={animatedStoriesActivity.title} as="h1">
        <div className={styles.headerActions}>
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All activities</Button>
        </div>
      </SectionHeader>
      <p className={styles.intro}>Nonclinical demonstrations · Explore illustrated scenes at your own pace.</p>
      {story ? (
        <StoryPlayer key={story.id} story={story} onChooseStory={() => {
          returning.current = true
          setStory(undefined)
        }} />
      ) : (
        <div>
          <h2 className={styles.pickerTitle} ref={picker} tabIndex={-1}>Choose a story</h2>
          <ul className={styles.storyGrid}>
            {animatedStories.map((item) => (
              <li key={item.id}>
                <Card className={styles.storyCard}>
                  <Illustration className={styles.cover} tone={item.tone}>
                    <Image {...item.cover} alt="" sizes="(max-width: 600px) 240px, 310px" />
                  </Illustration>
                  <CardContent className={styles.storyContent}>
                    <p className={styles.sceneCount}>{item.scenes.length} scenes</p>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <Button type="button" aria-label={`Open story: ${item.title}`} onClick={() => setStory(item)}>
                      Open story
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

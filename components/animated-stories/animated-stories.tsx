"use client"

import { PaletteMascot } from "@/components/ui/palette-mascot"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { Button } from "@/components/ui/button"
import { ActivityCard } from "@/components/ui/activity-card"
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
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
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
                <ActivityCard
                  title={item.title}
                  category={`${item.scenes.length} scenes`}
                  format={item.description}
                  tone={item.tone}
                  artwork={<PaletteMascot kind={item.id === "cloud-journey" ? "owl" : "bear"} prop={item.id === "cloud-journey" ? "cloud" : "flower"} scene />}
                  action={{ onOpen: () => setStory(item), label: `Open story: ${item.title}` }}
                />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

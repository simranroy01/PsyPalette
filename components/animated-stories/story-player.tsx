"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import type { AnimatedStory } from "@/lib/story-data"
import { StoryStage } from "./story-stage"
import styles from "./animated-stories.module.css"

type StoryPlayerProps = { story: AnimatedStory; onChooseStory: () => void }

export function StoryPlayer({ story, onChooseStory }: StoryPlayerProps) {
  const [run, setRun] = useState({ index: 0, actions: [] as string[] })
  const [paused, setPaused] = useState(false)
  const [replay, setReplay] = useState(0)
  const sceneHeading = useRef<HTMLHeadingElement>(null)
  const scene = story.scenes[run.index]
  const acted = Boolean(scene && run.actions.includes(scene.id))

  useEffect(() => {
    sceneHeading.current?.focus({ preventScroll: true })
  }, [run.index])

  function move(step: -1 | 1) {
    setRun((previous) => {
      const active = story.scenes[previous.index]
      if (step === 1 && active?.action?.required && !previous.actions.includes(active.id)) return previous
      return { ...previous, index: Math.max(0, Math.min(story.scenes.length, previous.index + step)) }
    })
  }

  function act() {
    if (!scene?.action || acted) return
    setRun((previous) =>
      previous.actions.includes(scene.id) ? previous : { ...previous, actions: [...previous.actions, scene.id] },
    )
  }

  function restart() {
    setRun({ index: 0, actions: [] })
    setReplay((previous) => previous + 1)
    sceneHeading.current?.focus({ preventScroll: true })
  }

  function replayMotion() {
    setPaused(false)
    setReplay((previous) => previous + 1)
  }

  return (
    <div className={styles.player}>
      <div className={styles.storyHeader}>
        <h2>{story.title}</h2>
        <Button type="button" variant="ghost" onClick={onChooseStory}>Choose another story</Button>
      </div>
      {scene ? (
        <>
          <div className={styles.progressRow}>
            <span>Scene {run.index + 1} of {story.scenes.length}</span>
            <progress className="studio-progress" aria-label="Position in story" value={run.index + 1} max={story.scenes.length} />
          </div>
          <StoryStage scene={scene} paused={paused} acted={acted} replay={replay} />
          <div className={styles.sceneCopy}>
            <h3 ref={sceneHeading} tabIndex={-1}>{scene.title}</h3>
            <p>{scene.description}</p>
            {scene.action && (
              <div className={styles.sceneAction}>
                <Button type="button" aria-disabled={acted} onClick={act}>
                  {acted ? scene.action.completedLabel : scene.action.label}
                </Button>
                <p role="status">{acted ? scene.action.feedback : ""}</p>
              </div>
            )}
          </div>
          <div className={styles.navigation}>
            <Button type="button" variant="outline" disabled={run.index === 0} onClick={() => move(-1)}>Previous scene</Button>
            <Button type="button" disabled={Boolean(scene.action?.required && !acted)} onClick={() => move(1)}>
              {run.index === story.scenes.length - 1 ? "Finish story" : "Next scene"}
            </Button>
          </div>
          <div className={styles.utilities}>
            <div className={styles.motionControls}>
              <Button type="button" variant="ghost" onClick={() => setPaused((previous) => !previous)}>
                {paused ? "Resume motion" : "Pause motion"}
              </Button>
              <Button type="button" variant="ghost" onClick={replayMotion}>Replay motion</Button>
            </div>
            <Button type="button" variant="ghost" onClick={restart}>Restart story</Button>
          </div>
        </>
      ) : (
        <div className={styles.ending}>
          <Image {...story.cover} alt="" sizes="210px" />
          <h3 ref={sceneHeading} tabIndex={-1}>Story complete</h3>
          <p>{story.ending}</p>
          <Button type="button" onClick={restart}>Replay story</Button>
        </div>
      )}
    </div>
  )
}

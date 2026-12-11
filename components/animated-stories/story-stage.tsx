import Image from "next/image"
import type { CSSProperties } from "react"
import type { StoryScene } from "@/lib/story-data"
import { storyMotion } from "@/lib/story-motion"
import styles from "./animated-stories.module.css"

type StoryStageProps = {
  scene: StoryScene
  paused: boolean
  acted: boolean
  replay: number
}

export function StoryStage({ scene, paused, acted, replay }: StoryStageProps) {
  const effect = acted ? scene.action?.effect : undefined
  const artDescription = acted && scene.action?.effect === "plant" ? scene.action.feedback : scene.imageDescription

  return (
    <div className={styles.stage} data-paused={paused} role="img" aria-label={artDescription}>
      <div className={styles.scene} key={`${scene.id}:${replay}`} data-atmosphere={scene.atmosphere} data-effect={effect} aria-hidden="true">
        <Image {...scene.background} alt="" className={styles.backdrop} sizes="(max-width: 800px) 100vw, 860px" />
        <div className={styles.atmosphere} />
        {scene.layers.map((layer) => {
          const motionName = layer.motion ?? "still"
          const motion = storyMotion[motionName]
          const placement: CSSProperties = {
            left: `${layer.left}%`,
            bottom: `${layer.bottom}%`,
            width: `${layer.width}%`,
            animationDuration: motion.duration,
            animationDelay: motion.delay,
          }

          return (
            <div key={layer.id} className={styles.layer} data-motion={motionName} style={placement}>
              <Image {...layer.artwork} alt="" sizes="(max-width: 600px) 180px, 400px" />
            </div>
          )
        })}
        {effect === "water" && <span className={styles.drops}><i /><i /><i /></span>}
        {scene.decoration === "sparkles" && <span className={styles.sparkles}><i /><i /><i /></span>}
      </div>
    </div>
  )
}

import { useId } from "react"
import { Button } from "@/components/ui/button"
import type { EmotionWord, PrimaryEmotion } from "@/lib/emotion-data"
import { EmotionCharacter } from "./emotion-character"
import styles from "./emotion-explorer.module.css"

type PanelProps = {
  primary?: PrimaryEmotion
  trail: EmotionWord[]
  intensity: number
  onIntensityChange: (value: number) => void
  onBack: () => void
  onReset: () => void
}

export function EmotionPanel({ primary, trail, intensity, onIntensityChange, onBack, onReset }: PanelProps) {
  const titleId = useId()
  const sliderId = useId()
  const current = trail.at(-1)

  return (
    <aside className={styles.panel} aria-labelledby={titleId}>
      <div className={styles.panelHeader}>
        <div role="status" className={styles.selection}>
          {current && <p className={styles.breadcrumb}>{trail.map((word) => word.label).join(" / ")}</p>}
          <h2 id={titleId}>{current?.label ?? "What are you feeling?"}</h2>
          {!current && <p>Choose a primary emotion to start exploring.</p>}
        </div>
        <EmotionCharacter emotion={primary} selectionId={current?.id} />
      </div>

      {current && (
        <>
          <div className={styles.intensity}>
            <div className={styles.intensityHeading}>
              <label htmlFor={sliderId}>Intensity</label>
              <span className={styles.intensityValue}>{intensity} / 10</span>
            </div>
            <input id={sliderId} type="range" min={1} max={10} value={intensity} onChange={(event) => onIntensityChange(event.target.valueAsNumber)} />
            <div className={styles.rangeEnds} aria-hidden="true"><span>1</span><span>10</span></div>
          </div>

          <section className={styles.contentPending} aria-label="Content awaiting approval">
            <h3>Awaiting client-approved content</h3>
            <ul>
              <li>Emotion description</li>
              <li>Reflection prompts</li>
              <li>Coping strategies</li>
            </ul>
          </section>

          <div className={styles.panelActions}>
            {trail.length > 1 && <Button type="button" variant="ghost" onClick={onBack}>Previous level</Button>}
            <Button type="button" variant="outline" onClick={onReset}>Reset selection</Button>
          </div>
        </>
      )}
    </aside>
  )
}

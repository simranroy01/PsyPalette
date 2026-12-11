import type { EmotionWord, PrimaryEmotion } from "@/lib/emotion-data"
import { wheelCenter, wheelRings, wheelSegment, wheelSize, type WheelLevel } from "@/lib/emotion-wheel-geometry"
import styles from "./emotion-explorer.module.css"

export type EmotionRing = {
  level: WheelLevel
  label: string
  entries: readonly (EmotionWord & { tone?: PrimaryEmotion["tone"] })[]
  selected?: string
  tone?: PrimaryEmotion["tone"]
}

type WheelProps = {
  rings: readonly EmotionRing[]
  onSelect: (level: WheelLevel, id: string) => void
}

export function EmotionWheel({ rings, onSelect }: WheelProps) {
  return (
    <svg className={styles.wheel} viewBox={`0 0 ${wheelSize} ${wheelSize}`} role="group" aria-label="Emotion wheel">
      {rings.map(({ level, label, entries, selected, tone }) => (
        <g key={level} aria-label={label} role="group">
          {entries.length === 0 && (
            <circle
              className={styles.inactiveRing}
              cx={wheelCenter}
              cy={wheelCenter}
              r={(wheelRings[level].inner + wheelRings[level].outer) / 2}
              strokeWidth={wheelRings[level].outer - wheelRings[level].inner}
              aria-hidden="true"
            />
          )}
          {entries.map((entry, index) => {
            const shape = wheelSegment(level, index, entries.length)
            const lines = entry.label.includes(" ") && entry.label.length > 10 ? entry.label.split(" ") : [entry.label]
            return (
              <g
                className={styles.segment}
                key={entry.id}
                role="button"
                tabIndex={0}
                data-tone={entry.tone ?? tone}
                aria-label={entry.label}
                aria-pressed={selected === entry.id}
                onClick={() => onSelect(level, entry.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    onSelect(level, entry.id)
                  }
                }}
              >
                <path d={shape.path} />
                <text
                  transform={`translate(${shape.label.x} ${shape.label.y}) rotate(${shape.rotation})`}
                  textAnchor="middle"
                  aria-hidden="true"
                >
                  {lines.map((line, lineIndex) => (
                    <tspan
                      key={lineIndex}
                      x={0}
                      y={(lineIndex - (lines.length - 1) / 2) * 21}
                      dominantBaseline="central"
                    >
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            )
          })}
        </g>
      ))}
      <circle className={styles.wheelCenter} cx={wheelCenter} cy={wheelCenter} r={46} aria-hidden="true" />
      <text className={styles.centerLabel} x={wheelCenter} y={wheelCenter} textAnchor="middle" dominantBaseline="central" aria-hidden="true">Feelings</text>
    </svg>
  )
}

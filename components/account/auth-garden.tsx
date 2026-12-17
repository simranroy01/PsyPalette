"use client"

import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { frogHead } from "@/components/ui/palette-mascot"
import styles from "./auth.module.css"

export function AuthGarden({ signup }: { signup: boolean }) {
  const [paused, setPaused] = useState(false)
  const motionLabel = paused ? "Play garden animation" : "Pause garden animation"

  return (
    <div className={styles.garden} data-paused={paused} data-signup={signup}>
      <svg className={styles.scene} viewBox="0 0 470 350" aria-hidden="true" focusable="false">
        <path d="M67 258c-39-30-38-96 5-126 37-25 81-19 119-56 45-43 122-47 180-9 56 37 74 124 39 178-36 56-109 69-198 62-68-5-113-6-145-49Z" fill="#f7edcf" />
        <path d="M47 264c50-19 98-7 137 2 55 13 94-28 163-26 37 1 62 10 77 24-12 37-78 54-181 54-104 0-175-20-196-54Z" fill="#cddaba" />
        <g fill="#a9b69a">
          <path d="M91 104q3 13 16 16-13 3-16 16-3-13-16-16 13-3 16-16Zm303 24q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11Z" />
          <circle cx="126" cy="89" r="4" /><circle cx="358" cy="101" r="4" /><circle cx="75" cy="181" r="3" />
        </g>
        <ellipse cx="190" cy="296" rx="100" ry="9" fill="#657b5d" opacity=".13" />
        <ellipse cx="365" cy="302" rx="47" ry="6" fill="#657b5d" opacity=".13" />

        <g transform="translate(62 39) scale(1.65)" fill="#dbe6bc" stroke="#a58e80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M54 119c-17 7-25 20-20 33 4 8 21 11 41 11 23 0 40-5 43-15 3-14-13-26-26-30Z" />
          <ellipse cx="47" cy="150" rx="13" ry="8" />
          <ellipse cx="95" cy="154" rx="14" ry="8" />
          <path d={frogHead} />
          <g className={styles.eye} fill="#58433e" stroke="none">
            <ellipse cx="59" cy="91" rx="3" ry="4" /><ellipse cx="96" cy="91" rx="3" ry="4" />
          </g>
          <g fill="#e8ad9f" opacity=".68" stroke="none">
            <ellipse cx="46" cy="102" rx="7" ry="4" /><ellipse cx="109" cy="102" rx="7" ry="4" />
          </g>
          <ellipse cx="78" cy="99" rx="3" ry="1.9" fill="#58433e" stroke="none" />
          <path d="M78 101q-3 6-7 2m7-2q3 6 7 2" fill="none" stroke="#a58e80" />
          <path d="M48 129c-8 3-13 11-8 15 5 4 12 0 17-5" />
        </g>

        <g transform="translate(223 244)">
          <g className={styles.can} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M49 0C33-8 24-3 25 8c1 8 12 12 22 10" fill="none" stroke="#7c9594" />
            <path d="m74 5 21-17 11 1-1 11-28 20Z" fill="#bcd4d9" stroke="#7c9594" />
            <path d="M44-4q15-4 34 0l-2 29q-15 10-29 2Z" fill="#bcd4d9" stroke="#7c9594" />
            <path d="M50 1q12-2 23 0" fill="none" stroke="#eaf2eb" />
            <path d="M0 1c11-8 23-6 36-4 8 1 12 8 8 13-4 6-12 5-19 2C16 9 8 12 3 14" fill="#dbe6bc" stroke="#a58e80" />
          </g>
        </g>
        <g className={styles.drops} fill="none" stroke="#87aeb8" strokeWidth="3.1" strokeLinecap="round">
          <path d="m329 251 4 4m5 1 4 5m5 0 4 5" />
        </g>

        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M365 273v-91m0 58c-22-1-34-13-34-25 17 1 30 12 34 25Zm1 7c23-2 34-14 34-27-17 3-29 12-34 27Z" fill="#b8c99d" stroke="#879976" strokeWidth="2.3" />
          <g className={styles.flower}>
            <path d="M365 172c-11-22-34-7-23 8-17 11-1 30 14 17 10 20 31 7 23-7 21-6 9-28-9-20Z" fill="#e8b5a6" stroke="#c69386" strokeWidth="2.2" />
            <circle cx="365" cy="184" r="7" fill="#efd293" />
          </g>
          {signup && <g className={styles.newFlower}>
            <path d="M378 274q14-14 17-34" fill="none" stroke="#879976" strokeWidth="2.3" />
            <path d="M395 232c-8-11-21-2-12 7-5 11 10 16 15 6 10 3 16-9 8-13-3-4-9-3-11 0Z" fill="#efd293" stroke="#c1a673" strokeWidth="1.8" />
            <circle cx="396" cy="239" r="4" fill="#f9eed1" />
          </g>}
          <path d="M335 271h60l-8 27q-20 9-44 0Z" fill="#e7ba9e" stroke="#ad8d7b" strokeWidth="2.3" />
          <rect x="332" y="265" width="66" height="10" rx="4" fill="#edccb5" stroke="#ad8d7b" strokeWidth="2.3" />
        </g>

        <g className={styles.butterfly}>
          <path d="M304 130c-18-17-28 2-7 8-13 10 1 20 9 3 14 13 23-1 8-6 18-14 3-27-10-5Z" fill="#e8b5a6" stroke="#bb9484" strokeWidth="1.5" />
          <path d="m303 129 4 13m-4-14-5-5" stroke="#886f63" strokeWidth="1.7" strokeLinecap="round" />
        </g>
      </svg>
      <div className={styles.motionControl}>
        <Button type="button" variant="ghost" size="icon" className={styles.motionButton} aria-label={motionLabel}
          onClick={() => setPaused((value) => !value)}>
          <HugeiconsIcon icon={paused ? PlayIcon : PauseIcon} size={17} aria-hidden="true" />
        </Button>
        <span className={styles.motionTooltip} aria-hidden="true">{motionLabel}</span>
      </div>
    </div>
  )
}

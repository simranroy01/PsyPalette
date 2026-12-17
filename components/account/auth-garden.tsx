import { frogHead } from "@/components/ui/palette-mascot"
import styles from "./auth.module.css"

export function AuthGarden({ signup }: { signup: boolean }) {
  return (
    <div className={styles.garden} data-signup={signup}>
      <svg className={styles.scene} viewBox="20 32 430 298" aria-hidden="true" focusable="false">
        <path d="M67 258c-39-30-38-96 5-126 37-25 81-19 119-56 45-43 122-47 180-9 56 37 74 124 39 178-36 56-109 69-198 62-68-5-113-6-145-49Z" fill="#f7edcf" />
        <path d="M47 264c50-19 98-7 137 2 55 13 94-28 163-26 37 1 62 10 77 24-12 37-78 54-181 54-104 0-175-20-196-54Z" fill="#cddaba" />
        <g fill="#a9b69a">
          <path d="M91 104q3 13 16 16-13 3-16 16-3-13-16-16 13-3 16-16Zm303 24q2 9 11 11-9 2-11 11-2-9-11-11 9-2 11-11Z" />
          <circle cx="126" cy="89" r="3" /><circle cx="358" cy="101" r="3" />
        </g>
        <ellipse cx="190" cy="296" rx="100" ry="9" fill="#657b5d" opacity=".13" />
        <ellipse cx="343" cy="302" rx="47" ry="6" fill="#657b5d" opacity=".13" />

        <g transform="translate(62 39) scale(1.65)" fill="#dbe6bc" stroke="#a58e80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M54 115c-13 5-21 16-20 27 0 15 17 19 41 19 23 0 40-5 41-18 2-12-7-24-21-29Z" />
          <ellipse cx="44" cy="152" rx="12" ry="8" />
          <ellipse cx="106" cy="152" rx="12" ry="8" />
          <path d={frogHead} />
          <g className={styles.eye} fill="#58433e" stroke="none">
            <ellipse cx="59" cy="91" rx="3" ry="4" /><ellipse cx="96" cy="91" rx="3" ry="4" />
          </g>
          <g fill="#e8ad9f" opacity=".68" stroke="none">
            <ellipse cx="46" cy="102" rx="7" ry="4" /><ellipse cx="109" cy="102" rx="7" ry="4" />
          </g>
          <ellipse cx="78" cy="99" rx="3" ry="1.9" fill="#58433e" stroke="none" />
          <path d="M78 101q-3 6-7 2m7-2q3 6 7 2" fill="none" stroke="#a58e80" />
          <g fill="#bcd4d9" stroke="#7c9594">
            <path d="M62 126c-8-6-17-3-17 5 0 6 6 11 15 11l1-4c-5 0-11-2-11-7 0-4 5-6 11-2Z" />
            <path d="M92 133c11-1 19-6 25-10l5-2c3-1 5 1 5 3 0 2-1 4-4 5l-4 1c-9 8-17 12-27 13Z" />
            <path d="M60 121q16-5 31 0c5 2 7 8 7 15 0 13-8 19-22 19s-22-6-22-19c0-7 1-13 6-15Z" />
            <path d="M62 125q13-4 26 0" fill="none" stroke="#eaf2eb" />
          </g>
          <path d="M46 126c-5 3-7 8-4 12 3 4 10 4 14 0 4-4 1-10-5-10" />
          <path d="M104 126c5 3 7 8 4 12-3 4-10 4-14 0-4-4-1-10 5-10" />
        </g>

        <g transform="translate(-22 0)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M365 273v-91m0 58c-22-1-34-13-34-25 17 1 30 12 34 25Zm1 7c23-2 34-14 34-27-17 3-29 12-34 27Z" fill="#b8c99d" stroke="#879976" strokeWidth="2.3" />
          <g className={styles.flower}>
            <path d="M357 173c-5-16 13-21 20-7 16-8 26 10 13 19 7 15-13 23-21 11-10 12-26 0-20-10-10-8 0-21 8-13Z" fill="#e8b5a6" stroke="#c69386" strokeWidth="2.2" />
            <circle cx="369" cy="181" r="6" fill="#efd293" />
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
          <path d="M304 130c-14-15-26 0-9 8-8 8 4 14 11 3 10 8 21-2 9-7 12-13-3-23-11-4Z" fill="#e8b5a6" stroke="#bb9484" strokeWidth="1.5" />
          <path d="m303 129 4 11m-4-13-4-4m5 4 2-5" stroke="#886f63" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}

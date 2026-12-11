import Image from "next/image"
import type { PrimaryEmotion } from "@/lib/emotion-data"
import styles from "./emotion-explorer.module.css"

const studioCharacter = { src: "/studio-companions.webp", width: 960, height: 809 }

export function EmotionCharacter({ emotion }: { emotion?: PrimaryEmotion }) {
  return (
    <div className={styles.character} data-tone={emotion?.tone ?? "sage"}>
      <Image {...(emotion?.character ?? studioCharacter)} alt="" sizes="140px" />
    </div>
  )
}

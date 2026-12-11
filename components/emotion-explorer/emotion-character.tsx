import Image from "next/image"
import type { PrimaryEmotion } from "@/lib/emotion-data"
import styles from "./emotion-explorer.module.css"

const neutralArtwork = { src: "/emotion-welcome.webp", width: 360, height: 360 }

type EmotionCharacterProps = {
  emotion?: PrimaryEmotion
  selectionId?: string
}

export function EmotionCharacter({ emotion, selectionId }: EmotionCharacterProps) {
  return (
    <div className={styles.character} data-tone={emotion?.tone ?? "sage"}>
      <Image
        key={`${emotion?.id ?? "neutral"}:${selectionId ?? ""}`}
        {...(emotion?.character ?? neutralArtwork)}
        alt=""
        sizes="(max-width: 900px) 80px, 128px"
        className={emotion ? styles.characterEntrance : undefined}
      />
    </div>
  )
}

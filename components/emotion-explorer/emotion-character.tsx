import Image from "next/image"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import type { PrimaryEmotion } from "@/lib/emotion-data"
import styles from "./emotion-explorer.module.css"

type EmotionCharacterProps = {
  emotion?: PrimaryEmotion
  selectionId?: string
}

export function EmotionCharacter({ emotion, selectionId }: EmotionCharacterProps) {
  return (
    <div className={styles.character} data-tone={emotion?.tone ?? "sage"}>
      {emotion ? (
        <Image
          key={`${emotion.id}:${selectionId ?? ""}`}
          {...emotion.character}
          alt=""
          sizes="(max-width: 900px) 80px, 128px"
          className={styles.characterEntrance}
        />
      ) : <PaletteMascot kind="rabbit" prop="heart" />}
    </div>
  )
}

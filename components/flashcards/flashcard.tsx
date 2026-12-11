import Image from "next/image"
import { useId } from "react"
import type { Flashcard as FlashcardData, FlashcardDeck } from "@/lib/flashcard-data"
import styles from "./flashcards.module.css"

type FlashcardProps = {
  card: FlashcardData
  tone: FlashcardDeck["tone"]
  flipped: boolean
  onFlip: () => void
  onMove: (step: -1 | 1) => void
}

export function Flashcard({ card, tone, flipped, onFlip, onMove }: FlashcardProps) {
  const descriptionId = useId()

  return (
    <div className={styles.cardStack} data-tone={tone}>
      <button
        type="button"
        className={styles.flipButton}
        aria-label={flipped ? "Show front of card" : "Show back of card"}
        aria-describedby={descriptionId}
        onClick={onFlip}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            onMove(event.key === "ArrowLeft" ? -1 : 1)
          }
        }}
      >
        <span className={styles.cardTurn} key={card.id} data-flipped={flipped} aria-hidden="true">
          <span className={styles.front}>
            <span className={styles.faceLabel}>Front</span>
            {card.artwork && <Image {...card.artwork} alt="" sizes="(max-width: 600px) 128px, 190px" />}
            <span className={styles.cardTitle}>{card.front}</span>
            <span className={styles.flipHint}>Show back</span>
          </span>
          <span className={styles.back}>
            <span className={styles.faceLabel}>Back</span>
            <span className={styles.cardTitle}>{card.front}</span>
            <span className={styles.cardText}>{card.back}</span>
            <span className={styles.flipHint}>Show front</span>
          </span>
        </span>
      </button>
      <p className="sr-only" id={descriptionId} role="status">
        {flipped ? `Back. ${card.front}. ${card.back}` : `Front. ${card.front}`}
      </p>
    </div>
  )
}

import Image from "next/image"
import { useId, useLayoutEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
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
  const readingTitle = useId()
  const reading = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = reading.current
    return () => { dialog?.close() }
  }, [])
  const faceText = flipped ? card.back : card.front

  return (
    <div className={styles.cardStack} data-tone={tone} data-printed={Boolean(card.faces)}>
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
          {card.faces ? (
            <>
              <span className={styles.front}><Image {...card.faces.front} alt="" unoptimized /></span>
              <span className={styles.back}><Image {...card.faces.back} alt="" unoptimized /></span>
            </>
          ) : (
            <>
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
            </>
          )}
        </span>
      </button>
      <p className="sr-only" id={descriptionId} role="status">
        {card.faces ? `${flipped ? "Back" : "Front"}. ${faceText}` :
          flipped ? `Back. ${card.front}. ${card.back}` : `Front. ${card.front}`}
      </p>
      {card.faces && <>
        <Button type="button" variant="outline" className={styles.readButton} onClick={() => reading.current?.showModal()}>Read this side</Button>
        <dialog ref={reading} className={styles.readDialog} aria-labelledby={readingTitle}>
          <div className={styles.readHeader}>
            <h3 id={readingTitle}>{flipped ? "Back of card" : "Front of card"}</h3>
            <Button type="button" variant="outline" onClick={() => reading.current?.close()}>Close</Button>
          </div>
          <p>{faceText}</p>
        </dialog>
      </>}
    </div>
  )
}

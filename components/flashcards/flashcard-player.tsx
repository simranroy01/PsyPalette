"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import type { Flashcard as FlashcardData, FlashcardDeck } from "@/lib/flashcard-data"
import { Flashcard } from "./flashcard"
import styles from "./flashcards.module.css"

type PlayerProps = {
  deck: FlashcardDeck
  cards: readonly FlashcardData[]
  onChooseDeck: () => void
}

function shuffleCards(cards: readonly FlashcardData[]) {
  const shuffled = [...cards]
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1))
    const card = shuffled[index]
    shuffled[index] = shuffled[swap]
    shuffled[swap] = card
  }
  // Give a visible change even when a small deck is shuffled into its existing order.
  if (shuffled.length > 1 && shuffled.every((card, index) => card === cards[index])) {
    return [...shuffled.slice(1), shuffled[0]]
  }
  return shuffled
}

export function FlashcardPlayer({ deck, cards, onChooseDeck }: PlayerProps) {
  const [run, setRun] = useState({ order: cards, index: 0, flipped: false })
  const deckHeading = useRef<HTMLHeadingElement>(null)
  const completeHeading = useRef<HTMLHeadingElement>(null)
  const current = run.order[run.index]
  const complete = !current

  useEffect(() => {
    if (complete) completeHeading.current?.focus()
    else deckHeading.current?.focus()
  }, [complete])

  function move(step: -1 | 1) {
    setRun((previous) => {
      const index = Math.max(0, Math.min(previous.order.length, previous.index + step))
      return index === previous.index ? previous : { ...previous, index, flipped: false }
    })
  }

  function restart() {
    setRun((previous) => ({ ...previous, index: 0, flipped: false }))
  }

  function shuffle() {
    setRun({ order: shuffleCards(run.order), index: 0, flipped: false })
  }

  return (
    <div className={styles.player}>
      <div className={styles.deckHeader}>
        <h2 ref={deckHeading} tabIndex={-1}>{deck.title}</h2>
        <Button type="button" variant="ghost" onClick={onChooseDeck}>Choose another deck</Button>
      </div>
      {current ? (
        <>
          <div className={styles.progressRow}>
            <span>Card {run.index + 1} of {run.order.length}</span>
            <progress className="studio-progress" aria-label="Position in deck" value={run.index + 1} max={run.order.length} />
          </div>
          <div className={styles.playArea}>
            <Flashcard
              card={current}
              previousCard={run.order[run.index - 1]}
              nextCard={run.order[run.index + 1]}
              tone={deck.tone}
              flipped={run.flipped}
              onFlip={() => setRun((previous) => ({ ...previous, flipped: !previous.flipped }))}
              onMove={move}
            />
            <div className={styles.controls}>
              <div className={styles.stepControls}>
                <Button type="button" variant="outline" disabled={run.index === 0} onClick={() => move(-1)}>Previous</Button>
                <Button type="button" onClick={() => move(1)}>
                  {run.index === run.order.length - 1 ? "Finish deck" : "Next card"}
                </Button>
              </div>
              <div className={styles.deckControls}>
                <Button type="button" variant="ghost" disabled={run.order.length < 2} onClick={shuffle}>Shuffle deck</Button>
                <Button type="button" variant="ghost" onClick={restart}>Restart deck</Button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.complete} data-tone={deck.tone}>
          {deck.cover && <Image {...deck.cover} alt="" sizes="150px" />}
          <h3 ref={completeHeading} tabIndex={-1}>Deck complete</h3>
          <p>You reached the end of {deck.title}.</p>
          <Button type="button" onClick={restart}>Review again</Button>
        </div>
      )}
    </div>
  )
}

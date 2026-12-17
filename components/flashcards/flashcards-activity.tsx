"use client"

import { PaletteMascot } from "@/components/ui/palette-mascot"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { Button } from "@/components/ui/button"
import { ActivityCard } from "@/components/ui/activity-card"
import { SectionHeader } from "@/components/ui/section-header"
import { flashcards, showTraumaDraft, traumaResponses } from "@/lib/activity-catalog"
import type { Flashcard, FlashcardDeck } from "@/lib/flashcard-data"
import { FlashcardPlayer } from "./flashcard-player"
import styles from "./flashcards.module.css"

type DraftCollection = {
  decks: readonly FlashcardDeck[]
  cardsByDeck: Readonly<Partial<Record<string, readonly Flashcard[]>>>
  defaultDeckId: string
}

const deckMascots = ["cat", "bear", "rabbit", "owl", "fox", "frog", "bear"] as const
const deckProps = ["cards", "star", "leaf", "cloud", "flower", "cloud", "book"] as const

export function FlashcardsActivity({ collection }: { collection?: DraftCollection }) {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [selected, setSelected] = useState<FlashcardDeck | undefined>(
    () => collection?.decks.find((deck) => deck.id === collection.defaultDeckId),
  )
  const deckListHeading = useRef<HTMLHeadingElement>(null)
  const returnToDecks = useRef(false)
  const activity = collection ? traumaResponses : flashcards
  const cards = selected ? collection?.cardsByDeck[selected.id] : undefined

  useEffect(() => {
    recordOpened(flashcards.id)
  }, [recordOpened])

  useEffect(() => {
    if (!selected && returnToDecks.current) {
      deckListHeading.current?.focus()
      returnToDecks.current = false
    }
  }, [selected])

  return (
    <section ref={sectionRef} aria-labelledby="flashcards-title">
      <SectionHeader id="flashcards-title" title={activity.title} as="h1">
        <div className={styles.headerActions}>
          {collection && <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>}
          {collection && <Button variant="ghost" nativeButton={false} render={<Link href={flashcards.route} />}>Flashcards</Button>}
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
        </div>
      </SectionHeader>
      {collection && <p className={styles.intro}>
        Draft for therapist review. Confirm the pairings, wording and clinical suitability before using these cards in sessions.
      </p>}

      {selected && cards?.length ? (
        <FlashcardPlayer
          key={selected.id}
          deck={selected}
          cards={cards}
          onChooseDeck={() => {
            returnToDecks.current = true
            setSelected(undefined)
          }}
        />
      ) : collection ? (
        <div className={styles.decks}>
          <h2 ref={deckListHeading} tabIndex={-1}>Choose a deck</h2>
          <ul className={styles.deckGrid}>
            {collection.decks.map((deck, index) => {
              const count = collection.cardsByDeck[deck.id]?.length ?? 0
              const open = deck.status !== "planned" && count > 0
              const status = !open ? "Coming soon" : deck.status === "draft" ? "Draft" : "Available"

              return (
                <li key={deck.id}>
                  <ActivityCard
                    title={deck.title}
                    category={`${count} ${count === 1 ? "card" : "cards"}`}
                    format={deck.description}
                    tone={deck.tone}
                    artwork={<PaletteMascot kind={deckMascots[index] ?? "cat"} prop={deckProps[index] ?? "cards"} scene />}
                    status={status}
                    action={open ? { onOpen: () => setSelected(deck), label: `Open deck: ${deck.title}` } : undefined}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      ) : showTraumaDraft ? (
        <div className={styles.deckGrid}>
          <ActivityCard title={traumaResponses.title} category="24 cards" format={traumaResponses.description}
            tone={traumaResponses.tone} href={traumaResponses.route} status="Draft · therapist review"
            artwork={<PaletteMascot kind="cat" prop="cards" scene />} />
        </div>
      ) : <p className={styles.intro}>The Trauma Responses collection is currently in therapist review.</p>}
    </section>
  )
}

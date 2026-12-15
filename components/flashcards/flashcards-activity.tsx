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
import { flashcardDecks, flashcardsByDeck, type FlashcardDeck } from "@/lib/flashcard-data"
import { FlashcardPlayer } from "./flashcard-player"
import styles from "./flashcards.module.css"

type DraftCollection = {
  decks: readonly FlashcardDeck[]
  cardsByDeck: typeof flashcardsByDeck
}

const deckMascots = ["cat", "bear", "rabbit", "owl", "fox", "frog", "bear"] as const
const deckProps = ["cards", "star", "leaf", "cloud", "flower", "cloud", "book"] as const

export function FlashcardsActivity({ collection }: { collection?: DraftCollection }) {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [selected, setSelected] = useState<FlashcardDeck>()
  const deckListHeading = useRef<HTMLHeadingElement>(null)
  const returnToDecks = useRef(false)
  const activity = collection ? traumaResponses : flashcards
  const decks = collection?.decks ?? flashcardDecks
  const cardsByDeck = collection?.cardsByDeck ?? flashcardsByDeck
  const cards = selected ? cardsByDeck[selected.id] : undefined

  useEffect(() => {
    recordOpened(activity.id)
  }, [activity.id, recordOpened])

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
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          {collection && <Button variant="ghost" nativeButton={false} render={<Link href={flashcards.route} />}>Flashcards</Button>}
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
        </div>
      </SectionHeader>
      <p className={styles.intro}>{collection
        ? "Draft for therapist review. Confirm the pairings, wording and clinical suitability before using these cards in sessions."
        : "Demonstration decks use nonclinical sample content."}</p>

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
      ) : (
        <div className={styles.decks}>
          {!collection && showTraumaDraft && (
            <section className={styles.draftCollection} aria-labelledby="client-collections">
              <h2 id="client-collections">Client-supplied collection</h2>
              <div className={styles.deckGrid}>
                <ActivityCard title={traumaResponses.title} category="24 cards" format={traumaResponses.description}
                  tone={traumaResponses.tone} href={traumaResponses.route} status="Draft · therapist review"
                  artwork={<PaletteMascot kind="cat" prop="cards" scene />} />
              </div>
            </section>
          )}
          <h2 ref={deckListHeading} tabIndex={-1}>{collection ? "Choose a deck" : "Demonstration decks"}</h2>
          <ul className={styles.deckGrid}>
            {decks.map((deck, index) => {
              const count = cardsByDeck[deck.id]?.length ?? 0
              const open = deck.status !== "planned" && count > 0
              const status = !open ? "Coming soon" : deck.status === "demo" ? "Demo deck" : deck.status === "draft" ? "Draft" : "Available"

              return (
                <li key={deck.id}>
                  <ActivityCard
                    title={deck.title}
                    category={`${count} ${count === 1 ? "card" : "cards"}`}
                    format={deck.description}
                    tone={deck.tone}
                    artwork={collection
                      ? <PaletteMascot kind={deckMascots[index] ?? "cat"} prop={deckProps[index] ?? "cards"} scene />
                      : <PaletteMascot kind={deck.id === "sky-sketches" ? "owl" : "cat"} prop={deck.id === "sky-sketches" ? "cloud" : "cards"} scene />}
                    status={status}
                    action={open ? { onOpen: () => setSelected(deck), label: `Open deck: ${deck.title}` } : undefined}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

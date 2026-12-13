"use client"

import { PaletteMascot } from "@/components/ui/palette-mascot"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { Button } from "@/components/ui/button"
import { ActivityCard } from "@/components/ui/activity-card"
import { SectionHeader } from "@/components/ui/section-header"
import { flashcards } from "@/lib/activity-catalog"
import { flashcardDecks, flashcardsByDeck, type FlashcardDeck } from "@/lib/flashcard-data"
import { FlashcardPlayer } from "./flashcard-player"
import styles from "./flashcards.module.css"

export function FlashcardsActivity() {
  const { recordOpened } = useActivityState()
  const { sectionRef, sessionView, toggleSessionView } = useSessionView()
  const [selected, setSelected] = useState<FlashcardDeck>()
  const deckListHeading = useRef<HTMLHeadingElement>(null)
  const returnToDecks = useRef(false)
  const cards = selected ? flashcardsByDeck[selected.id] : undefined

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
      <SectionHeader id="flashcards-title" title={flashcards.title} as="h1">
        <div className={styles.headerActions}>
          <Button type="button" variant="outline" aria-pressed={sessionView} onClick={toggleSessionView}>
            {sessionView ? "Exit session view" : "Session view"}
          </Button>
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
        </div>
      </SectionHeader>
      <p className={styles.intro}>Interactive prototype · Demonstration decks use nonclinical sample content.</p>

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
          <h2 ref={deckListHeading} tabIndex={-1}>Choose a deck</h2>
          <ul className={styles.deckGrid}>
            {flashcardDecks.map((deck) => {
              const count = flashcardsByDeck[deck.id]?.length ?? 0
              const open = deck.status !== "planned" && count > 0
              const status = !open ? "Coming soon" : deck.status === "demo" ? "Demo deck" : "Available"

              return (
                <li key={deck.id}>
                  <ActivityCard
                    title={deck.title}
                    category={`${count} ${count === 1 ? "card" : "cards"}`}
                    format={deck.description}
                    tone={deck.tone}
                    artwork={<PaletteMascot kind={deck.id === "sky-sketches" ? "owl" : "cat"} prop={deck.id === "sky-sketches" ? "cloud" : "cards"} scene />}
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

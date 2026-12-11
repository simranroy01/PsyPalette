"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useActivityState } from "@/components/studio/activity-state"
import { useSessionView } from "@/components/studio/use-session-view"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Illustration } from "@/components/ui/illustration"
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
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All activities</Button>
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
                  <Card className={styles.deck}>
                    <Illustration className={styles.cover} tone={deck.tone}>
                      <Image {...deck.cover} alt="" sizes="(max-width: 600px) 128px, 180px" />
                    </Illustration>
                    <CardContent className={styles.deckContent}>
                      <div className={styles.deckMeta}><span>{status}</span><span>{count} {count === 1 ? "card" : "cards"}</span></div>
                      <h3>{deck.title}</h3>
                      <p>{deck.description}</p>
                      {open && (
                        <Button type="button" aria-label={`Open deck: ${deck.title}`} onClick={() => setSelected(deck)}>
                          Open deck
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}

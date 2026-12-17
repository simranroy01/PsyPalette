import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { FlashcardsActivity } from "@/components/flashcards/flashcards-activity"
import { showTraumaDraft, traumaResponses } from "@/lib/activity-catalog"

export const metadata: Metadata = {
  title: "Trauma Responses · Draft | PsyPalette",
  robots: { index: false, follow: false },
}

export default async function TraumaResponsesPage() {
  if (!showTraumaDraft) notFound()
  const { allTraumaResponsesDeckId, traumaDecks, traumaCardsByDeck } = await import("@/lib/trauma-flashcard-data")

  return (
    <FlashcardsActivity key={traumaResponses.id} collection={{
      decks: traumaDecks,
      cardsByDeck: traumaCardsByDeck,
      defaultDeckId: allTraumaResponsesDeckId,
    }} />
  )
}

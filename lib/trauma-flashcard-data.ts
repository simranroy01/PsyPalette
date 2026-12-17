import manifest from "@/content/flashcards/trauma-responses/manifest.json"
import { traumaResponses } from "./activity-catalog"
import type { Flashcard, FlashcardArtwork, FlashcardDeck } from "./flashcard-data"

const responseDecks = [
  { id: "fight", title: "Fight Response", tone: "blush" },
  { id: "flight", title: "Flight Response", tone: "butter" },
  { id: "freeze", title: "Freeze Response", tone: "blue" },
  { id: "fawn", title: "Fawn Response", tone: "sage" },
  { id: "flood", title: "Flood Response", tone: "blue" },
  { id: "flop", title: "Flop Response", tone: "butter" },
] as const

function artwork({ file, width, height }: (typeof manifest)[number]["front"]): FlashcardArtwork {
  return { src: `${traumaResponses.route}/faces/${file}`, width, height }
}

const entries = manifest.map((entry) => ({
  category: entry.category,
  card: {
    id: entry.id,
    front: entry.front.text,
    back: entry.back.text,
    faces: { front: artwork(entry.front), back: artwork(entry.back) },
  } satisfies Flashcard,
}))

export const allTraumaResponsesDeckId = "all-trauma-responses"

export const traumaDecks: readonly FlashcardDeck[] = [
  { id: allTraumaResponsesDeckId, title: "All Trauma Responses", description: "Browse all six response categories.", tone: "sage", status: "draft" },
  ...responseDecks.map((deck) => ({ ...deck, description: "Four flashcards.", status: "draft" as const })),
]

export const traumaCardsByDeck: Readonly<Partial<Record<string, readonly Flashcard[]>>> = {
  [allTraumaResponsesDeckId]: entries.map(({ card }) => card),
  ...Object.fromEntries(responseDecks.map(({ id }) => [
    id, entries.filter(({ category }) => category === id).map(({ card }) => card),
  ])),
}

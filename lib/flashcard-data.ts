import type { IllustrationTone } from "@/components/ui/illustration"

export type FlashcardArtwork = { src: string; width: number; height: number }

export type Flashcard = {
  id: string
  front: string
  back: string
  artwork?: FlashcardArtwork
  faces?: { front: FlashcardArtwork; back: FlashcardArtwork }
}

export type FlashcardDeck = {
  id: string
  title: string
  description: string
  tone: IllustrationTone
  cover?: FlashcardArtwork
  status: "demo" | "available" | "planned" | "draft"
}

const artwork = (name: string): FlashcardArtwork => ({
  src: `/flashcards/${name}.webp`,
  width: 400,
  height: 400,
})

export const flashcardDecks: readonly FlashcardDeck[] = [
  {
    id: "woodland-finds",
    title: "Woodland Finds",
    description: "A small collection of things you might spot on a woodland walk.",
    tone: "sage",
    cover: artwork("woodland"),
    status: "demo",
  },
  {
    id: "sky-sketches",
    title: "Sky Sketches",
    description: "Three illustrated sights from the sky, from daytime clouds to the moon.",
    tone: "blue",
    cover: artwork("sky"),
    status: "demo",
  },
]

// Neutral sample copy for testing the interaction while clinical decks await client approval.
export const flashcardsByDeck: Readonly<Partial<Record<string, readonly Flashcard[]>>> = {
  "woodland-finds": [
    {
      id: "acorn",
      front: "Acorn",
      back: "An acorn is the nut of an oak tree. Its little cap is called a cupule.",
      artwork: artwork("acorn"),
    },
    {
      id: "fern",
      front: "Fern",
      back: "A fern’s leaf is called a frond. On this frond, small leaflets line both sides of the stem.",
      artwork: artwork("fern"),
    },
    {
      id: "pinecone",
      front: "Pine cone",
      back: "The overlapping scales of a pine cone can hold seeds. This one has a short pine sprig beside it.",
      artwork: artwork("pinecone"),
    },
  ],
  "sky-sketches": [
    {
      id: "cloud",
      front: "Cloud",
      back: "A cloud is made of tiny drops of water, tiny ice crystals, or both.",
      artwork: artwork("cloud"),
    },
    {
      id: "rainbow",
      front: "Rainbow",
      back: "A rainbow can appear when sunlight passes through drops of water in the air.",
      artwork: artwork("rainbow"),
    },
    {
      id: "moon",
      front: "Crescent moon",
      back: "A crescent is the curved sliver we see when only a small part of the Moon’s sunlit side is visible from Earth.",
      artwork: artwork("moon"),
    },
  ],
}

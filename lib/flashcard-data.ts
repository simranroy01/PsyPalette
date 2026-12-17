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
  status: "available" | "planned" | "draft"
}

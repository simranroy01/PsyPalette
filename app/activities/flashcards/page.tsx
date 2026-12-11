import type { Metadata } from "next"
import { FlashcardsActivity } from "@/components/flashcards/flashcards-activity"

export const metadata: Metadata = { title: "Flashcards | PsyPalette" }

export default function FlashcardsPage() {
  return <FlashcardsActivity />
}

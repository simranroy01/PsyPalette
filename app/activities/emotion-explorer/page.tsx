import type { Metadata } from "next"
import { EmotionExplorer } from "@/components/emotion-explorer/emotion-explorer"

export const metadata: Metadata = { title: "Emotion Explorer | PsyPalette" }

export default function EmotionExplorerPage() {
  return <EmotionExplorer />
}

import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { emotionWheel } from "@/lib/therapeutic-wheels"
import { showWheelDraft } from "@/lib/therapeutic-wheels/preview"
import type { Metadata } from "next"
import { EmotionExplorer } from "@/components/emotion-explorer/emotion-explorer"

export const metadata: Metadata = { title: "Emotion Explorer | PsyPalette" }

export default function EmotionExplorerPage() {
  return showWheelDraft ? <WheelActivity wheel={emotionWheel} category="General Tools" /> : <EmotionExplorer />
}

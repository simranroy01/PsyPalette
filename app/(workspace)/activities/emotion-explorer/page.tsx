import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { emotionWheel } from "@/lib/therapeutic-wheels"
import type { Metadata } from "next"

export const metadata: Metadata = { title: "Emotion Explorer | PsyPalette" }

export default function EmotionExplorerPage() {
  return <WheelActivity wheel={emotionWheel} category="General Tools" />
}

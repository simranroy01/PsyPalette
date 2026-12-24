import type { Metadata } from "next"
import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { schemaWheel } from "@/lib/therapeutic-wheels"

export const metadata: Metadata = { title: "Schema Modes Wheel | PsyPalette" }

export default function WheelPage() {
  return <WheelActivity wheel={schemaWheel} category="Schema Therapy" />
}

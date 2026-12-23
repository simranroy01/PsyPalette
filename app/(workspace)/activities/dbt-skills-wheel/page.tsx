import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { dbtWheel } from "@/lib/therapeutic-wheels"
import { showWheelDraft } from "@/lib/therapeutic-wheels/preview"

export const metadata: Metadata = { title: "DBT Skills Wheel | PsyPalette" }

export default function WheelPage() {
  if (!showWheelDraft) notFound()
  return <WheelActivity wheel={dbtWheel} category="DBT" />
}

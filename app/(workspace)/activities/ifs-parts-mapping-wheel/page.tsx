import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { ifsWheel } from "@/lib/therapeutic-wheels"
import { showWheelDraft } from "@/lib/therapeutic-wheels/preview"

export const metadata: Metadata = { title: "IFS Parts Mapping Wheel | PsyPalette" }

export default function WheelPage() {
  if (!showWheelDraft) notFound()
  return <WheelActivity wheel={ifsWheel} category="IFS" />
}

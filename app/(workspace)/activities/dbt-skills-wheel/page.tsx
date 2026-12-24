import type { Metadata } from "next"
import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { dbtWheel } from "@/lib/therapeutic-wheels"

export const metadata: Metadata = { title: "DBT Skills Wheel | PsyPalette" }

export default function WheelPage() {
  return <WheelActivity wheel={dbtWheel} category="DBT" />
}

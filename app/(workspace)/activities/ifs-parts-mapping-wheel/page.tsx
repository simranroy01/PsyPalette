import type { Metadata } from "next"
import { WheelActivity } from "@/components/therapeutic-wheels/wheel-activity"
import { ifsWheel } from "@/lib/therapeutic-wheels"

export const metadata: Metadata = { title: "IFS Parts Mapping Wheel | PsyPalette" }

export default function WheelPage() {
  return <WheelActivity wheel={ifsWheel} category="IFS" />
}

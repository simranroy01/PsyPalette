import type { Metadata } from "next"
import { FingerTrap } from "@/components/act-metaphors/finger-trap/finger-trap"
import { fingerTrapContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${fingerTrapContent.title} | PsyPalette` }

export default function ChineseFingerTrapPage() {
  return <FingerTrap />
}

import type { Metadata } from "next"
import { TugOfWar } from "@/components/act-metaphors/tug-of-war"
import { tugContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${tugContent.title} | PsyPalette` }

export default function TugOfWarPage() {
  return <TugOfWar />
}

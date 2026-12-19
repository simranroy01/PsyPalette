import type { Metadata } from "next"
import { Quicksand } from "@/components/act-metaphors/quicksand/quicksand"
import { quicksandContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${quicksandContent.title} | PsyPalette` }

export default function QuicksandPage() {
  return <Quicksand />
}

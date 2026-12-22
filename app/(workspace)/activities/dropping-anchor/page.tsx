import type { Metadata } from "next"
import { DroppingAnchor } from "@/components/act-metaphors/anchor/dropping-anchor"
import { anchorContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${anchorContent.title} | PsyPalette` }

export default function DroppingAnchorPage() {
  return <DroppingAnchor />
}

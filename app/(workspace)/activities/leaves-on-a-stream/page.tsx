import type { Metadata } from "next"
import { LeavesOnAStream } from "@/components/act-metaphors/leaves-on-a-stream"
import { leavesContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${leavesContent.title} | PsyPalette` }

export default function LeavesPage() {
  return <LeavesOnAStream />
}

import type { Metadata } from "next"
import { PassengersOnTheBus } from "@/components/act-metaphors/bus/passengers-on-the-bus"
import { busContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${busContent.title} | PsyPalette` }

export default function PassengersPage() {
  return <PassengersOnTheBus />
}

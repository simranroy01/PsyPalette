import type { Metadata } from "next"
import { UnwelcomeGuest } from "@/components/act-metaphors/unwelcome-guest/unwelcome-guest"
import { unwelcomeGuestContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${unwelcomeGuestContent.title} | PsyPalette` }

export default function UnwelcomeGuestPage() {
  return <UnwelcomeGuest />
}

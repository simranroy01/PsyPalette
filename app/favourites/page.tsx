import type { Metadata } from "next"
import { ActivityCollection } from "@/components/studio/activity-collection"

export const metadata: Metadata = { title: "Favourites | PsyPalette" }

export default function FavouritesPage() {
  return <ActivityCollection kind="favourites" />
}

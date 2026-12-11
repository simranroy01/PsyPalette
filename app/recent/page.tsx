import type { Metadata } from "next"
import { ActivityCollection } from "@/components/studio/activity-collection"

export const metadata: Metadata = { title: "Recently Used | PsyPalette" }

export default function RecentPage() {
  return <ActivityCollection kind="recent" />
}

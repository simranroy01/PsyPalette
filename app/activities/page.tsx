import type { Metadata } from "next"
import { ActivityLibrary } from "@/components/studio/activity-library"

export const metadata: Metadata = { title: "All Activities | PsyPalette" }

export default function ActivitiesPage() {
  return <ActivityLibrary />
}

import { Suspense } from "react"
import type { Metadata } from "next"
import { ActivityLibrary } from "@/components/studio/activity-library"

export const metadata: Metadata = { title: "All Activities | PsyPalette" }

export default function ActivitiesPage() {
  return <Suspense fallback={<h1 className="library-loading">Activity library</h1>}><ActivityLibrary /></Suspense>
}

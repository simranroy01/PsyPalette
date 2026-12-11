"use client"

import Link from "next/link"
import { SectionHeader } from "@/components/ui/section-header"
import { Button } from "@/components/ui/button"
import { getActivity } from "@/lib/activity-catalog"
import { ActivityGrid } from "./activity-grid"
import { ActivityEmptyState } from "./activity-empty-state"
import { useActivityState } from "./activity-state"
import styles from "@/app/studio.module.css"

const collections = {
  favourites: {
    title: "Favourites",
    emptyTitle: "No favourites yet",
    description: "Use the heart on an activity card to save it here.",
  },
  recent: {
    title: "Recently Used",
    emptyTitle: "No recent activities yet",
    description: "Activities you open will appear here during this visit.",
  },
} as const

export function ActivityCollection({ kind, preview = false }: { kind: keyof typeof collections; preview?: boolean }) {
  const { favourites, favouritesReady, recent } = useActivityState()
  const ids = kind === "favourites" ? favourites : recent
  const visible = (preview ? ids.slice(0, 2) : ids).map(getActivity).filter((activity) => activity !== undefined)
  const collection = collections[kind]
  const headingId = preview ? `studio-${kind}-heading` : `${kind}-heading`

  if (preview && kind === "favourites" && visible.length === 0) return null

  return (
    <section className={preview ? styles.library : undefined} aria-labelledby={headingId}>
      <SectionHeader id={headingId} title={collection.title} as={preview ? "h2" : "h1"}>
        {preview && visible.length > 0 && (
          <Button
            variant="ghost"
            nativeButton={false}
            render={<Link href={`/${kind}`} />}
            aria-label={kind === "favourites" ? "View all favourites" : "View all recent activities"}
          >
            View all
          </Button>
        )}
      </SectionHeader>
      <div className={styles.collectionBody}>
        {visible.length > 0 ? (
          <ActivityGrid activities={visible} preview={preview} />
        ) : kind === "favourites" && !favouritesReady ? (
          <p role="status">Loading favourites…</p>
        ) : (
          <ActivityEmptyState title={collection.emptyTitle} description={collection.description}>
            <Button variant="outline" nativeButton={false} render={<Link href="/activities" />}>
              Browse activities
            </Button>
          </ActivityEmptyState>
        )}
      </div>
    </section>
  )
}

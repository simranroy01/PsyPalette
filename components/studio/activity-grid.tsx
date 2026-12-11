"use client"

import Image from "next/image"
import { FavouriteIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityCard } from "@/components/ui/activity-card"
import { Button } from "@/components/ui/button"
import type { Activity } from "@/lib/activity-catalog"
import { useActivityState } from "./activity-state"
import styles from "@/app/studio.module.css"

export function ActivityGrid({ activities }: { activities: readonly Activity[] }) {
  const { favourites, toggleFavourite, favouritesReady } = useActivityState()

  return (
    <ul className={styles.activityGrid}>
      {activities.map((activity) => {
        const saved = favourites.includes(activity.id)
        return (
          <li key={activity.id}>
            <ActivityCard
              title={activity.title}
              category={activity.category}
              format={activity.format}
              tone={activity.tone}
              href={activity.route ?? undefined}
              status={activity.route ? (activity.demonstration ? "Playable demo" : "Available") : (activity.demonstration ? "Layout demo" : "Coming soon")}
              artwork={<Image {...activity.image} alt="" sizes="200px" />}
              favourite={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="favourite-toggle"
                  aria-label={`Favourite ${activity.title}`}
                  aria-pressed={saved}
                  disabled={!favouritesReady}
                  onClick={() => toggleFavourite(activity.id)}
                >
                  <HugeiconsIcon icon={FavouriteIcon} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
                </Button>
              }
            />
          </li>
        )
      })}
    </ul>
  )
}

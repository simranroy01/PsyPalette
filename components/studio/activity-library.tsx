"use client"

import { useState } from "react"
import Image from "next/image"
import { ActivityCard } from "@/components/ui/activity-card"
import { Button } from "@/components/ui/button"
import { CategoryPill } from "@/components/ui/category-pill"
import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { activities, categories } from "@/lib/activity-catalog"
import styles from "@/app/studio.module.css"

type Filter = "All" | (typeof categories)[number]
const filters: readonly Filter[] = ["All", ...categories]

export function ActivityLibrary() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Filter>("All")
  const search = query.trim().toLowerCase()
  const results = activities.filter((activity) => {
    const matchesCategory = category === "All" || activity.category === category
    const metadata = [activity.title, activity.category, activity.format].join(" ").toLowerCase()
    return matchesCategory && metadata.includes(search)
  })

  return (
    <section className={styles.library} id="activity-library" aria-labelledby="library-heading" tabIndex={-1}>
      <SectionHeader id="library-heading" title="Activity library">
        <SearchInput
          id="activity-search"
          label="Search activities"
          placeholder="Search activities"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </SectionHeader>

      <div className={styles.filters} role="group" aria-label="Filter by category">
        {filters.map((filter) => (
          <CategoryPill key={filter} selected={category === filter} onClick={() => setCategory(filter)}>
            {filter}
          </CategoryPill>
        ))}
      </div>

      <p className={styles.resultCount} role="status">
        {results.length === 1 ? "1 activity" : `${results.length} activities`}
      </p>
      {results.length > 0 ? (
        <ul className={styles.activityGrid}>
          {results.map(({ id, image, ...activity }) => (
            <li key={id}>
              <ActivityCard
                {...activity}
                artwork={<Image src={image.src} alt="" width={image.width} height={image.height} sizes="180px" />}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.emptyState}>
          <h3>No matching activities</h3>
          <Button variant="outline" onClick={() => {
            setQuery("")
            setCategory("All")
            document.getElementById("activity-search")?.focus()
          }}>
            Clear filters
          </Button>
        </div>
      )}
    </section>
  )
}

"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CategoryPill } from "@/components/ui/category-pill"
import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { activities, categories, type ActivityCategory } from "@/lib/activity-catalog"
import { ActivityEmptyState } from "./activity-empty-state"
import { ActivityGrid } from "./activity-grid"
import styles from "@/app/studio.module.css"

type Filter = "All" | ActivityCategory
const filters: readonly Filter[] = ["All", ...categories]

export function ActivityLibrary() {
  const params = useSearchParams()
  const query = params.get("q") ?? ""
  const requested = categories.find((category) => category === params.get("category"))
  const category = requested ?? "All"

  return <LibraryResults key={JSON.stringify([query, category])} initialQuery={query} initialCategory={category} />
}

function LibraryResults({ initialQuery, initialCategory }: { initialQuery: string; initialCategory: Filter }) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState(initialCategory)
  const search = query.trim().toLowerCase()
  const categoryActivities = activities.filter((activity) => category === "All" || activity.category === category)
  const results = categoryActivities.filter((activity) =>
    [activity.title, activity.category, activity.format].join(" ").toLowerCase().includes(search),
  )
  const emptyCategory = category !== "All" && categoryActivities.length === 0

  function clearFilters() {
    setQuery("")
    setCategory("All")
    document.getElementById("activity-search")?.focus()
  }

  return (
    <section aria-labelledby="library-heading">
      <SectionHeader id="library-heading" title="Activity library" as="h1">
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

      <div className={styles.resultBar}>
        <p className={styles.resultCount} role="status">
          {results.length === 1 ? "1 activity" : `${results.length} activities`}
        </p>
        {(query || category !== "All") && (
          <Button type="button" variant="ghost" onClick={clearFilters}>Clear filters</Button>
        )}
      </div>
      {results.length > 0 ? (
        <ActivityGrid activities={results} />
      ) : (
        <ActivityEmptyState
          title={emptyCategory ? `No ${category} activities yet` : "No matching activities"}
          description={emptyCategory
            ? "Activities for this category haven’t been added yet."
            : "Try a different search or clear your filters to see more activities."}
        />
      )}
    </section>
  )
}

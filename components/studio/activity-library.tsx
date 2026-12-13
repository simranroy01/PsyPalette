"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CategoryPill } from "@/components/ui/category-pill"
import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { activities, matchesResource } from "@/lib/activity-catalog"
import { approaches, resourceTypes } from "@/lib/resource-library"
import { ActivityEmptyState } from "./activity-empty-state"
import { ActivityGrid } from "./activity-grid"
import styles from "@/app/studio.module.css"

export function ActivityLibrary() {
  const params = useSearchParams()
  const initialQuery = params.get("q") ?? ""
  const [searchInput, setSearchInput] = useState({ initialQuery, value: initialQuery })
  if (searchInput.initialQuery !== initialQuery) {
    setSearchInput({ initialQuery, value: initialQuery })
  }
  const query = searchInput.value
  const type = resourceTypes.find(({ id }) => id === params.get("type"))
  const category = approaches.find(({ id }) => id === params.get("category"))
  const search = query.trim().toLowerCase()
  const filtered = activities.filter((activity) =>
    (!type || activity.resourceType === type.id) && (!category || activity.category === category.id),
  )
  const results = filtered.filter((activity) => matchesResource(activity, search))
  const heading = type?.label ?? category?.label ?? "All Resources"
  const emptyFilter = Boolean(!filtered.length && (type || category))

  function setCategory(id?: string) {
    const url = new URL(window.location.href)
    if (id) url.searchParams.set("category", id)
    else url.searchParams.delete("category")
    window.history.replaceState(null, "", url)
  }

  function clearFilters() {
    setSearchInput({ initialQuery, value: "" })
    window.history.replaceState(null, "", "/activities")
    document.getElementById("activity-search")?.focus()
  }

  return (
    <section aria-labelledby="library-heading">
      <SectionHeader id="library-heading" title={heading} as="h1">
        <SearchInput id="activity-search" label="Search resources" placeholder="Search resources"
          value={query} onChange={(event) => setSearchInput({ initialQuery, value: event.target.value })} />
      </SectionHeader>

      <div className={styles.filters} role="group" aria-label="Filter by therapy modality">
        <CategoryPill selected={!category} onClick={() => setCategory()}>All</CategoryPill>
        {approaches.map((approach) => (
          <CategoryPill key={approach.id} selected={category?.id === approach.id} onClick={() => setCategory(approach.id)}>
            {approach.label}
          </CategoryPill>
        ))}
      </div>

      <div className={styles.resultBar}>
        <p className={styles.resultCount} role="status">{results.length} {results.length === 1 ? "resource" : "resources"}</p>
        {(query || category || type) && <Button type="button" variant="ghost" onClick={clearFilters}>Clear filters</Button>}
      </div>
      {results.length > 0 ? <ActivityGrid activities={results} /> : (
        <ActivityEmptyState
          title={emptyFilter ? "No resources here yet" : "No matching resources"}
          description={emptyFilter ? "Resources have yet to be added to this view." : "Try a different search or clear your filters."}
        />
      )}
    </section>
  )
}

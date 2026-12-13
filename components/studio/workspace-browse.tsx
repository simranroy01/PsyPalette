"use client"

import { useState, type ReactNode } from "react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { activities, matchesResource } from "@/lib/activity-catalog"
import { ActivityEmptyState } from "./activity-empty-state"
import { ActivityGrid } from "./activity-grid"
import styles from "@/app/studio.module.css"

export function WorkspaceBrowse({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("")
  const search = query.trim().toLowerCase()
  const results = search ? activities.filter((activity) => matchesResource(activity, search)) : []

  return (
    <>
      <form action="/activities" className={styles.heroSearch}>
        <SearchInput id="studio-search" name="q" label="Search resources" placeholder="Search all resources…" value={query}
          onChange={(event) => setQuery(event.target.value)} />
        <Button type="submit" size="icon" aria-label="Open search in the resource library">
          <HugeiconsIcon icon={ArrowRight01Icon} size={20} aria-hidden="true" />
        </Button>
      </form>
      {search ? (
        <section className={styles.library} aria-labelledby="search-results-heading">
          <SectionHeader id="search-results-heading" title="Search results" />
          <p className={styles.resultCount} role="status">{results.length} {results.length === 1 ? "resource" : "resources"}</p>
          <div className={styles.collectionBody}>
            {results.length ? <ActivityGrid activities={results} /> :
              <ActivityEmptyState title="No matching resources" description="Try a different search." />}
          </div>
        </section>
      ) : children}
    </>
  )
}

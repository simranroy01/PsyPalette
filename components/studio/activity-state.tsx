"use client"

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react"
import { flashcards, getActivity, traumaResponses } from "@/lib/activity-catalog"

const favouritesKey = "psypalette:favourites"
const emptyFavourites = "[]"
const favouritesListeners = new Set<() => void>()
// Keeps favourites usable for this visit if browser storage is blocked or full.
let fallbackFavourites: string | undefined

function readFavourites() {
  try {
    return fallbackFavourites ?? localStorage.getItem(favouritesKey) ?? emptyFavourites
  } catch {
    return fallbackFavourites ?? emptyFavourites
  }
}

function parseFavourites(snapshot: string | null): string[] {
  try {
    const ids: unknown = JSON.parse(snapshot ?? emptyFavourites)
    if (Array.isArray(ids)) {
      const activityIds = ids.map((id: unknown) => id === traumaResponses.id ? flashcards.id : id)
      return [...new Set(activityIds.filter((id): id is string => typeof id === "string" && Boolean(getActivity(id))))]
    }
  } catch {
    // Ignore malformed browser storage.
  }
  return []
}

function subscribeFavourites(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === favouritesKey || event.key === null) {
      listener()
    }
  }

  favouritesListeners.add(listener)
  window.addEventListener("storage", onStorage)
  return () => {
    favouritesListeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function toggleFavourite(id: string) {
  if (!getActivity(id)) return

  const current = parseFavourites(readFavourites())
  const updated = JSON.stringify(current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  try {
    localStorage.setItem(favouritesKey, updated)
    fallbackFavourites = undefined
  } catch {
    fallbackFavourites = updated
  }
  favouritesListeners.forEach((listener) => listener())
}

type ActivityState = {
  favourites: string[]
  favouritesReady: boolean
  toggleFavourite: (id: string) => void
  recent: string[]
  recordOpened: (id: string) => void
}

const ActivityContext = createContext<ActivityState | null>(null)

export function ActivityStateProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(subscribeFavourites, readFavourites, () => null)
  const favourites = useMemo(() => parseFavourites(snapshot), [snapshot])
  const [recent, setRecent] = useState<string[]>([])
  const recordOpened = useCallback((id: string) => {
    if (getActivity(id)?.availability !== "available") return

    setRecent((previous) => previous[0] === id ? previous : [id, ...previous.filter((item) => item !== id)])
  }, [])

  return (
    <ActivityContext.Provider value={{ favourites, favouritesReady: snapshot !== null, toggleFavourite, recent, recordOpened }}>
      {children}
    </ActivityContext.Provider>
  )
}

export function useActivityState() {
  const state = useContext(ActivityContext)
  if (!state) throw new Error("ActivityStateProvider is required.")
  return state
}

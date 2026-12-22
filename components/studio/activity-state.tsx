"use client"

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react"
import { getActivity } from "@/lib/activity-catalog"
import { recordRecent, setFavourite } from "@/lib/supabase/account-actions"
import type { AccountPreferences } from "@/lib/supabase/account-types"
import { useAccount } from "@/components/account/account-session"

type ActivityState = {
  favourites: string[]
  favouritesReady: boolean
  toggleFavourite: (id: string) => void
  recent: string[]
  recordOpened: (id: string) => void
}

const ActivityContext = createContext<ActivityState | null>(null)

export function ActivityStateProvider({ children, initialPreferences }: { children: ReactNode; initialPreferences: AccountPreferences }) {
  const { profile } = useAccount()
  const [favourites, setFavourites] = useState(initialPreferences.favourites)
  const [recent, setRecent] = useState(initialPreferences.recent)
  const [status, setStatus] = useState(initialPreferences.ready ? "" : "Account preferences are temporarily unavailable. You can still explore resources.")
  const pending = useRef(new Set<string>())
  const currentFavourites = useRef(initialPreferences.favourites)
  const recentQueue = useRef<Promise<void>>(Promise.resolve())

  function updateFavourite(id: string, saved: boolean) {
    const updated = saved ? [...new Set([...currentFavourites.current, id])] : currentFavourites.current.filter((item) => item !== id)
    currentFavourites.current = updated
    setFavourites(updated)
  }

  async function toggleFavourite(id: string) {
    if (!initialPreferences.ready || !getActivity(id) || pending.current.has(id)) return
    pending.current.add(id)
    const saved = !currentFavourites.current.includes(id)
    updateFavourite(id, saved)
    try {
      if (!await setFavourite(profile.id, id, saved)) throw new Error("Preference update failed")
      setStatus("")
    } catch {
      updateFavourite(id, !saved)
      setStatus("Your favourite could not be saved. Please try again.")
    } finally {
      pending.current.delete(id)
    }
  }

  const recordOpened = useCallback((id: string) => {
    if (!initialPreferences.ready || getActivity(id)?.availability !== "available") return
    recentQueue.current = recentQueue.current.then(async () => {
      try {
        if (!await recordRecent(profile.id, id)) throw new Error("Recent resource update failed")
        setRecent((previous) => [id, ...previous.filter((item) => item !== id)])
      } catch {
        setStatus("Recently used resources could not be saved. Please try again later.")
      }
    })
  }, [profile.id, initialPreferences.ready])

  return <ActivityContext.Provider value={{ favourites, favouritesReady: initialPreferences.ready, toggleFavourite, recent, recordOpened }}>
    {status && <p className="p-3 text-center" role="status">{status}</p>}
    {children}
  </ActivityContext.Provider>
}

export function useActivityState() {
  const state = useContext(ActivityContext)
  if (!state) throw new Error("ActivityStateProvider is required.")
  return state
}

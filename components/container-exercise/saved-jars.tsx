"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { deleteSavedContainer, listSavedContainers, openSavedContainer, saveContainer } from "@/lib/supabase/container-actions"
import type { SavedContainer } from "@/lib/saved-container-data"
import type { PaperSlip } from "./container-state"
import styles from "./container.module.css"

export function useSavedJars(accountId: string, slips: PaperSlip[], restore: (slips: PaperSlip[]) => void) {
  const [jars, setJars] = useState<SavedContainer[]>([])
  const [active, setActive] = useState<SavedContainer | null>(null)
  const [savedSlips, setSavedSlips] = useState<PaperSlip[] | null>(null)
  const [ready, setReady] = useState(false)
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState("Loading saved jars…")
  const requestRunning = useRef(false)
  const newId = useRef<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void listSavedContainers(accountId).then((result) => {
      if (cancelled) return
      if (result.containers) { setJars(result.containers); setReady(true); setStatus("") }
      else setStatus(result.error ?? "Saved jars could not be loaded.")
    }).catch(() => { if (!cancelled) setStatus("Saved jars could not be loaded.") })
    return () => { cancelled = true }
  }, [accountId])

  const changed = active ? slips !== savedSlips : slips.length > 0

  function updateList(container: SavedContainer) {
    setJars((previous) => [container, ...previous.filter((jar) => jar.id !== container.id)])
  }

  async function save() {
    if (!ready || requestRunning.current || !changed) return
    if (!window.confirm("Save this jar to your account? Its slips will be encrypted and retained until you delete the saved jar. Only save fictional or neutral examples, without personal or patient information.")) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const id = active?.id ?? (newId.current ??= window.crypto.randomUUID())
      const result = await saveContainer(accountId, id, active?.revision ?? null, slips, true)
      if (!result.container) { setStatus(result.error ?? "This jar could not be saved."); return }
      setActive(result.container)
      setSavedSlips(slips)
      updateList(result.container)
      newId.current = null
      setStatus("Your jar is saved. You can revisit it later.")
    } catch { setStatus("This jar could not be saved. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  async function open(jar: SavedContainer, dirty: boolean) {
    if (requestRunning.current) return
    if (dirty && !window.confirm("Open this saved jar and discard the unsaved changes in your current jar?")) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const result = await openSavedContainer(accountId, jar.id)
      if (!result.container || !result.slips) { setStatus(result.error ?? "This jar could not be opened."); return }
      restore(result.slips)
      setSavedSlips(result.slips)
      setActive(result.container)
      updateList(result.container)
      newId.current = null
      setStatus("Saved jar loaded. Open the lid whenever you are ready.")
    } catch { setStatus("This jar could not be opened. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  async function remove(jar: SavedContainer) {
    if (requestRunning.current || !window.confirm("Permanently delete this saved jar from your account? An open copy will remain temporary until you finish or leave.")) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const result = await deleteSavedContainer(accountId, jar.id, jar.revision)
      if (!result.success) { setStatus(result.error ?? "This jar could not be deleted."); return }
      setJars((previous) => previous.filter((item) => item.id !== jar.id))
      if (active?.id === jar.id) { setActive(null); setSavedSlips(null); newId.current = null }
      setStatus("Saved jar deleted.")
    } catch { setStatus("This jar could not be deleted. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  async function refresh() {
    if (requestRunning.current) return
    requestRunning.current = true
    setPending(true)
    try {
      const result = await listSavedContainers(accountId)
      if (!result.containers) { setStatus(result.error ?? "Saved jars could not be loaded."); return }
      setJars(result.containers)
      setReady(true)
      setStatus("Saved jars refreshed.")
    } catch { setStatus("Saved jars could not be loaded.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  const clearCurrent = useCallback(() => {
    setActive(null)
    setSavedSlips(null)
    newId.current = null
  }, [])

  return { jars, active, changed, ready, pending, status, save, open, remove, refresh, clearCurrent }
}

export function SavedJarsPanel({ storage, blocked, dirty }: { storage: ReturnType<typeof useSavedJars>; blocked: boolean; dirty: boolean }) {
  const disabled = blocked || storage.pending
  const formatDate = (value: string) => new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value))
  return <section className={styles.savedJars} aria-labelledby="saved-jars-heading">
    <h3 id="saved-jars-heading">Saved jars</h3>
    <Button variant="outline" disabled={disabled || !storage.ready || !storage.changed} onClick={() => void storage.save()}>{storage.active ? "Save changes" : "Save jar"}</Button>
    {storage.active && <p className={styles.small}>{storage.changed ? "Your current jar has unsaved changes." : "Your current jar is saved."}</p>}
    {storage.ready && storage.jars.length === 0 && <p className={styles.small}>You have no saved jars yet.</p>}
    {storage.jars.length > 0 && <ul className={styles.savedList} aria-label="Saved jars">
      {storage.jars.map((jar) => <li key={jar.id}>
        <div><strong>{formatDate(jar.updatedAt)}</strong><small>{jar.slipCount} {jar.slipCount === 1 ? "slip" : "slips"}{storage.active?.id === jar.id ? " · Current jar" : ""}</small></div>
        <div className={styles.savedActions}>
          <Button variant="outline" size="sm" disabled={disabled} onClick={() => void storage.open(jar, dirty)} aria-label={`Open saved jar from ${formatDate(jar.updatedAt)}`}>Open jar</Button>
          <Button variant="ghost" size="sm" disabled={disabled} onClick={() => void storage.remove(jar)} aria-label={`Delete saved jar from ${formatDate(jar.updatedAt)}`}>Delete</Button>
        </div>
      </li>)}
    </ul>}
    <Button variant="ghost" size="sm" disabled={disabled} onClick={() => void storage.refresh()}>Refresh saved jars</Button>
    <p className={styles.small} role="status">{storage.pending ? "Working with saved jars…" : storage.status}</p>
  </section>
}

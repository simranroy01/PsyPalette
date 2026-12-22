"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { useConfirmation } from "@/components/ui/confirmation-dialog"
import { deleteSavedContainer, getSavedContainer, saveContainer } from "@/lib/supabase/container-actions"
import type { LegacyContainer, SavedContainer } from "@/lib/saved-container-data"
import type { PaperSlip } from "./container-state"
import styles from "./container.module.css"

export function useSavedJar(accountId: string, slips: PaperSlip[], restore: (slips: PaperSlip[]) => void) {
  const { confirm } = useConfirmation()
  const [active, setActive] = useState<SavedContainer | null>(null)
  const [savedSlips, setSavedSlips] = useState<PaperSlip[] | null>(null)
  const [legacy, setLegacy] = useState<LegacyContainer[]>([])
  const [remainingLegacy, setRemainingLegacy] = useState(0)
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState("Checking your saved jar...")
  const requestRunning = useRef(false)
  const newId = useRef<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void getSavedContainer(accountId).then((result) => {
      if (cancelled) return
      if (result.error) { setStatus(result.error); return }
      if (result.container && result.slips) {
        restore(result.slips)
        setSavedSlips(result.slips)
        setActive(result.container)
        setLegacy(result.legacy ?? [])
        setRemainingLegacy(result.remainingLegacy ?? 0)
        setStatus("Your saved jar is ready. Open the lid whenever you're ready.")
      } else setStatus("")
      setReady(true)
    }).catch(() => { if (!cancelled) setStatus("Your saved jar could not be loaded.") })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [accountId, restore])

  const changed = active ? slips !== savedSlips : slips.length > 0
  const canSave = changed || legacy.length > 0

  async function save() {
    if (!ready || loading || requestRunning.current || !canSave) return
    if (!await confirm({
      title: "Save your jar?",
      description: "Your saved envelopes are encrypted and remain in your account until you delete them. Save fictional or neutral examples only, without personal or patient information.",
      confirmLabel: "Save jar",
    })) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const id = active?.id ?? (newId.current ??= window.crypto.randomUUID())
      const result = await saveContainer(accountId, id, active?.revision ?? null, slips, true, legacy)
      if (!result.container) { setStatus(result.error ?? "Your jar could not be saved."); return }
      setActive(result.container)
      setSavedSlips(slips)
      setLegacy([])
      newId.current = null
      setStatus("Your jar is saved. You can add more envelopes and save changes whenever you like.")
    } catch { setStatus("Your jar could not be saved. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  async function reload(dirty: boolean) {
    if (loading || requestRunning.current) return
    if (dirty && !await confirm({ title: "Reload your saved jar?", description: "Any unsaved changes to your current jar will be discarded.", confirmLabel: "Reload jar", destructive: true })) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const result = await getSavedContainer(accountId)
      if (result.error) { setStatus(result.error); return }
      if (result.container && result.slips) {
        restore(result.slips)
        setSavedSlips(result.slips)
        setActive(result.container)
        setLegacy(result.legacy ?? [])
        setRemainingLegacy(result.remainingLegacy ?? 0)
        setStatus("Your saved jar is ready. Open the lid whenever you're ready.")
      } else {
        setActive(null)
        setSavedSlips(null)
        setLegacy([])
        setRemainingLegacy(0)
        setStatus("You don't have a saved jar yet.")
      }
      newId.current = null
      setReady(true)
    } catch { setStatus("Your saved jar could not be loaded. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  async function remove() {
    if (!active || legacy.length || remainingLegacy || loading || requestRunning.current) return
    if (!await confirm({ title: "Delete your saved jar?", description: "The saved envelopes will be permanently deleted from your account. The current jar will remain temporary until you finish or leave.", confirmLabel: "Delete saved jar", destructive: true })) return
    requestRunning.current = true
    setPending(true)
    setStatus("")
    try {
      const result = await deleteSavedContainer(accountId, active.id, active.revision)
      if (!result.success) { setStatus(result.error ?? "Your saved jar could not be deleted."); return }
      setActive(null)
      setSavedSlips(null)
      newId.current = null
      setStatus("The saved copy of your jar was deleted.")
    } catch { setStatus("Your saved jar could not be deleted. Please try again.") }
    finally { requestRunning.current = false; setPending(false) }
  }

  const clearCurrent = useCallback(() => {
    setActive(null)
    setSavedSlips(null)
    setLegacy([])
    setRemainingLegacy(0)
    newId.current = null
  }, [])

  return { active, changed, canSave, legacy, remainingLegacy, ready, pending: loading || pending, status, save, reload, remove, clearCurrent }
}

export function SavedJarPanel({ storage, blocked, dirty }: { storage: ReturnType<typeof useSavedJar>; blocked: boolean; dirty: boolean }) {
  const disabled = blocked || storage.pending
  return <section className={styles.savedJars} aria-labelledby="saved-jar-heading">
    <h3 id="saved-jar-heading">Your saved jar</h3>
    {storage.active ? <div className={styles.savedSummary}>
      <strong>{storage.active.slipCount} saved {storage.active.slipCount === 1 ? "envelope" : "envelopes"}</strong>
      <p className={styles.small}>{storage.legacy.length ? "Older envelopes are ready to combine. Save changes to keep them together." : storage.changed ? "Your jar has unsaved changes." : "Your jar is saved."}</p>
      {storage.remainingLegacy > 0 && <p className={styles.small}>{storage.remainingLegacy} older {storage.remainingLegacy === 1 ? "envelope is" : "envelopes are"} preserved separately until there is space in your jar. Save changes and reload when you have room.</p>}
    </div> : storage.ready ? <p className={styles.small}>Add envelopes and save your jar to revisit it later.</p> : null}
    <div className={styles.savedActions}>
      <Button disabled={disabled || !storage.ready || !storage.canSave} onClick={() => void storage.save()}>{storage.active ? "Save changes" : "Save jar"}</Button>
      {(storage.active || !storage.ready) && <Button variant="outline" disabled={disabled} onClick={() => void storage.reload(dirty)}>{storage.active ? "Reload saved jar" : "Check saved jar"}</Button>}
      {storage.active && <Button variant="ghost" disabled={disabled || storage.legacy.length > 0 || storage.remainingLegacy > 0} onClick={() => void storage.remove()}>Delete saved jar</Button>}
    </div>
    <p className={styles.small} role="status">{storage.pending ? "Checking your jar..." : storage.status}</p>
  </section>
}

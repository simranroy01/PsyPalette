"use server"

import { appendSavedSlips, parseSavedSlips, validContainerId, type LegacyContainer, type SavedContainer } from "@/lib/saved-container-data"
import { MAX_SLIPS } from "@/components/container-exercise/container-state"
import { containerEncryptionAvailable, decryptContainer, encryptContainer } from "./container-encryption"
import { verifiedAccount } from "./server"

const metadataColumns = "id,slip_count,revision,created_at,updated_at"
const unavailable = "Your saved jar is temporarily unavailable. You can continue using a temporary jar."
const conflict = "This saved jar has changed or been deleted. Open the latest saved jar before saving again."

type ContainerRow = { id: string; slip_count: number; revision: number; created_at: string; updated_at: string }

function summary(row: ContainerRow): SavedContainer {
  return { id: row.id, slipCount: row.slip_count, revision: row.revision, createdAt: row.created_at, updatedAt: row.updated_at }
}

async function authorizedContainerAccount(accountId: string) {
  const { supabase, user } = await verifiedAccount()
  return user && user.id === accountId ? { supabase, user } : null
}

export async function getSavedContainer(accountId: string) {
  try {
    const account = await authorizedContainerAccount(accountId)
    if (!account) return { error: unavailable }
    const { data, error } = await account.supabase.from("saved_containers").select(`${metadataColumns},encrypted_payload`).eq("user_id", account.user.id).order("updated_at", { ascending: false }).order("id")
    if (error || !data) return { error: unavailable }
    if (data.length === 0) return { container: null, slips: [] as ReturnType<typeof decryptContainer> }
    const [current, ...older] = data
    let slips = decryptContainer(current.encrypted_payload, account.user.id, current.id, current.revision)
    if (slips.length !== current.slip_count) return { error: unavailable }
    const legacy: LegacyContainer[] = []
    let remainingLegacy = 0
    for (const row of older) {
      if (slips.length + row.slip_count > MAX_SLIPS) {
        remainingLegacy += row.slip_count
        continue
      }
      const incoming = decryptContainer(row.encrypted_payload, account.user.id, row.id, row.revision)
      if (incoming.length !== row.slip_count) return { error: unavailable }
      slips = appendSavedSlips(slips, incoming)
      legacy.push({ id: row.id, revision: row.revision, slipCount: row.slip_count })
    }
    return { container: { ...summary(current), slipCount: slips.length }, slips, legacy, remainingLegacy }
  } catch { return { error: unavailable } }
}

export async function openSavedContainer(accountId: string, id: string) {
  if (!validContainerId(id) || !containerEncryptionAvailable()) return { error: "This saved jar is unavailable." }
  try {
    const account = await authorizedContainerAccount(accountId)
    if (!account) return { error: unavailable }
    const { data, error } = await account.supabase.from("saved_containers").select(`${metadataColumns},encrypted_payload`).eq("user_id", account.user.id).eq("id", id).maybeSingle()
    if (error || !data) return { error: "This saved jar is unavailable." }
    const slips = decryptContainer(data.encrypted_payload, account.user.id, id, data.revision)
    if (slips.length !== data.slip_count) return { error: "This saved jar could not be opened." }
    return { container: summary(data), slips }
  } catch { return { error: "This saved jar could not be opened." } }
}

export async function saveContainer(accountId: string, id: string, revision: number | null, rawSlips: unknown, consent: boolean, legacy: LegacyContainer[] = []) {
  if (!containerEncryptionAvailable()) return { error: unavailable }
  const slips = parseSavedSlips(rawSlips)
  if (!validContainerId(id) || !slips || consent !== true || (revision !== null && (!Number.isInteger(revision) || revision < 1 || revision >= 2147483647))) return { error: "This jar could not be saved." }
  if (!Array.isArray(legacy) || legacy.some((row) => !row || !validContainerId(row.id) || row.id === id || !Number.isInteger(row.revision) || row.revision < 1) || (revision === null && legacy.length)) return { error: "This jar could not be saved." }
  try {
    const account = await authorizedContainerAccount(accountId)
    if (!account) return { error: unavailable }
    const nextRevision = revision === null ? 1 : revision + 1
    const values = { encrypted_payload: encryptContainer(slips, account.user.id, id, nextRevision), slip_count: slips.length }
    const table = account.supabase.from("saved_containers")
    if (revision === null) {
      const existing = await account.supabase.from("saved_containers").select(metadataColumns).eq("user_id", account.user.id).limit(2)
      if (existing.error || !existing.data) return { error: unavailable }
      if (existing.data.length) {
        if (existing.data.length === 1 && existing.data[0].id === id && existing.data[0].revision === 1) {
          const saved = await openSavedContainer(accountId, id)
          if (saved.slips && JSON.stringify(saved.slips) === JSON.stringify(slips)) return { container: saved.container }
        }
        return { error: "A saved jar already exists. Reopen your saved jar before saving changes." }
      }
      const { data, error } = await table.insert({ id, user_id: account.user.id, ...values }).select(metadataColumns).single()
      if (!error && data) return { container: summary(data) }
      if (error?.code === "23505") {
        // A retry may be the result of a committed insert whose response was lost.
        const existing = await openSavedContainer(accountId, id)
        if (existing.slips && existing.container?.revision === 1 && JSON.stringify(existing.slips) === JSON.stringify(slips)) return { container: existing.container }
        return { error: conflict }
      }
      return { error: unavailable }
    }
    if (legacy.length) {
      const { data, error } = await account.supabase.rpc("combine_saved_containers", {
        p_id: id, p_revision: revision, p_source_ids: legacy.map((row) => row.id), p_source_revisions: legacy.map((row) => row.revision),
        p_encrypted_payload: values.encrypted_payload, p_slip_count: values.slip_count,
      }).select(metadataColumns).maybeSingle()
      if (error) return { error: "The older envelopes could not be combined. Your original saved contents are preserved." }
      if (!data) return { error: conflict }
      return { container: summary(data) }
    }
    const { data, error } = await table.update(values).eq("user_id", account.user.id).eq("id", id).eq("revision", revision).select(metadataColumns).maybeSingle()
    if (error) return { error: unavailable }
    if (!data) return { error: conflict }
    return { container: summary(data) }
  } catch { return { error: unavailable } }
}

export async function deleteSavedContainer(accountId: string, id: string, revision: number) {
  if (!validContainerId(id) || !Number.isInteger(revision) || revision < 1) return { error: "This saved jar is unavailable." }
  try {
    const account = await authorizedContainerAccount(accountId)
    if (!account) return { error: unavailable }
    const { data, error } = await account.supabase.from("saved_containers").delete().eq("user_id", account.user.id).eq("id", id).eq("revision", revision).select("id").maybeSingle()
    if (error) return { error: unavailable }
    if (!data) return { error: conflict }
    return { success: true }
  } catch { return { error: unavailable } }
}

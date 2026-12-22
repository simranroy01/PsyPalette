import { paperColours } from "@/lib/container-content"
import { MAX_SLIPS, MAX_TEXT, type PaperSlip } from "@/components/container-exercise/container-state"

export type SavedContainer = {
  id: string
  slipCount: number
  revision: number
  createdAt: string
  updatedAt: string
}

export type LegacyContainer = Pick<SavedContainer, "id" | "revision" | "slipCount">

export function appendSavedSlips(existing: PaperSlip[], incoming: PaperSlip[]): PaperSlip[] {
  const slips = [...existing]
  for (const slip of incoming) {
    const slot = Array.from({ length: MAX_SLIPS }, (_, index) => index).find((index) => !slips.some((item) => item.slot === index))
    const id = Array.from({ length: MAX_SLIPS }, (_, index) => index + 1).find((index) => !slips.some((item) => item.id === index))
    if (slot === undefined || id === undefined) throw new Error("The saved jar is full.")
    slips.push({ ...slip, id, slot })
  }
  return slips
}

export function validContainerId(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

export function parseSavedSlips(value: unknown): PaperSlip[] | null {
  if (!Array.isArray(value) || value.length > MAX_SLIPS) return null
  const slips: PaperSlip[] = []
  const ids = new Set<number>()
  const slots = new Set<number>()
  for (const item of value) {
    if (!item || typeof item !== "object") return null
    const { id, slot, colour, text } = item
    if (!Number.isInteger(id) || id < 1 || id >= 2147483647 || ids.has(id)) return null
    if (!Number.isInteger(slot) || slot < 0 || slot >= MAX_SLIPS || slots.has(slot)) return null
    if (!paperColours.some((paper) => paper.id === colour) || typeof text !== "string" || text.length > MAX_TEXT) return null
    ids.add(id)
    slots.add(slot)
    slips.push({ id, slot, colour, text })
  }
  return slips
}

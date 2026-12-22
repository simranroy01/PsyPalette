import type { PaperColour } from "@/lib/container-content"

export const MAX_SLIPS = 18
export const MAX_TEXT = 1000

export type PaperVisual = { id: number; colour: PaperColour; slot: number }
export type PaperSlip = PaperVisual & { text: string }
export type PaperOperation = { kind: "add" | "retrieve" | "return"; id: number; progress: number }
export type LidOperation = { kind: "open" | "close"; progress: number }
export type ContainerOperation = PaperOperation | LidOperation

export type ContainerState = {
  slips: PaperSlip[]
  draft: string
  colour: PaperColour
  open: boolean
  selectedId: number | null
  operation: ContainerOperation | null
  nextId: number
  paused: boolean
}

export function initialContainer(): ContainerState {
  return { slips: [], draft: "", colour: "pink", open: true, selectedId: null, operation: null, nextId: 1, paused: false }
}

type Action =
  | { type: "draft"; text: string }
  | { type: "colour"; colour: PaperColour }
  | { type: "add" }
  | { type: "retrieve"; id: number }
  | { type: "return" }
  | { type: "remove"; id: number }
  | { type: "lid" }
  | { type: "pause" }
  | { type: "tick"; elapsed: number }
  | { type: "complete" }
  | { type: "clear" }
  | { type: "restore"; slips: PaperSlip[] }

const durations: Record<ContainerOperation["kind"], number> = { add: 2.2, retrieve: 2, return: 2.2, open: 1.45, close: 1.45 }

function completeOperation(state: ContainerState): ContainerState {
  const operation = state.operation
  if (!operation) return state
  if (operation.kind === "retrieve") return { ...state, selectedId: operation.id, operation: null }
  if (operation.kind === "open" || operation.kind === "close") return { ...state, open: operation.kind === "open", operation: null }
  return { ...state, operation: null }
}

export function containerReducer(state: ContainerState, action: Action): ContainerState {
  if (action.type === "clear") return initialContainer()
  if (action.type === "restore") return { ...initialContainer(), slips: action.slips, open: false, nextId: Math.max(0, ...action.slips.map((slip) => slip.id)) + 1 }
  if (action.type === "pause") return { ...state, paused: !state.paused }
  if (action.type === "complete") return completeOperation(state)
  if (action.type === "tick") {
    if (!state.operation || state.paused) return state
    const progress = Math.min(1, state.operation.progress + action.elapsed / durations[state.operation.kind])
    return progress === 1 ? completeOperation(state) : { ...state, operation: { ...state.operation, progress } }
  }

  // A single operation owns the scene at a time, including rapid repeated activation.
  if (state.operation) return state
  if (action.type === "lid" && state.selectedId === null) return { ...state, operation: { kind: state.open ? "close" : "open", progress: 0 } }
  if (!state.open) return state

  if (state.selectedId !== null) {
    if (action.type === "return") return { ...state, operation: { kind: "return", id: state.selectedId, progress: 0 }, selectedId: null }
    if (action.type === "remove" && action.id === state.selectedId) return { ...state, slips: state.slips.filter((slip) => slip.id !== action.id), selectedId: null }
    return state
  }

  if (action.type === "draft") return { ...state, draft: action.text.slice(0, MAX_TEXT) }
  if (action.type === "colour") return { ...state, colour: action.colour }
  if (action.type === "retrieve" && state.slips.some((slip) => slip.id === action.id)) return { ...state, operation: { kind: "retrieve", id: action.id, progress: 0 } }
  if (action.type === "add" && state.slips.length < MAX_SLIPS) {
    const slot = Array.from({ length: MAX_SLIPS }, (_, index) => index).find((index) => !state.slips.some((slip) => slip.slot === index))
    if (slot === undefined) return state
    const slip: PaperSlip = { id: state.nextId, colour: state.colour, slot, text: state.draft.trim() }
    return { ...state, slips: [...state.slips, slip], draft: "", nextId: state.nextId + 1, operation: { kind: "add", id: slip.id, progress: 0 } }
  }
  return state
}

export function paperVisuals(slips: readonly PaperSlip[]): PaperVisual[] {
  return slips.map(({ id, colour, slot }) => ({ id, colour, slot }))
}

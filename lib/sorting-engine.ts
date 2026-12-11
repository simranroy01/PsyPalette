import type { SortingExercise } from "./sorting-data"

type Move = { itemId: string; from: string | null }

export type SortingState = {
  placements: ReadonlyMap<string, string>
  history: readonly Move[]
  selected: string | null
  focusItem: string | null
  finished: boolean
  message: string
}

export type SortingAction =
  | { type: "select"; itemId: string }
  | { type: "place"; itemId: string; destination: string | null }
  | { type: "undo" }
  | { type: "reset" }
  | { type: "finish" }
  | { type: "cancel-drop" }

export function createSortingState(): SortingState {
  return { placements: new Map(), history: [], selected: null, focusItem: null, finished: false, message: "" }
}

export function canFinish(exercise: SortingExercise, placements: SortingState["placements"]): boolean {
  switch (exercise.completion.mode) {
    case "open":
      return placements.size >= exercise.completion.minimumPlaced
    case "all-placed":
      return exercise.items.every(({ id }) => placements.has(id))
    case "associated":
      return exercise.items.every(({ id, associatedZone }) => {
        const destination = placements.get(id)
        return destination !== undefined && (!associatedZone || associatedZone === destination)
      })
  }
}

function withPlacement(placements: SortingState["placements"], itemId: string, destination: string | null) {
  const next = new Map(placements)
  if (destination === null) next.delete(itemId)
  else next.set(itemId, destination)
  return next
}

export function reduceSorting(exercise: SortingExercise, state: SortingState, action: SortingAction): SortingState {
  if (action.type === "reset") return { ...createSortingState(), message: "The collection has been reset." }
  if (state.finished) return state
  if (action.type === "cancel-drop") return { ...state, message: "Drop cancelled. The piece stayed where it was." }

  if (action.type === "finish") {
    return canFinish(exercise, state.placements) ? { ...state, finished: true } : state
  }

  if (action.type === "undo") {
    const last = state.history.at(-1)
    if (!last) return state
    const label = exercise.items.find((item) => item.id === last.itemId)?.label
    return {
      ...state,
      placements: withPlacement(state.placements, last.itemId, last.from),
      history: state.history.slice(0, -1),
      selected: null,
      focusItem: last.itemId,
      message: `Move undone. ${label ?? "The piece"} is back in its previous place.`,
    }
  }

  const item = exercise.items.find(({ id }) => id === action.itemId)
  if (!item) return state
  if (action.type === "select") {
    const selected = state.selected === item.id ? null : item.id
    return { ...state, selected, message: selected ? `${item.label} selected. Choose a destination.` : "Selection cleared." }
  }

  const destination = exercise.zones.find(({ id }) => id === action.destination)
  if (action.destination !== null && !destination) return state

  const from = state.placements.get(item.id) ?? null
  if (from === action.destination) {
    return { ...state, message: `${item.label} is already there.` }
  }

  if (destination?.capacity !== undefined &&
    [...state.placements.values()].filter((zone) => zone === destination.id).length >= destination.capacity) {
    return { ...state, message: `${destination.title} is full. Move a piece out first, or try another destination.` }
  }

  return {
    ...state,
    placements: withPlacement(state.placements, item.id, action.destination),
    history: [...state.history, { itemId: item.id, from }],
    selected: null,
    focusItem: item.id,
    message: destination ? `${item.label} moved to ${destination.title}.` : `${item.label} returned to the collection.`,
  }
}

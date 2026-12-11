import { clampPosition, findOpenPosition } from "./mapping-geometry"
import type { MapExercise, MapGraph, MapPoint, MapTone, NodeTemplate } from "./mapping-model"

export const nodeTitleLimit = 160
export const connectionLabelLimit = 80

export type MapState = {
  graph: MapGraph
  past: readonly MapGraph[]
  future: readonly MapGraph[]
  selected: string | null
  finished: boolean
  message: string
}

export type MapAction =
  | { type: "select"; id: string }
  | { type: "add"; id: string; template: Omit<NodeTemplate, "id"> }
  | { type: "move"; id: string; position: MapPoint }
  | { type: "nudge"; id: string; delta: MapPoint }
  | { type: "edit"; id: string; title: string; tone: MapTone }
  | { type: "remove-node"; id: string }
  | { type: "connect"; id: string; from: string; to: string; label: string }
  | { type: "remove-connection"; id: string }
  | { type: "undo" | "redo" | "reset" | "finish" }

export function createMapState(exercise: MapExercise): MapState {
  return { graph: exercise.initial, past: [], future: [], selected: null, finished: false, message: "" }
}

export function canFinishMap(exercise: MapExercise, graph: MapGraph): boolean {
  return exercise.completion.mode === "open" || (
    graph.nodes.length >= exercise.completion.nodes && graph.connections.length >= exercise.completion.connections
  )
}

function commit(state: MapState, graph: MapGraph, message: string, selected = state.selected): MapState {
  return { ...state, graph, past: [...state.past, state.graph], future: [], message, selected }
}

function retainedSelection(graph: MapGraph, selected: string | null) {
  return graph.nodes.some((node) => node.id === selected) ? selected : null
}

export function reduceMap(exercise: MapExercise, state: MapState, action: MapAction): MapState {
  const { graph } = state
  if (action.type === "reset") return { ...createMapState(exercise), message: "Map returned to its starting layout." }
  if (state.finished) return state

  switch (action.type) {
    case "select": {
      const node = graph.nodes.find(({ id }) => id === action.id)
      return node ? { ...state, selected: node.id, message: `${node.title} selected.` } : state
    }
    case "finish":
      return canFinishMap(exercise, graph) ? { ...state, finished: true } : state
    case "undo": {
      const previous = state.past.at(-1)
      return previous ? {
        ...state, graph: previous, past: state.past.slice(0, -1), future: [graph, ...state.future],
        selected: retainedSelection(previous, state.selected), message: "Change undone.",
      } : state
    }
    case "redo": {
      const next = state.future[0]
      return next ? {
        ...state, graph: next, past: [...state.past, graph], future: state.future.slice(1),
        selected: retainedSelection(next, state.selected), message: "Change restored.",
      } : state
    }
    case "add": {
      if (graph.nodes.some(({ id }) => id === action.id)) return state
      const node = { ...action.template, id: action.id, kind: "added" as const, position: findOpenPosition(graph, exercise.layout) }
      return commit(state, { ...graph, nodes: [...graph.nodes, node] }, `${node.title} added.`, node.id)
    }
    case "move":
    case "nudge": {
      const node = graph.nodes.find(({ id }) => id === action.id)
      if (!node) return state
      const position = clampPosition(action.type === "move" ? action.position : {
        x: node.position.x + action.delta.x, y: node.position.y + action.delta.y,
      }, exercise.layout)
      if (position.x === node.position.x && position.y === node.position.y) {
        return { ...state, selected: node.id, message: `${node.title} stayed in place.` }
      }
      const nodes = graph.nodes.map((entry) => entry.id === node.id ? { ...entry, position } : entry)
      return commit(state, { ...graph, nodes }, `${node.title} moved.`, node.id)
    }
    case "edit": {
      const node = graph.nodes.find(({ id }) => id === action.id)
      if (!node) return state
      const title = action.title.trim().slice(0, nodeTitleLimit)
      if (!title) return { ...state, message: "Enter a node label to save the changes." }
      if (title === node.title && action.tone === node.tone) return state
      const nodes = graph.nodes.map((entry) => entry.id === node.id ? { ...entry, title, tone: action.tone } : entry)
      return commit(state, { ...graph, nodes }, `${title} updated.`)
    }
    case "remove-node": {
      const node = graph.nodes.find(({ id, kind }) => id === action.id && kind === "added")
      if (!node) return state
      const connections = graph.connections.filter(({ from, to }) => from !== node.id && to !== node.id)
      return commit(state, { nodes: graph.nodes.filter(({ id }) => id !== node.id), connections },
        `${node.title} and its connections removed.`, state.selected === node.id ? null : state.selected)
    }
    case "connect": {
      const from = graph.nodes.find(({ id }) => id === action.from)
      const to = graph.nodes.find(({ id }) => id === action.to)
      if (!from || !to || from.id === to.id) return { ...state, message: "Choose two different nodes to connect." }
      if (graph.connections.some((edge) => edge.id === action.id ||
        (edge.from === from.id && edge.to === to.id) || (edge.from === to.id && edge.to === from.id))) {
        return { ...state, message: "These nodes are already connected." }
      }
      const conn = { id: action.id, from: from.id, to: to.id, label: action.label.trim().slice(0, connectionLabelLimit) }
      return commit(state, { ...graph, connections: [...graph.connections, conn] }, `Connected ${from.title} and ${to.title}.`)
    }
    case "remove-connection": {
      const connections = graph.connections.filter(({ id }) => id !== action.id)
      return connections.length === graph.connections.length ? state : commit(state, { ...graph, connections }, "Connection removed.")
    }
  }
}

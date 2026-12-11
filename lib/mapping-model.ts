import type { IllustrationTone } from "@/components/ui/illustration"

export const mapTones = ["sage", "lavender", "blush", "butter", "blue"] as const satisfies readonly IllustrationTone[]
export type MapTone = (typeof mapTones)[number]
export type MapArtwork = { src: string; width: number; height: number }
export type MapPoint = { x: number; y: number }

export type NodeTemplate = {
  id: string
  title: string
  description?: string
  tone: MapTone
  artwork?: MapArtwork
}

export type MapNode = Omit<NodeTemplate, "id"> & {
  id: string
  position: MapPoint
  kind: "central" | "preset" | "added"
}

export type MapConnection = {
  id: string
  from: string
  to: string
  label?: string
}

export type MapGraph = { nodes: readonly MapNode[]; connections: readonly MapConnection[] }

export type MapCompletion = { mode: "open" } | { mode: "minimum"; nodes: number; connections: number }

export type MapExercise = {
  id: string
  title: string
  description: string
  cover: MapArtwork
  tone: MapTone
  layout: { width: number; height: number }
  initial: MapGraph
  collection: readonly NodeTemplate[]
  completion: MapCompletion
}

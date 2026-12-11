"use client"

import { useRef, useState, type PointerEvent } from "react"
import { clampPosition, type MapSize, type MapView } from "@/lib/mapping-geometry"
import type { MapNode, MapPoint } from "@/lib/mapping-model"

type Start = {
  pointerId: number
  origin: MapPoint
  view: MapView
  moved: boolean
}

type Gesture = Start & ({ type: "node"; node: MapNode } | { type: "pan" })
type Preview = { id: string; position: MapPoint }

export function useMapGesture(
  layout: MapSize,
  onSelect: (id: string) => void,
  onMoveNode: (id: string, position: MapPoint) => void,
  onView: (view: MapView) => void,
) {
  const gesture = useRef<Gesture | null>(null)
  const [preview, setPreview] = useState<Preview | null>(null)
  const [panning, setPanning] = useState(false)

  function start(event: PointerEvent<HTMLDivElement>, view: MapView, node?: MapNode) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    const common = { pointerId: event.pointerId, origin: { x: event.clientX, y: event.clientY }, view, moved: false }
    gesture.current = node ? { ...common, type: "node", node } : { ...common, type: "pan" }
  }

  function offset(event: PointerEvent<HTMLDivElement>, start: Start) {
    return { x: event.clientX - start.origin.x, y: event.clientY - start.origin.y }
  }

  function nodePosition(current: Start & { node: MapNode }, delta: MapPoint) {
    return clampPosition({
      x: current.node.position.x + delta.x / current.view.zoom,
      y: current.node.position.y + delta.y / current.view.zoom,
    }, layout)
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return

    const delta = offset(event, current)
    if (!current.moved && Math.hypot(delta.x, delta.y) < 5) return

    current.moved = true
    if (current.type === "node") {
      setPreview({ id: current.node.id, position: nodePosition(current, delta) })
    } else {
      setPanning(true)
      onView({ ...current.view, x: current.view.x + delta.x, y: current.view.y + delta.y })
    }
  }

  function end(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const current = gesture.current
    if (!current || current.pointerId !== event.pointerId) return

    gesture.current = null
    setPreview(null)
    setPanning(false)

    if (current.type === "pan") {
      if (cancelled && current.moved) onView(current.view)
      return
    }
    if (cancelled) return

    const source = event.currentTarget.querySelector<HTMLButtonElement>(`[data-map-node="${CSS.escape(current.node.id)}"]`)
    source?.focus({ preventScroll: true })
    if (current.moved) onMoveNode(current.node.id, nodePosition(current, offset(event, current)))
    else onSelect(current.node.id)
  }

  return { preview, panning, start, move, end }
}

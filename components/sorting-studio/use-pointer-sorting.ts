"use client"

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react"

type Point = { x: number; y: number }
type Gesture = {
  itemId: string
  pointerId: number
  start: Point
  point: Point
  active: boolean
}

type DragPreview = { itemId: string; point: Point; target?: string }

const threshold = 7
const edge = 60

export function usePointerSorting(
  onDrop: (itemId: string, target: string | undefined) => void,
  onSelect: (itemId: string) => void,
) {
  const boardRef = useRef<HTMLDivElement>(null)
  const gesture = useRef<Gesture | null>(null)
  const ignoreClick = useRef<string | null>(null)
  const frame = useRef(0)
  const [drag, setDrag] = useState<DragPreview | null>(null)

  function findTarget({ x, y }: Point) {
    const zone = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-sort-zone]")
    return zone && boardRef.current?.contains(zone) ? zone.dataset.sortZone : undefined
  }

  function showPreview(current: Gesture) {
    const target = findTarget(current.point)
    setDrag({ itemId: current.itemId, point: current.point, target })
  }

  function scrollAtEdge() {
    frame.current = 0
    const current = gesture.current
    if (!current?.active) return

    const { x, y } = current.point
    if (x < 0 || x >= window.innerWidth || y < 0 || y >= window.innerHeight) return
    const bottom = window.innerHeight - edge
    const speed = y < edge ? (y - edge) / 5 : y > bottom ? (y - bottom) / 5 : 0
    if (speed === 0) return

    const before = window.scrollY
    window.scrollBy({ top: speed, behavior: "instant" })
    if (before !== window.scrollY) {
      showPreview(current)
      frame.current = requestAnimationFrame(scrollAtEdge)
    }
  }

  function start(event: PointerEvent<HTMLButtonElement>, itemId: string) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return

    ignoreClick.current = null
    const point = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
    gesture.current = { itemId, pointerId: event.pointerId, start: point, point, active: false }
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const current = gesture.current
    if (!current || event.pointerId !== current.pointerId) return

    const point = { x: event.clientX, y: event.clientY }
    if (!current.active && Math.hypot(point.x - current.start.x, point.y - current.start.y) < threshold) return

    current.active = true
    current.point = point
    showPreview(current)
    if (!frame.current) frame.current = requestAnimationFrame(scrollAtEdge)
  }

  function end(event: PointerEvent<HTMLButtonElement>, cancelled = false) {
    const current = gesture.current
    if (!current || event.pointerId !== current.pointerId) return

    gesture.current = null
    cancelAnimationFrame(frame.current)
    frame.current = 0
    ignoreClick.current = current.itemId

    if (!current.active) {
      const hitItem = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-sort-item]")
      if (!cancelled && hitItem === event.currentTarget) {
        event.currentTarget.focus({ preventScroll: true })
        onSelect(current.itemId)
      }
      return
    }

    setDrag(null)
    onDrop(current.itemId, cancelled ? undefined : findTarget({ x: event.clientX, y: event.clientY }))
  }

  function shouldSelect(event: MouseEvent<HTMLButtonElement>, itemId: string) {
    return event.detail === 0 || ignoreClick.current !== itemId
  }

  useEffect(() => () => {
    gesture.current = null
    cancelAnimationFrame(frame.current)
    frame.current = 0
  }, [])

  return { boardRef, drag, start, move, end, shouldSelect }
}

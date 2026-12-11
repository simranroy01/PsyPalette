"use client"

import Image from "next/image"
import { useEffect, useId, useRef, useState, type PointerEvent } from "react"
import { Button } from "@/components/ui/button"
import {
  connectionCurve, fitGraph, maximumZoom, minimumZoom, nodeHeight, nodeWidth, zoomView, type MapSize, type MapView,
} from "@/lib/mapping-geometry"
import type { MapExercise, MapGraph, MapPoint } from "@/lib/mapping-model"
import { useMapGesture } from "./use-map-gesture"
import styles from "./mapping-studio.module.css"

const initialViewport = { width: 760, height: 454 }
export const movement: Record<string, MapPoint> = {
  ArrowLeft: { x: -24, y: 0 },
  ArrowRight: { x: 24, y: 0 },
  ArrowUp: { x: 0, y: -24 },
  ArrowDown: { x: 0, y: 24 },
}

type MapCanvasProps = {
  exercise: MapExercise
  graph: MapGraph
  selected: string | null
  onSelect: (id: string) => void
  onMove: (id: string, position: MapPoint) => void
  onNudge: (id: string, delta: MapPoint) => void
}

export function MapCanvas({ exercise, graph, selected, onSelect, onMove, onNudge }: MapCanvasProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const helpId = useId()
  const [size, setSize] = useState<MapSize>(initialViewport)
  const [manualView, setManualView] = useState<MapView>()
  const [panMode, setPanMode] = useState(false)
  const view = manualView ?? fitGraph(exercise.initial, exercise.layout, size)
  const { preview, panning, start, move, end } = useMapGesture(exercise.layout, onSelect, onMove, setManualView)

  useEffect(() => {
    const element = viewport.current
    if (!element) return
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = element
      if (width && height) setSize({ width, height })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function pointerStart(event: PointerEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-map-node]")
    const node = graph.nodes.find(({ id }) => id === target?.dataset.mapNode)
    if (node || panMode || event.pointerType === "mouse") start(event, view, node)
  }

  function revealFocusedNode(position: MapPoint) {
    const pad = 8
    const left = view.x + position.x * view.zoom
    const top = view.y + position.y * view.zoom
    const x = Math.min(size.width - pad - nodeWidth * view.zoom, Math.max(pad, left))
    const y = Math.min(size.height - pad - nodeHeight * view.zoom, Math.max(pad, top))
    if (x !== left || y !== top) setManualView({ ...view, x: view.x + x - left, y: view.y + y - top })
  }

  const rendered = graph.nodes.map((node) => preview?.id === node.id ? { ...node, position: preview.position } : node)
  const positions = new Map(rendered.map(({ id, position }) => [id, position]))

  return (
    <section className={styles.canvasPanel} aria-label="Map canvas">
      <div className={styles.viewportControls} aria-label="Viewport controls" role="group">
        <Button type="button" variant="outline" disabled={view.zoom <= minimumZoom} onClick={() => setManualView(zoomView(view, size, 0.8))}>Zoom out</Button>
        <span aria-live="polite">{Math.round(view.zoom * 100)}%</span>
        <Button type="button" variant="outline" disabled={view.zoom >= maximumZoom} onClick={() => setManualView(zoomView(view, size, 1.25))}>Zoom in</Button>
        <Button type="button" variant="outline" onClick={() => setManualView(fitGraph(graph, exercise.layout, size))}>Fit map</Button>
        <Button
          type="button"
          variant={panMode ? "secondary" : "outline"}
          aria-pressed={panMode}
          onClick={() => setPanMode((previous) => !previous)}
        >
          Pan canvas
        </Button>
      </div>
      <p id={helpId} className={styles.canvasHelp}>
        {panMode ? "Drag the background or use arrow keys on the canvas to pan." : "Drag to move a node. Turn on pan to move the canvas with touch."}
      </p>
      <div
        className={styles.viewport}
        ref={viewport}
        role="group"
        aria-label="Visual map"
        aria-describedby={helpId}
        tabIndex={panMode ? 0 : -1}
        data-pan={panMode}
        data-panning={panning}
        onPointerDown={pointerStart}
        onPointerMove={move}
        onPointerUp={(event) => end(event)}
        onPointerCancel={(event) => end(event, true)}
        onLostPointerCapture={(event) => end(event, true)}
        onKeyDown={(event) => {
          const delta = movement[event.key]
          if (!panMode || !delta || event.target !== event.currentTarget) return
          event.preventDefault()
          setManualView((previous) => {
            const current = previous ?? view
            return { ...current, x: current.x + delta.x, y: current.y + delta.y }
          })
        }}
      >
        <div className={styles.world} style={{
          width: exercise.layout.width,
          height: exercise.layout.height,
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
        }}>
          <svg className={styles.connections} viewBox={`0 0 ${exercise.layout.width} ${exercise.layout.height}`} aria-hidden="true">
            {graph.connections.map((edge) => {
              const from = positions.get(edge.from)
              const to = positions.get(edge.to)
              if (!from || !to) return null
              const curve = connectionCurve(from, to)
              return (
                <g key={edge.id}>
                  <path d={curve.path} />
                  {edge.label && <text x={curve.label.x} y={curve.label.y} textAnchor="middle">
                    {edge.label.length > 28 ? `${edge.label.slice(0, 27)}…` : edge.label}
                  </text>}
                </g>
              )
            })}
          </svg>
          {rendered.map((node) => (
            <button
              type="button"
              className={styles.node}
              style={{ left: node.position.x, top: node.position.y, width: nodeWidth, height: nodeHeight }}
              key={node.id}
              data-map-node={node.id}
              data-tone={node.tone}
              data-kind={node.kind}
              data-dragging={preview?.id === node.id}
              aria-pressed={selected === node.id}
              onClick={(event) => { if (event.detail === 0) onSelect(node.id) }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) revealFocusedNode(node.position)
              }}
              onKeyDown={(event) => {
                const delta = movement[event.key]
                if (!delta) return
                event.preventDefault()
                onNudge(node.id, delta)
              }}
            >
              {node.artwork && <Image {...node.artwork} alt="" draggable={false} sizes="65px" />}
              <span>{node.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

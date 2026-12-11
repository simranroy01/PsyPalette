import type { MapGraph, MapPoint } from "./mapping-model"

export const nodeWidth = 144
export const nodeHeight = 112
export const minimumZoom = 0.25
export const maximumZoom = 1.8

export type MapSize = { width: number; height: number }
export type MapView = MapPoint & { zoom: number }

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function clampPosition(position: MapPoint, size: MapSize): MapPoint {
  return {
    x: Math.round(clamp(position.x, 0, Math.max(0, size.width - nodeWidth))),
    y: Math.round(clamp(position.y, 0, Math.max(0, size.height - nodeHeight))),
  }
}

export function fitGraph(graph: MapGraph, layout: MapSize, viewport: MapSize): MapView {
  const padding = 22
  const left = graph.nodes.length ? Math.min(...graph.nodes.map(({ position }) => position.x)) : 0
  const top = graph.nodes.length ? Math.min(...graph.nodes.map(({ position }) => position.y)) : 0
  const right = graph.nodes.length ? Math.max(...graph.nodes.map(({ position }) => position.x + nodeWidth)) : layout.width
  const bottom = graph.nodes.length ? Math.max(...graph.nodes.map(({ position }) => position.y + nodeHeight)) : layout.height
  const zoom = Math.min(1.15, Math.max(0.05, Math.min(
    (viewport.width - padding * 2) / (right - left),
    (viewport.height - padding * 2) / (bottom - top),
  )))
  return { x: viewport.width / 2 - (left + right) / 2 * zoom, y: viewport.height / 2 - (top + bottom) / 2 * zoom, zoom }
}

export function zoomView(view: MapView, viewport: MapSize, multiplier: number): MapView {
  const zoom = clamp(view.zoom * multiplier, Math.min(minimumZoom, view.zoom), maximumZoom)
  const ratio = zoom / view.zoom
  return {
    x: viewport.width / 2 + (view.x - viewport.width / 2) * ratio,
    y: viewport.height / 2 + (view.y - viewport.height / 2) * ratio,
    zoom,
  }
}

export function findOpenPosition(graph: MapGraph, layout: MapSize): MapPoint {
  const gap = 16
  for (let y = gap; y + nodeHeight <= layout.height; y += nodeHeight + gap) {
    for (let x = gap; x + nodeWidth <= layout.width; x += nodeWidth + gap) {
      if (graph.nodes.every(({ position }) =>
        Math.abs(position.x - x) >= nodeWidth + gap / 2 || Math.abs(position.y - y) >= nodeHeight + gap / 2,
      )) return { x, y }
    }
  }
  return clampPosition({ x: layout.width / 2 - nodeWidth / 2 + graph.nodes.length % 5 * gap, y: layout.height / 2 - nodeHeight / 2 }, layout)
}

export function connectionCurve(from: MapPoint, to: MapPoint) {
  const start = { x: from.x + nodeWidth / 2, y: from.y + nodeHeight / 2 }
  const end = { x: to.x + nodeWidth / 2, y: to.y + nodeHeight / 2 }
  const dx = end.x - start.x
  const dy = end.y - start.y
  const distance = Math.max(1, Math.hypot(dx, dy))
  const bend = Math.min(48, distance / 4)
  const control = { x: (start.x + end.x) / 2 - dy / distance * bend, y: (start.y + end.y) / 2 + dx / distance * bend }
  return {
    path: `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`,
    label: { x: (start.x + 2 * control.x + end.x) / 4, y: (start.y + 2 * control.y + end.y) / 4 - 8 },
  }
}

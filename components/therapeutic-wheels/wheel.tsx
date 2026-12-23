"use client"

import { useId } from "react"
import { curvePath, layoutWheel, sectorPath, uprightRotation, wheelPoint, wrapWheelText, WHEEL_CENTER, WHEEL_SIZE, type WheelSegment } from "@/lib/therapeutic-wheels/geometry"
import { wheelTrail, type WheelDefinition } from "@/lib/therapeutic-wheels/model"
import styles from "./wheels.module.css"

function SegmentLabel({ segment, curved, prefix, focused }: { segment: WheelSegment; curved: boolean; prefix: string; focused: boolean }) {
  const { node, start, end, inner, outer, depth } = segment
  const middle = (start + end) / 2
  const radius = (inner + outer) / 2
  const length = (end - start) * Math.PI / 180
  const text = node.detail ?? node.label
  const font = depth === 0 ? 26 : node.detail ? 15 : depth === 1 ? 19 : 17
  if (curved) {
    const arcStart = focused ? -165 : start + 3
    const arcEnd = focused ? -15 : end - 3
    const arcLength = (arcEnd - arcStart) * Math.PI / 180 * radius
    const size = Math.min(font, Math.max(10, arcLength / (node.label.length * .59)))
    const pathId = `${prefix}-curve`
    return <><defs><path id={pathId} d={curvePath(radius, arcStart, arcEnd)} /></defs><text fontSize={size} fontWeight="850" textAnchor="middle" dominantBaseline="central"><textPath href={`#${pathId}`} startOffset="50%">{node.label}</textPath></text></>
  }
  const width = outer - inner - 14
  const availableHeight = Math.min(outer - inner > 0 ? 2 * (inner + 12) * Math.sin(Math.min(length, Math.PI) / 2) : 0, 240)
  let size = Math.min(font, Math.max(10, availableHeight / 1.18))
  const wrap = (fontSize: number) => wrapWheelText(text, width, fontSize, Math.max(1, Math.floor((availableHeight - 3) / (fontSize * 1.14))))
  let lines = wrap(size)
  // Prefer complete category and item names, reducing type only when the ring requires it.
  while (!node.detail && size > 10 && lines.some((line) => line.endsWith("…"))) {
    size = Math.max(10, size - 1)
    lines = wrap(size)
  }
  const lineHeight = size * 1.14
  const position = wheelPoint(radius, middle)
  return <text transform={`translate(${position.x} ${position.y}) rotate(${uprightRotation(middle)})`} fontSize={size} fontWeight={depth === 0 ? 850 : node.detail ? 550 : 700} textAnchor="middle" dominantBaseline="central">
    {lines.map((line, index) => <tspan key={index} x="0" y={(index - (lines.length - 1) / 2) * lineHeight}>{line}</tspan>)}
  </text>
}

export function TherapeuticWheel({ wheel, selectedId, focusedRootId, onSelect }: { wheel: WheelDefinition; selectedId: string | null; focusedRootId?: string; onSelect: (id: string) => void }) {
  const prefix = useId()
  const segments = layoutWheel(wheel, focusedRootId)
  const selectedTrail = selectedId ? wheelTrail(wheel.roots, selectedId) : []
  const root = selectedTrail[0]
  const centre = focusedRootId ? wheel.roots.find((node) => node.id === focusedRootId)?.label.split(" ") ?? wheel.centre : wheel.centre
  const innerRadius = wheel.radii[0]
  return <svg className={styles.wheel} viewBox={`0 0 ${WHEEL_SIZE} ${WHEEL_SIZE}`} role="group" aria-label={`${wheel.title}, ${focusedRootId ? "focused category" : "full wheel"}`}>
    {segments.map((segment, index) => {
      const { node } = segment
      const path = sectorPath(segment)
      const selected = selectedId === node.id
      const related = selectedTrail.some((item) => item.id === node.id) || Boolean(selectedId && node.id.startsWith(`${selectedId}/`))
      const muted = Boolean(root && segment.rootId !== root.id)
      const key = `${prefix}-${index}`
      const label = node.detail ? `${node.label}: ${node.detail}` : node.label
      const parent = wheelTrail(wheel.roots, node.id).slice(0, -1).map((item) => item.label).join(" / ")
      return <g key={node.id} role="button" tabIndex={0} aria-label={parent ? `${label} — ${parent}` : label} aria-pressed={selected} data-selected={selected} data-related={related} data-muted={muted} className={styles.segment}
        onClick={() => onSelect(node.id)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect(node.id) } }}>
        <title>{label}</title>
        <path className={styles.segmentShape} d={path} fill={node.colour} />
        <defs><clipPath id={`${key}-clip`}><path d={path} /></clipPath></defs>
        <g clipPath={`url(#${key}-clip)`} className={styles.label} aria-hidden="true" pointerEvents="none"><SegmentLabel segment={segment} curved={segment.depth === 0 && Boolean(wheel.curvedCategories)} prefix={key} focused={Boolean(focusedRootId)} /></g>
      </g>
    })}
    <circle cx={WHEEL_CENTER} cy={WHEEL_CENTER} r={innerRadius - 2} fill="#fffdf7" stroke="#d9d5c7" strokeWidth="2" pointerEvents="none" />
    <text x={WHEEL_CENTER} y={WHEEL_CENTER} textAnchor="middle" dominantBaseline="central" className={styles.centre} fontSize={focusedRootId ? 19 : 23} pointerEvents="none">
      {centre.map((line, index) => <tspan key={index} x={WHEEL_CENTER} dy={index ? 25 : -((centre.length - 1) * 25) / 2}>{line}</tspan>)}
    </text>
  </svg>
}

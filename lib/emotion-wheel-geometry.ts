export const wheelSize = 520
export const wheelCenter = wheelSize / 2

export const wheelRings = [
  { inner: 52, outer: 117 },
  { inner: 123, outer: 185 },
  { inner: 191, outer: 253 },
] as const

export type WheelLevel = 0 | 1 | 2

const fullCircle = Math.PI * 2

function polar(radius: number, angle: number) {
  return {
    x: wheelCenter + radius * Math.cos(angle),
    y: wheelCenter + radius * Math.sin(angle),
  }
}

export function wheelSegment(level: WheelLevel, index: number, count: number) {
  const { inner, outer } = wheelRings[level]
  const sweep = fullCircle / count
  const midpoint = -Math.PI / 2 + (index + (level === 0 ? 0 : 0.5)) * sweep
  const gap = Math.min(0.017, sweep / 8)
  const start = midpoint - sweep / 2 + gap
  const end = midpoint + sweep / 2 - gap
  const largeArc = end - start > Math.PI ? 1 : 0
  const a = polar(outer, start)
  const b = polar(outer, end)
  const c = polar(inner, end)
  const d = polar(inner, start)
  const label = polar((inner + outer) / 2, midpoint)
  // Keep tangent labels upright on both sides of the wheel.
  const tangent = ((midpoint * 180 / Math.PI + 180) % 180) - 90
  const point = (value: { x: number; y: number }) => `${value.x.toFixed(3)} ${value.y.toFixed(3)}`

  return {
    path: `M ${point(a)} A ${outer} ${outer} 0 ${largeArc} 1 ${point(b)} L ${point(c)} A ${inner} ${inner} 0 ${largeArc} 0 ${point(d)} Z`,
    label,
    rotation: level === 0 ? 0 : tangent,
  }
}

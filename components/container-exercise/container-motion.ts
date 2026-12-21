import type { ContainerOperation } from "./container-state"

export type PaperPose = { x: number; y: number; rotation: number; fold: number; crossing: boolean }

const openingX = 384
const staging = { x: 380, y: 255 }

function ease(value: number) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

const mix = (start: number, end: number, progress: number) => start + (end - start) * progress

export function settledPaper(slot: number): PaperPose {
  const row = Math.floor(slot / 3)
  const col = slot % 3
  return { x: 289 + col * 92 + (row % 2 ? 5 : -3), y: 415 - row * 31, rotation: [-11, 6, -4, 9, -8, 12][slot % 6], fold: 1, crossing: true }
}

function dropPose(slot: number, progress: number): PaperPose {
  const target = settledPaper(slot)
  if (progress < .24) return { ...staging, rotation: mix(0, -8, ease(progress / .24)), fold: ease(progress / .24), crossing: false }
  if (progress < .4) {
    const rise = ease((progress - .24) / .16)
    return { x: staging.x, y: mix(staging.y, 82, rise), rotation: mix(-8, -3, rise), fold: 1, crossing: false }
  }
  if (progress < .58) {
    const approach = ease((progress - .4) / .18)
    return { x: mix(staging.x, openingX, approach), y: 82, rotation: -3, fold: 1, crossing: false }
  }
  if (progress < .89) {
    const fall = (progress - .58) / .31
    const y = mix(82, target.y - 8, fall * fall)
    const inside = ease((y - 175) / (target.y - 8 - 175))
    return { x: mix(openingX, target.x, inside), y, rotation: mix(-3, target.rotation + 3, inside), fold: 1, crossing: true }
  }
  const settle = ease((progress - .89) / .11)
  return { ...target, y: mix(target.y - 8, target.y, settle), rotation: mix(target.rotation + 3, target.rotation, settle) }
}

export function movingPaper(slot: number, kind: "add" | "retrieve" | "return", progress: number): PaperPose {
  return dropPose(slot, kind === "retrieve" ? 1 - progress : progress)
}

export function lidPose(open: boolean, operation: ContainerOperation | null) {
  const progress = operation?.kind === "open" ? 1 - operation.progress : operation?.kind === "close" ? operation.progress : open ? 0 : 1
  if (progress < .35) {
    const rise = ease(progress / .35)
    return { x: 638, y: mix(421, 76, rise), rotation: mix(-7, 0, rise) }
  }
  if (progress < .72) return { x: mix(638, openingX, ease((progress - .35) / .37)), y: 76, rotation: 0 }
  return { x: openingX, y: mix(76, 129, ease((progress - .72) / .28)), rotation: 0 }
}

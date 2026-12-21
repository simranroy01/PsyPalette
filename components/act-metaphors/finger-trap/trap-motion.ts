export type TrapChoice = "neutral" | "pull" | "together"

export type TrapFrame = { tension: number; release: number; looseTime: number }

const targetTension = { neutral: 0, pull: 1, together: -1 } as const
const loosePause = .45
const releaseDuration = 1.7

export function staticTrapFrame(choice: TrapChoice): TrapFrame {
  return { tension: targetTension[choice], release: choice === "together" ? 1 : 0, looseTime: 0 }
}

export function advanceTrapFrame(frame: TrapFrame, choice: TrapChoice, elapsed: number): TrapFrame {
  const target = targetTension[choice]

  // Replaying the contrasting response reverses the illustrative release first.
  if (choice !== "together" && frame.release > 0) {
    return { ...frame, release: Math.max(0, frame.release - elapsed / releaseDuration), looseTime: 0 }
  }

  if (frame.tension !== target) {
    const next = frame.tension + (target - frame.tension) * (1 - Math.exp(-elapsed * 6))
    return { ...frame, tension: Math.abs(target - next) < .002 ? target : next, looseTime: 0 }
  }

  if (choice === "together" && frame.release < 1) {
    if (frame.looseTime < loosePause) return { ...frame, looseTime: Math.min(loosePause, frame.looseTime + elapsed) }
    return { ...frame, release: Math.min(1, frame.release + elapsed / releaseDuration) }
  }

  return frame
}

function ease(value: number) {
  const limited = Math.max(0, Math.min(1, value))
  return limited * limited * (3 - 2 * limited)
}

export function trapPose({ tension, release }: Pick<TrapFrame, "tension" | "release">) {
  const length = 128 + tension * 32
  const radius = 16 - tension * (tension < 0 ? 5 : 3)
  // Keep the sleeve aligned until both illustrated fingertips have cleared it.
  const separation = ease(release / .65) * 47
  const settling = ease((release - .65) / .35)
  return { length, radius, end: length / 2, separation, drop: settling * 76, settling }
}

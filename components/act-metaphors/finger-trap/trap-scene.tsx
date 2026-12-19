"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { TrapIllustration } from "./trap-illustration"
import styles from "./finger-trap.module.css"

export type TrapChoice = "neutral" | "pull" | "together"
const targetTension = { neutral: 0, pull: 1, together: -1 } as const

export function TrapScene({ choice = "neutral", active = false, paused = false }: { choice?: TrapChoice; active?: boolean; paused?: boolean }) {
  const current = useRef<number>(targetTension[choice])
  const [tension, setTension] = useState<number>(targetTension[choice])

  useLayoutEffect(() => {
    if (!active) return
    const target = targetTension[choice]
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let last = performance.now()

    function paint(value: number) {
      current.current = value
      setTension(value)
    }

    function draw(now: number) {
      const elapsed = Math.min(.05, Math.max(0, (now - last) / 1000))
      last = now
      const next = current.current + (target - current.current) * (1 - Math.exp(-elapsed * 6))
      if (Math.abs(target - next) < .002) {
        paint(target)
        return
      }
      paint(next)
      request = requestAnimationFrame(draw)
    }

    function sync() {
      cancelAnimationFrame(request)
      if (reducedMotion.matches) paint(target)
      else if (!paused && current.current !== target) {
        last = performance.now()
        request = requestAnimationFrame(draw)
      }
    }

    sync()
    reducedMotion.addEventListener("change", sync)
    return () => {
      cancelAnimationFrame(request)
      reducedMotion.removeEventListener("change", sync)
    }
  }, [choice, active, paused])

  return <div className={styles.scene} data-trap-choice={choice} data-trap-tension={tension}>
    <TrapIllustration tension={tension} />
  </div>
}

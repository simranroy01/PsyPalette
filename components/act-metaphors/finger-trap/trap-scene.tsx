"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { TrapIllustration } from "./trap-illustration"
import { advanceTrapFrame, staticTrapFrame, type TrapChoice, type TrapFrame } from "./trap-motion"
import styles from "./finger-trap.module.css"

export function TrapScene({ choice = "neutral", active = false, paused = false, onReleased }: {
  choice?: TrapChoice; active?: boolean; paused?: boolean; onReleased?: (released: boolean) => void
}) {
  const current = useRef<TrapFrame>(staticTrapFrame(choice))
  const [frame, setFrame] = useState<TrapFrame>(() => staticTrapFrame(choice))

  useLayoutEffect(() => {
    if (!active) return
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let last = performance.now()

    function paint(next: TrapFrame) {
      const wasReleased = current.current.release === 1
      current.current = next
      setFrame(next)
      if (wasReleased !== (next.release === 1)) onReleased?.(next.release === 1)
    }

    function draw(now: number) {
      const elapsed = Math.min(.05, Math.max(0, (now - last) / 1000))
      last = now
      const previous = current.current
      const next = advanceTrapFrame(previous, choice, elapsed)
      if (next === previous) return
      paint(next)
      request = requestAnimationFrame(draw)
    }

    function sync() {
      cancelAnimationFrame(request)
      if (reducedMotion.matches) paint(staticTrapFrame(choice))
      else if (!paused) {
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
  }, [choice, active, paused, onReleased])

  return <div className={styles.scene} data-trap-choice={choice} data-trap-tension={frame.tension} data-trap-release={frame.release}>
    <TrapIllustration tension={frame.tension} release={frame.release} />
  </div>
}

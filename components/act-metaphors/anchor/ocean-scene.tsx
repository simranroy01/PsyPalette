"use client"

import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react"
import { AnchorShape, BoatAndRabbit } from "./anchor-illustration"
import styles from "./anchor.module.css"

export type OceanHandle = { getProgress: () => number }

const tie = { x: 551, y: 189 }

export function OceanScene({ active = false, paused = false, target = 0, initialProgress = 0, ref }: {
  active?: boolean; paused?: boolean; target?: number; initialProgress?: number; ref?: Ref<OceanHandle>
}) {
  const boat = useRef<SVGGElement>(null)
  const rope = useRef<SVGPathElement>(null)
  const anchor = useRef<SVGGElement>(null)
  const phase = useRef({ progress: initialProgress, elapsed: 0 })

  useImperativeHandle(ref, () => ({ getProgress: () => phase.current.progress }), [])

  useLayoutEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    const current = phase.current
    let frame = 0
    let last = performance.now()

    function paint() {
      const { progress, elapsed } = current
      const moving = active && !reducedMotion.matches
      const angle = moving ? Math.sin(elapsed / 1.05) * (3.1 * (1 - progress) + .45) : 0
      const bob = moving ? Math.sin(elapsed / .82) * (4.5 * (1 - progress) + 1.3) : 0
      boat.current?.setAttribute("transform", `translate(0 ${bob}) rotate(${angle} 400 189)`)
      const radians = angle * Math.PI / 180
      const x = 400 + (tie.x - 400) * Math.cos(radians)
      const y = tie.y + (tie.x - 400) * Math.sin(radians) + bob
      const anchorX = 582 + (x - tie.x) * (1 - progress)
      const anchorY = 190 + 111 * progress + (y - tie.y) * (1 - progress)
      anchor.current?.setAttribute("transform", `translate(${anchorX} ${anchorY})`)
      rope.current?.setAttribute("d", `M${x} ${y} Q${x + 21} ${y + (anchorY - y) * .58 + 7} ${anchorX} ${anchorY}`)
    }

    function draw(now: number) {
      const delta = Math.max(0, Math.min(.05, (now - last) / 1000))
      last = now
      current.elapsed += delta
      current.progress += (target - current.progress) * (1 - Math.exp(-delta * 3.8))
      if (Math.abs(target - current.progress) < .001) current.progress = target
      paint()
      frame = requestAnimationFrame(draw)
    }

    function syncMotion() {
      cancelAnimationFrame(frame)
      if (reducedMotion.matches) current.progress = target
      paint()
      if (active && !paused && !reducedMotion.matches) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }

    syncMotion()
    reducedMotion.addEventListener("change", syncMotion)
    return () => {
      cancelAnimationFrame(frame)
      reducedMotion.removeEventListener("change", syncMotion)
    }
  }, [active, paused, target])

  return (
    <div className={styles.ocean} data-active={active} data-paused={paused}>
      <svg viewBox="0 0 800 360" role="img" aria-label={target === 0
        ? "A rabbit sits in a wooden boat on the ocean, with the anchor raised beside the boat."
        : "The rabbit sits in the boat with the anchor below the water. Waves remain around the boat."}>
        <rect width="800" height="360" fill="#e6edf0" />
        <circle cx="650" cy="66" r="40" fill="#f7edcf" />
        <g fill="#fffdf7" opacity=".9">
          <path d="M72 63q7-18 28-13 15-21 37-1 23-1 27 14ZM468 44q5-16 23-13 14-15 32 0 19-2 23 13Z" />
        </g>
        <path d="M0 133c88-52 141-32 210 6h590v46H0Z" fill="#d5dfc9" />
        <path d="M0 149q82-15 166 0t166 0 166 0 166 0 136 0V360H0Z" fill="#bcd5de" />
        <g className={styles.waveBack} fill="#cce1e7">
          <path d="M-70 172q62-19 124 0t124 0 124 0 124 0 124 0 124 0 124 0 124 0v70H-70Z" />
        </g>
        <path d="M0 242q107-15 204 4t206-1 196 0 194-3v118H0Z" fill="#aecfd4" />
        <g className={styles.waveFront} fill="#c3dce0" opacity=".85">
          <path d="M-100 251q82-19 164 0t164 0 164 0 164 0 164 0 164 0v88H-100Z" />
        </g>
        <path d="M0 338q140-18 280 0t260-3 260 1v24H0Z" fill="#e7e2cc" opacity=".84" />
        <g fill="none" stroke="#eef7f4" strokeWidth="3" strokeLinecap="round" className={styles.waveLines}>
          <path d="M35 186q22-4 46 0m40 29q29 5 59 0m480-17q26 4 49-1m18 48q21-4 46 0M65 280q30-6 62-1m155 26q33 4 64 0m268-27q32-5 65-1" />
        </g>
        <g ref={boat} data-anchor-boat="">
          <g transform="translate(225 45)"><BoatAndRabbit attentive={target > 0} /></g>
        </g>
        <g className={styles.hullWave} fill="#bcd5de" opacity=".48">
          <path d="M-80 239q72-9 144 0t144 0 144 0 144 0 144 0 144 0 144 0v8H-80Z" />
        </g>
        <path ref={rope} data-anchor-rope="" d="M551 189Q572 194 582 190" fill="none" stroke="#9b876e" strokeWidth="3" strokeLinecap="round" />
        <g ref={anchor} data-anchor-weight="" transform="translate(582 190)"><AnchorShape /></g>
      </svg>
    </div>
  )
}

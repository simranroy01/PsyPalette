"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { IllustratedChessboard } from "./chessboard-illustration"
import { cameraTransform, reflectionTime, revealDuration } from "./chessboard-motion"
import styles from "./chessboard.module.css"

export type ChessStage = "notice" | "reflect" | "reveal" | "steady"
type ChessFrame = { time: number; reveal: number }

export function ChessboardScene({ active = false, paused = false, reveal = false, onStage }: {
  active?: boolean; paused?: boolean; reveal?: boolean; onStage?: (stage: ChessStage) => void
}) {
  const initial = { time: 0, reveal: reveal && !active ? 1 : 0 }
  const current = useRef<ChessFrame>(initial)
  const [frame, setFrame] = useState<ChessFrame>(() => initial)
  const stage = useRef<ChessStage>("notice")

  useLayoutEffect(() => {
    if (!active) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let last = performance.now()

    function publish(next: ChessFrame) {
      current.current = next
      setFrame(next)
      const nextStage = next.reveal === 1 ? "steady" : next.reveal > 0 || reveal ? "reveal" : next.time >= reflectionTime ? "reflect" : "notice"
      if (nextStage !== stage.current) {
        stage.current = nextStage
        onStage?.(nextStage)
      }
    }

    function draw(now: number) {
      const elapsed = (now - last) / 1000
      if (elapsed >= 1 / 30) {
        last = now
        const delta = Math.min(.08, elapsed)
        const state = current.current
        publish({ time: state.time + delta, reveal: reveal ? Math.min(1, state.reveal + delta / revealDuration) : 0 })
      }
      request = requestAnimationFrame(draw)
    }

    function sync() {
      cancelAnimationFrame(request)
      if (reduced.matches) {
        publish({ time: Math.max(reflectionTime, current.current.time), reveal: reveal ? 1 : 0 })
      } else if (!paused) {
        last = performance.now()
        request = requestAnimationFrame(draw)
      }
    }

    sync()
    reduced.addEventListener("change", sync)
    return () => {
      cancelAnimationFrame(request)
      reduced.removeEventListener("change", sync)
    }
  }, [active, reveal, paused, onStage])

  return <div className={styles.scene} data-chess-time={frame.time} data-chess-reveal={frame.reveal}>
    <svg viewBox="0 0 760 500" role="img" aria-label={frame.reveal === 1 ? "A complete cream and sage chessboard holds both light and brown chess pieces, which continue moving gently." : "A close view of light and brown chess pieces on part of a chessboard."}>
      <rect width="760" height="500" fill="#faf3e5" />
      <path d="M0 190Q94 55 221 72Q368 24 547 70Q699 56 760 179V500H0Z" fill="#e7edda" />
      <path d="M0 336q206-59 385 2 197 62 375-4v166H0Z" fill="#dce5cf" opacity=".65" />
      <g data-chess-camera="" transform={cameraTransform(frame.reveal)}>
        <IllustratedChessboard time={frame.time} />
      </g>
    </svg>
  </div>
}

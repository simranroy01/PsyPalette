"use client"

import { useId, useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react"
import { Grass, Stone } from "../illustrations"
import { WoodlandFox } from "./quicksand-illustration"
import { foxPose, startingQuicksand, type QuicksandResponse, type QuicksandSnapshot } from "./quicksand-motion"
import styles from "./quicksand.module.css"

export type QuicksandHandle = { getSnapshot: () => QuicksandSnapshot }

function WoodlandTree({ x, y, size = 1, pale = false }: { x: number; y: number; size?: number; pale?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-7 9q4-33 0-61H8Q5-26 12 9Z" fill="#cfb595" stroke="#a58e76" strokeWidth="2" />
      <path d="M0-36q4-15 18-21M0-21q-6-17-16-20" fill="none" stroke="#a58e76" strokeWidth="2" />
      <path d="M-38-31c-17-12-14-36 3-44-7-21 15-36 32-30 18-15 45-4 46 15 20 7 23 28 11 39 1 24-24 33-44 28-21 9-43 4-48-8Z"
        fill={pale ? "#d7e0c3" : "#bed0a9"} stroke="#9eb08c" strokeWidth="1.8" />
      <path d="M-27-65q10-12 22-10m19 13q12-8 27 0" fill="none" stroke="#e4ebd3" strokeWidth="2.5" />
    </g>
  )
}

export function QuicksandScene({ active = false, paused = false, response = "observe", initial, ref, onReady }: {
  active?: boolean; paused?: boolean; response?: QuicksandResponse; initial?: QuicksandSnapshot; ref?: Ref<QuicksandHandle>; onReady?: () => void
}) {
  const clipId = useId()
  const canvas = useRef<SVGSVGElement>(null)
  const fox = useRef<SVGGElement>(null)
  const sand = useRef<SVGGElement>(null)
  const surface = useRef<SVGPathElement>(null)
  const clip = useRef<SVGRectElement>(null)
  const current = useRef(initial ? { ...initial } : startingQuicksand())

  useImperativeHandle(ref, () => ({ getSnapshot: () => ({ ...current.current }) }), [])

  useLayoutEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    const state = current.current
    const parts = Array.from(canvas.current?.querySelectorAll<SVGGElement>("[data-fox-part]") ?? [])
    const brows = canvas.current?.querySelector<SVGPathElement>("[data-fox-brows]")
    const mouth = canvas.current?.querySelector<SVGPathElement>("[data-fox-mouth]")
    const eyes = canvas.current?.querySelectorAll<SVGEllipseElement>("[data-fox-eyes] ellipse")
    const sweat = canvas.current?.querySelector<SVGGElement>("[data-fox-sweat]")
    let last = performance.now()
    let frame = 0

    function paint() {
      const pose = foxPose(state, (active || Boolean(initial)) && !reducedMotion.matches)
      fox.current?.setAttribute("transform", pose.position)
      for (const part of parts) {
        const name = part.dataset.foxPart as keyof typeof pose.parts
        part.setAttribute("transform", pose.parts[name])
      }
      brows?.setAttribute("d", pose.eyebrows)
      mouth?.setAttribute("d", pose.mouth)
      for (const eye of eyes ?? []) eye.setAttribute("ry", String(pose.eyeHeight))
      sweat?.setAttribute("opacity", String(pose.sweat))
      clip.current?.setAttribute("height", String(480 - 114 * pose.surface))
      surface.current?.setAttribute("opacity", String(pose.surface))
      fox.current?.setAttribute("data-depth", String(state.depth))
      sand.current?.setAttribute("opacity", String(pose.ripples))
      sand.current?.setAttribute("transform", `rotate(${Math.sin(state.elapsed * 2.8) * state.effort * 2.5} 445 359)`)
    }

    function draw(now: number) {
      const delta = Math.max(0, Math.min(.05, (now - last) / 1000))
      last = now
      state.elapsed += delta
      state.walk = Math.min(1, state.walk + delta / 3.4)
      if (state.walk === 1) {
        const wasReady = state.encounter >= 1.5
        state.encounter += delta
        if (!wasReady && state.encounter >= 1.5) onReady?.()
      }
      const instinct = response === "observe" && state.encounter > 0 && state.encounter < 2.2
      const struggling = state.walk === 1 && response === "struggle"
      const target = struggling ? 1 : instinct ? .75 : 0
      state.effort += (target - state.effort) * (1 - Math.exp(-delta * 3))
      if (Math.abs(target - state.effort) < .001) state.effort = target
      const settleTarget = state.walk === 1 && response === "stop" ? 1 : 0
      state.settle += (settleTarget - state.settle) * (1 - Math.exp(-delta * 2.5))
      if (Math.abs(settleTarget - state.settle) < .001) state.settle = settleTarget
      if (struggling || instinct) state.depth = Math.min(struggling ? 48 : 12, state.depth + delta * (struggling ? 8 : 5))
      paint()
      frame = requestAnimationFrame(draw)
    }

    function syncMotion() {
      cancelAnimationFrame(frame)
      if (active && reducedMotion.matches) {
        state.walk = 1
        state.encounter = 2.2
        state.effort = response === "struggle" ? 1 : response === "observe" ? .55 : 0
        state.depth = response === "struggle" ? 48 : Math.max(12, state.depth)
        state.settle = response === "stop" ? 1 : 0
        onReady?.()
      }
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
  }, [active, paused, response, initial, onReady])

  const description = response === "struggle"
    ? "The fox struggles, visibly sinks into the symbolic quicksand and grows tired."
    : response === "stop" ? "The fox reclines and becomes still on the surface. The quicksand remains present."
      : "A little fox walks along a woodland path and is startled by a patch of symbolic quicksand."

  return (
    <div className={styles.scene} data-active={active} data-paused={paused} data-quicksand-response={response}>
      <svg ref={canvas} viewBox="0 0 720 480" role="img" aria-label={description}>
        <defs><clipPath id={clipId}><rect ref={clip} width="720" height="480" /></clipPath></defs>
        <rect width="720" height="480" fill="#f8f0d9" />
        <circle cx="572" cy="72" r="42" fill="#f1db9b" />
        <g fill="#fffdf7" opacity=".9"><path d="M73 73q8-20 31-14 17-23 41-1 24-1 31 15ZM433 38q5-16 23-13 14-15 32 0 19-2 23 13Z" /></g>
        <path d="M0 201C83 95 199 109 276 159c94 47 195-48 277-23 77 16 110 43 167 17v327H0Z" fill="#dce6c9" />
        <path d="M0 238c98-44 198-52 273-22 95 38 151 14 239-17 78-29 143-5 208 6v275H0Z" fill="#cbd9b6" />
        <WoodlandTree x={74} y={232} size={1.3} /><WoodlandTree x={654} y={236} size={1.38} />
        <WoodlandTree x={213} y={201} size={.65} pale /><WoodlandTree x={520} y={193} size={.77} pale />
        <path d="M0 279c108-52 214-29 310 6 103 26 204-10 410-24v219H0Z" fill="#dce5c6" />
        <path d="M313 190c-25 35 38 44 77 61 60 27-76 15-164 53C139 342 58 393-30 412v68h498c-40-40-48-70 21-96 105-38 126-86 37-121-67-27-150-30-169-73Z" fill="#f3e6c7" />
        <path d="M-10 398q89-37 145-61m305 103q-15-17-3-34" fill="none" stroke="#e5d4af" strokeWidth="3" strokeLinecap="round" />
        <path d="M305 352c5-24 52-48 119-51 66-3 128 15 148 43 27 34-21 57-100 65-90 10-174-14-167-57Z" fill="#e5c4a0" stroke="#c4a47f" strokeWidth="2.6" />
        <path d="M321 354c15-22 72-35 113-33 57 2 99 16 119 35" fill="none" stroke="#f2d8b8" strokeWidth="5" strokeLinecap="round" />
        <g fill="none" stroke="#bfa180" strokeWidth="2.1" strokeLinecap="round">
          <path d="M335 367q23-10 43-7m106 4q35 9 53-3M352 388q65 17 119 7m-66-64q36-5 66 2" />
        </g>
        <g ref={sand} data-quicksand-ripples="" fill="none" stroke="#b58f75" strokeWidth="2.6" strokeLinecap="round" opacity="0">
          <path d="M319 353q25-21 71-5t-38 23q-45-3-16-21m145-17q51-13 69 8t-51 20q-21-15 26-19M342 389c43-24 78 21 117 3s67-27 97-9" />
          <path d="M365 371q16 9 38 5m86-3q16-6 35 5m-103 24q27 3 54-4" strokeWidth="1.8" />
        </g>
        <g className={styles.foliage}><Grass x={40} y={307} flower /><Grass x={620} y={307} flower size={1.25} /></g>
        <Grass x={677} y={400} size={1.35} /><Grass x={107} y={444} flower size={1.15} />
        <Grass x={238} y={235} size={.65} /><Grass x={572} y={438} flower size={.9} />
        <Stone x={40} y={431} size={.8} /><Stone x={650} y={432} size={1.2} /><Stone x={672} y={439} size={.6} />
        <g fill="#fdf8e8"><circle cx="171" cy="267" r="3" /><circle cx="588" cy="272" r="4" /><circle cx="95" cy="347" r="3" /></g>
        <g clipPath={`url(#${clipId})`}>
          <g ref={fox} data-quicksand-fox="" transform={foxPose(initial ?? startingQuicksand(), false).position}><WoodlandFox snapshot={initial} /></g>
        </g>
        <path ref={surface} d="M373 366q15-4 29 0t29 0t29 0t29 0t29 0" fill="none" stroke="#c4a47f" strokeWidth="2.5" strokeLinecap="round" opacity="0" />
      </svg>
    </div>
  )
}

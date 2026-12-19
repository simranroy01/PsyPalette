"use client"

import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react"
import { AnchorBird, AnchorShape, BoatAndRabbit } from "./anchor-illustration"
import { birdFlightDuration, birdFlightPose, depths, movePose, poses, rabbitTransforms, startingSnapshot, type AnchorStage, type OceanSnapshot } from "./anchor-motion"
import styles from "./anchor.module.css"

export type OceanHandle = { getSnapshot: () => OceanSnapshot }

const scale = 1.16
const origin = { x: 150, y: 89 }
const tie = { x: origin.x + 326 * scale, y: origin.y + 144 * scale }
const pivot = { x: 360, y: tie.y }
const anchorStart = 260
const anchorEnd = 432

export function OceanScene({ active = false, paused = false, stage = "opening", initial, hold = false, ref }: {
  active?: boolean; paused?: boolean; stage?: AnchorStage; initial?: OceanSnapshot; hold?: boolean; ref?: Ref<OceanHandle>
}) {
  const canvas = useRef<SVGSVGElement>(null)
  const boat = useRef<SVGGElement>(null)
  const rope = useRef<SVGPathElement>(null)
  const anchor = useRef<SVGGElement>(null)
  const bird = useRef<SVGGElement>(null)
  const phase = useRef(initial ? { ...initial, pose: { ...initial.pose } } : startingSnapshot("opening"))

  useImperativeHandle(ref, () => ({ getSnapshot: () => ({ ...phase.current, pose: { ...phase.current.pose } }) }), [])

  useLayoutEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    const current = phase.current
    const parts = Array.from(canvas.current?.querySelectorAll<SVGGElement>("[data-rabbit-part]") ?? [])
    const nearWing = bird.current?.querySelector<SVGGElement>('[data-bird-wing="near"]')
    const farWing = bird.current?.querySelector<SVGGElement>('[data-bird-wing="far"]')
    const feet = bird.current?.querySelector<SVGGElement>("[data-bird-feet]")
    const target = hold ? current.progress : depths[stage]
    const targetPose = hold ? { ...current.pose } : poses[stage]
    let frame = 0
    let last = performance.now()

    function paint() {
      const { progress, elapsed, pose, birdTravel } = current
      const moving = active && !reducedMotion.matches
      const angle = moving ? Math.sin(elapsed / 1.05) * (3.4 * (1 - progress) + .35) : 0
      const bob = moving ? Math.sin(elapsed / .82) * (5.5 * (1 - progress) + 1.1) : 0
      const drift = moving ? Math.sin(elapsed / 2.4) * (6 * (1 - progress) + .8) : 0
      boat.current?.setAttribute("transform", `translate(${drift} ${bob}) rotate(${angle} ${pivot.x} ${pivot.y})`)
      const radians = angle * Math.PI / 180
      const x = pivot.x + (tie.x - pivot.x) * Math.cos(radians) + drift
      const y = tie.y + (tie.x - pivot.x) * Math.sin(radians) + bob
      const anchorX = 568 + (x - tie.x) * (1 - progress)
      const anchorY = anchorStart + (anchorEnd - anchorStart) * progress + (y - tie.y) * (1 - progress)
      anchor.current?.setAttribute("transform", `translate(${anchorX} ${anchorY})`)
      rope.current?.setAttribute("d", `M${x} ${y} Q${x + 26} ${y + (anchorY - y) * .56 + 8 * (1 - progress)} ${anchorX} ${anchorY}`)

      const transforms = rabbitTransforms(pose, elapsed, moving, stage === "opening", birdTravel)
      for (const part of parts) {
        const key = part.dataset.rabbitPart as keyof typeof transforms
        part.setAttribute("transform", transforms[key])
      }
      const flight = birdFlightPose(birdTravel)
      bird.current?.setAttribute("transform", `translate(${flight.x} ${flight.y})`)
      bird.current?.setAttribute("opacity", String(pose.bird))
      nearWing?.setAttribute("transform", `rotate(${flight.nearWing})`)
      farWing?.setAttribute("transform", `rotate(${flight.farWing})`)
      feet?.setAttribute("opacity", String(flight.feet))
    }

    function draw(now: number) {
      const delta = Math.max(0, Math.min(.05, (now - last) / 1000))
      last = now
      current.elapsed += delta
      current.progress += (target - current.progress) * (1 - Math.exp(-delta * 2.5))
      if (Math.abs(target - current.progress) < .001) current.progress = target
      movePose(current.pose, targetPose, 1 - Math.exp(-delta * 3.2))
      if (stage === "engage" && !hold) current.birdTravel = Math.min(1, current.birdTravel + delta / birdFlightDuration)
      paint()
      frame = requestAnimationFrame(draw)
    }

    function syncMotion() {
      cancelAnimationFrame(frame)
      if (reducedMotion.matches) {
        current.progress = target
        current.pose = { ...targetPose }
        if (stage === "engage" && !hold) current.birdTravel = 1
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
  }, [active, paused, stage, hold])

  const sceneDescription = {
    opening: "A rabbit sits in a small wooden boat, looking out at the waves with the anchor raised beside it.",
    acknowledge: "The rabbit turns towards the waves while the anchor begins to lower.",
    connect: "The rabbit looks down and settles its paws in its lap as the anchor lowers further.",
    engage: "The rabbit lifts its attention towards the horizon and a small bird. The anchor settles below while waves remain present.",
  }[stage]

  return (
    <div className={styles.ocean} data-active={active} data-paused={paused} data-anchor-stage={stage}>
      <svg ref={canvas} viewBox="0 0 720 500" role="img" aria-label={hold ? "The rabbit and anchor remain at the stage reached when the exercise finished. Waves are still present." : sceneDescription}>
        <rect width="720" height="500" fill="#e6edf0" />
        <circle cx="615" cy="81" r="43" fill="#f7edcf" />
        <g fill="#fffdf7" opacity=".9">
          <path d="M68 77q8-20 31-14 17-23 41-1 24-1 31 15ZM405 44q5-16 23-13 14-15 32 0 19-2 23 13Z" />
          <path d="M574 129q5-12 21-10 13-13 26 0 16 1 19 10Z" opacity=".72" />
        </g>
        <path d="M0 199c67-24 120-80 196-42 33 17 65 30 102 42Zm720-12c-86-54-150-37-228 12h228Z" fill="#d8e1cc" />
        <path d="M0 199c68-31 110-31 163-8 43 19 85 18 129 23H0Zm720-19c-69-17-123-3-181 34h181Z" fill="#c5d6bc" />
        <path d="M0 205h720v295H0Z" fill="#a9cbd2" />
        <path d="M0 211q77-12 150 0t150 0 150 0 150 0 120 0v100H0Z" fill="#bdd7df" />
        <g className={styles.waveBack} fill="#d0e4e8">
          <path d="M-100 238q70-23 140-2t140-3 140 0 140-5 140 0 140-5 140 0v87H-100Z" />
        </g>
        <path d="M0 314c105-32 193 20 278 5s150-35 237-10 134 16 205-1v192H0Z" fill="#b3d2d7" />
        <g className={styles.waveFront} fill="#c1dce0" opacity=".7">
          <path d="M-100 351q90-22 180 0t180 0 180 0 180 0 180 0v96H-100Z" />
        </g>
        <path d="M0 465c134-20 218 11 328 5s194-28 282-9 89 6 110 3v36H0Z" fill="#e5e2ca" />
        <g fill="#c2cbb9" stroke="#a6b1a1" strokeWidth="1.5">
          <path d="M110 472q-4-10 9-12 15-2 18 10-11 5-27 2Z" /><path d="M614 477q-5-8 7-11 13-2 16 9-9 4-23 2Z" />
        </g>
        <g stroke="#8da99c" fill="#adc8b5" strokeWidth="1.8" strokeLinecap="round">
          <path d="M76 476q-10-14-5-29 12 7 8 26 4-20 15-22-1 17-17 25Z" />
          <path d="M662 469q-7-12-6-23 11 4 10 20 5-16 13-18-1 14-17 21Z" />
        </g>
        <g fill="none" stroke="#eff7f3" strokeWidth="3" strokeLinecap="round" className={styles.waveLines}>
          <path d="M23 258q28-6 55 0m38-21q21 3 43 0m410-5q30-4 56 0m43 52q19-4 35 0M48 367q31-6 57-1m150 28q30 3 59-2m302-16q29-5 58-1" />
        </g>
        <g ref={boat} data-anchor-boat="">
          <g transform={`translate(${origin.x} ${origin.y}) scale(${scale})`}><BoatAndRabbit pose={initial?.pose ?? poses.opening} /></g>
        </g>
        <g className={styles.hullWave} fill="#c1dce0" opacity=".52">
          <path d="M-100 315q76-13 152 0t152 0 152 0 152 0 152 0 152 0v12H-100Z" />
        </g>
        <path ref={rope} data-anchor-rope="" d={`M${tie.x} ${tie.y} Q550 265 568 ${anchorStart}`} fill="none" stroke="#9b876e" strokeWidth="3.2" strokeLinecap="round" />
        <g ref={anchor} data-anchor-weight="" transform={`translate(568 ${anchorStart})`}><AnchorShape /></g>
        <g ref={bird} data-anchor-bird="" opacity="0">
          <g transform="scale(.78)"><AnchorBird /></g>
        </g>
      </svg>
    </div>
  )
}

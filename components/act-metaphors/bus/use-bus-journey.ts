import { useEffect, useRef, useState } from "react"
import { busContent } from "@/lib/act-metaphor-data"
import type { BusMode } from "./bus-scene"

export const speechInterval = 4600
const roadSpeed = 84
const acceleration = roadSpeed / .8

export function useBusJourney(active: boolean, mode: BusMode, paused: boolean) {
  const canvas = useRef<SVGSVGElement>(null)
  const clock = useRef({ distance: 0, speed: 0, elapsed: 0, speaker: 0 })
  const [speaker, setSpeaker] = useState(0)

  useEffect(() => {
    if (!active || paused || !canvas.current) return

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)")
    const layers = Array.from(canvas.current.querySelectorAll<SVGGElement>("[data-bus-layer]"))
    const wheels = Array.from(canvas.current.querySelectorAll<SVGGElement>("[data-bus-wheel]"))
    const journey = clock.current
    let frame = 0
    let last = performance.now()

    function draw(now: number) {
      const elapsed = Math.max(0, now - last)
      const delta = Math.min(.1, elapsed / 1000)
      last = now
      journey.elapsed += elapsed
      const nextSpeaker = Math.floor(journey.elapsed / speechInterval) % busContent.passengers.length
      if (nextSpeaker !== journey.speaker) {
        journey.speaker = nextSpeaker
        setSpeaker(nextSpeaker)
      }

      if (reducedMotion.matches) {
        if (journey.distance !== 0) resetMotion()
      } else {
        const target = mode === "driving" ? roadSpeed : 0
        const change = acceleration * delta
        journey.speed = target > journey.speed ? Math.min(target, journey.speed + change) : Math.max(target, journey.speed - change)
        journey.distance += journey.speed * delta
        if (journey.speed > 0) {
          for (const layer of layers) {
            const factor = Number(layer.dataset.busLayer)
            layer.setAttribute("transform", `translate(${-((journey.distance * factor) % 800)} 0)`)
          }
          for (const wheel of wheels) {
            wheel.setAttribute("transform", `rotate(${journey.distance / 25 * 180 / Math.PI % 360})`)
          }
        }
      }
      frame = requestAnimationFrame(draw)
    }

    function resetMotion() {
      journey.speed = 0
      journey.distance = 0
      for (const element of [...layers, ...wheels]) element.removeAttribute("transform")
    }

    if (reducedMotion.matches) resetMotion()
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
    }
  }, [active, mode, paused])

  return { canvas, speaker }
}

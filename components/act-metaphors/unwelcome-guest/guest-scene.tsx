"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { Cupcake, LittleGuest, PartyAnimal, TeaCup } from "./guest-illustration"
import { advanceGuestStory, arrivalTime, initialGuestStory, staticGuestStory, type GuestChoice, type GuestStory } from "./guest-motion"
import styles from "./guest.module.css"

export type PartyStage = "party" | "knock" | "arrival" | "keeping" | "entering" | "returning" | "allowing" | "doorway"

function PartyRoom({ story, moving, choice }: { story: GuestStory; moving: boolean; choice: GuestChoice }) {
  const time = moving ? story.time : 0
  const hostAtParty = story.host.x < 390
  const hostHasCake = hostAtParty && !story.host.walking
  const guestAtCushion = story.guest.y > 410
  const hostStep = moving && story.host.walking ? Math.sin(time * 10) : 0
  const guestStep = moving && story.guest.walking ? Math.sin(time * 9) : 0
  const knock = story.time >= 2.4 && story.time < 3.3
  const blink = (offset: number) => moving && (time + offset) % 6.5 > 6.3
  const wave = (offset: number) => moving ? .5 + .45 * Math.sin(time * 1.45 + offset) : .35
  const hostGaze = hostAtParty ? -1 : moving ? .2 + 1.1 * Math.sin(time * 1.2) : .8
  const hostGesture = hostAtParty ? wave(1) : story.host.walking ? 0 : wave(2) * .4

  return <svg viewBox="0 0 760 490" role="img" aria-label={choice === "allow" && guestAtCushion && hostAtParty
    ? "The cat host rejoins its friends at the party while the little monster sits quietly on a cushion nearby."
    : choice === "keep" && story.time >= arrivalTime ? "The host focuses on the doorway while its friends continue the party."
      : story.time >= arrivalTime ? "A little monster waits peacefully at the entrance while the host looks toward it."
        : "The cat and its animal friends enjoy refreshments in a cozy decorated living room."}>
    <rect width="760" height="490" fill="#faefdf" />
    <path d="M0 273H760V490H0Z" fill="#eadcc7" />
    <path d="M0 267H760v12H0Z" fill="#d9c9b1" />
    <path d="M0 330h760M0 429h760M154 279l-62 211m274-211 8 211m182-211 65 211" stroke="#d8c8b2" strokeWidth="1.5" fill="none" opacity=".65" />
    <g stroke="#bcae96" strokeWidth="2.6" strokeLinejoin="round">
      <rect x="44" y="74" width="183" height="143" rx="15" fill="#f7f1e3" />
      <rect x="54" y="84" width="163" height="123" rx="8" fill="#dbe9e9" />
      <path d="M54 151q40-45 82-10 41-44 81-17v83H54Z" fill="#c4d4ad" stroke="none" />
      <path d="M54 177q46-26 85-4 39-24 78-11v45H54Z" fill="#aebf98" stroke="none" />
      <circle cx="181" cy="111" r="17" fill="#f2deab" stroke="none" />
      <path d="M135 84v123M54 145h163" stroke="#bcae96" strokeWidth="5" />
      <rect x="39" y="207" width="193" height="9" rx="4" fill="#e5d2b8" />
    </g>
    <g transform={`rotate(${moving ? Math.sin(time * 1.2) * .5 : 0} 294 37)`} stroke="#af9f89" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 27Q280 104 556 30" fill="none" />
      {[{x:55,y:38,c:"#e5b7a9"},{x:125,y:53,c:"#d4e0be"},{x:195,y:64,c:"#e9d59c"},{x:265,y:68,c:"#d0dfe5"},{x:335,y:64,c:"#e5b7a9"},{x:405,y:54,c:"#d4e0be"},{x:475,y:42,c:"#e9d59c"}].map(({x,y,c}) => <path key={x} d={`M${x} ${y}l36 4-16 29Z`} fill={c} strokeWidth="1.4" />)}
    </g>
    <g stroke="#b49e89" strokeWidth="2.1" strokeLinecap="round">
      <rect x="307" y="105" width="130" height="78" rx="8" fill="#f6e4c8" />
      <rect x="315" y="113" width="114" height="62" rx="4" fill="#fff9ee" />
      <path d="M327 163q23-37 44-14 21-33 47 14" fill="#cbdab4" stroke="none" />
      <circle cx="393" cy="130" r="9" fill="#efd7a4" stroke="none" />
    </g>
    <g stroke="#9dab87" strokeWidth="2.1" strokeLinecap="round" transform="translate(469 258)">
      <path d="M0 0v-78m0 51q-25-3-28-23 21-3 28 23m0-15q17-26 30-18-4 20-30 18m0-16q-20-10-22-24 18-3 22 24m0-9q5-25 17-30 12 22-17 30" fill="#c4d3ae" />
      <path d="M-23-21h46l-7 36h-32Z" fill="#dfb9a6" stroke="#b18e7b" />
      <rect x="-26" y="-26" width="52" height="10" rx="5" fill="#edd0bd" stroke="#b18e7b" />
    </g>
    <ellipse cx="217" cy="365" rx="197" ry="92" fill="#dce4c9" stroke="#c1cdb0" strokeWidth="2" />
    <ellipse cx="217" cy="365" rx="180" ry="77" fill="none" stroke="#f3f2df" strokeWidth="2" strokeDasharray="5 7" />
    <g stroke="#ab9882" strokeWidth="2.4" strokeLinejoin="round">
      <path d="M58 285v-26q0-35 30-35h236q26 0 26 34v35Z" fill="#d4dfbf" />
      <path d="M62 267q35-9 64 2m135-2q31-10 70 0" fill="none" stroke="#b5c4a2" strokeWidth="3" />
      <rect x="67" y="283" width="274" height="34" rx="14" fill="#c9d6b5" />
    </g>
    <g transform="translate(77 135) scale(.92)"><PartyAnimal animal="bear" gesture={wave(2)} prop="cup" gaze={1} blink={blink(1)} /></g>
    <g transform="translate(200 127) scale(.98)"><PartyAnimal animal="rabbit" gesture={wave(4) * .75} prop="cake" gaze={-1} blink={blink(3)} /></g>
    <g stroke="#b19b85" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M103 327h16l-4 52h-8Zm204 0h16l-4 52h-8Z" fill="#d1b79b" />
      <path d="M91 309q116-43 243 0v19q-116 34-243 0Z" fill="#d7bca0" />
      <ellipse cx="212" cy="308" rx="122" ry="33" fill="#f6e2cd" />
      <ellipse cx="212" cy="306" rx="108" ry="26" fill="#fff1df" stroke="#e6c7ad" strokeWidth="1.7" />
      <ellipse cx="186" cy="300" rx="37" ry="11" fill="#d4dfbd" stroke="#b3c29c" />
      <g transform="translate(165 289) scale(.7)"><Cupcake /></g><g transform="translate(190 284) scale(.8)"><Cupcake color="#efe1ae" /></g><g transform="translate(210 294) scale(.64)"><Cupcake color="#d3dfc4" /></g>
      <g transform="translate(276 301) scale(.72)"><TeaCup /></g>
      <ellipse cx="252" cy="318" rx="17" ry="5" fill="#e7d1bc" stroke="none" />
      {!hostHasCake && <g transform="translate(252 308) scale(.7)"><Cupcake color="#e9b8ad" /></g>}
    </g>
    <g transform="translate(19 240) scale(.9)"><PartyAnimal animal="panda" gaze={1} gesture={wave(5)} blink={blink(4.5)} /></g>
    <g stroke="#b39f89" strokeWidth="2.7" strokeLinejoin="round" strokeLinecap="round">
      <path d="M579 326V102q0-16 16-16h104q16 0 16 16v224Z" fill="#d6bba0" />
      <path d="M589 326V104q0-8 9-8h98q8 0 8 8v222Z" fill="#dae4d0" />
      <path d="M590 247q64-25 113 0v79H590Z" fill="#b9cba6" stroke="none" />
      <path d="M590 290q51-17 113 2v34H590Z" fill="#ede0c4" stroke="none" />
      <path d="M579 327h137l12 9H568Z" fill="#c9b197" />
    </g>
    <ellipse cx="565" cy="418" rx="52" ry="19" fill="#d1dbbd" stroke="#a6b692" strokeWidth="2" />
    <path d="M527 421q35 10 76 0" fill="none" stroke="#b6c5a5" strokeWidth="2" strokeLinecap="round" />
    <g data-guest-monster="" transform={`translate(${story.guest.x - 48} ${story.guest.y - 105 - Math.abs(guestStep) * 2}) scale(.76)`}><LittleGuest step={guestStep} blink={blink(2.3)} /></g>
    <g data-guest-door="" transform={`translate(704 0) scale(${1 - story.door * .92} 1) translate(-704 0)`} stroke="#ad9178" strokeWidth="2.5" strokeLinejoin="round">
      <rect x="589" y="96" width="115" height="230" rx="5" fill="#e5c8ad" />
      <rect x="601" y="109" width="91" height="91" rx="8" fill="#ecd6bd" />
      <rect x="601" y="212" width="91" height="100" rx="8" fill="#e9d1b7" />
      <circle cx="606" cy="211" r="6" fill="#b9a078" />
    </g>
    {knock && <g data-guest-knock="" stroke="#a28c77" strokeWidth="3" fill="none" strokeLinecap="round" opacity={moving ? .5 + .5 * Math.abs(Math.sin(time * 10)) : 1}>
      <path d="m565 130-10-9m8 24h-14m15 13-10 8" />
    </g>}
    <g data-guest-host="" transform={`translate(${story.host.x - 75 * .91} ${story.host.y - 174 * .91 - Math.abs(hostStep) * 3}) scale(.91)`}>
      <PartyAnimal animal="cat" step={hostStep} gesture={hostGesture} gaze={hostGaze} blink={blink(.5)} prop={hostHasCake ? "cake" : undefined} propSide="left" concerned={!hostAtParty} />
    </g>
  </svg>
}

export function GuestScene({ active = false, paused = false, choice = "observe", still, onStage }: {
  active?: boolean; paused?: boolean; choice?: GuestChoice; still?: GuestStory; onStage?: (stage: PartyStage) => void
}) {
  const current = useRef(still ?? initialGuestStory())
  const [frame, setFrame] = useState(() => still ?? initialGuestStory())
  const stage = useRef<PartyStage>("party")

  useLayoutEffect(() => {
    if (!active) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let request = 0
    let last = performance.now()

    function publish(next: GuestStory) {
      current.current = next
      setFrame(next)
      let nextStage: PartyStage = next.time >= arrivalTime ? "arrival" : next.time >= 2.4 ? "knock" : "party"
      if (nextStage === "arrival" && choice === "keep") nextStage = next.host.x > 516 && next.guest.y < 321 ? "keeping" : "doorway"
      if (nextStage === "arrival" && choice === "allow") nextStage = next.guest.y < 419 ? "entering" : next.host.x > 364 ? "returning" : "allowing"
      if (nextStage !== stage.current) {
        stage.current = nextStage
        onStage?.(nextStage)
      }
    }

    function draw(now: number) {
      const delta = (now - last) / 1000
      if (delta >= 1 / 30) {
        last = now
        publish(advanceGuestStory(current.current, choice, Math.min(.08, delta)))
      }
      request = requestAnimationFrame(draw)
    }

    function sync() {
      cancelAnimationFrame(request)
      if (reduced.matches) publish(staticGuestStory(choice))
      else if (!paused) {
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
  }, [active, choice, paused, onStage])

  return <div className={styles.scene} data-guest-choice={choice} data-guest-time={frame.time} data-guest-host-x={frame.host.x} data-guest-monster-y={frame.guest.y}>
    <PartyRoom story={frame} moving={active} choice={choice} />
  </div>
}

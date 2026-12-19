"use client"

import { busContent } from "@/lib/act-metaphor-data"
import { BusVehicle } from "./bus-illustration"
import { Grass } from "../illustrations"
import { useBusJourney } from "./use-bus-journey"
import styles from "./bus.module.css"

export type BusMode = "driving" | "stopped"

function Clouds() {
  return <g fill="#fffdf7" opacity=".9">
    <path d="M85 54q7-18 28-13 15-21 37-1 23-1 27 14ZM475 37q5-16 23-13 14-15 32 0 19-2 23 13Z" />
  </g>
}

function Tree({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M0 3v-40" stroke="#a79377" strokeWidth="5" strokeLinecap="round" />
    <path d="M-24-34c-12-18 2-42 20-41 15-14 35 3 31 19 19 15 2 39-27 36-13 2-24-3-24-14Z" fill="#c1d0b1" stroke="#9cac8e" strokeWidth="1.8" />
    <path d="M-10-40q10-9 11-19" fill="none" stroke="#9cac8e" strokeWidth="1.8" strokeLinecap="round" />
  </g>
}

function Hills() {
  return <>
    <path d="M0 128C92 128 132 66 234 79S398 141 475 115 650 70 800 128V244H0Z" fill="#dce5cc" />
    <path d="M0 179c105 0 155-42 258-29 118 15 191 58 302 13 81-33 159-21 240 16v67H0Z" fill="#cbd9b9" />
  </>
}

function Roadside() {
  return <>
    <Tree x={61} y={191} scale={.92} /><Tree x={718} y={193} scale={1.1} />
    <Tree x={347} y={195} scale={.78} />
    <Grass x={97} y={235} flower size={.8} /><Grass x={388} y={238} size={.7} />
    <Grass x={667} y={232} flower size={.85} />
  </>
}

const speakerPositions = [24, 37, 50]

export function BusScene({ active = false, mode = "driving", paused = false }: {
  active?: boolean; mode?: BusMode; paused?: boolean
}) {
  const { canvas, speaker } = useBusJourney(active, mode, paused)
  return (
    <div className={styles.stage} data-mode={mode} data-active={active} data-paused={paused}>
      {active && <>
        <p className={styles.narration} role="status">{paused ? "Animation paused." : mode === "driving" ? busContent.driving : busContent.stopped}</p>
        <ul className="sr-only" aria-label="Passenger thoughts">{busContent.passengers.map((thought) => <li key={thought}>{thought}</li>)}</ul>
      </>}
      <div className={styles.picture}>
        {active && <div className={styles.bubbleArea} aria-hidden="true">
          <div className={styles.bubble} key={speaker} style={{ left: `${speakerPositions[speaker]}%` }}>{busContent.passengers[speaker]}</div>
        </div>}
        <svg ref={canvas} viewBox="0 0 800 340" className={styles.landscape} role="img" aria-label="A bear drives a yellow bus. A cat, an owl and a fox are sitting inside.">
          <rect width="800" height="340" fill="#e6edf0" />
          <circle cx="668" cy="69" r="40" fill="#f7edcf" />
          <g data-bus-layer=".15"><Clouds /><g transform="translate(800 0)"><Clouds /></g></g>
          <g data-bus-layer=".28"><Hills /><g transform="translate(800 0)"><Hills /></g></g>
          <rect y="205" width="800" height="135" fill="#e7edda" />
          <g data-bus-layer=".65"><Roadside /><g transform="translate(800 0)"><Roadside /></g></g>
          <path d="M0 247h800v81H0Z" fill="#c9c6b9" />
          <path d="M0 249h800m-800 77h800" stroke="#f8f1de" strokeWidth="3" />
          <g data-bus-layer="1" stroke="#fff9e7" strokeWidth="4" strokeLinecap="round">
            {[0, 800].map((offset) => <path key={offset} d={`M${offset + 22} 286h756`} strokeDasharray="30 50" />)}
          </g>
          <g transform="translate(102 77)"><BusVehicle distracted={mode === "stopped"} /></g>
        </svg>
      </div>
    </div>
  )
}

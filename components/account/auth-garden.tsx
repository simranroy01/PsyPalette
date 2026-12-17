"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import styles from "./auth.module.css"

function Flower({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 51V4m0 34c-13 1-21-7-21-15 11 0 17 5 21 15Zm1 5c14 0 21-9 22-16-11 1-18 6-22 16Z" fill="#bdcba7" stroke="#829371" strokeWidth="2" />
      <g className={styles.flower}>
        <path d="M0-6c-12-15-25-1-14 7-12 8 1 20 11 11 8 12 23 1 15-8 15-7 3-22-12-10Z" fill={fill} />
        <circle r="5" cy="3" fill="#efd290" />
      </g>
    </g>
  )
}

export function AuthGarden({ signup }: { signup: boolean }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className={styles.garden} data-paused={paused} data-signup={signup}>
      <svg className={styles.scene} viewBox="0 0 470 365" aria-hidden="true">
        <path d="M26 249C13 198 36 140 91 125c39-11 54-8 86-48 41-52 136-66 194-27 62 42 75 132 49 194-25 61-102 69-203 69-99 0-174-10-191-64Z" fill="#f6eed6" />
        <circle cx="345" cy="96" r="33" fill="#f1db9b" />
        <path d="M88 107q10-19 29-5 14-6 22 8H88Zm145-32q12-21 30-5 14-5 23 8h-53Z" fill="#fff9e9" />
        <path d="M34 253c71-68 118 7 199-35 72-36 108-42 194 5 9 35-22 60-67 68H102c-42-3-63-16-68-38Z" fill="#cfdbc0" />
        <path d="M34 253c55-24 85-13 149 2 97 23 170-43 245-18-3 51-65 70-185 73-132 4-199-16-209-57Z" fill="#b9cba8" />
        <path d="M61 294c50-22 123-10 173-3 81 12 132-13 178-14" fill="none" stroke="#e6ead0" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="209" cy="265" rx="98" ry="17" fill="#8a9e7b" opacity=".24" />
        <path d="M117 238c-22-9-31-31-20-42-9-21 5-39 24-38 2-20 24-28 41-16 16-17 43-11 52 7 22-5 41 11 36 31 21 6 27 29 15 41-25 33-121 47-148 17Z" fill="#ab846b" stroke="#816855" strokeWidth="2.6" />
        <path d="M118 198l-9-5m27-27-9-5m40 5-7-9m23 21-6-7m-40 50-10-3m31 17-9-2" stroke="#d3ad90" strokeWidth="3" strokeLinecap="round" />
        <path d="M161 230c-11-19-1-46 23-53 14-4 24-2 37 3 12 5 19 17 28 24l21 9c8 4 8 11 1 17-12 11-31 12-47 14-27 5-54 2-63-14Z" fill="#f5e7d1" stroke="#816855" strokeWidth="2.6" />
        <circle cx="193" cy="183" r="12" fill="#f5e7d1" stroke="#816855" strokeWidth="2.6" />
        <circle cx="193" cy="183" r="5" fill="#e7b9a9" />
        <ellipse className={styles.eye} cx="235" cy="206" rx="3.5" ry="5" fill="#544639" />
        <ellipse cx="268" cy="216" rx="5" ry="4" fill="#544639" />
        <ellipse cx="227" cy="219" rx="8" ry="4" fill="#eab6a5" />
        <path d="M247 224q5 5 10 2M151 247q-8 8 5 10h20m30-11q-6 8 6 10h19" fill="none" stroke="#816855" strokeWidth="2.6" strokeLinecap="round" />
        <g className={styles.can} fill="#b8d0d6" stroke="#68878a" strokeWidth="2.5">
          <path d="M281 233c-17-8-25 4-17 15 4 5 9 6 17 4" fill="none" />
          <path d="m307 238 23-12 6 6-26 19m-32-23h33l-2 26q-14 12-30 1Z" />
          <path d="M220 238q23 9 59-5" fill="none" stroke="#816855" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g className={styles.drops} stroke="#789fae" strokeWidth="3.5" strokeLinecap="round">
          <path d="m339 238 4 5m6-4 4 4m-9 7 4 5" />
        </g>
        <Flower x={349} y={233} fill="#e7ae9e" />
        <Flower x={388} y={207} fill="#f2d799" />
        {signup && <Flower x={320} y={264} fill="#e6b7a6" />}
        <path d="M70 265q-6-23-17-24m17 24q7-23 18-23m317 26q6-15 15-18" fill="none" stroke="#829371" strokeWidth="2" strokeLinecap="round" />
        <g transform="translate(108 281)" stroke="#8e765e" strokeWidth="2">
          <path d="M-20 14c4-6 14-5 25-6 6-1 8-8 8-13 7-6 14 2 10 13-4 10-19 10-37 10Z" fill="#e8d0b6" />
          <circle cx="-4" cy="2" r="12" fill="#e4ae96" />
          <path d="M-1 7c-9 4-13-9-5-10 5-1 7 4 3 5m20-8-2-6m7 7 4-5" fill="none" strokeLinecap="round" />
        </g>
        <g className={styles.butterfly}>
          <path d="M282 122c-18-24-32-2-7 10-20 8-4 21 8 3 15 18 30 4 10-4 25-14 10-34-11-9Z" fill="#edbfaa" stroke="#bd8f78" strokeWidth="1.5" />
          <path d="m281 122 3 14m-3-16-4-5m5 5 4-6" stroke="#826655" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g fill="#fff7d6">
          <path d="M67 179q3 10 12 12-9 3-12 12-2-9-12-12 10-2 12-12Zm322-64q2 7 9 9-7 2-9 9-2-7-9-9 7-2 9-9Z" />
          <circle cx="57" cy="215" r="3" /><circle cx="320" cy="145" r="4" />
        </g>
      </svg>
      <Button type="button" variant="ghost" size="sm" className={styles.motionButton} onClick={() => setPaused((value) => !value)}>
        {paused ? "Play garden animation" : "Pause garden animation"}
      </Button>
    </div>
  )
}

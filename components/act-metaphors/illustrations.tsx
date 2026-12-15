import type { ReactNode } from "react"

export function Stone({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#9aa49f" strokeWidth="1.6">
    <path fill="#d6dfdb" d="M-17 4C-18-3-10-13 1-13 11-12 19-5 17 2 14 10-14 11-17 4Z" />
    <path fill="#edf1eb" stroke="none" d="M-12 1q10-13 21-7-11 1-21 7" />
  </g>
}

export function Grass({ x, y, size = 1, flower = false }: { x: number; y: number; size?: number; flower?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#829679" strokeWidth="2" strokeLinecap="round">
    <path d="M0 0q-17-3-16-15 12 1 16 12 2-17 14-22 1 15-14 25Zm0 0v-29" fill="#b9caa6" />
    {flower && <g stroke="none"><path fill="#eab8a4" d="M0-43c12-8 18 4 8 9 7 11-7 16-10 6-9 6-16-6-8-10-1-7 7-10 10-5Z" /><circle cx="0" cy="-37" r="4" fill="#ebcc86" /></g>}
  </g>
}

export function Frog({ tired = false, children }: { tired?: boolean; children?: ReactNode }) {
  return <g stroke="#61775b" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="61" cy="128" rx="49" ry="7" fill="#66735d" opacity=".14" stroke="none" />
    <path fill="#bfd2a8" d="M35 77c-14 13-19 32-9 43 8 12 63 11 73-2 8-10 3-29-10-43Z" />
    <path fill="#e2ead1" stroke="none" d="M44 92c-18 9-10 30 17 30s36-21 17-30Z" />
    <path fill="#c9d9b0" d="M23 52c-4-17 8-31 22-27 9 2 12 9 16 15 4-7 8-14 17-15 15-3 26 10 22 26 13 8 18 19 12 31-8 18-35 22-52 22-23 0-46-8-51-24-4-12 2-21 14-28Z" />
    {tired ? <path d="M32 62q8-7 15 0m27 0q8-7 15 0" fill="none" /> :
      <g fill="#4b5848" stroke="none"><ellipse cx="40" cy="61" rx="3.5" ry="4.9" /><ellipse cx="81" cy="61" rx="3.5" ry="4.9" /></g>}
    <g fill={tired ? "#d89480" : "#e7b8a9"} stroke="none"><ellipse cx="24" cy="72" rx={tired ? "11" : "7"} ry={tired ? "6" : "4"} /><ellipse cx="96" cy="72" rx={tired ? "11" : "7"} ry={tired ? "6" : "4"} /></g>
    <path d={tired ? "M53 76q7-6 15 0" : "M53 72q7 8 15 0"} fill="none" />
    {children}
  </g>
}

export function Monster({ braced = false, children }: { braced?: boolean; children?: ReactNode }) {
  return <g stroke="#626952" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="69" cy="129" rx="62" ry="7" fill="#8a6d5f" opacity=".13" stroke="none" />
    <path fill="#e2d6b8" d="M29 43C13 39 12 17 21 8c4 17 16 21 30 22m30-1c13-2 23-10 27-22 10 13 4 31-9 40" />
    <path fill="#a9ac8c" d="M10 94c0-13 8-17 7-29-2-14 11-32 25-36 11-4 15-12 23-12 7 0 9 5 13 7 15-5 29 1 35 11 14 14 25 37 21 64 4 10-1 24-13 24H23c-13-1-17-17-13-29Z" />
    <path fill="#c8c5a3" stroke="none" d="M43 88c10-13 42-17 58 1 9 9 12 18 8 30H38c-4-10-1-22 5-31Z" />
    <path d={braced ? "m33 52 17 7m48-7-16 7" : "m33 54 17 1m48-1-16 1"} fill="none" strokeWidth="3.2" />
    <g fill="#41483e" stroke="none"><ellipse cx="44" cy="65" rx="3.6" ry="4.4" /><ellipse cx="91" cy="65" rx="3.6" ry="4.4" /></g>
    <path d={braced ? "M58 81q10-7 20 0" : "M58 79q10 2 20 0"} fill="none" strokeWidth="2.6" />
    {children}
  </g>
}

export function LeafShape({ color = "#d6e0bd", rounded = false }: { color?: string; rounded?: boolean }) {
  return <svg viewBox="0 0 140 80" width="140" height="80" preserveAspectRatio="none" aria-hidden="true">
    <path fill={color} stroke="#829276" strokeWidth="1.5" d={rounded
      ? "M9 48C8 28 33 9 60 6c24-4 49 3 73 4-14 19-20 38-44 51-28 16-70 17-80-13Z"
      : "M8 43C15 2 76 4 133 10c-10 45-41 63-75 62C36 77 14 68 8 43Z"} />
    <path fill="none" stroke="#829276" opacity=".48" strokeWidth="1.3" d="M4 57Q38 48 134 13M35 48q-5-12-15-16m38 9q7 5 15 15m-1-21q-4-13-13-17m36 8q3 5 7 8" />
  </svg>
}

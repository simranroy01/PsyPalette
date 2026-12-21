import { useId } from "react"
import { trapPose } from "./trap-motion"

const outline = "#ac9581"
const ribbonColors = ["#dfb6ab", "#d5c8df", "#c3d3ad", "#efd9a4"] as const
const ribbonOffsets = [-48, -24, 0, 24, 48] as const
const crossings = [0, 24, 48] as const
const shell = "M-120-48Q0-52 120-48Q107 0 120 48Q0 52-120 48Q-107 0-120-48Z"

function WeavePattern({ id }: { id: string }) {
  return <pattern id={id} width="48" height="48" patternUnits="userSpaceOnUse" x="0" y="0">
    <rect width="48" height="48" fill="#f1e3c8" />
    {ribbonOffsets.map((offset, index) => <g key={offset} fill="none">
      <path d={`M0 ${offset}L48 ${offset + 48}`} stroke="#b9a28d" strokeWidth="13.2" />
      <path d={`M0 ${offset}L48 ${offset + 48}`} stroke={ribbonColors[index % 2]} strokeWidth="11.2" />
    </g>)}
    {ribbonOffsets.map((offset, index) => <g key={offset} fill="none">
      <path d={`M0 ${offset + 48}L48 ${offset}`} stroke="#b9a28d" strokeWidth="13.2" />
      <path d={`M0 ${offset + 48}L48 ${offset}`} stroke={ribbonColors[2 + index % 2]} strokeWidth="11.2" />
    </g>)}
    {crossings.flatMap((x) => crossings.map((y) => <g key={`${x}-${y}`} fill="none">
      <path d={`M${x - 7} ${y - 7}L${x + 7} ${y + 7}`} stroke="#b9a28d" strokeWidth="13.2" />
      <path d={`M${x - 7} ${y - 7}L${x + 7} ${y + 7}`} stroke={ribbonColors[Math.abs((y - x) / 24) % 2]} strokeWidth="11.2" />
    </g>))}
  </pattern>
}

function Hand() {
  // Preserve the new hand's proportions. Its fingertip extends just beyond the local origin.
  return <image href="/finger-trap/refined-hand.png" x="-238" y="-45" width="295" height="147.5" />
}

function SleeveRims() {
  return <g fill="#b39a80" stroke="#a8917c" strokeWidth="2.3">
    <ellipse cx="-120" rx="10" ry="48" />
    <ellipse cx="120" rx="10" ry="48" />
    <g fill="#8b7868" stroke="none" opacity=".56"><ellipse cx="-120" rx="6.5" ry="41" /><ellipse cx="120" rx="6.5" ry="41" /></g>
  </g>
}

function WovenSurface({ patternId }: { patternId: string }) {
  return <g stroke={outline} strokeLinecap="round" strokeLinejoin="round">
    <path d={shell} fill={`url(#${patternId})`} strokeWidth="2.4" />
    <path d="M-113 33Q0 38 113 33L120 48Q0 52-120 48Z" fill="#b59b80" opacity=".15" stroke="none" />
    <path d="M-116-44Q0-48 116-44M-116 44Q0 48 116 44" stroke="#f9efd9" strokeWidth="4" opacity=".8" fill="none" />
    <path d="M-120-48Q-107 0-120 48M120-48Q107 0 120 48" fill="none" stroke="#a58e78" strokeWidth="5" />
    <path d="M-118-46Q-106 0-118 46M118-46Q106 0 118 46" fill="none" stroke="#ead6b4" strokeWidth="2.2" />
  </g>
}

export function TrapIllustration({ tension, release = 0 }: { tension: number; release?: number }) {
  const patternId = useId()
  const { length, radius, end, separation, drop, settling } = trapPose({ tension, release })
  const transform = `translate(0 ${drop}) scale(${length / 240} ${radius / 48})`
  const description = release === 1 ? "The illustrated hands are free beside the woven sleeve, which remains present."
    : release > 0 ? "The illustrated fingers gently separate from the loosened woven sleeve."
      : tension > .15 ? "The woven sleeve is longer and snug around the illustrated fingers."
        : tension < -.15 ? "The woven sleeve loosens as the illustrated hands move closer."
          : "Two illustrated index fingers meet a small, colourful woven sleeve."

  return <svg viewBox="0 0 760 440" role="img" aria-label={description}>
    <defs><WeavePattern id={patternId} /></defs>
    <rect width="760" height="440" fill="#f9f4e8" />
    <path d="M61 179C92 82 236 50 380 61c148-11 293 12 322 112 31 106-72 198-230 207-154 18-322-12-385-77-39-38-44-78-26-124Z" fill="#e6edf0" />
    <path d="M0 382q165-44 325 8 192 54 435-24v74H0Z" fill="#e7edda" opacity=".75" />
    <ellipse cx="380" cy="310" rx="285" ry="14" fill="#a7a397" opacity=".11" />
    <ellipse cx="380" cy="310" rx={end + 8} ry="8" fill="#8b867a" opacity={settling * .15} />
    <g transform="translate(380 208)">
      <g opacity={Math.max(0, tension)} stroke="#c1a88d" strokeLinecap="round" strokeWidth="2.8" fill="none">
        <path d={`M${-end - 6} -30l-10-8M${end + 6} -30l10-8M${-end - 6} 30l-10 8M${end + 6} 30l10 8`} />
      </g>
      <g opacity={Math.max(0, -tension) * (1 - release)} stroke="#a9b99b" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M-39-31q18-8 34-5m12 0q18-3 34 5M-39 31q18 8 34 5m12 0q18 3 34-5" />
      </g>
      <g transform={transform}><SleeveRims /></g>
      <g data-trap-hand="left" transform={`translate(${-end - separation} 0)`}><Hand /></g>
      <g data-trap-hand="right" transform={`translate(${end + separation} 0) scale(-1 1)`}><Hand /></g>
      <g data-trap-weave="" transform={transform}><WovenSurface patternId={patternId} /></g>
    </g>
    <g fill="#b6c3bc" opacity=".63"><path d="M100 102q3 10 13 14-10 3-13 13-3-10-13-13 10-4 13-14Z" /><circle cx="145" cy="88" r="4" /><circle cx="640" cy="336" r="4" /><path d="M669 315q3 8 11 10-8 3-11 11-3-8-11-11 8-2 11-10Z" /></g>
  </svg>
}

export function FingerTrapArtwork() {
  const patternId = useId()
  return <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <defs><WeavePattern id={patternId} /></defs>
    <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
    <g className="mascot-sparkle"><path d="M25 54q3 11 14 14-11 3-14 14-2-11-14-14 12-3 14-14Z" /><circle cx="64" cy="48" r="4" /><circle cx="186" cy="86" r="3" /></g>
    <g className="mascot-character">
      <g transform="translate(116 149) rotate(-22) scale(.63)">
        <SleeveRims /><WovenSurface patternId={patternId} />
      </g>
    </g>
  </svg>
}

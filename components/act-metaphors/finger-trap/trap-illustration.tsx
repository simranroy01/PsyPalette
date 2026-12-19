import { useId } from "react"

const outline = "#ac9581"
const skin = "#efd3b9"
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

function Hand({ sleeve }: { sleeve: "sage" | "blue" }) {
  const fabric = sleeve === "sage" ? "#c6d5ad" : "#c7d8de"
  const cuff = sleeve === "sage" ? "#e0e7ce" : "#e1ebed"
  const seam = sleeve === "sage" ? "#9dab89" : "#9bb0b6"

  return <g stroke={outline} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-204-43H-156Q-146-43-144-33V44Q-146 53-156 53H-204Q-214 53-214 43V-33Q-214-43-204-43Z" fill={fabric} stroke={seam} />
    <path d="M-174-37h27c12 0 24-13 45-10 21 3 30 23 53 24l71 1c13 0 21 8 21 20 0 11-8 19-21 19l-76 1c19 5 27 20 15 31-4 4-10 6-16 5 2 12-9 20-21 15-5 13-22 11-31 0-13 4-26-6-30-18-15-2-24-10-36-10Z" fill={skin} />
    <path d="M-54 18q-20 0-25 10m24 26q-17-2-25-13m4 28q-13-5-17-18m-14 18q-10-7-12-17" fill="none" stroke="#bca08c" strokeWidth="2" />
    <path d="M-111-20c13-8 25-1 34 9l24 25c8 8 8 19 0 24-7 5-15 3-22-4l-21-21q-11-5-18-2" fill={skin} strokeWidth="2.3" />
    <path d="M-66 15q-10 1-13 9" fill="none" stroke="#cfad96" strokeWidth="1.6" />
    <rect x="-181" y="-43" width="25" height="96" rx="8" fill={cuff} stroke={seam} />
    <path d="M-171-32v74" stroke={seam} strokeWidth="1.6" opacity=".65" />
    <path d="M-142-28q16-8 29-9" fill="none" stroke="#f8e6d4" strokeWidth="3.2" />
  </g>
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
    <path d="M-116-44Q0-48 116-44M-116 44Q0 48 116 44" stroke="#f9efd9" strokeWidth="4" opacity=".8" fill="none" />
    <path d="M-120-48Q-107 0-120 48M120-48Q107 0 120 48" fill="none" stroke="#a58e78" strokeWidth="5" />
    <path d="M-118-46Q-106 0-118 46M118-46Q106 0 118 46" fill="none" stroke="#ead6b4" strokeWidth="2.2" />
  </g>
}

export function TrapIllustration({ tension }: { tension: number }) {
  const patternId = useId()
  const length = 214 + tension * 58
  const radius = 46 - tension * 17
  const end = length / 2
  const transform = `scale(${length / 240} ${radius / 48})`
  return <svg viewBox="0 0 760 440" role="img" aria-label={tension > .15 ? "The woven sleeve is longer and narrower, with the illustrated hands farther apart." : tension < -.15 ? "The woven sleeve is wider and shorter, with the illustrated hands closer together." : "Two illustrated hands meet a colourful woven sleeve in a neutral state."}>
    <defs><WeavePattern id={patternId} /></defs>
    <rect width="760" height="440" fill="#f9f4e8" />
    <path d="M61 179C92 82 236 50 380 61c148-11 293 12 322 112 31 106-72 198-230 207-154 18-322-12-385-77-39-38-44-78-26-124Z" fill="#e6edf0" />
    <path d="M0 382q165-44 325 8 192 54 435-24v74H0Z" fill="#e7edda" opacity=".75" />
    <ellipse cx="380" cy="310" rx="285" ry="14" fill="#a7a397" opacity=".11" />
    <g transform="translate(380 208)">
      <g opacity={Math.max(0, tension)} stroke="#c1a88d" strokeLinecap="round" strokeWidth="2.8" fill="none">
        <path d={`M${-end - 22} -65l-18-12m${end * 2 + 58} 12 18-12M${-end - 22} 69l-18 12m${end * 2 + 58} -12 18 12`} />
      </g>
      <g opacity={Math.max(0, -tension)} stroke="#a9b99b" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M-72-81q32-17 66-10m21-1q34-5 58 11M-67 86q33 18 64 12m20 0q29 2 53-12" />
      </g>
      <g transform={transform}><SleeveRims /></g>
      <g data-trap-hand="left" transform={`translate(${-end} 0)`}><Hand sleeve="sage" /></g>
      <g data-trap-hand="right" transform={`translate(${end} 0) scale(-1 1)`}><Hand sleeve="blue" /></g>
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

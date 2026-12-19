const fur = {
  rabbit: "#fff8e9",
  cat: "#ebd5b8",
  bear: "#e7c8a3",
  frog: "#dbe6bc",
  fox: "#dfb896",
  owl: "#d5e0e4",
}

export const frogHead = "M28 76c-4-17 5-31 19-32 12-1 20 8 23 18h10c3-11 11-18 22-18 15 1 24 15 20 32 7 7 10 15 10 23 0 19-22 33-57 33s-57-14-57-33c0-8 4-16 10-23Z"

export const heads = {
  rabbit: "M44 66C33 57 27 30 32 15c4-12 13-12 21 0 7 10 11 25 12 37l15-1c1-18 5-36 12-43 8-8 17-5 20 6 4 15-1 37-12 51 12 6 20 17 20 31 0 21-18 34-47 34S25 116 25 96c0-13 7-24 19-30Z",
  cat: "M29 77C25 62 25 43 30 33c4-8 21 8 29 16 9-3 18-3 28 0 9-8 25-21 30-14 6 9 5 29 1 42 4 7 6 13 6 21 0 21-20 33-50 33s-50-13-50-33c0-7 2-14 5-21Z",
  bear: "M34 66c-15-2-18-19-9-28 10-9 23-6 29 4 13-4 27-4 40 0 7-12 21-12 29-4 9 10 5 23-8 28 5 7 8 16 8 26 0 24-18 38-49 38S25 115 25 92c0-10 3-19 9-26Z",
  frog: frogHead,
  fox: "M30 72c-6-15-8-35-2-43 4-7 24 7 38 17 8-2 15-2 23 0 13-11 32-22 36-14 5 11 1 29-5 43 7 9 10 16 8 26-4 16-22 27-53 29-27-2-49-12-52-28-2-11 1-22 7-30Z",
  owl: "M30 74c-4-11-6-27 0-35 5-5 18 4 25 10 12-4 26-4 38 0 9-6 22-16 27-8 6 9 4 22-1 35 6 8 8 15 8 24 0 20-20 31-52 31s-52-12-52-31c0-9 2-17 7-26Z",
}

type MascotKind = keyof typeof fur
type Prop = "heart" | "cards" | "book" | "basket" | "map" | "page" | "form" | "leaf" | "star" | "flower" | "cloud"

function MascotProp({ kind }: { kind: Prop }) {
  switch (kind) {
    case "heart":
      return <path fill="#e8ad9f" stroke="#b7758b" d="M75 157c-5-5-27-16-27-29 0-14 20-19 27-6 9-13 28-8 28 6 0 13-20 25-28 29Z" />
    case "cards":
      return <g stroke="#a88069"><rect x="50" y="113" width="25" height="37" rx="5" fill="#edd1c3" transform="rotate(-15 63 132)" /><rect x="70" y="112" width="29" height="38" rx="5" fill="#f7edcf" transform="rotate(11 85 131)" /><path fill="#dfc080" stroke="none" d="m84 118 3 7 8 1-6 5 1 8-7-4-7 3 2-8-5-6 8 1Z" /></g>
    case "book":
      return <g stroke="#7d906f"><path fill="#c3d1ac" d="M74 120q-15-10-29-5l3 29q15-2 26 8 14-10 28-7l3-30q-17-5-31 5Z" /><path fill="none" d="M74 120v31m-20-25q7 0 12 4m17-2q6-4 12-4" /></g>
    case "basket":
      return <g stroke="#a38364"><path fill="#e9d2ae" d="M48 129h54l-7 21q-20 10-40 0Z" /><path fill="#e7bac0" d="M60 128c-6-9 7-18 12-10l3 11" /><path fill="#cbdce3" d="M77 128c-3-13 15-14 16 0" /><path fill="none" d="M51 137q24 6 48 0m-38-6 3 20m21-20-2 21" /></g>
    case "map":
      return <g stroke="#a18761"><path fill="#fff1ce" d="m46 119 17-8 22 7 18-7-3 33-16 8-22-6-17 6Z" /><path stroke="#8ea783" strokeDasharray="2 4" fill="none" d="M54 138c7-18 20 6 24-8 3-9 15-7 18-11" /><circle fill="#deaeb1" stroke="none" cx="95" cy="119" r="3" /></g>
    case "page":
    case "form":
      return <g stroke="#8f8275" transform="rotate(-8 75 129)"><rect x="56" y="107" width="38" height="45" rx="6" fill="#fff9e7" />{kind === "form" && <rect x="65" y="105" width="20" height="8" rx="3" fill="#ebb6bd" />}<path d="M65 122h19m-19 8h19m-19 8h12" /></g>
    case "leaf":
      return <g stroke="#79916f"><path fill="#c7d5ad" d="M76 147c-24-1-29-14-28-28 12 1 22 9 28 20 1-16 11-26 24-31 3 18-4 32-24 39Z" /><path fill="none" d="m76 151 3-12 12-16" /></g>
    case "star":
      return <path fill="#e8cd8f" stroke="#bf9a5b" d="m75 110 7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" />
    case "flower":
      return <g stroke="#a37985"><path d="M75 153v-26" stroke="#81976e" /><path fill="#a9c38a" stroke="none" d="M75 144q-13-15-19-7 5 12 19 10m0 2q13-15 19-7-5 12-19 10" /><path fill="#e6b7bd" d="M74 113c-11-12-22 2-10 8-8 11 8 18 12 7 10 9 21-5 8-8 6-12-9-17-10-7Z" /><circle cx="75" cy="120" r="4" fill="#efcf99" stroke="none" /></g>
    case "cloud":
      return <path fill="#e3ecf0" stroke="#9cacc9" d="M56 147c-17 0-18-20-5-23 1-13 20-18 28-6 9-8 20-1 20 8 15 2 12 21-1 21Z" />
  }
}

export function PaletteMascot({ kind, prop, scene = false }: { kind: MascotKind; prop: Prop; scene?: boolean }) {
  return (
    <svg viewBox={scene ? "0 0 210 218" : "15 3 120 165"} preserveAspectRatio={scene ? "xMaxYMax meet" : undefined}
      aria-hidden="true" focusable="false" className={scene ? "palette-mascot activity-portrait" : "palette-mascot"}>
      {scene && <g fill="currentColor">
        <path className="mascot-blob" d="M210 105C160 84 103 87 64 115c-39 27-47 71-25 103h171Z" />
        <path className="mascot-sparkle" d="M25 54c2 9 5 12 14 14-9 3-12 6-14 15-3-9-6-12-15-15 9-2 12-5 15-14Z" />
        <g className="mascot-sparkle"><circle cx="56" cy="33" r="4" /><circle cx="185" cy="94" r="4" /></g>
      </g>}
      <g className="mascot-character">
        <g transform={scene ? "translate(18 25) scale(1.32)" : undefined} stroke={scene ? "#a58e80" : "#655e50"} strokeWidth={scene ? "1.5" : "2"} strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="76" cy="163" rx="42" ry="4" fill="#655e50" opacity=".10" stroke="none" />
          <path fill={fur[kind]} d="M61 110c-15 5-26 18-23 33 1 10 15 16 37 16 21 0 37-6 38-16 3-15-8-28-23-33Z" />
          <ellipse cx="48" cy="151" rx="13" ry="9" fill={fur[kind]} />
          <ellipse cx="103" cy="151" rx="13" ry="9" fill={fur[kind]} />
          <path fill={fur[kind]} d={heads[kind]} />
          {kind === "rabbit" && <path fill="#f4bdbe" stroke="none" d="M48 51c-9-9-14-36-8-38 5-3 15 16 16 36Zm42-3c2-16 8-36 14-35 6 1 1 27-6 37Z" />}
          {kind === "fox" && <path fill="#fff1dc" stroke="none" d="M26 91c12-3 21 0 30 7 9 6 15 5 19 6 10-2 15-1 23-7 10-7 19-8 28-6 2 20-20 35-51 37-31-2-51-16-49-37Z" />}
          <g fill="#58433e" stroke="none"><ellipse cx="57" cy="91" rx="3" ry="4" /><ellipse cx="94" cy="91" rx="3" ry="4" /><ellipse cx="75.5" cy="99" rx="3" ry="1.9" /></g>
          <g fill="#e8ad9f" opacity=".68" stroke="none"><ellipse cx="44" cy="101" rx="7" ry="4" /><ellipse cx="107" cy="101" rx="7" ry="4" /></g>
          <path d="M75.5 101q-3 6-7 2m7-2q3 6 7 2" fill="none" strokeWidth="1.5" />
          <MascotProp kind={prop} />
          <path fill={fur[kind]} d="M47 123c-8 5-8 13-4 17 5 5 14 2 16-4 2-5-3-9-8-8m49-5c8 5 8 13 4 17-5 5-14 2-16-4-2-5 3-9 8-8" />
        </g>
      </g>
    </svg>
  )
}

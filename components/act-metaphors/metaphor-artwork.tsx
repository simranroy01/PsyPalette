import { Frog, Grass, LeafShape, Monster } from "./illustrations"

export function MetaphorArtwork({ kind }: { kind: "stream" | "monster" }) {
  return (
    <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <path className="mascot-blob" d="M210 96c-45-22-113-20-149 17-34 34-21 78-6 105h155Z" />
      <g className="mascot-sparkle">
        <path d="M31 80q2 10 12 12-10 1-12 11-1-10-11-11 10-2 11-12Z" />
        <circle cx="64" cy="57" r="4" /><circle cx="180" cy="86" r="3" />
      </g>
      <g className="mascot-character">
        {kind === "stream" ? (
          <>
            <path d="M-10 179q90-37 136-5t84 14v30H0Z" fill="#bcd5e1" />
            <Grass x={185} y={191} size={1.35} flower />
            <g transform="translate(62 75) scale(.82)"><Frog /></g>
            <g transform="translate(6 158) rotate(-8) scale(.47)"><LeafShape /></g>
          </>
        ) : (
          <>
            <g transform="translate(88 86) scale(.82)"><Monster /></g>
            <g transform="translate(15 127) scale(.58)"><Frog /></g>
            <path d="M68 179q27 19 53-11" fill="none" stroke="#957556" strokeWidth="4" strokeLinecap="round" />
            <Grass x={52} y={211} size={.9} flower />
          </>
        )}
      </g>
    </svg>
  )
}

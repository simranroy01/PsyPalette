import { heads } from "@/components/ui/palette-mascot"

export function BoatAndRabbit({ attentive = false }: { attentive?: boolean }) {
  return (
    <g stroke="#ac9581" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M18 142q55-13 315-1l-12 21H38Z" fill="#d6b994" />
      <path d="M79 140h195l-8 9H84Z" fill="#f7edcf" stroke="#b49b80" />
      <g transform="translate(104 4) scale(1.06)" strokeWidth="1.8">
        <path d="M57 110c-18 9-23 23-19 39h76c3-16-6-30-23-39Z" fill="#f5ead9" />
        <path d={heads.rabbit} fill="#f9f0e2" />
        <path d="M48 51c-9-9-14-36-8-38 5-3 15 16 16 36Zm42-3c2-16 8-36 14-35 6 1 1 27-6 37Z" fill="#ebc7b8" stroke="none" />
        <g data-anchor-eyes="" fill="#5e4f44" stroke="none"><ellipse cx="57" cy="91" rx="3.4" ry="4.7" /><ellipse cx="94" cy="91" rx="3.4" ry="4.7" /></g>
        <g fill="#e8b5af" stroke="none"><ellipse cx="44" cy="101" rx="7" ry="4" /><ellipse cx="107" cy="101" rx="7" ry="4" /></g>
        <ellipse cx="75.5" cy="99" rx="3" ry="1.9" fill="#b77f73" stroke="none" />
        <path d={attentive ? "M75.5 101q-3 5-7 2m7-2q3 5 7 2" : "M70 106q5-4 11 0"} fill="none" stroke="#5e4f44" />
      </g>
      <path d="M12 144q156 13 328 0c-13 37-43 52-94 57H101c-44-1-76-16-89-57Z" fill="#dfbc98" />
      <path d="M31 171q137 17 289 0m-267 15q123 13 242 0" fill="none" stroke="#c49f80" strokeWidth="2.1" />
      <path d="M12 143q151 13 328 0l-3 10q-168 14-320 0Z" fill="#f4dfb9" stroke="#ad9277" />
      <g fill="#f5ead9" stroke="#b49d8a" strokeWidth="2">
        <ellipse cx="156" cy="147" rx="13" ry="10" transform="rotate(-9 156 147)" />
        <ellipse cx="205" cy="149" rx="13" ry="10" transform="rotate(9 205 149)" />
      </g>
      <path d="M322 144q-8-11-15-4c-5 5 4 9 11 8" fill="none" stroke="#927c68" strokeWidth="3" />
      <circle cx="326" cy="144" r="4" fill="#e3d3b3" stroke="#927c68" strokeWidth="2" />
    </g>
  )
}

export function AnchorShape() {
  return (
    <g fill="none" stroke="#748d90" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <circle cy="0" r="6" fill="#e6edf0" />
      <path d="M0 6v31m-12-22h24M-21 28q2 17 21 17t21-17" strokeWidth="4.5" />
      <path d="m-21 28-5 10 11-2m36-8 5 10-11-2" fill="#a3b9bb" />
    </g>
  )
}

export function AnchorArtwork() {
  return (
    <svg className="palette-mascot activity-portrait" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
      <g className="mascot-sparkle"><path d="M28 65q3 11 14 14-11 3-14 14-3-11-14-14 11-3 14-14Z" /><circle cx="65" cy="45" r="4" /><circle cx="184" cy="85" r="3" /></g>
      <path d="M0 163q51-16 105 1t105-4v58H0Z" fill="#bcd5e1" />
      <g className="mascot-character" transform="translate(9 65) scale(.51)"><BoatAndRabbit attentive /></g>
      <path d="M0 176q53-8 103 4t107-5v43H0Z" fill="#d2e5e9" opacity=".6" />
      <path d="M175 138q12 20 6 39" stroke="#a39276" strokeWidth="2" fill="none" />
      <g transform="translate(181 177) scale(.6)"><AnchorShape /></g>
      <path d="M20 195q21-3 36 0m43 12q17-3 35-2" stroke="#f4f8f5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

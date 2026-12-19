import { heads } from "@/components/ui/palette-mascot"

const coats = { cat: "#ebd5b8", fox: "#dfb896", owl: "#d5e0e4", bear: "#e7c8a3" } as const
type Animal = keyof typeof coats

function SeatedAnimal({ animal, x, driver = false, distracted = false }: {
  animal: Animal; x: number; driver?: boolean; distracted?: boolean
}) {
  const coat = coats[animal]
  const lookingBack = driver && distracted
  const eyeShift = driver ? lookingBack ? -4 : 4 : 0

  return (
    <g transform={`translate(${x - 54} 42) scale(.73)`} stroke="#a58e80" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
      <path d="M39 109Q25 95 28 79Q32 71 43 83L49 113Z" fill="#b6c5a6" stroke="#93a087" />
      <path d="M58 108C44 112 38 124 41 150H112C113 125 105 114 92 108Z" fill={coat} />
      <g data-driver-head={driver ? lookingBack : undefined}>
        <path d={heads[animal]} fill={coat} />
        {animal === "fox" && <path d="M26 91c12-3 21 0 30 7 9 6 15 5 19 6 10-2 15-1 23-7 10-7 19-8 28-6 2 20-20 35-51 37-31-2-51-16-49-37Z" fill="#fff1dc" stroke="none" />}
        {animal === "owl" && <g fill="#f9f3e6" stroke="none"><ellipse cx="56" cy="92" rx="14" ry="17" /><ellipse cx="95" cy="92" rx="14" ry="17" /></g>}
        <g data-bus-eyes={animal} fill="#58433e" stroke="none">
          <ellipse cx={57 + eyeShift} cy="91" rx="3.5" ry="4.7" />
          <ellipse cx={94 + eyeShift} cy="91" rx="3.5" ry="4.7" />
        </g>
        {animal === "owl" ? <path d="M71 99q5-4 10 0l-5 6Z" fill="#d6ad72" stroke="none" /> :
          <ellipse cx={75.5 + eyeShift} cy="99" rx="3" ry="1.9" fill="#58433e" stroke="none" />}
        <g fill="#e8ad9f" opacity=".68" stroke="none">
          <ellipse cx="44" cy="101" rx="7" ry="4" /><ellipse cx="107" cy="101" rx="7" ry="4" />
        </g>
        {driver && !distracted ? (
          <path d="M70 103q7 7 14 0" fill="none" stroke="#66534a" />
        ) : (
          <g fill="none" stroke="#756052" strokeWidth="1.6">
            <path d={animal === "owl" ? "M51 82q6 2 12 0m25 0q6 2 12 0" : "M51 83l12-3m25 0 12 3"} />
            {animal !== "owl" && <path d="M71 106q6-4 12 0" />}
          </g>
        )}
      </g>
      {!driver && <g fill={coat}><ellipse cx="52" cy="143" rx="9" ry="6" /><ellipse cx="99" cy="143" rx="9" ry="6" /></g>}
    </g>
  )
}

const wheelCenters = [116, 489] as const

export function BusVehicle({ distracted = false }: { distracted?: boolean }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <ellipse cx="303" cy="224" rx="282" ry="13" fill="#666e60" opacity=".15" stroke="none" />
      <path d="M15 185V73C15 42 36 24 68 24H472c31 0 49 12 66 35l42 58c10 14 15 29 15 45v24c0 17-7 28-24 28H38c-17 0-23-10-23-29Z" fill="#f3dfaa" stroke="#a79577" />
      <path d="M34 61C42 44 58 42 75 42H469c21 0 37 8 47 22" fill="none" stroke="#fff4d5" strokeWidth="5" />

      <g fill="#e6edf0" stroke="#a3a89a">
        {[41, 146, 251].map((x) => <rect key={x} x={x} y="59" width="93" height="104" rx="13" />)}
        <path d="M369 59h104c13 0 24 7 32 17l34 49c12 17 6 38-10 38H369c-8 0-13-6-13-14V73c0-8 5-14 13-14Z" />
      </g>
      <g fill="#c8d7d9" stroke="none" opacity=".65">
        {[41, 146, 251].map((x) => <path key={x} d={`M${x + 8} 130q35-19 77-8v31h-77Z`} />)}
        <path d="M365 139q82-28 171-19v33H365Z" />
      </g>
      <SeatedAnimal animal="cat" x={87} />
      <SeatedAnimal animal="owl" x={192} />
      <SeatedAnimal animal="fox" x={297} />
      <SeatedAnimal animal="bear" x={462} driver distracted={distracted} />
      <g fill="none" stroke="#6e7770" strokeWidth="4">
        <path d="M490 160l4-15" />
        <ellipse cx="493" cy="145" rx="17" ry="10" transform="rotate(-21 493 145)" />
        <path d="M479 150l28-11" strokeWidth="2" />
      </g>
      <g fill="#e7c8a3" stroke="#a58e80" strokeWidth="1.8">
        <ellipse cx="478" cy="145" rx="8" ry="6" transform="rotate(10 478 145)" />
        <ellipse cx="503" cy="139" rx="7" ry="5" transform="rotate(-15 503 139)" />
      </g>

      <path d="M16 156h578v29c0 17-6 29-24 29H39c-17 0-23-10-23-29Z" fill="#f7edcf" stroke="none" />
      <path d="M19 162h573" fill="none" stroke="#b4ad91" strokeWidth="2" />
      <path d="M20 181h571" fill="none" stroke="#d2c097" strokeWidth="4" />
      <path d="M15 187V73C15 42 36 24 68 24H472c31 0 49 12 66 35l42 58c10 14 15 29 15 45v24c0 17-7 28-24 28H38c-17 0-23-10-23-27Z" fill="none" stroke="#a79577" />
      <path d="M89 213a31 31 0 0 1 54 0m319 0a31 31 0 0 1 54 0" fill="none" stroke="#a79577" />
      <rect x="552" y="170" width="34" height="19" rx="8" fill="#fff7df" stroke="#b4a078" />
      <rect x="17" y="173" width="11" height="17" rx="5" fill="#e1aa99" stroke="#b68d7c" />
      <rect x="558" y="195" width="36" height="12" rx="5" fill="#d0d9d2" stroke="#9da99d" />
      <path d="M174 181h138" stroke="#fdf5de" strokeWidth="3" />
      <path d="M331 176v23m5-16h16" fill="none" stroke="#a79577" strokeWidth="2" />
      {wheelCenters.map((x) => (
        <g key={x} transform={`translate(${x} 209)`}>
          <g data-bus-wheel="">
            <circle r="25" fill="#6a6b60" stroke="#50584e" />
            <circle r="14" fill="#dce4d3" stroke="#a0aa96" strokeWidth="2.5" />
            <path d="M0-9V9M-9 0H9" stroke="#a0aa96" strokeWidth="2" />
            <circle r="4" fill="#fff7de" stroke="#a0aa96" strokeWidth="1.5" />
          </g>
        </g>
      ))}
    </g>
  )
}

export function BusArtwork() {
  return (
    <svg className="palette-mascot activity-portrait act-card-art bus-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
      <path className="mascot-blob" d="M210 100C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
      <g className="mascot-sparkle"><path d="M25 54q2 10 14 14-12 3-14 14-3-11-14-14 11-4 14-14Z" /><circle cx="59" cy="41" r="4" /><circle cx="184" cy="87" r="3" /></g>
      <path d="M6 178q103-28 204-7v47H6Z" fill="#d1c9b8" />
      <path d="M8 195l28-3m100-1 28 1" stroke="#fbf6e7" strokeWidth="3" strokeLinecap="round" />
      <g className="mascot-character"><g transform="translate(4 99) scale(.337)"><BusVehicle /></g></g>
    </svg>
  )
}

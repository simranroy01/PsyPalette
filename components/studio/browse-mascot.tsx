import type { ReactNode } from "react"
import type { ActivityCategory, ResourceType } from "@/lib/resource-library"

const fur = {
  rabbit: "#fff8e9",
  bear: "#e7c8a3",
  cat: "#fffdf5",
  frog: "#dbe6bc",
  panda: "#fffdf5",
}

type Mascot = keyof typeof fur
type MascotArt = { kind: Mascot; symbol: ReactNode }

const resourceArt: Record<ResourceType, MascotArt> = {
  "interactive-tools": { kind: "rabbit", symbol: <g><rect x="6" y="7" width="15" height="15" rx="4" /><circle cx="34" cy="15" r="8" /><path d="M8 32h13v10H8zM27 40l8-13 8 13z" /></g> },
  worksheets: { kind: "bear", symbol: <g><rect x="10" y="5" width="27" height="38" rx="4" /><path d="M16 16h15M16 23h15M16 30h10" /></g> },
  flashcards: { kind: "cat", symbol: <g><rect x="15" y="5" width="27" height="34" rx="4" transform="rotate(13 28 22)" fill="#e7edda" /><rect x="6" y="9" width="28" height="34" rx="4" transform="rotate(-10 20 26)" /><path d="M13 20h14M13 26h11M13 32h8" fill="none" /></g> },
  "forms-assessments": { kind: "frog", symbol: <g><rect x="10" y="9" width="28" height="34" rx="4" /><rect x="17" y="5" width="14" height="8" rx="3" /><path d="M16 22l3 3 5-6M27 23h5M16 33l3 3 5-6M27 34h5" /></g> },
  "handouts-trackers": { kind: "rabbit", symbol: <g><rect x="9" y="7" width="32" height="37" rx="4" /><rect x="18" y="3" width="14" height="8" rx="3" fill="#dbe6bc" /><path d="M15 17h20M15 35h20M15 22v13M15 31l6-5 5 3 8-8" fill="none" /><circle cx="34" cy="21" r="1.5" fill="#81936c" /></g> },
  "journals-guides": { kind: "cat", symbol: <g><path d="M24 12Q13 5 5 10v28q10-5 19 2 9-7 19-2V10q-8-5-19 2v28M10 17l9 2M10 23l9 2M29 19l9-2M29 25l9-2" /><path d="M29 31L43 8l4 3-14 23-6 3z" fill="#e7c8a3" /></g> },
}

const modalityArt: Record<ActivityCategory, MascotArt> = {
  CBT: { kind: "cat", symbol: <g><path d="M24 5 5 39h38z" /><g fill="#fffdf7"><circle cx="24" cy="5" r="3" /><circle cx="5" cy="39" r="3" /><circle cx="43" cy="39" r="3" /></g></g> },
  DBT: { kind: "bear", symbol: <path d="M24 7v33M12 41h24M7 15h34M10 15 3 29h14zM38 15l-7 14h14z" /> },
  ACT: { kind: "rabbit", symbol: <g><path d="M24 4 41 14v20L24 44 7 34V14zM24 4v40M7 14l34 20M41 14 7 34" /><circle cx="24" cy="24" r="7" fill="#fffdf7" /></g> },
  IFS: { kind: "bear", symbol: <g><circle cx="24" cy="24" r="8" fill="#fffdf7" /><circle cx="24" cy="6" r="5" /><circle cx="7" cy="32" r="5" /><circle cx="41" cy="32" r="5" /><path d="M24 11v5M12 30l5-3M36 30l-5-3" /></g> },
  EMDR: { kind: "panda", symbol: <g><path d="M3 24h42M9 18l-6 6 6 6M39 18l6 6-6 6" /><circle cx="24" cy="24" r="6" fill="#fffdf7" /></g> },
  "Schema Therapy": { kind: "frog", symbol: <g><rect x="5" y="6" width="17" height="17" rx="4" /><rect x="26" y="6" width="17" height="17" rx="4" /><rect x="5" y="27" width="17" height="17" rx="4" /><rect x="26" y="27" width="17" height="17" rx="4" /></g> },
  "General Tools": { kind: "rabbit", symbol: <g><circle cx="24" cy="24" r="18" /><circle cx="24" cy="24" r="9" /><path d="M24 6v9M24 33v9M6 24h9M33 24h9" /></g> },
}

type BrowseMascotProps = { resource: ResourceType; category?: never } | { resource?: never; category: ActivityCategory }

export function BrowseMascot({ resource, category }: BrowseMascotProps) {
  const { kind, symbol } = resource ? resourceArt[resource] : modalityArt[category]
  const panda = kind === "panda"
  const coat = fur[kind]
  const earColor = panda ? "#625e57" : coat

  return (
    <svg className="palette-mascot" viewBox="0 0 120 100" aria-hidden="true" focusable="false"
      stroke="#655e50" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {resource && <ellipse cx="57" cy="89" rx="40" ry="4" fill="#655e50" opacity=".09" stroke="none" />}
      <g className="mascot-character">
        <g fill={earColor}>
          {kind === "rabbit" ? <><ellipse cx="35" cy="23" rx="8" ry="20" /><ellipse cx="55" cy="23" rx="8" ry="20" /></> :
            kind === "cat" ? <path d="M23 38 25 16 43 29M48 29 65 16 68 38" /> :
            <><circle cx="29" cy="30" r="10" /><circle cx="61" cy="30" r="10" /></>}
        </g>
        <g fill={coat}><ellipse cx="45" cy="70" rx="22" ry="18" /><rect x="18" y="29" width="54" height="42" rx="21" /></g>
        {panda && <g fill="#625e57" stroke="none"><ellipse cx="34" cy="47" rx="7" ry="8" /><ellipse cx="56" cy="47" rx="7" ry="8" /></g>}
        <g className="mascot-eyes" fill={panda ? "#fffdf5" : "#514b40"} stroke="none"><circle cx="34" cy="47" r="2.3" /><circle cx="56" cy="47" r="2.3" /></g>
        <ellipse cx="45" cy="53" rx="2" ry="1.4" fill="#514b40" stroke="none" />
        <path d="M45 54q-3 5-6 1M45 54q3 5 6 1" strokeWidth="1.3" />
        <g fill="#e8ad9f" opacity=".65" stroke="none"><ellipse cx="27" cy="54" rx="4" ry="2" /><ellipse cx="63" cy="54" rx="4" ry="2" /></g>
        <g transform={resource ? "translate(65 47) scale(.86)" : "translate(65 43) scale(.92)"} fill={resource ? "#fffdf7" : "none"}>
          <g className="mascot-prop">{symbol}</g>
        </g>
        <ellipse className="mascot-paw" cx="62" cy="73" rx="7" ry="5" fill={earColor} />
      </g>
    </svg>
  )
}

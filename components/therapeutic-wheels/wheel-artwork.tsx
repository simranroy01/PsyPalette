import { layoutWheel, sectorPath } from "@/lib/therapeutic-wheels/geometry"
import type { WheelDefinition } from "@/lib/therapeutic-wheels/model"

export function WheelArtwork({ wheel }: { wheel: WheelDefinition }) {
  return <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" aria-hidden="true" focusable="false">
    <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
    <g className="mascot-sparkle"><path d="M23 50q3 11 14 14-11 3-14 14-3-11-14-14 11-3 14-14Z" /><circle cx="71" cy="46" r="4" /></g>
    <g className="mascot-character">
      <g transform="translate(25 42) scale(.17)">
        {layoutWheel(wheel).map((segment) => <path key={segment.node.id} d={sectorPath(segment)} fill={segment.node.colour} stroke="#fffdf7" strokeWidth="5" />)}
        <circle cx="500" cy="500" r={wheel.radii[0]} fill="#fffdf7" stroke="#b6aa98" strokeWidth="6" />
        <circle cx="500" cy="500" r="484" fill="none" stroke="#b6aa98" strokeWidth="7" />
      </g>
    </g>
  </svg>
}

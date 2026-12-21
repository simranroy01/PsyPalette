import { useId } from "react"
import { paperColours, type PaperColour } from "@/lib/container-content"
import { lidPose, movingPaper, settledPaper, type PaperPose } from "./container-motion"
import type { ContainerOperation, PaperVisual } from "./container-state"

const vesselOutline = "M268 139C268 166 236 174 232 208V382Q232 436 278 443Q384 453 490 443Q536 436 536 382V208C532 174 500 166 500 139"
const vessel = `${vesselOutline}Z`

function Paper({ colour, pose, highlighted = false }: { colour: PaperColour; pose: PaperPose; highlighted?: boolean }) {
  const fill = paperColours.find((paper) => paper.id === colour)?.value ?? paperColours[0].value
  const expansion = Math.max(0, 1 - pose.fold / .75)
  const flapOpening = Math.min(1, (1 - pose.fold) / .25)
  const width = 72 + 368 * expansion
  const height = 24 + 256 * expansion
  const left = -width / 2
  const top = -height / 2
  return <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.rotation})`} strokeLinecap="round" strokeLinejoin="round">
    <g opacity={1 - expansion} stroke={highlighted ? "#718766" : "#a68e79"} strokeWidth="1.5">
      <rect x="-39" y="-16" width="78" height="32" rx="5" fill={fill} />
      <path d="M-37 14L0 -3L37 14" fill="none" />
    </g>
    <g opacity={Math.min(1, flapOpening + expansion)}>
      <rect x={left + 2} y={top + 4} width={width} height={height} rx="5" fill="#807760" opacity=".12" />
      <rect x={left} y={top} width={width} height={height} rx="5" fill={fill} stroke={highlighted ? "#718766" : "#b4a18c"} strokeWidth={highlighted ? 2.5 : 1.7} />
      <g opacity={expansion * .45} stroke="#b7a99a" strokeWidth="1.6">
        {[-.23, -.08, .07, .22].map((line) => <path key={line} d={`M${left + width * .12} ${height * line}H${-left - width * .12}`} />)}
      </g>
    </g>
    <path d={`M-37 -15L-4 ${6 - flapOpening * 43}Q0 ${9 - flapOpening * 43} 4 ${6 - flapOpening * 43}L37 -15Z`} fill={fill} stroke="#a68e79" strokeWidth="1.3" opacity={1 - expansion} />
  </g>
}

function Cork({ x, y, rotation }: { x: number; y: number; rotation: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${rotation})`} stroke="#b09779" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <path d="M-112-5Q0-19 112-5L105 19Q103 30 0 31Q-103 30-105 19Z" fill="#cbb18f" />
    <ellipse cy="-5" rx="112" ry="17" fill="#e1c8a5" />
    <path d="M-99-5Q0-23 99-5M-89 11q31 5 49 4m30 1 40-2m18 1 39-4" fill="none" stroke="#f1dbc0" strokeWidth="2.5" opacity=".8" />
    <path d="M-91 20q8 2 15 2m26 1 21 1m44-1 23-1m28-1 13-2" fill="none" stroke="#a99070" opacity=".55" strokeWidth="1.5" />
    <g fill="#b89a77" stroke="none" opacity=".55"><circle cx="-67" cy="-7" r="2" /><circle cx="-27" cy="-3" r="2.3" /><circle cx="17" cy="-12" r="1.7" /><circle cx="62" cy="-4" r="2" /></g>
  </g>
}

export function JarIllustration({ slips = [], open = true, operation = null, selectedId = null, onSelect }: {
  slips?: readonly PaperVisual[]; open?: boolean; operation?: ContainerOperation | null; selectedId?: number | null; onSelect?: (id: number) => void
}) {
  const id = useId()
  const rear = `${id}-rear`
  const front = `${id}-front`
  const interior = `${id}-interior`
  const above = `${id}-above`
  const moving = operation && "id" in operation ? slips.find((slip) => slip.id === operation.id) : undefined
  const motion = moving && operation && "id" in operation ? movingPaper(moving.slot, operation.kind, operation.progress) : undefined
  const lid = lidPose(open, operation)
  const selectable = Boolean(onSelect && open && !operation && selectedId === null)
  const resting = slips.filter((slip) => slip.id !== moving?.id && slip.id !== selectedId).sort((a, b) => a.slot - b.slot)

  return <g>
    <defs>
      <linearGradient id={rear} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#a8c9bd" stopOpacity=".48" /><stop offset=".12" stopColor="#e1f0e8" stopOpacity=".66" /><stop offset=".46" stopColor="#fffdf7" stopOpacity=".6" /><stop offset=".82" stopColor="#e5eee5" stopOpacity=".66" /><stop offset="1" stopColor="#9ab9ad" stopOpacity=".5" /></linearGradient>
      <linearGradient id={front} x1="0" x2="1"><stop stopColor="#e6f4ee" stopOpacity=".35" /><stop offset=".2" stopColor="#fffdf7" stopOpacity=".11" /><stop offset=".68" stopColor="#f8fff9" stopOpacity=".09" /><stop offset="1" stopColor="#a6c3b6" stopOpacity=".25" /></linearGradient>
      <clipPath id={interior}><path d={vessel} /></clipPath>
      <clipPath id={above}><rect width="760" height="139" /></clipPath>
    </defs>
    <ellipse cx="384" cy="456" rx="169" ry="17" fill="#8e8879" opacity=".13" />
    <ellipse cx="638" cy="449" rx="104" ry="10" fill="#8e8879" opacity={open && !operation ? ".12" : "0"} />
    <path d={vessel} fill={`url(#${rear})`} />
    <path d={vesselOutline} fill="none" stroke="#98b2a5" strokeWidth="2.5" strokeLinejoin="round" />
    <ellipse cx="384" cy="139" rx="116" ry="22" fill="#d6e6d9" stroke="#91ab9d" strokeWidth="2.4" />
    <ellipse cx="384" cy="139" rx="104" ry="15.5" fill="#bed2c5" stroke="#a3bbad" strokeWidth="1.7" />
    <g clipPath={`url(#${interior})`}>
      {resting.map((slip) => <g key={slip.id} data-container-slip={slip.id} role={selectable ? "button" : undefined} tabIndex={selectable ? 0 : undefined}
        aria-label={selectable ? `Read slip ${slip.id}` : undefined} style={selectable ? { cursor: "pointer" } : undefined}
        onClick={selectable ? () => onSelect?.(slip.id) : undefined} onKeyDown={selectable ? (event) => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelect?.(slip.id) }
        } : undefined}>
        <Paper colour={slip.colour} pose={settledPaper(slip.slot)} />
      </g>)}
      {moving && motion?.crossing && <Paper colour={moving.colour} pose={motion} highlighted={operation?.kind === "retrieve"} />}
    </g>
    <path d={vessel} fill={`url(#${front})`} pointerEvents="none" />
    <path d={vesselOutline} fill="none" stroke="#96b2a6" strokeWidth="2.3" pointerEvents="none" />
    <g fill="none" strokeLinecap="round" pointerEvents="none">
      <path d="M246 212Q245 192 266 182M247 231V367Q247 403 263 415" stroke="#fffdf7" strokeWidth="7" opacity=".69" />
      <path d="M519 213V273" stroke="#f7fbf5" strokeWidth="5" opacity=".66" />
      <path d="M251 405Q253 435 286 437Q384 448 487 435Q517 430 519 406" stroke="#93b1a3" strokeWidth="4" opacity=".4" />
      <path d="M274 432Q384 442 493 432" stroke="#fffdf7" strokeWidth="2.5" opacity=".7" />
      <path d="M268 139Q384 167 500 139" stroke="#97b4a7" strokeWidth="4.8" />
      <path d="M276 145Q384 164 492 145" stroke="#f3faf3" strokeWidth="2.3" />
    </g>
    {moving && motion && (motion.crossing ? <g clipPath={`url(#${above})`}><Paper colour={moving.colour} pose={motion} highlighted={operation?.kind === "retrieve"} /></g> : <Paper colour={moving.colour} pose={motion} highlighted={operation?.kind === "retrieve"} />)}
    <g data-container-lid="" transform={`translate(${lid.x} ${lid.y}) rotate(${lid.rotation})`}><Cork x={0} y={0} rotation={0} /></g>
  </g>
}

export function ContainerArtwork() {
  const slips: PaperVisual[] = [{ id: 1, colour: "pink", slot: 0 }, { id: 2, colour: "sage", slot: 1 }, { id: 3, colour: "butter", slot: 2 }, { id: 4, colour: "blue", slot: 4 }, { id: 5, colour: "lavender", slot: 6 }]
  return <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
    <g className="mascot-sparkle"><path d="M25 54q3 11 14 14-11 3-14 14-2-11-14-14 12-3 14-14Z" /><circle cx="63" cy="48" r="4" /><circle cx="190" cy="86" r="3" /></g>
    <g className="mascot-character"><g transform="translate(-21 49) scale(.365)"><JarIllustration slips={slips} open={false} /></g></g>
  </svg>
}

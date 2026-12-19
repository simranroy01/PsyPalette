import { piecePosition, pieces, projectBoard, type PieceKind, type PieceTone } from "./chessboard-motion"

const colors = {
  ivory: { body: "#f6e7ce", accent: "#e8d4b5", outline: "#ad987e", light: "#fff4df" },
  brown: { body: "#c8a48e", accent: "#b9947e", outline: "#987b69", light: "#dbc0aa" },
} as const

export function ChessPiece({ kind, tone }: { kind: PieceKind; tone: PieceTone }) {
  const { body, accent, outline, light } = colors[tone]
  const pedestal = "M-13-15C-11-24-6-31-6-43H6C6-31 11-24 13-15Z"
  return <g stroke={outline} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill={body}>
    <path d="M-19-8Q-21-2-15 1Q0 7 15 1Q21-2 19-8Z" fill={accent} />
    <ellipse cy="-8" rx="19" ry="6.5" fill={body} />
    {kind === "pawn" && <>
      <path d={pedestal} />
      <ellipse cy="-35" rx="11" ry="4" fill={accent} />
      <circle cy="-46" r="10" />
      <path d="M-5-51q3-4 7-2" stroke={light} strokeWidth="2.5" fill="none" />
    </>}
    {kind === "rook" && <>
      <path d="M-13-15Q-8-26-9-44H9Q8-26 13-15Z" />
      <path d="M-14-44v-15h7v7h4v-7h6v7h4v-7h7v15l-3 4H-11Z" />
      <path d="M-12-44Q0-40 12-44" fill="none" stroke={outline} />
    </>}
    {kind === "knight" && <>
      <path d="M-15-14C-15-29-5-35 1-43L-12-39Q-19-39-20-45L-12-54Q-10-60-4-61L-5-69Q2-69 6-61C20-56 20-36 15-14Z" />
      <path d="M7-59Q17-47 12-34L8-22" fill="none" stroke={accent} strokeWidth="3" />
      <circle cx="-5" cy="-51" r="2.2" fill={outline} stroke="none" />
      <path d="M-17-45l5-1" stroke={outline} fill="none" strokeWidth="1.5" />
    </>}
    {kind === "bishop" && <>
      <path d="M-14-15Q-8-28-7-48H7Q8-28 14-15Z" />
      <ellipse cy="-44" rx="12" ry="4" fill={accent} />
      <path d="M0-74C4-68 12-63 12-56Q12-46 0-46Q-12-46-12-56C-12-63-4-68 0-74Z" />
      <path d="M7-67l-8 11" fill="none" stroke={outline} strokeWidth="2.5" />
      <circle cy="-75" r="3.2" fill={body} />
    </>}
    {kind === "queen" && <>
      <path d="M-15-15Q-7-32-7-54H7Q7-32 15-15Z" />
      <ellipse cy="-49" rx="13" ry="4.3" fill={accent} />
      <path d="M-12-54l-6-19 10 7 8-15 8 15 10-7-6 19Q0-49-12-54Z" />
      <g fill={light}><circle cx="-18" cy="-73" r="3" /><circle cy="-81" r="3" /><circle cx="18" cy="-73" r="3" /></g>
    </>}
    {kind === "king" && <>
      <path d="M-15-15Q-8-32-8-53H8Q8-32 15-15Z" />
      <ellipse cy="-50" rx="13" ry="4.5" fill={accent} />
      <path d="M-11-53Q-18-62-11-68Q-5-73 0-64Q5-73 11-68Q18-62 11-53Z" />
      <path d="M-3-63v-11h-8v-6h8v-8h6v8h8v6H3v11Z" fill={body} />
    </>}
    <ellipse cy="-14" rx="14.5" ry="4" fill={accent} />
    <path d="M-13-9Q0-5 13-9" stroke={light} strokeWidth="1.5" fill="none" />
  </g>
}

function squarePoints(col: number, row: number) {
  return [projectBoard(col, row), projectBoard(col + 1, row), projectBoard(col + 1, row + 1), projectBoard(col, row + 1)]
    .map(({ x, y }) => `${x},${y}`).join(" ")
}

function BoardSurface() {
  return <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="380" cy="437" rx="312" ry="24" fill="#8f8979" opacity=".13" />
    <path d="M63 411H697V427q0 11-13 11H76q-13 0-13-11Z" fill="#cdb79c" stroke="#a99a85" strokeWidth="2.6" />
    <path d="M80 429H680" stroke="#bca487" strokeWidth="2" />
    <path d="M175 110q3-5 9-5h392q6 0 9 5l112 300q4 10-7 10H70q-11 0-7-10Z" fill="#e6d4bb" stroke="#ae9b84" strokeWidth="2.6" />
    {Array.from({ length: 8 }, (_, row) => Array.from({ length: 8 }, (_, col) => <polygon key={`${row}-${col}`} points={squarePoints(col, row)} fill={(col + row) % 2 === 0 ? "#f7edcf" : "#c8d6b2"} stroke="#b9bea3" strokeWidth=".65" />))}
    <path d="M184 116H576L688 414H72Z" fill="none" stroke="#a6a78c" strokeWidth="1.9" />
    <path d="M84 424H676" stroke="#f4e4c9" strokeWidth="2.3" />
  </g>
}

const miniatureIds = new Set(["rear-queen", "rear-king", "notice-knight", "notice-bishop", "front-rook", "front-queen"])

export function IllustratedChessboard({ time = 0, miniature = false }: { time?: number; miniature?: boolean }) {
  const positioned = pieces.filter((piece) => !miniature || miniatureIds.has(piece.id)).map((piece) => piecePosition(piece, time)).sort((a, b) => a.y - b.y)
  return <g>
    <BoardSurface />
    {positioned.map((piece) => <ellipse key={`${piece.id}-shadow`} cx={piece.x + 2} cy={piece.y + 2} rx={21 * piece.scale} ry={7 * piece.scale} fill="#786d5e" opacity=".17" />)}
    {positioned.map((piece) => <g key={piece.id} data-chess-piece={piece.id} transform={`translate(${piece.x} ${piece.y}) scale(${piece.scale * (miniature ? 1.22 : 1)})`}><ChessPiece kind={piece.kind} tone={piece.tone} /></g>)}
  </g>
}

export function ChessboardArtwork() {
  return <svg className="palette-mascot activity-portrait act-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
    <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
    <g className="mascot-sparkle"><path d="M25 54q3 11 14 14-11 3-14 14-2-11-14-14 12-3 14-14Z" /><circle cx="63" cy="48" r="4" /><circle cx="190" cy="86" r="3" /></g>
    <g className="mascot-character"><g transform="translate(14 92) scale(.27)"><IllustratedChessboard miniature /></g></g>
  </svg>
}

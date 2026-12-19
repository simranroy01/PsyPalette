export type PieceKind = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king"
export type PieceTone = "ivory" | "brown"

type Square = { col: number; row: number }
type Piece = Square & { id: string; kind: PieceKind; tone: PieceTone; destination?: Square; offset?: number }

// Each moving piece has its own pair of unoccupied squares. No captures or scores.
export const pieces: readonly Piece[] = [
  { id: "rear-rook", kind: "rook", tone: "brown", col: 0, row: 0 },
  { id: "rear-queen", kind: "queen", tone: "ivory", col: 2, row: 0 },
  { id: "rear-king", kind: "king", tone: "brown", col: 4, row: 0 },
  { id: "rear-bishop", kind: "bishop", tone: "ivory", col: 6, row: 0 },
  { id: "left-pawn", kind: "pawn", tone: "brown", col: 0, row: 2 },
  { id: "right-pawn", kind: "pawn", tone: "ivory", col: 7, row: 2 },
  { id: "notice-pawn", kind: "pawn", tone: "ivory", col: 2, row: 3, destination: { col: 3, row: 3 }, offset: 0 },
  { id: "notice-bishop", kind: "bishop", tone: "brown", col: 5, row: 3, destination: { col: 4, row: 3 }, offset: 1.2 },
  { id: "left-bishop", kind: "bishop", tone: "ivory", col: 0, row: 4 },
  { id: "right-knight", kind: "knight", tone: "brown", col: 7, row: 4 },
  { id: "notice-knight", kind: "knight", tone: "ivory", col: 2, row: 5, destination: { col: 3, row: 5 }, offset: 2.4 },
  { id: "notice-rook", kind: "rook", tone: "brown", col: 5, row: 5, destination: { col: 4, row: 5 }, offset: 3.3 },
  { id: "front-rook", kind: "rook", tone: "ivory", col: 1, row: 7 },
  { id: "front-knight", kind: "knight", tone: "brown", col: 6, row: 7 },
  { id: "front-king", kind: "king", tone: "ivory", col: 0, row: 7 },
  { id: "front-queen", kind: "queen", tone: "brown", col: 7, row: 7 },
]

export function projectBoard(col: number, row: number) {
  const depth = row / 8
  return { x: 380 + (col - 4) * (49 + 28 * depth), y: 116 + 298 * (.78 * depth + .22 * depth * depth) }
}

export function ease(value: number) {
  const limited = Math.max(0, Math.min(1, value))
  return limited * limited * (3 - 2 * limited)
}

export function piecePosition(piece: Piece, time: number) {
  const cycle = (time + (piece.offset ?? 0)) % 7.8
  const progress = piece.destination ? (cycle < 3.9 ? ease((cycle - .7) / 1.8) : 1 - ease((cycle - 4.6) / 1.8)) : 0
  const col = piece.col + ((piece.destination?.col ?? piece.col) - piece.col) * progress
  const row = piece.row + ((piece.destination?.row ?? piece.row) - piece.row) * progress
  const position = projectBoard(col + .5, row + .5)
  return { ...piece, ...position, scale: .76 + (row + .5) / 8 * .32 }
}

export const reflectionTime = 4
export const revealDuration = 3.4

export function cameraTransform(reveal: number) {
  const progress = ease(reveal)
  const zoom = 2.35 - 1.35 * progress
  const centerY = 253 - 3 * progress
  return `translate(380 250) scale(${zoom}) translate(-380 ${-centerY})`
}

import type { Metadata } from "next"
import { ChessboardMetaphor } from "@/components/act-metaphors/chessboard/chessboard-metaphor"
import { chessboardContent } from "@/lib/act-metaphor-data"

export const metadata: Metadata = { title: `${chessboardContent.title} | PsyPalette` }

export default function ChessboardPage() {
  return <ChessboardMetaphor />
}

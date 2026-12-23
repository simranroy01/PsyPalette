import { WheelArtwork } from "@/components/therapeutic-wheels/wheel-artwork"
import { wheelThumbnails } from "@/lib/therapeutic-wheels/thumbnails"
import { MetaphorArtwork } from "@/components/act-metaphors/metaphor-artwork"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import { BusArtwork } from "@/components/act-metaphors/bus/bus-illustration"
import { AnchorArtwork } from "@/components/act-metaphors/anchor/anchor-illustration"
import { QuicksandArtwork } from "@/components/act-metaphors/quicksand/quicksand-illustration"
import { GuestArtwork } from "@/components/act-metaphors/unwelcome-guest/guest-illustration"
import { FingerTrapArtwork } from "@/components/act-metaphors/finger-trap/trap-illustration"
import { ChessboardArtwork } from "@/components/act-metaphors/chessboard/chessboard-illustration"
import { ContainerArtwork } from "@/components/container-exercise/container-illustration"

const props = {
  rabbit: "heart",
  cat: "cards",
  bear: "book",
  frog: "basket",
  fox: "map",
} as const

export function ActivityArtwork({ mascot }: { mascot: keyof typeof props | "stream" | "monster" | "bus" | "anchor" | "quicksand" | "unwelcome-guest" | "finger-trap" | "chessboard" | "container" | "emotion-wheel" | "ifs-wheel" | "dbt-wheel" | "schema-wheel" }) {
  if (mascot === "emotion-wheel") return <WheelArtwork wheel={wheelThumbnails["emotion-wheel"]} />
  if (mascot === "ifs-wheel") return <WheelArtwork wheel={wheelThumbnails["ifs-wheel"]} />
  if (mascot === "dbt-wheel") return <WheelArtwork wheel={wheelThumbnails["dbt-wheel"]} />
  if (mascot === "schema-wheel") return <WheelArtwork wheel={wheelThumbnails["schema-wheel"]} />
  if (mascot === "container") return <ContainerArtwork />
  if (mascot === "chessboard") return <ChessboardArtwork />
  if (mascot === "finger-trap") return <FingerTrapArtwork />
  if (mascot === "unwelcome-guest") return <GuestArtwork />
  if (mascot === "quicksand") return <QuicksandArtwork />
  if (mascot === "anchor") return <AnchorArtwork />
  if (mascot === "bus") return <BusArtwork />
  if (mascot === "stream" || mascot === "monster") return <MetaphorArtwork kind={mascot} />

  if (mascot === "rabbit") {
    return (
      <svg className="palette-mascot activity-portrait rabbit-card-art" viewBox="0 0 210 218" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
        <path className="mascot-blob" d="M210 102C159 83 99 93 68 113 29 138 17 181 41 218h169Z" />
        <g className="mascot-sparkle">
          <path d="M25 54c2 9 5 12 14 14-9 3-12 6-14 15-3-9-6-12-15-15 9-2 12-5 15-14Z" />
          <circle cx="43" cy="42" r="4" />
          <circle cx="187" cy="94" r="4" />
        </g>
        <g className="mascot-character">
          <g fill="#f5ead9" stroke="#b49d8a" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M81 103C62 80 49 47 56 31c5-12 17-11 26-1 13 14 23 40 25 64Z" />
            <path d="M115 95c-2-24 1-55 12-73 7-11 18-10 24 1 9 17 6 50-1 77Z" />
            <path d="M80 166c-18 13-26 34-23 57h113c2-25-8-46-27-58Z" />
          </g>
          <path fill="#ebc7b8" d="M85 85C71 65 63 43 67 35c7-7 24 24 29 48Zm41-2c0-22 5-52 13-55 9-3 9 27 3 55Z" />
          <path fill="#f9f0e2" stroke="#b49d8a" strokeWidth="1.8" d="M111 77c32 0 52 17 59 36 8 7 12 17 10 28-4 22-30 35-64 36-36 1-63-12-68-34-3-12 2-22 10-30 7-19 27-35 53-36Z" />
          <g fill="#e8b5af">
            <ellipse cx="72" cy="140" rx="11" ry="6" />
            <ellipse cx="152" cy="140" rx="11" ry="6" />
          </g>
          <g fill="#5e4f44">
            <ellipse cx="88" cy="126" rx="4.2" ry="5.4" />
            <ellipse cx="137" cy="126" rx="4.2" ry="5.4" />
          </g>
          <ellipse cx="112" cy="136" rx="3.4" ry="2.3" fill="#b77f73" />
          <path d="M112 138q-3 7-8 3m8-3q3 7 8 3" fill="none" stroke="#5e4f44" strokeWidth="1.8" strokeLinecap="round" />
          <path fill="#e8ad9f" stroke="#c78e81" strokeWidth="1.5" d="M112 213c-10-6-39-23-39-40 0-17 25-23 39-5 13-18 39-12 39 5 0 17-28 34-39 40Z" />
          <g fill="#f5ead9" stroke="#b49d8a" strokeWidth="1.8" strokeLinecap="round">
            <path d="M64 190c2-9 11-14 19-10 6 3 10 11 7 16-3 6-13 7-21 2-3-2-5-5-5-8Z" />
            <path d="M159 190c-2-9-11-14-19-10-6 3-10 11-7 16 3 6 13 7 21 2 3-2 5-5 5-8Z" />
          </g>
        </g>
      </svg>
    )
  }

  return <PaletteMascot kind={mascot} prop={props[mascot]} scene />
}

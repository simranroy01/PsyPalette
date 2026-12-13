import { PaletteMascot } from "@/components/ui/palette-mascot"

const props = {
  rabbit: "heart",
  cat: "cards",
  bear: "book",
  frog: "basket",
  fox: "map",
} as const

export function ActivityArtwork({ mascot }: { mascot: keyof typeof props }) {
  return <PaletteMascot kind={mascot} prop={props[mascot]} scene />
}

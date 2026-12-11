import type { IllustrationTone } from "@/components/ui/illustration"

export type SortingArtwork = { src: string; width: number; height: number }

export type SortingItem = {
  id: string
  label: string
  description: string
  artwork: SortingArtwork
  associatedZone?: string
}

export type SortingZone = {
  id: string
  title: string
  tone: IllustrationTone
  artwork: SortingArtwork
  capacity?: number
}

export type SortingCompletion =
  | { mode: "associated" }
  | { mode: "all-placed" }
  | { mode: "open"; minimumPlaced: number }

export type SortingExercise = {
  id: string
  title: string
  description: string
  tone: IllustrationTone
  cover: SortingArtwork
  items: readonly SortingItem[]
  zones: readonly SortingZone[]
  completion: SortingCompletion
}

const artwork = (name: string, width = 320, height = 320): SortingArtwork => ({
  src: `/sorting/${name}.webp`,
  width,
  height,
})

export const collectionsCover = artwork("collections-cover", 600, 400)
const basket = artwork("basket")
const tray = artwork("tray")

// Replaceable, nonclinical demonstration content.
export const sortingExercises: readonly SortingExercise[] = [
  {
    id: "little-collections",
    title: "Little Collections",
    description: "Gather woodland finds in one basket and sights from the sky in the other.",
    tone: "sage",
    cover: collectionsCover,
    items: [
      { id: "acorn", label: "Acorn", description: "A nut from an oak tree.", artwork: artwork("acorn"), associatedZone: "woodland" },
      { id: "moon", label: "Moon", description: "A crescent visible in the sky.", artwork: artwork("moon"), associatedZone: "sky" },
      { id: "mushroom", label: "Mushroom", description: "A little mushroom on the woodland floor.", artwork: artwork("mushroom"), associatedZone: "woodland" },
      { id: "cloud", label: "Cloud", description: "A puff of cloud in the sky.", artwork: artwork("cloud"), associatedZone: "sky" },
    ],
    zones: [
      { id: "woodland", title: "Woodland", tone: "sage", artwork: basket, capacity: 2 },
      { id: "sky", title: "Sky", tone: "blue", artwork: basket, capacity: 2 },
    ],
    completion: { mode: "associated" },
  },
  {
    id: "my-colour-palette",
    title: "My Colour Palette",
    description: "Arrange pastel objects into collections of your own choosing.",
    tone: "lavender",
    cover: artwork("palette-cover", 600, 400),
    items: [
      { id: "cup", label: "Teacup", description: "A blush-pink teacup.", artwork: artwork("cup") },
      { id: "button", label: "Button", description: "A powder-blue wooden button.", artwork: artwork("button") },
      { id: "ribbon", label: "Ribbon", description: "A lavender ribbon tied in a bow.", artwork: artwork("ribbon") },
      { id: "spool", label: "Spool", description: "A spool of butter-yellow thread.", artwork: artwork("spool") },
    ],
    zones: [
      { id: "first-tray", title: "First tray", tone: "blush", artwork: tray },
      { id: "second-tray", title: "Second tray", tone: "lavender", artwork: tray },
      { id: "third-tray", title: "Third tray", tone: "butter", artwork: tray },
    ],
    completion: { mode: "open", minimumPlaced: 1 },
  },
]

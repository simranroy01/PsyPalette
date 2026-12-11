import type { IllustrationTone } from "@/components/ui/illustration"
import { gardenCover } from "./story-data"
import { collectionsCover } from "./sorting-data"
import { connectionsCover } from "./mapping-data"

export const categories = ["CBT", "DBT", "ACT", "IFS", "EMDR", "Schema Therapy", "General Tools"] as const
export type ActivityCategory = (typeof categories)[number]

export type Activity = {
  id: string
  title: string
  category: ActivityCategory
  format: string
  tone: IllustrationTone
  image: { src: string; width: number; height: number }
  featured: boolean
  demonstration: boolean
} & (
  | { availability: "available"; route: `/activities/${string}` }
  | { availability: "planned"; route: null }
)

export const animatedStoriesActivity = {
  id: "animation-sample",
  title: "Animated Stories",
  category: "General Tools",
  format: "Interactive storytelling",
  tone: "sage",
  availability: "available",
  route: "/activities/animated-stories",
  featured: true,
  demonstration: true,
  image: gardenCover,
} as const satisfies Activity

export const emotionExplorer = {
  id: "emotion-explorer",
  title: "Emotion Explorer",
  category: "General Tools",
  format: "Interactive wheel",
  tone: "lavender",
  availability: "available",
  route: "/activities/emotion-explorer",
  featured: true,
  demonstration: true,
  image: { src: "/activity-emotion-explorer.webp", width: 720, height: 360 },
} as const satisfies Activity

export const flashcards = {
  id: "flashcards",
  title: "Flashcards",
  category: "General Tools",
  format: "Card deck",
  tone: "blush",
  availability: "available",
  route: "/activities/flashcards",
  featured: true,
  demonstration: true,
  image: { src: "/activity-flashcards.webp", width: 400, height: 400 },
} as const satisfies Activity

export const sortingStudio = {
  id: "sorting-layout",
  title: "Sorting Studio",
  category: "General Tools",
  format: "Illustrated sorting",
  tone: "blue",
  availability: "available",
  route: "/activities/sorting-studio",
  featured: true,
  demonstration: true,
  image: collectionsCover,
} as const satisfies Activity

export const mappingStudio = {
  id: "mapping-studio",
  title: "Mapping Studio",
  category: "General Tools",
  format: "Illustrated visual mapping",
  tone: "lavender",
  availability: "available",
  route: "/activities/mapping-studio",
  featured: true,
  demonstration: true,
  image: connectionsCover,
} as const satisfies Activity

// Add therapeutic content only after client approval.
export const activities: readonly Activity[] = [
  emotionExplorer,
  flashcards,
  animatedStoriesActivity,
  sortingStudio,
  mappingStudio,
]

export function getActivity(id: string) {
  return activities.find((activity) => activity.id === id)
}

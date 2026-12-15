import { leavesContent, tugContent } from "./act-metaphor-data"
import type { IllustrationTone } from "@/components/ui/illustration"
import { approaches, resourceTypes, type ActivityCategory, type ResourceType } from "./resource-library"

export type Activity = {
  id: string
  title: string
  category: ActivityCategory
  format: string
  tone: IllustrationTone | "peach"
  description: string
  resourceType: ResourceType
  mascot: "rabbit" | "cat" | "bear" | "frog" | "fox" | "stream" | "monster"
  featured: boolean
  demonstration: boolean
  draft?: boolean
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
  description: "Watch little stories come to life.",
  resourceType: "interactive-tools",
  mascot: "bear",
} as const satisfies Activity

export const emotionExplorer = {
  id: "emotion-explorer",
  title: "Emotion Explorer",
  category: "General Tools",
  format: "Interactive wheel",
  tone: "sage",
  availability: "available",
  route: "/activities/emotion-explorer",
  featured: true,
  demonstration: true,
  description: "Discover your feelings.",
  resourceType: "interactive-tools",
  mascot: "rabbit",
} as const satisfies Activity

export const flashcards = {
  id: "flashcards",
  title: "Flashcards",
  category: "General Tools",
  format: "Card deck",
  tone: "blue",
  availability: "available",
  route: "/activities/flashcards",
  featured: true,
  demonstration: true,
  description: "Discover one card at a time.",
  resourceType: "flashcards",
  mascot: "cat",
} as const satisfies Activity

export const traumaResponses = {
  id: "trauma-responses",
  title: "Trauma Responses",
  category: "General Tools",
  format: "Flashcard collection",
  tone: "peach",
  availability: "available",
  route: "/activities/flashcards/trauma-responses",
  featured: true,
  demonstration: false,
  draft: true,
  description: "24 client-supplied cards across Fight, Flight, Freeze, Fawn, Flood and Flop.",
  resourceType: "flashcards",
  mascot: "cat",
} as const satisfies Activity

export const showTraumaDraft = process.env.NODE_ENV === "development"

export const sortingStudio = {
  id: "sorting-layout",
  title: "Sorting Studio",
  category: "General Tools",
  format: "Illustrated sorting",
  tone: "peach",
  availability: "available",
  route: "/activities/sorting-studio",
  featured: true,
  demonstration: true,
  description: "Arrange, explore and discover.",
  resourceType: "interactive-tools",
  mascot: "frog",
} as const satisfies Activity

export const mappingStudio = {
  id: "mapping-studio",
  title: "Mapping Studio",
  category: "General Tools",
  format: "Illustrated visual mapping",
  tone: "butter",
  availability: "available",
  route: "/activities/mapping-studio",
  featured: true,
  demonstration: true,
  description: "Explore ideas and connections.",
  resourceType: "interactive-tools",
  mascot: "fox",
} as const satisfies Activity

export const leavesOnAStream = {
  id: "leaves-on-a-stream",
  title: leavesContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "blue",
  availability: "available",
  route: "/activities/leaves-on-a-stream",
  featured: true,
  demonstration: false,
  description: leavesContent.description,
  resourceType: "interactive-tools",
  mascot: "stream",
} as const satisfies Activity

export const tugOfWarWithAMonster = {
  id: "tug-of-war-with-a-monster",
  title: tugContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "peach",
  availability: "available",
  route: "/activities/tug-of-war-with-a-monster",
  featured: true,
  demonstration: false,
  description: tugContent.description,
  resourceType: "interactive-tools",
  mascot: "monster",
} as const satisfies Activity

// Add therapeutic content only after client approval.
export const activities: readonly Activity[] = [
  emotionExplorer,
  flashcards,
  ...(showTraumaDraft ? [traumaResponses] : []),
  animatedStoriesActivity,
  sortingStudio,
  mappingStudio,
  leavesOnAStream,
  tugOfWarWithAMonster,
]

export function getActivity(id: string) {
  return activities.find((activity) => activity.id === id)
}

export function matchesResource(activity: Activity, search: string) {
  const type = resourceTypes.find(({ id }) => id === activity.resourceType)?.label
  const approach = approaches.find(({ id }) => id === activity.category)?.label
  return [activity.title, activity.description, activity.category, approach, type, activity.format]
    .join(" ").toLowerCase().includes(search)
}

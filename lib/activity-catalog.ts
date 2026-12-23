import { showWheelDraft } from "./therapeutic-wheels/preview"
import { anchorContent, busContent, chessboardContent, fingerTrapContent, leavesContent, quicksandContent, tugContent, unwelcomeGuestContent } from "./act-metaphor-data"
import { containerContent } from "./container-content"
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
  mascot: "rabbit" | "cat" | "bear" | "frog" | "fox" | "stream" | "monster" | "bus" | "anchor" | "quicksand" | "unwelcome-guest" | "finger-trap" | "chessboard" | "container" | "emotion-wheel" | "ifs-wheel" | "dbt-wheel" | "schema-wheel"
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
  mascot: showWheelDraft ? "emotion-wheel" : "rabbit",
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
  demonstration: false,
  description: "Discover one card at a time.",
  resourceType: "flashcards",
  mascot: "cat",
} as const satisfies Activity

export const traumaResponses = {
  id: "trauma-responses",
  title: "Trauma Responses",
  tone: "peach",
  route: "/activities/flashcards/trauma-responses",
  description: "Fight, Flight, Freeze, Fawn, Flood and Flop.",
} as const

export const showTraumaDraft = process.env.NODE_ENV === "development"
  || process.env.NEXT_PUBLIC_PSYPALETTE_TRAUMA_PREVIEW === "true"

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

export const passengersOnTheBus = {
  id: "passengers-on-the-bus",
  title: busContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "butter",
  availability: "available",
  route: "/activities/passengers-on-the-bus",
  featured: false,
  demonstration: false,
  description: busContent.description,
  resourceType: "interactive-tools",
  mascot: "bus",
} as const satisfies Activity

export const droppingAnchor = {
  id: "dropping-anchor",
  title: anchorContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "blue",
  availability: "available",
  route: "/activities/dropping-anchor",
  featured: false,
  demonstration: false,
  description: anchorContent.description,
  resourceType: "interactive-tools",
  mascot: "anchor",
} as const satisfies Activity

export const quicksand = {
  id: "quicksand",
  title: quicksandContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "peach",
  availability: "available",
  route: "/activities/quicksand",
  featured: false,
  demonstration: false,
  description: quicksandContent.description,
  resourceType: "interactive-tools",
  mascot: "quicksand",
} as const satisfies Activity

export const unwelcomeGuest = {
  id: "the-unwelcome-guest",
  title: unwelcomeGuestContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "butter",
  availability: "available",
  route: "/activities/the-unwelcome-guest",
  featured: false,
  demonstration: false,
  description: unwelcomeGuestContent.description,
  resourceType: "interactive-tools",
  mascot: "unwelcome-guest",
} as const satisfies Activity

export const chineseFingerTrap = {
  id: "chinese-finger-trap",
  title: fingerTrapContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "blue",
  availability: "available",
  route: "/activities/chinese-finger-trap",
  featured: false,
  demonstration: false,
  description: fingerTrapContent.description,
  resourceType: "interactive-tools",
  mascot: "finger-trap",
} as const satisfies Activity

export const chessboard = {
  id: "the-chessboard",
  title: chessboardContent.title,
  category: "ACT",
  format: "Animated metaphor",
  tone: "peach",
  availability: "available",
  route: "/activities/the-chessboard",
  featured: false,
  demonstration: false,
  description: chessboardContent.description,
  resourceType: "interactive-tools",
  mascot: "chessboard",
} as const satisfies Activity

export const containerExercise = {
  id: "container-exercise",
  title: containerContent.title,
  category: "EMDR",
  format: "Interactive exercise",
  tone: "sage",
  availability: "available",
  route: "/activities/container-exercise",
  featured: false,
  demonstration: true,
  description: containerContent.description,
  resourceType: "interactive-tools",
  mascot: "container",
} as const satisfies Activity

export const ifsWheelActivity = {
  id: "ifs-parts-mapping-wheel",
  title: "IFS Parts Mapping Wheel",
  category: "IFS",
  format: "Interactive wheel",
  tone: "blue",
  availability: "available",
  route: "/activities/ifs-parts-mapping-wheel",
  featured: false,
  demonstration: true,
  description: "Explore parts and their inner dialogue.",
  resourceType: "interactive-tools",
  mascot: "ifs-wheel",
} as const satisfies Activity

export const dbtWheelActivity = {
  id: "dbt-skills-wheel",
  title: "DBT Skills Wheel",
  category: "DBT",
  format: "Interactive wheel",
  tone: "peach",
  availability: "available",
  route: "/activities/dbt-skills-wheel",
  featured: false,
  demonstration: true,
  description: "Explore the four DBT skill categories.",
  resourceType: "interactive-tools",
  mascot: "dbt-wheel",
} as const satisfies Activity

export const schemaWheelActivity = {
  id: "schema-modes-wheel",
  title: "Schema Modes Wheel",
  category: "Schema Therapy",
  format: "Interactive wheel",
  tone: "butter",
  availability: "available",
  route: "/activities/schema-modes-wheel",
  featured: false,
  demonstration: true,
  description: "Explore modes, beliefs and associated experiences.",
  resourceType: "interactive-tools",
  mascot: "schema-wheel",
} as const satisfies Activity
// Add therapeutic content only after client approval.
export const activities: readonly Activity[] = [
  emotionExplorer,
  flashcards,
  animatedStoriesActivity,
  sortingStudio,
  mappingStudio,
  leavesOnAStream,
  tugOfWarWithAMonster,
  passengersOnTheBus,
  droppingAnchor,
  quicksand,
  unwelcomeGuest,
  chineseFingerTrap,
  chessboard,
  containerExercise,
  ...(showWheelDraft ? [ifsWheelActivity, dbtWheelActivity, schemaWheelActivity] : []),
]

export function getActivity(id: string) {
  return activities.find((activity) => activity.id === id)
}

export function matchesResource(activity: Activity, search: string) {
  const type = resourceTypes.find(({ id }) => id === activity.resourceType)?.label
  const approach = approaches.find(({ id }) => id === activity.category)?.label
  const collection = showTraumaDraft && activity.id === flashcards.id ? traumaResponses : undefined
  return [activity.title, activity.description, activity.category, approach, type, activity.format, collection?.title, collection?.description]
    .join(" ").toLowerCase().includes(search)
}

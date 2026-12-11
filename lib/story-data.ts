import type { IllustrationTone } from "@/components/ui/illustration"
import type { StoryEffect, StoryMotion } from "./story-motion"

export type StoryArtwork = { src: string; width: number; height: number }
export type StoryLayer = {
  id: string
  artwork: StoryArtwork
  left: number
  bottom: number
  width: number
  motion?: StoryMotion
}

export type StoryScene = {
  id: string
  title: string
  description: string
  imageDescription: string
  background: StoryArtwork
  layers: readonly StoryLayer[]
  atmosphere?: "pastel" | "evening"
  decoration?: "sparkles"
  action?: {
    label: string
    completedLabel: string
    feedback: string
    effect: StoryEffect
    required?: boolean
  }
}

export type AnimatedStory = {
  id: string
  title: string
  description: string
  tone: IllustrationTone
  cover: StoryArtwork
  scenes: readonly [StoryScene, ...StoryScene[]]
  ending: string
}

function artwork(name: string, width: number, height: number): StoryArtwork {
  return { src: `/stories/${name}.webp`, width, height }
}

export const gardenCover = artwork("garden-cover", 600, 400)
const cloudCover = artwork("cloud-cover", 600, 400)
const gardenBackground = artwork("garden-background", 1200, 675)
const cloudBackground = artwork("cloud-background", 1200, 675)
const cloud = artwork("cloud", 600, 320)

function plantLayer(id: string, width: number, motion: StoryMotion): StoryLayer {
  return { id, artwork: artwork(id, 420, 420), left: 50, bottom: 15, width, motion }
}

function cloudLayers(lead: number, far: number, height: number): readonly StoryLayer[] {
  return [
    { id: "far-cloud", artwork: cloud, left: far, bottom: 59, width: 24, motion: "distant" },
    { id: "lead-cloud", artwork: cloud, left: lead, bottom: height, width: 46, motion: "drift" },
  ]
}

// Original nonclinical demonstrations. Therapeutic scripts require client approval.
export const animatedStories: readonly AnimatedStory[] = [
  {
    id: "little-garden",
    title: "Little Garden",
    description: "Plant a seed and water it as it grows from a tiny sprout into a blush-pink flower.",
    tone: "sage",
    cover: gardenCover,
    ending: "The little garden now has a flower in bloom.",
    scenes: [
      {
        id: "seed",
        title: "A little seed",
        description: "A small seed is ready for a patch of soil. Plant it to begin.",
        imageDescription: "A little golden seed above a patch of soil in a pastel garden.",
        background: gardenBackground,
        layers: [plantLayer("seed", 14, "still")],
        action: {
          label: "Plant the seed",
          completedLabel: "Seed planted",
          feedback: "The seed is tucked into the soil. The next scene shows its first sprout.",
          effect: "plant",
          required: true,
        },
      },
      {
        id: "sprout",
        title: "First leaves",
        description: "Two small leaves have pushed through the soil. Give the sprout a little water.",
        imageDescription: "A small sage-green sprout with two leaves.",
        background: gardenBackground,
        layers: [plantLayer("sprout", 23, "sway")],
        action: {
          label: "Water the sprout",
          completedLabel: "Sprout watered",
          feedback: "You watered the sprout. Continue to see more leaves.",
          effect: "water",
          required: true,
        },
      },
      {
        id: "leaves",
        title: "Growing taller",
        description: "The stem is taller and has more leaves. Water the plant once more.",
        imageDescription: "A taller green stem with broad leaves in the garden.",
        background: gardenBackground,
        layers: [plantLayer("leaves", 30, "sway")],
        action: {
          label: "Water the plant",
          completedLabel: "Plant watered",
          feedback: "You watered the plant. Its flower appears in the final scene.",
          effect: "water",
          required: true,
        },
      },
      {
        id: "bloom",
        title: "In bloom",
        description: "A blush-pink flower has opened above the leaves.",
        imageDescription: "A pink five-petalled flower with sage-green leaves and small bright specks.",
        background: gardenBackground,
        layers: [plantLayer("bloom", 38, "sway")],
        decoration: "sparkles",
      },
    ],
  },
  {
    id: "cloud-journey",
    title: "Cloud Journey",
    description: "Follow a little cloud across a layered pastel sky at your own pace.",
    tone: "blue",
    cover: cloudCover,
    ending: "The little cloud has reached the lavender horizon.",
    scenes: [
      {
        id: "morning",
        title: "A morning drift",
        description: "A little cloud drifts over the hills. Follow it when you’re ready.",
        imageDescription: "A large cream cloud floats left of centre above softly painted mountain layers.",
        background: cloudBackground,
        layers: cloudLayers(32, 74, 24),
      },
      {
        id: "open-sky",
        title: "Across the sky",
        description: "A second cloud sits high in the distance as the little cloud reaches the open sky.",
        imageDescription: "A cream cloud crosses the middle of the sky with a smaller cloud farther away.",
        background: cloudBackground,
        layers: cloudLayers(52, 21, 32),
        atmosphere: "pastel",
      },
      {
        id: "horizon",
        title: "Lavender horizon",
        description: "The little cloud reaches the far hills as the sky turns lavender.",
        imageDescription: "The cream cloud reaches the right side of a lavender sky above distant hills.",
        background: cloudBackground,
        layers: cloudLayers(69, 30, 25),
        atmosphere: "evening",
      },
    ],
  },
]

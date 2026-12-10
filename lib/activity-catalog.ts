export const categories = ["CBT", "DBT", "ACT", "IFS", "EMDR", "Schema Therapy", "General Tools"] as const

// Planned activities and neutral layout demos. Add therapeutic content only after client approval.
export const activities = [
  {
    id: "emotion-explorer",
    title: "Emotion Explorer",
    category: "General Tools",
    format: "Interactive wheel",
    tone: "lavender",
    image: { src: "/studio-companions.webp", width: 960, height: 809 },
  },
  {
    id: "flashcards",
    title: "Flashcards",
    category: "General Tools",
    format: "Card deck",
    tone: "blush",
    image: { src: "/activity-flashcards.webp", width: 400, height: 400 },
  },
  {
    id: "animation-sample",
    title: "Animation Sample",
    category: "General Tools",
    format: "Animation preview",
    tone: "butter",
    demonstration: true,
    image: { src: "/activity-animation.webp", width: 400, height: 400 },
  },
  {
    id: "sorting-layout",
    title: "Sorting Layout",
    category: "General Tools",
    format: "Sorting preview",
    tone: "blue",
    demonstration: true,
    image: { src: "/activity-sorting.webp", width: 400, height: 400 },
  },
] as const

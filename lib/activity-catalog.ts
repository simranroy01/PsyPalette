export const categories = ["CBT", "DBT", "ACT", "IFS", "EMDR", "Schema Therapy", "General Tools"] as const

// Existing catalog entry. Add therapeutic content only after client approval.
export const activities = [
  {
    id: "emotion-explorer",
    title: "Emotion Explorer",
    category: "General Tools",
    format: "Interactive wheel",
    tone: "lavender",
    image: { src: "/studio-companions.webp", width: 960, height: 809 },
  },
] as const

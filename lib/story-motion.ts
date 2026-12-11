export const storyMotion = {
  still: { duration: "0s", delay: "0s" },
  sway: { duration: "6s", delay: "0s" },
  drift: { duration: "12s", delay: "0s" },
  distant: { duration: "18s", delay: "-4s" },
} as const

export type StoryMotion = keyof typeof storyMotion
export type StoryEffect = "plant" | "water"

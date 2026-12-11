import type { Metadata } from "next"
import { AnimatedStories } from "@/components/animated-stories/animated-stories"

export const metadata: Metadata = { title: "Animated Stories | PsyPalette" }

export default function AnimatedStoriesPage() {
  return <AnimatedStories />
}

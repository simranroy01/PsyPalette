import type { Metadata } from "next"
import { ContainerExercise } from "@/components/container-exercise/container-exercise"
import { containerContent } from "@/lib/container-content"

export const metadata: Metadata = { title: `${containerContent.title} | PsyPalette` }

export default function ContainerPage() {
  return <ContainerExercise />
}

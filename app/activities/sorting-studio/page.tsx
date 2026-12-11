import type { Metadata } from "next"
import { SortingStudio } from "@/components/sorting-studio/sorting-studio"

export const metadata: Metadata = { title: "Sorting Studio | PsyPalette" }

export default function SortingStudioPage() {
  return <SortingStudio />
}

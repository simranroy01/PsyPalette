import type { Metadata } from "next"
import { MappingStudio } from "@/components/mapping-studio/mapping-studio"

export const metadata: Metadata = { title: "Mapping Studio | PsyPalette" }

export default function MappingStudioPage() {
  return <MappingStudio />
}

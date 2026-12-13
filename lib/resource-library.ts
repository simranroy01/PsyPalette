import type { IllustrationTone } from "@/components/ui/illustration"

export const resourceTypes = [
  { id: "interactive-tools", label: "Interactive Tools", description: "Wheels, activities & stories", tone: "sage", mascot: "rabbit" },
  { id: "worksheets", label: "Worksheets", description: "Printable & fillable resources", tone: "butter", mascot: "bear" },
  { id: "flashcards", label: "Flashcards", description: "Explore one card at a time", tone: "blue", mascot: "cat" },
  { id: "forms-assessments", label: "Forms & Assessments", description: "Intake & assessment resources", tone: "blush", mascot: "fox" },
  { id: "handouts-trackers", label: "Handouts & Trackers", description: "Take-home resources & trackers", tone: "lavender", mascot: "frog" },
  { id: "journals-guides", label: "Journals & Guides", description: "Journals, scripts & guides", tone: "sage", mascot: "owl" },
] as const satisfies readonly { id: string; label: string; description: string; tone: IllustrationTone; mascot: string }[]

export type ResourceType = (typeof resourceTypes)[number]["id"]

export const modalities = [
  { id: "CBT", label: "CBT", tone: "sage", mascot: "bear" },
  { id: "DBT", label: "DBT", tone: "butter", mascot: "frog" },
  { id: "ACT", label: "ACT", tone: "blue", mascot: "fox" },
  { id: "IFS", label: "IFS", tone: "blush", mascot: "cat" },
  { id: "EMDR", label: "EMDR", tone: "lavender", mascot: "owl" },
  { id: "Schema Therapy", label: "Schema Therapy", tone: "butter", mascot: "rabbit" },
] as const

export const generalTools = { id: "General Tools", label: "General Therapeutic Tools", tone: "sage", mascot: "rabbit" } as const
export const approaches = [...modalities, generalTools] as const
export type ActivityCategory = (typeof approaches)[number]["id"]

export function libraryHref(query?: { type: ResourceType } | { category: ActivityCategory }) {
  return { pathname: "/activities", query }
}

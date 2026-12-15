import type { IllustrationTone } from "@/components/ui/illustration"

export const resourceTypes = [
  { id: "interactive-tools", label: "Interactive Tools", description: "Wheels, activities & stories", tone: "sage" },
  { id: "worksheets", label: "Worksheets", description: "Printable & fillable resources", tone: "butter" },
  { id: "flashcards", label: "Flashcards", description: "Explore one card at a time", tone: "blue" },
  { id: "forms-assessments", label: "Forms & Assessments", description: "Intake & assessment resources", tone: "peach" },
  { id: "handouts-trackers", label: "Handouts & Trackers", description: "Take-home resources & trackers", tone: "sage" },
  { id: "journals-guides", label: "Journals & Guides", description: "Journals, scripts & guides", tone: "butter" },
] as const satisfies readonly { id: string; label: string; description: string; tone: IllustrationTone | "peach" }[]

export type ResourceType = (typeof resourceTypes)[number]["id"]

export const modalities = [
  { id: "CBT", label: "CBT", tone: "sage" },
  { id: "DBT", label: "DBT", tone: "butter" },
  { id: "ACT", label: "ACT", tone: "blue" },
  { id: "IFS", label: "IFS", tone: "peach" },
  { id: "EMDR", label: "EMDR", tone: "sage" },
  { id: "Schema Therapy", label: "Schema Therapy", tone: "butter" },
] as const

export const generalTools = { id: "General Tools", label: "General Therapeutic Tools", tone: "blue" } as const
export const approaches = [...modalities, generalTools] as const
export type ActivityCategory = (typeof approaches)[number]["id"]

export function libraryHref(query?: { type: ResourceType } | { category: ActivityCategory }) {
  return { pathname: "/activities", query }
}

import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

export type IllustrationTone = "sage" | "lavender" | "blush" | "butter" | "blue"

type IllustrationProps = ComponentProps<"div"> & {
  tone: IllustrationTone
  organic?: boolean
}

export function Illustration({ tone, organic, className, ...props }: IllustrationProps) {
  return (
    <div
      {...props}
      className={cn("illustration", organic && "illustration-organic", className)}
      data-tone={tone}
    />
  )
}

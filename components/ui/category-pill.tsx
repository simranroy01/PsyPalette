import type { ComponentProps } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CategoryPillProps = Omit<ComponentProps<typeof Button>, "variant" | "aria-pressed"> & {
  selected: boolean
}

export function CategoryPill({ selected, className, ...props }: CategoryPillProps) {
  return (
    <Button
      type="button"
      {...props}
      variant={selected ? "secondary" : "outline"}
      aria-pressed={selected}
      className={cn("category-pill", className)}
    />
  )
}

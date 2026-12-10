import Link from "next/link"
import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

export function NavigationLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link {...props} className={cn("navigation-link", className)} />
}

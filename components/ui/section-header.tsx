import type { ReactNode } from "react"

type SectionHeaderProps = {
  id: string
  title: string
  children?: ReactNode
  as?: "h1" | "h2"
}

export function SectionHeader({ id, title, children, as: Heading = "h2" }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <Heading id={id}>{title}</Heading>
      {children}
    </header>
  )
}

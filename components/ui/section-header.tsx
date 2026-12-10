import type { ReactNode } from "react"

type SectionHeaderProps = {
  id: string
  title: string
  children?: ReactNode
}

export function SectionHeader({ id, title, children }: SectionHeaderProps) {
  return (
    <header className="section-header">
      <h2 id={id}>{title}</h2>
      {children}
    </header>
  )
}

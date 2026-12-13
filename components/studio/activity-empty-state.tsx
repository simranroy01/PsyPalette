import { PaletteMascot } from "@/components/ui/palette-mascot"
import type { ReactNode } from "react"
import styles from "@/app/studio.module.css"

type EmptyStateProps = {
  title: string
  description: string
  children?: ReactNode
}

export function ActivityEmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <PaletteMascot kind="bear" prop="star" />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        {children && <div className={styles.emptyAction}>{children}</div>}
      </div>
    </div>
  )
}

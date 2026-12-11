import Image from "next/image"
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
      <Image src="/activity-library-empty.webp" alt="" width={360} height={360} sizes="112px" />
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        {children && <div className={styles.emptyAction}>{children}</div>}
      </div>
    </div>
  )
}

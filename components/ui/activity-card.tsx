import Link from "next/link"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { ReactNode } from "react"
import type { IllustrationTone } from "@/components/ui/illustration"

type ActivityCardProps = {
  title: string
  category?: string
  format: string
  artwork: ReactNode
  tone: IllustrationTone | "peach"
  favourite?: ReactNode
  status?: string
} & (
  | { href?: string; action?: never }
  | { href?: never; action?: { onOpen: () => void; label: string } }
)

export function ActivityCard({
  title,
  category,
  format,
  artwork,
  tone,
  href,
  action,
  status,
  favourite,
}: ActivityCardProps) {
  return (
    <div className="activity-card" data-tone={tone}>
      <div className="activity-card-art" aria-hidden="true">{artwork}</div>
      <div className="activity-card-content">
        {category && <p className="activity-card-category">{category}</p>}
        <h3>
          {href ? <Link className="activity-card-link" href={href}>{title}</Link> :
            action ? <button type="button" className="activity-card-link" aria-label={action.label} onClick={action.onOpen}>{title}</button> :
              title}
        </h3>
        <p className="activity-card-description">{format}</p>
        <div className="activity-card-footer">
          {(href || action) && <span className="activity-card-arrow" aria-hidden="true"><HugeiconsIcon icon={ArrowRight02Icon} size={20} /></span>}
          {status && <span>{status}</span>}
        </div>
      </div>
      {favourite && <div className="activity-card-favourite">{favourite}</div>}
    </div>
  )
}

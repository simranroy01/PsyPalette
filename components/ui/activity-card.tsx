import Link from "next/link"
import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Illustration, type IllustrationTone } from "@/components/ui/illustration"

type ActivityCardProps = {
  title: string
  category: string
  format: string
  artwork: ReactNode
  tone: IllustrationTone
  href?: string
  demonstration?: boolean
  favourite?: ReactNode
}

export function ActivityCard({
  title,
  category,
  format,
  artwork,
  tone,
  href,
  demonstration,
  favourite,
}: ActivityCardProps) {
  const status = href ? (demonstration ? "Playable demo" : "Available") : demonstration ? "Layout demo" : "Coming soon"

  return (
    <Card className="activity-card">
      <Illustration tone={tone} className="activity-card-art">
        {artwork}
      </Illustration>
      <CardContent className="activity-card-content">
        <div className="activity-card-heading">
          <div>
            <p className="activity-card-category">{category}</p>
            <h3>{href ? <Link className="activity-card-link" href={href}>{title}</Link> : title}</h3>
          </div>
          {favourite && <div className="activity-card-favourite">{favourite}</div>}
        </div>
        <div className="activity-card-details">
          <p>{format}</p>
          <span className="activity-card-status">{status}</span>
        </div>
      </CardContent>
    </Card>
  )
}

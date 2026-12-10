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
}

export function ActivityCard({ title, category, format, artwork, tone, href }: ActivityCardProps) {
  return (
    <Card className="activity-card">
      <Illustration tone={tone} className="activity-card-art">
        {artwork}
      </Illustration>
      <CardContent className="activity-card-content">
        <p className="activity-card-category">{category}</p>
        <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
        <p>{format}{!href && " · Coming soon"}</p>
      </CardContent>
    </Card>
  )
}

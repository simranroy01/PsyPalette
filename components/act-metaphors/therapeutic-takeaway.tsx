import Link from "next/link"
import type { ReactNode, Ref } from "react"
import { Button } from "@/components/ui/button"
import { libraryHref, type ActivityCategory } from "@/lib/resource-library"
import styles from "./metaphors.module.css"

type TherapeuticTakeawayProps = {
  takeaway: string
  heading?: string
  scene?: ReactNode
  takeawayRef: Ref<HTMLHeadingElement>
  onReplay: () => void
  category?: ActivityCategory
  notice?: string
}

export function TherapeuticTakeaway({ takeaway, heading, scene, takeawayRef, onReplay, category = "ACT", notice }: TherapeuticTakeawayProps) {
  return (
    <div className={styles.completion}>
      <div className={styles.takeaway}>
        {heading && <p>{heading}</p>}
        <h2 tabIndex={-1} ref={takeawayRef}>{takeaway}</h2>
      </div>
      {scene}
      {notice && <p>{notice}</p>}
      <div className={styles.controls}>
        <Button onClick={onReplay}>Replay exercise</Button>
        <Button variant="outline" nativeButton={false} render={<Link href={libraryHref({ category })} />}>{category === "ACT" ? "Return to ACT activities" : "Return to resources"}</Button>
        <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
      </div>
    </div>
  )
}

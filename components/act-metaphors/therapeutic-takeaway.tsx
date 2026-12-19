import Link from "next/link"
import type { ReactNode, Ref } from "react"
import { Button } from "@/components/ui/button"
import { libraryHref } from "@/lib/resource-library"
import styles from "./metaphors.module.css"

type TherapeuticTakeawayProps = {
  takeaway: string
  heading?: string
  scene?: ReactNode
  takeawayRef: Ref<HTMLHeadingElement>
  onReplay: () => void
}

export function TherapeuticTakeaway({ takeaway, heading, scene, takeawayRef, onReplay }: TherapeuticTakeawayProps) {
  return (
    <div className={styles.completion}>
      <div className={styles.takeaway}>
        {heading && <p>{heading}</p>}
        <h2 tabIndex={-1} ref={takeawayRef}>{takeaway}</h2>
      </div>
      {scene}
      <div className={styles.controls}>
        <Button onClick={onReplay}>Replay exercise</Button>
        <Button variant="outline" nativeButton={false} render={<Link href={libraryHref({ category: "ACT" })} />}>Return to ACT activities</Button>
        <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>All resources</Button>
      </div>
    </div>
  )
}

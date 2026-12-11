"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"
import { animationSample } from "@/lib/activity-catalog"
import { useActivityState } from "./activity-state"
import styles from "@/app/studio.module.css"

export function AnimationPreview() {
  const { recordOpened } = useActivityState()
  const [raised, setRaised] = useState(false)

  useEffect(() => {
    recordOpened(animationSample.id)
  }, [recordOpened])

  return (
    <div className={styles.collectionBody}>
      <Illustration tone={animationSample.tone} className={styles.animationSurface}>
        <Image {...animationSample.image} alt="Illustrated sun rising over hills" className={styles.animatedArt} data-raised={raised} sizes="200px" />
      </Illustration>
      <div className={styles.emptyAction}>
        <Button type="button" onClick={() => setRaised((previous) => !previous)}>
          {raised ? "Reset preview" : "Play preview"}
        </Button>
      </div>
    </div>
  )
}

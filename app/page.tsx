import Image from "next/image"
import Link from "next/link"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityCollection } from "@/components/studio/activity-collection"
import { ActivityGrid } from "@/components/studio/activity-grid"
import { Button } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"
import { SectionHeader } from "@/components/ui/section-header"
import { activities } from "@/lib/activity-catalog"
import styles from "./studio.module.css"

const featuredActivities = activities.filter((activity) => activity.featured)

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="studio-heading">
        <div className={styles.heroCopy}>
          <h1 id="studio-heading">Your therapy studio<span className={styles.brandDot}>.</span></h1>
          <p>Find illustrated activities to explore together in session.</p>
          <Button nativeButton={false} render={<Link href="/activities" />}>
            View all activities
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
          </Button>
        </div>
        <Illustration className={styles.heroArt} tone="sage" organic>
          <Image src="/studio-companions.webp" alt="" width={960} height={809} sizes="(max-width: 575px) 150px, 245px" preload />
        </Illustration>
      </section>
      <section className={styles.library} aria-labelledby="featured-heading">
        <SectionHeader id="featured-heading" title="Featured activities" />
        <div className={styles.collectionBody}>
          <ActivityGrid activities={featuredActivities} preview />
        </div>
      </section>
      <ActivityCollection kind="recent" preview />
      <ActivityCollection kind="favourites" preview />
    </>
  )
}

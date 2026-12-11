import Image from "next/image"
import Link from "next/link"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityCollection } from "@/components/studio/activity-collection"
import { ActivityGrid } from "@/components/studio/activity-grid"
import { Button } from "@/components/ui/button"
import { SearchInput } from "@/components/ui/search-input"
import { SectionHeader } from "@/components/ui/section-header"
import { activities, categories, type ActivityCategory } from "@/lib/activity-catalog"
import styles from "./studio.module.css"

const featuredActivities = activities.filter((activity) => activity.featured)

const categoryArt = {
  CBT: { src: "/mapping/discovery.webp", tone: "lavender" },
  DBT: { src: "/sorting/spool.webp", tone: "blush" },
  ACT: { src: "/mapping/leaf.webp", tone: "sage" },
  IFS: { src: "/sorting/basket.webp", tone: "butter" },
  EMDR: { src: "/mapping/butterfly.webp", tone: "blue" },
  "Schema Therapy": { src: "/mapping/tree.webp", tone: "sage" },
  "General Tools": { src: "/mapping/art.webp", tone: "blush" },
} satisfies Record<ActivityCategory, { src: string; tone: string }>

export default function Home() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="studio-heading">
        <div className={styles.heroCopy}>
          <h1 id="studio-heading">Your therapy studio<span className={styles.brandDot}>.</span></h1>
          <p>Find illustrated activities to explore together in session.</p>
          <form action="/activities" className={styles.heroSearch}>
            <SearchInput id="studio-search" name="q" label="Search activities" placeholder="Search activities" />
            <Button type="submit" size="icon" aria-label="Search activity library">
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} aria-hidden="true" />
            </Button>
          </form>
        </div>
        <Image className={styles.heroArt} src="/studio-companions.webp" alt="" width={960} height={809} sizes="(max-width: 575px) 112px, 290px" preload />
      </section>
      <section className={styles.library} aria-labelledby="approaches-heading">
        <SectionHeader id="approaches-heading" title="Browse by approach" />
        <ul className={styles.approaches}>
          {categories.map((category) => (
            <li key={category}>
              <Link href={{ pathname: "/activities", query: { category } }} className={styles.approach}>
                <span className={`pastel-surface ${styles.approachArt}`} data-tone={categoryArt[category].tone}>
                  <Image src={categoryArt[category].src} alt="" width={54} height={54} sizes="54px" />
                </span>
                <span>{category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className={styles.library} aria-labelledby="featured-heading">
        <SectionHeader id="featured-heading" title="Featured activities">
          <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>
            All activities
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
          </Button>
        </SectionHeader>
        <div className={styles.collectionBody}>
          <ActivityGrid activities={featuredActivities} />
        </div>
      </section>
      <ActivityCollection kind="favourites" preview />
      <ActivityCollection kind="recent" preview />
    </>
  )
}

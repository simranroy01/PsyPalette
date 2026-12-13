import Link from "next/link"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityCollection } from "@/components/studio/activity-collection"
import { ActivityGrid } from "@/components/studio/activity-grid"
import { WorkspaceBrowse } from "@/components/studio/workspace-browse"
import { Button } from "@/components/ui/button"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import { SectionHeader } from "@/components/ui/section-header"
import { activities } from "@/lib/activity-catalog"
import { generalTools, libraryHref, modalities, resourceTypes } from "@/lib/resource-library"
import styles from "./studio.module.css"

const featuredActivities = activities.filter((activity) => activity.featured)
const typeProps = ["heart", "page", "cards", "form", "leaf", "book"] as const
const modalityProps = ["star", "leaf", "map", "flower", "star", "cards"] as const

export default function Home() {
  return (
    <>
      <header className={styles.welcome}>
        <p className={styles.workspaceTagline}>Bring therapy to life.</p>
        <h1>Your therapy workspace</h1>
        <p>Find the right resource for your next session.</p>
      </header>
      <WorkspaceBrowse>
        <section className={styles.library} aria-labelledby="resource-types-heading">
          <SectionHeader id="resource-types-heading" title="Browse by resource type" />
          <ul className={styles.resourceTypes}>
            {resourceTypes.map((type, index) => (
              <li key={type.id}>
                <Link href={libraryHref({ type: type.id })} className={`pastel-surface ${styles.resourceType}`} data-tone={type.tone}>
                  <span>
                    <strong>{type.label}</strong>
                    <small>{type.description}</small>
                  </span>
                  <PaletteMascot kind={type.mascot} prop={typeProps[index]} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.library} aria-labelledby="approaches-heading">
          <SectionHeader id="approaches-heading" title="Explore therapy modalities" />
          <ul className={styles.approaches}>
            {modalities.map((modality, index) => (
              <li key={modality.id}>
                <Link href={libraryHref({ category: modality.id })} className={styles.approach}>
                  <span className={`pastel-surface ${styles.approachArt}`} data-tone={modality.tone}>
                    <PaletteMascot kind={modality.mascot} prop={modalityProps[index]} />
                  </span>
                  <span>{modality.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={libraryHref({ category: generalTools.id })} className={styles.generalTools}>
            <span className={`pastel-surface ${styles.approachArt}`} data-tone={generalTools.tone}>
              <PaletteMascot kind={generalTools.mascot} prop="flower" />
            </span>
            {generalTools.label}
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
          </Link>
        </section>
        <section className={styles.library} aria-labelledby="featured-heading">
          <SectionHeader id="featured-heading" title="Featured interactive activities">
            <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>
              All resources
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
            </Button>
          </SectionHeader>
          <div className={styles.collectionBody}>
            <ActivityGrid activities={featuredActivities} />
          </div>
        </section>
        <ActivityCollection kind="recent" preview />
        <ActivityCollection kind="favourites" preview />
      </WorkspaceBrowse>
    </>
  )
}

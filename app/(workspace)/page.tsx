import Link from "next/link"
import { ActivityCollection } from "@/components/studio/activity-collection"
import { ModalityTabs } from "@/components/studio/modality-tabs"
import { WorkspaceBrowse } from "@/components/studio/workspace-browse"
import { WorkspaceWelcome } from "@/components/studio/workspace-welcome"
import { BrowseMascot } from "@/components/studio/browse-mascot"
import { SectionHeader } from "@/components/ui/section-header"
import { libraryHref, resourceTypes } from "@/lib/resource-library"
import styles from "@/app/studio.module.css"

export default function Home() {
  return (
    <>
      <WorkspaceWelcome />
      <WorkspaceBrowse>
        <section className={styles.library} aria-labelledby="resource-types-heading">
          <SectionHeader id="resource-types-heading" title="Browse by resource type" />
          <ul className={styles.resourceTypes}>
            {resourceTypes.map((type) => (
              <li key={type.id}>
                <Link href={libraryHref({ type: type.id })} className={`pastel-surface ${styles.resourceType}`} data-tone={type.tone}>
                  <span>
                    <strong>{type.label}</strong>
                    <small>{type.description}</small>
                  </span>
                  <BrowseMascot resource={type.id} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <ModalityTabs />
        <ActivityCollection kind="recent" preview />
        <ActivityCollection kind="favourites" preview />
      </WorkspaceBrowse>
    </>
  )
}

"use client"

import Link from "next/link"
import { useRef, useState, type KeyboardEvent } from "react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"
import { activities } from "@/lib/activity-catalog"
import { generalTools, modalities, type ActivityCategory } from "@/lib/resource-library"
import { ActivityGrid } from "./activity-grid"
import { ActivityEmptyState } from "./activity-empty-state"
import { BrowseMascot } from "./browse-mascot"
import styles from "@/app/studio.module.css"

const tabs = [{ ...generalTools, label: "General Tools" }, ...modalities] as const

export function ModalityTabs() {
  const [selected, setSelected] = useState<ActivityCategory>(generalTools.id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const resources = activities.filter((activity) => activity.category === selected)
  const heading = selected === generalTools.id ? generalTools.label : `${selected} Resources`

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % tabs.length; break
      case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break
      case "Home": next = 0; break
      case "End": next = tabs.length - 1; break
      default: return
    }
    event.preventDefault()
    setSelected(tabs[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section className={styles.library} aria-labelledby="approaches-heading">
      <SectionHeader id="approaches-heading" title="Explore therapy modalities" />
      <div className={styles.approaches} role="tablist" aria-labelledby="approaches-heading">
        {tabs.map((tab, index) => (
          <button key={tab.id} type="button" role="tab" id={`modality-tab-${index}`} aria-controls={`modality-panel-${index}`}
            aria-selected={selected === tab.id} tabIndex={selected === tab.id ? 0 : -1}
            ref={(element) => { tabRefs.current[index] = element }} className={styles.approach}
            onClick={(event) => {
              setSelected(tab.id)
              event.currentTarget.focus({ preventScroll: true })
            }} onKeyDown={(event) => navigate(event, index)}>
            <span className={`pastel-surface ${styles.approachArt}`} data-tone={tab.tone}>
              <BrowseMascot category={tab.id} />
            </span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div key={tab.id} role="tabpanel" tabIndex={0} id={`modality-panel-${index}`} aria-labelledby={`modality-tab-${index}`} hidden={selected !== tab.id}>
          {selected === tab.id && <section className={styles.library} aria-labelledby="modality-resources-heading">
            <SectionHeader id="modality-resources-heading" title={heading}>
              <Button variant="ghost" nativeButton={false} render={<Link href="/activities" />}>
                All resources <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
              </Button>
            </SectionHeader>
            <div className={`${styles.collectionBody} ${styles.modalityResults}`}>
              {resources.length ? <ActivityGrid activities={resources} /> :
                <ActivityEmptyState title="More resources coming soon" description="Resources for this modality will appear here as they are added." />}
            </div>
          </section>}
        </div>
      ))}
    </section>
  )
}

"use client"

import { Menu01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { usePathname, useSearchParams } from "next/navigation"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { NavigationLink } from "@/components/ui/navigation-link"
import { approaches, libraryHref, resourceTypes } from "@/lib/resource-library"
import styles from "@/app/studio.module.css"

const primary = [
  { label: "Home", href: "/" },
  { label: "All Resources", href: "/activities" },
  { label: "Favourites", href: "/favourites" },
  { label: "Recently Used", href: "/recent" },
] as const

export function StudioNavigation() {
  const path = usePathname()
  const params = useSearchParams()
  const [expanded, setExpanded] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const inLibrary = path === "/activities"
  const activeType = inLibrary && params.get("type")
  const activeCategory = inLibrary && params.get("category")
  function close() {
    if (!expanded) return
    setExpanded(false)
    trigger.current?.focus()
  }

  return (
    <div className={styles.navShell} data-expanded={expanded}>
      <Button
        type="button" size="icon" variant="outline" className={styles.menuToggle} ref={trigger}
        aria-controls="workspace-navigation" aria-expanded={expanded}
        aria-label={expanded ? "Close navigation" : "Open navigation"}
        onClick={() => setExpanded(!expanded)}
      >
        <HugeiconsIcon icon={Menu01Icon} aria-hidden="true" />
      </Button>
      <nav id="workspace-navigation" className={styles.navPanel} aria-label="Workspace" onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) {
          close()
        }
      }}>
        <ul className={styles.navigation}>
          {primary.map(({ label, href }) => (
            <li key={href}>
              <NavigationLink href={href} onNavigate={close} aria-current={
                path === href && !(inLibrary && (activeType || activeCategory)) ? "page" :
                  path.startsWith(href + "/") ? "location" : undefined
              }>{label}</NavigationLink>
            </li>
          ))}
          <li><NavigationLink href="/login" onNavigate={close}>Sign in</NavigationLink></li>
        </ul>
        <div role="group" aria-labelledby="resource-library-nav">
          <p id="resource-library-nav" className={styles.navLabel}>Resource Library</p>
          <ul className={styles.navigation}>
            {resourceTypes.map((type) => (
              <li key={type.id}>
                <NavigationLink href={libraryHref({ type: type.id })} onNavigate={close}
                  aria-current={activeType === type.id && !activeCategory ? "page" : undefined}>
                  {type.label}
                </NavigationLink>
              </li>
            ))}
          </ul>
        </div>
        <div role="group" aria-labelledby="modalities-nav">
          <p id="modalities-nav" className={styles.navLabel}>Therapy Modalities</p>
          <ul className={styles.navigation}>
            {approaches.map((approach) => (
              <li key={approach.id}>
                <NavigationLink href={libraryHref({ category: approach.id })} onNavigate={close}
                  aria-current={activeCategory === approach.id ? "page" : undefined}>
                  {approach.label}
                </NavigationLink>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.attribution}>by ScienceBasedHealings</p>
      </nav>
    </div>
  )
}

import Link from "next/link"
import { Flower01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { ReactNode } from "react"
import { StudioNavigation } from "./studio-navigation"
import { ActivityStateProvider } from "./activity-state"
import styles from "@/app/studio.module.css"

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ActivityStateProvider>
      <div className={styles.shell} data-studio-shell="">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <aside className={styles.sidebar}>
          <Link className={styles.brand} href="/" aria-label="PsyPalette home">
            <span className={styles.brandMark}><HugeiconsIcon icon={Flower01Icon} size={21} aria-hidden="true" /></span>
            <span>psypalette<span className={styles.brandDot}>.</span></span>
          </Link>
          <StudioNavigation />
        </aside>

        <main className={styles.main} id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </ActivityStateProvider>
  )
}

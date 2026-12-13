import Link from "next/link"
import { Suspense, type ReactNode } from "react"
import { StudioNavigation } from "./studio-navigation"
import { ActivityStateProvider } from "./activity-state"
import styles from "@/app/studio.module.css"

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ActivityStateProvider>
      <div className={styles.shell} data-studio-shell="">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <aside className={styles.sidebar}>
          <div>
            <Link className={styles.brand} href="/" aria-label="PsyPalette home">psy<span>palette.</span></Link>
            <p className={styles.tagline}>Bring therapy to life.</p>
          </div>
          <Suspense><StudioNavigation /></Suspense>
        </aside>

        <main className={styles.main} id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </ActivityStateProvider>
  )
}

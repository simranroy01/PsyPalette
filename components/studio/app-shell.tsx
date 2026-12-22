import Link from "next/link"
import { Suspense, type ReactNode } from "react"
import { StudioNavigation } from "./studio-navigation"
import { ActivityStateProvider } from "./activity-state"
import { AccountMenu } from "@/components/account/account-menu"
import styles from "@/app/studio.module.css"
import type { AccountPreferences } from "@/lib/supabase/account-types"

export function AppShell({ children, preferences }: { children: ReactNode; preferences: AccountPreferences }) {
  return (
    <ActivityStateProvider initialPreferences={preferences}>
      <div className={styles.shell} data-studio-shell="">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <aside className={styles.sidebar}>
          <div>
            <Link className={styles.brand} href="/" aria-label="PsyPalette home">psy<span>palette.</span></Link>
            <p className={styles.tagline}>Bring therapy to life.</p>
          </div>
          <div className={styles.sidebarNavigation}><Suspense><StudioNavigation /></Suspense></div>
          <div className={styles.sidebarAccount}><AccountMenu /></div>
        </aside>

        <main className={styles.main} id="main-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </ActivityStateProvider>
  )
}

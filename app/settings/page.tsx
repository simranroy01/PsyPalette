import Link from "next/link"
import { SectionHeader } from "@/components/ui/section-header"
import { LogoutButton } from "@/components/account/settings-actions"
import { Button } from "@/components/ui/button"
import styles from "@/components/account/account.module.css"

export const metadata = { title: "Settings | PsyPalette" }

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <SectionHeader id="settings-heading" title="Settings" as="h1" />
      <section className={styles.settingsCard} aria-labelledby="session-heading">
        <h2 id="session-heading">Demo account</h2>
        <p>Profile edits last for this visit. Signing out clears any temporary activity inputs in this tab.</p>
        <div className={styles.actions}>
          <Button variant="ghost" nativeButton={false} render={<Link href="/profile" />}>My Profile</Button>
          <LogoutButton />
        </div>
      </section>
    </div>
  )
}

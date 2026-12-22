import { SectionHeader } from "@/components/ui/section-header"
import { ChangePasswordButton, LogoutButton } from "@/components/account/settings-actions"
import { ProfileForm } from "@/components/account/profile-form"
import styles from "@/components/account/account.module.css"

export const metadata = { title: "Settings | PsyPalette" }

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <SectionHeader id="settings-heading" title="Settings" as="h1" />
      <ProfileForm />
      <section className={styles.settingsCard} aria-labelledby="session-heading">
        <h2 id="session-heading">Account security</h2>
        <p>Change your password using a secure email link. Signing out clears temporary activity inputs.</p>
        <div className={styles.actions}>
          <ChangePasswordButton />
          <LogoutButton />
        </div>
      </section>
    </div>
  )
}

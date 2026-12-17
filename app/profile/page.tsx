import { ProfileForm } from "@/components/account/profile-form"
import { SectionHeader } from "@/components/ui/section-header"
import styles from "@/components/account/account.module.css"

export const metadata = { title: "My Profile | PsyPalette" }

export default function ProfilePage() {
  return (
    <div className={styles.page}>
      <SectionHeader id="profile-heading" title="My Profile" as="h1" />
      <p className={styles.intro}>This is a preview account. Use fictional details for any edits.</p>
      <ProfileForm />
    </div>
  )
}

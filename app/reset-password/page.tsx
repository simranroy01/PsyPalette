import { Suspense } from "react"
import Link from "next/link"
import { AuthScreen } from "@/components/account/auth-screen"
import { recoverySession } from "@/lib/supabase/recovery"
import styles from "@/components/account/auth.module.css"

export const metadata = { title: "Reset password | PsyPalette" }

async function ResetScreen() {
  if (await recoverySession()) return <AuthScreen mode="reset" />
  return <AuthScreen mode="reset" title="Request a new link" intro="Your password reset link is invalid or has expired.">
    <div className={styles.confirmation}><Link href="/forgot-password">Request a password reset email</Link></div>
  </AuthScreen>
}

export default function ResetPage() {
  return <Suspense fallback={<main className="p-8">Checking your recovery link…</main>}><ResetScreen /></Suspense>
}

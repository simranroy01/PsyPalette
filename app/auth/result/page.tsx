import { Suspense } from "react"
import Link from "next/link"
import { AuthScreen } from "@/components/account/auth-screen"
import { verifiedAccount } from "@/lib/supabase/server"
import styles from "@/components/account/auth.module.css"

export const metadata = { title: "Email verification | PsyPalette" }

async function Result({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams
  if (status === "recovery-invalid") return <AuthScreen mode="recovery" title="Request a fresh reset link" intro="This reset link could not be opened. Request a new email, then open its latest link in the same browser where you requested it.">
    <div className={styles.confirmation}><Link href="/forgot-password">Send a new password reset link</Link></div>
  </AuthScreen>
  const { user } = await verifiedAccount()
  if (status === "verified" && user?.email_confirmed_at) return <AuthScreen mode="resend" title="Email verified" intro="Your email address has been confirmed.">
    <div className={styles.confirmation}><Link href="/">Open your workspace</Link></div>
  </AuthScreen>
  return <AuthScreen mode="resend" title="This link could not be verified" intro="The link may have expired or already been used. Request a new email to try again.">
    <div className={styles.confirmation}><Link href="/auth/resend">Resend verification email</Link><Link href="/forgot-password">Request a password reset</Link></div>
  </AuthScreen>
}

export default function ResultPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  return <Suspense fallback={<main className="p-8">Checking your email link…</main>}><Result searchParams={searchParams} /></Suspense>
}

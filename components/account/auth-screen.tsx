import Link from "next/link"
import type { ReactNode } from "react"
import studioStyles from "@/app/studio.module.css"
import { AuthForm, type AuthMode } from "./auth-form"
import { AuthGarden } from "./auth-garden"
import styles from "./auth.module.css"

const copy = {
  login: { title: "Welcome back", intro: "Sign in to your therapy workspace." },
  signup: { title: "Create your account", intro: "Get to know the PsyPalette workspace." },
  recovery: { title: "Forgot your password?", intro: "We'll send a link to securely reset your password." },
  reset: { title: "Choose a new password", intro: "Create a new password for your PsyPalette account." },
  resend: { title: "Verify your email", intro: "Request another email verification link." },
}

export function AuthScreen({ mode, children, title, intro }: { mode: AuthMode; children?: ReactNode; title?: string; intro?: string }) {
  return (
    <main className={styles.page}>
      <div className={styles.panel}>
        <div className={styles.gardenPanel}>
          <div>
            <Link href="/login" className={studioStyles.brand} aria-label="PsyPalette sign in">psy<span>palette.</span></Link>
            <p className={styles.tagline}>Bring therapy to life.</p>
          </div>
          <AuthGarden signup={mode === "signup"} />
        </div>
        <section className={styles.content} aria-labelledby="auth-heading">
          <h1 id="auth-heading">{title ?? copy[mode].title}</h1>
          <p className={styles.intro}>{intro ?? copy[mode].intro}</p>
          {children ?? <AuthForm mode={mode} />}
          <div className={styles.links}>
            {mode === "login" ? <>
              <Link href="/forgot-password">Forgot password?</Link>
              <Link href="/signup">Create an account</Link>
              <Link href="/auth/resend">Resend verification email</Link>
            </> : <Link href="/login">Back to sign in</Link>}
          </div>
        </section>
      </div>
    </main>
  )
}

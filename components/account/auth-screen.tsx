import Link from "next/link"
import studioStyles from "@/app/studio.module.css"
import { AuthForm, type AuthMode } from "./auth-form"
import { AuthGarden } from "./auth-garden"
import styles from "./auth.module.css"

const copy = {
  login: { title: "Welcome back", intro: "Sign in to your therapy workspace." },
  signup: { title: "Create your account", intro: "Get to know the PsyPalette workspace." },
  recovery: { title: "Forgot your password?", intro: "Password recovery will be available once real account access is connected." },
}

export function AuthScreen({ mode }: { mode: AuthMode }) {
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
          <h1 id="auth-heading">{copy[mode].title}</h1>
          <p className={styles.intro}>{copy[mode].intro}</p>
          <p className={styles.notice}>Demo only. Use fictional details and passwords.</p>
          <AuthForm mode={mode} />
          <div className={styles.links}>
            {mode === "login" ? <>
              <Link href="/forgot-password">Forgot password?</Link>
              <Link href="/signup">Create an account</Link>
            </> : <Link href="/login">Back to sign in</Link>}
          </div>
        </section>
      </div>
    </main>
  )
}

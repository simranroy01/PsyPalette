import type { Metadata } from "next"
import Link from "next/link"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import studioStyles from "@/app/studio.module.css"
import { LoginForm } from "./login-form"
import styles from "./login.module.css"

export const metadata: Metadata = { title: "Sign in | PsyPalette" }

export default function LoginPage() {
  return (
    <div className={styles.page} data-login-page="">
      <div className={styles.panel}>
        <div className={`pastel-surface ${styles.illustration}`} data-tone="sage">
          <Link className={studioStyles.brand} href="/" aria-label="PsyPalette home">psy<span>palette.</span></Link>
          <div className={styles.mascot}><PaletteMascot kind="rabbit" prop="flower" scene /></div>
          <p>Bring therapy to life.</p>
        </div>
        <section className={styles.content} aria-labelledby="login-heading">
          <h1 id="login-heading">Welcome back</h1>
          <p>Preview sign-in for your therapy workspace.</p>
          <LoginForm />
          <Link className={styles.back} href="/">Back to workspace</Link>
        </section>
      </div>
    </div>
  )
}

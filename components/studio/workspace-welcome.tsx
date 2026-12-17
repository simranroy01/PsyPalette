"use client"

import { useSyncExternalStore } from "react"
import { useDemoSession } from "@/components/account/demo-session"
import { quoteForLocalDate } from "@/lib/welcome-quotes"
import styles from "./workspace-welcome.module.css"

function subscribeToLocalDate(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>
  function refresh() {
    onChange()
    schedule()
  }
  function schedule() {
    clearTimeout(timer)
    const now = new Date()
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
    timer = setTimeout(refresh, midnight.getTime() - now.getTime())
  }
  schedule()
  window.addEventListener("focus", refresh)
  document.addEventListener("visibilitychange", refresh)
  return () => {
    clearTimeout(timer)
    window.removeEventListener("focus", refresh)
    document.removeEventListener("visibilitychange", refresh)
  }
}

function readQuote() {
  return quoteForLocalDate(new Date())
}

function readServerQuote() {
  return null
}

export function WorkspaceWelcome() {
  const { profile } = useDemoSession()
  const firstName = profile.name.trim().split(/\s+/, 1)[0]
  const quote = useSyncExternalStore<string | null>(subscribeToLocalDate, readQuote, readServerQuote)

  return (
    <header className={styles.banner}>
      <div className={styles.copy}>
        <div className={styles.greeting}>
          <h1>{firstName ? `Welcome back, ${firstName}!` : "Welcome back!"}</h1>
          <p className={styles.intro}>Find a resource for your next session.</p>
        </div>
        {quote && <section className={styles.quote} aria-labelledby="daily-quote-heading">
          <h2 id="daily-quote-heading">Quote of the day</h2>
          <blockquote>{quote}</blockquote>
        </section>}
      </div>
      <svg className={styles.butterfly} viewBox="0 0 58 44" aria-hidden="true" focusable="false">
        <g stroke="#bb9484" strokeWidth="1.5" strokeLinejoin="round">
          <path className={styles.leftWing} d="M29 23C17 4 5 6 6 16c0 6 7 10 14 11-7 4-7 9-2 11 4 2 10-4 12-12Z" fill="#e8b5a6" />
          <path className={styles.rightWing} d="M29 23C37 5 51 5 52 14c1 6-6 11-13 13 7 3 7 9 3 11-5 3-10-3-13-12Z" fill="#f0c8b9" />
        </g>
        <path d="M28 20q0 5 3 13m-3-13-4-5m4 5 2-6" fill="none" stroke="#886f63" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </header>
  )
}

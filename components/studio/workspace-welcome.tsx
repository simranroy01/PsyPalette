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
      <div className={styles.greeting}>
        <h1>{firstName ? `Welcome back, ${firstName}!` : "Welcome back!"}</h1>
        <p className={styles.intro}>Find a resource for your next session.</p>
      </div>
      {quote && <section className={styles.quote} aria-labelledby="daily-quote-heading">
        <h2 id="daily-quote-heading">Quote of the day</h2>
        <blockquote>{quote}</blockquote>
      </section>}
    </header>
  )
}

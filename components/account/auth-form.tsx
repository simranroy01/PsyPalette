"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDemoSession } from "./demo-session"
import styles from "./auth.module.css"

export type AuthMode = "login" | "signup" | "recovery"

function PasswordField({ id, label, signup }: { id: string; label: string; signup: boolean }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.password}>
        <Input id={id} type={visible ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} required />
        <Button type="button" variant="ghost" size="sm" aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          aria-controls={id} onClick={() => setVisible((value) => !value)}>{visible ? "Hide" : "Show"}</Button>
      </div>
    </div>
  )
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const { signIn } = useDemoSession()
  const [status, setStatus] = useState("")
  const signup = mode === "signup"
  const recovery = mode === "recovery"

  return (
    <form className={styles.form} onSubmit={(event) => {
      event.preventDefault()
      const form = event.currentTarget
      const fields = Array.from(form.querySelectorAll("input"))
      const empty = fields.find((field) => !field.value.trim())
      if (empty) {
        setStatus("Fill in each field with an example value.")
        empty.focus()
        return
      }
      if (signup && fields[2].value !== fields[3].value) {
        setStatus("Use the same fictional password in both fields.")
        fields[3].focus()
        return
      }
      form.reset()
      if (recovery) setStatus("Password recovery will be available when real account access is connected.")
      else if (!signIn()) setStatus("This browser blocked the demo session. Allow tab storage and try again.")
    }}>
      {signup && <div className={styles.field}>
        <label htmlFor="auth-name">Full name</label>
        <Input id="auth-name" autoComplete="off" required />
      </div>}
      <div className={styles.field}>
        <label htmlFor="auth-email">Email address</label>
        <Input id="auth-email" type="text" inputMode="email" autoComplete="off" spellCheck={false} required />
      </div>
      {!recovery && <PasswordField id="auth-password" label="Password" signup={signup} />}
      {signup && <PasswordField id="auth-confirm" label="Confirm password" signup />}
      <Button type="submit" size="lg">{signup ? "Create account" : recovery ? "Preview recovery" : "Sign in"}</Button>
      <p className={styles.status} role="status">{status}</p>
    </form>
  )
}

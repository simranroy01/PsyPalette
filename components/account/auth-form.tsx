"use client"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createBrowserSupabase } from "@/lib/supabase/browser"
import { requestPasswordRecovery, resetPassword } from "@/lib/supabase/recovery-actions"
import { passwordRequirement, validPassword } from "@/lib/supabase/password"
import styles from "./auth.module.css"

export type AuthMode = "login" | "signup" | "recovery" | "reset" | "resend"

function PasswordField({ id, label, newPassword, disabled }: { id: string; label: string; newPassword: boolean; disabled: boolean }) {
  const [visible, setVisible] = useState(false)
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.password}>
        <Input id={id} name={id} type={visible ? "text" : "password"} autoComplete={newPassword ? "new-password" : "current-password"} required disabled={disabled}
          minLength={newPassword ? 12 : undefined} maxLength={newPassword ? 72 : undefined} aria-describedby={newPassword ? "password-requirements" : undefined} />
        <Button type="button" variant="ghost" size="sm" aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          aria-controls={id} onClick={() => setVisible((value) => !value)}>{visible ? "Hide" : "Show"}</Button>
      </div>
    </div>
  )
}

function EmailVerification({ email, changeEmail }: { email: string; changeEmail: () => void }) {
  const [code, setCode] = useState("")
  const [status, setStatus] = useState("")
  const [pending, setPending] = useState(false)
  const submitting = useRef(false)

  async function verify() {
    if (submitting.current) return
    submitting.current = true
    setPending(true)
    setStatus("")
    try {
      const supabase = createBrowserSupabase()
      const { data, error } = await supabase.auth.verifyOtp({ email, token: code, type: "email" })
      if (error || !data.user?.email_confirmed_at || !data.session) setStatus("That code is incorrect or has expired. Check the latest email or request a new code.")
      else window.location.replace("/")
    } catch { setStatus("Could not verify the code. Please try again.") }
    finally { submitting.current = false; setPending(false) }
  }

  async function resend() {
    if (submitting.current) return
    submitting.current = true
    setPending(true)
    setStatus("")
    try {
      const { error } = await createBrowserSupabase().auth.resend({ type: "signup", email })
      setCode("")
      setStatus(error?.status === 429 ? "Please wait before requesting another code." : "If verification is needed, a new code will arrive shortly.")
    } catch { setStatus("Could not request a new code. Please try again.") }
    finally { submitting.current = false; setPending(false) }
  }

  return <form className={styles.confirmation} onSubmit={(event) => { event.preventDefault(); void verify() }}>
    <h2>Enter your verification code</h2>
    <p>Check your email at <strong>{email}</strong> and enter the code from the latest message.</p>
    <div className={styles.field}>
      <label htmlFor="auth-otp">Email verification code</label>
      <Input id="auth-otp" name="otp" className={styles.otp} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 10))} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6,10}" maxLength={10} required disabled={pending} />
    </div>
    <Button type="submit" disabled={pending || code.length < 6}>{pending ? "Please wait…" : "Verify code"}</Button>
    <Button variant="outline" type="button" disabled={pending} onClick={() => void resend()}>Resend code</Button>
    <Button variant="ghost" type="button" disabled={pending} onClick={changeEmail}>Use another email</Button>
    <p className={styles.status} role="status">{status}</p>
  </form>
}

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [status, setStatus] = useState("")
  const [pending, setPending] = useState(false)
  const [complete, setComplete] = useState(false)
  const [verificationEmail, setVerificationEmail] = useState("")
  const submitting = useRef(false)
  const signup = mode === "signup"
  const reset = mode === "reset"
  const emailOnly = mode === "recovery" || mode === "resend"
  const newPassword = signup || reset
  const buttonText = { login: "Sign in", signup: "Create account", recovery: "Send reset link", resend: "Send verification code", reset: "Update password" }[mode]

  if (verificationEmail) return <EmailVerification email={verificationEmail} changeEmail={() => setVerificationEmail("")} />

  if (complete) return (
    <div className={styles.confirmation} role="status">
      <h2>{reset ? "Password updated" : "Check your email"}</h2>
      <p>{reset ? "You can sign in with your new password." : "If the address is registered, a password reset link will arrive shortly. Open the latest email in this browser."}</p>
      {!reset && <Button variant="outline" onClick={() => setComplete(false)}>Use another email</Button>}
    </div>
  )

  return (
    <form className={styles.form} onSubmit={async (event) => {
      event.preventDefault()
      if (submitting.current) return
      const form = event.currentTarget
      const fields = new FormData(form)
      const email = String(fields.get("auth-email") ?? "").trim()
      const password = String(fields.get("auth-password") ?? "")
      const confirmation = String(fields.get("auth-confirm") ?? "")
      const name = String(fields.get("auth-name") ?? "").trim()
      if (signup && (!name || name.length > 60)) {
        setStatus("Enter a full name of up to 60 characters.")
        return
      }
      if (newPassword && (!validPassword(password) || password !== confirmation)) {
        setStatus("Choose matching passwords that meet the requirements.")
        return
      }
      submitting.current = true
      setPending(true)
      setStatus("")
      try {
        if (reset) {
          const result = await resetPassword(password, confirmation)
          if (result.error) setStatus(result.error)
          else { form.reset(); setComplete(true) }
          return
        }

        if (mode === "recovery") {
          const result = await requestPasswordRecovery(email)
          if (result.error) setStatus(result.error)
          else { form.reset(); setComplete(true) }
          return
        }
        const supabase = createBrowserSupabase()
        if (mode === "login") {
          const { data, error } = await supabase.auth.signInWithPassword({ email, password })
          if (error || !data.user?.email_confirmed_at) {
            if (data.session) await supabase.auth.signOut({ scope: "local" })
            setStatus("Unable to sign in. Check your email and password, and verify your email if needed.")
          } else {
            form.reset()
            window.location.replace("/")
          }
          return
        }
        if (signup) {
          const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } })
          if (data.session) await supabase.auth.signOut({ scope: "local" })
          if (error && error.code !== "user_already_exists" && error.code !== "email_exists") {
            setStatus("Unable to create an account right now. Check the details or try again later.")
            return
          }
        } else {
          const { error } = await supabase.auth.resend({ type: "signup", email })
          if (error?.status === 429) { setStatus("Please wait before requesting another email."); return }
        }
        form.reset()
        setVerificationEmail(email)
      } catch {
        setStatus("Something went wrong. Please try again.")
      } finally {
        submitting.current = false
        setPending(false)
      }
    }}>
      {signup && <div className={styles.field}>
        <label htmlFor="auth-name">Full name</label>
        <Input id="auth-name" name="auth-name" autoComplete="name" maxLength={60} required disabled={pending} />
      </div>}
      {!reset && <div className={styles.field}>
        <label htmlFor="auth-email">Email address</label>
        <Input id="auth-email" name="auth-email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} disabled={pending} />
      </div>}
      {!emailOnly && <PasswordField id="auth-password" label={reset ? "New password" : "Password"} newPassword={newPassword} disabled={pending} />}
      {newPassword && <>
        <p className={styles.requirements} id="password-requirements">{passwordRequirement}</p>
        <PasswordField id="auth-confirm" label="Confirm password" newPassword disabled={pending} />
      </>}
      <Button type="submit" size="lg" disabled={pending}>{pending ? "Please wait..." : buttonText}</Button>
      <p className={styles.status} role="status">{status}</p>
    </form>
  )
}

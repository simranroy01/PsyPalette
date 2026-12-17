"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import styles from "./login.module.css"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState("")

  return (
    <form className={styles.form} onSubmit={(event) => {
      event.preventDefault()
      setStatus("Sign-in is unavailable in this preview.")
    }}>
      <div className={styles.field}>
        <label htmlFor="login-email">Email address</label>
        <Input id="login-email" type="email" autoComplete="username" required />
      </div>
      <div className={styles.field}>
        <div className={styles.passwordLabel}>
          <label htmlFor="login-password">Password</label>
          <Button type="button" size="sm" variant="ghost" aria-controls="login-password" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide password" : "Show password"}
          </Button>
        </div>
        <Input id="login-password" type={showPassword ? "text" : "password"} autoComplete="current-password" required />
      </div>
      <Button type="submit" size="lg">Sign in</Button>
      <p className={styles.status} role="status">{status}</p>
    </form>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useAccount } from "./account-session"
import { requestPasswordRecovery } from "@/lib/supabase/recovery-actions"

export function LogoutButton() {
  const { logout, signingOut } = useAccount()
  return <Button type="button" variant="outline" disabled={signingOut} onClick={() => void logout()}>{signingOut ? "Signing out…" : "Log out"}</Button>
}

export function ChangePasswordButton() {
  const { profile } = useAccount()
  const [pending, setPending] = useState(false)
  const [status, setStatus] = useState("")
  return <div>
    <Button type="button" variant="outline" disabled={pending || !profile.emailVerified} onClick={async () => {
      setPending(true)
      setStatus("")
      try {
        const { error } = await requestPasswordRecovery(profile.email)
        setStatus(error ? "Could not send the reset email. Please try again later." : "Check your email for a secure password reset link.")
      } catch {
        setStatus("Could not send the reset email. Please try again later.")
      } finally { setPending(false) }
    }}>{pending ? "Sending…" : "Change password"}</Button>
    <p role="status">{status}</p>
  </div>
}

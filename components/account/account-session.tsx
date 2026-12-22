"use client"

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { createBrowserSupabase } from "@/lib/supabase/browser"
import { updateDisplayName } from "@/lib/supabase/account-actions"
import type { AccountProfile } from "@/lib/supabase/account-types"
import { useConfirmation } from "@/components/ui/confirmation-dialog"

type AccountSession = {
  profile: AccountProfile
  updateProfile: (name: string) => Promise<string | null>
  logout: () => Promise<void>
  signingOut: boolean
  logoutError: string
}

const AccountContext = createContext<AccountSession | null>(null)

export function useAccount() {
  const account = useContext(AccountContext)
  if (!account) throw new Error("AccountProvider is required.")
  return account
}

export function AccountProvider({ initialProfile, children }: { initialProfile: AccountProfile; children: ReactNode }) {
  const { allowDocumentExit, confirmLeave } = useConfirmation()
  const [profile, setProfile] = useState(initialProfile)
  const [signingOut, setSigningOut] = useState(false)
  const [logoutError, setLogoutError] = useState("")
  const leaving = useRef(false)

  const exit = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    allowDocumentExit()
    // A document navigation discards all temporary exercise and account state.
    window.location.replace("/login")
  }, [allowDocumentExit])

  useEffect(() => {
    const supabase = createBrowserSupabase()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session || session.user.id !== initialProfile.id) exit()
    })
    const verify = async () => {
      const { data, error } = await supabase.auth.getUser()
      if (!error && data.user?.id !== initialProfile.id) exit()
      if (error && (error.status === 401 || error.status === 403 || error.name === "AuthSessionMissingError")) exit()
    }
    const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload() }
    const onVisibility = () => { if (document.visibilityState === "visible") void verify() }
    window.addEventListener("pageshow", onPageShow)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      subscription.unsubscribe()
      window.removeEventListener("pageshow", onPageShow)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [initialProfile.id, exit])

  async function updateProfile(name: string) {
    try {
      const result = await updateDisplayName(profile.id, name)
      if (result.error) return result.error
      if (result.name) setProfile((previous) => ({ ...previous, name: result.name }))
      return null
    } catch {
      return "Your profile could not be updated. Please try again."
    }
  }

  async function logout() {
    if (signingOut || leaving.current) return
    if (!await confirmLeave({ title: "Sign out?", confirmLabel: "Sign out" })) return
    setSigningOut(true)
    setLogoutError("")
    try {
      const { error } = await createBrowserSupabase().auth.signOut({ scope: "local" })
      if (error) throw error
      exit()
    } catch {
      setLogoutError("Sign out could not be completed. Please try again.")
      setSigningOut(false)
    }
  }

  return <AccountContext.Provider value={{ profile, updateProfile, logout, signingOut, logoutError }}>
    {logoutError && <p className="p-3 text-center" role="alert">{logoutError}</p>}
    {children}
  </AccountContext.Provider>
}

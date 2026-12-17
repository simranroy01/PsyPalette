"use client"

import { usePathname, useRouter } from "next/navigation"
import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react"
import { AppShell } from "@/components/studio/app-shell"

const sessionKey = "psypalette:demo-session"
const sessionChange = "psypalette:demo-session-changed"
const authRoutes = new Set(["/login", "/signup", "/forgot-password"])
const fictionalProfile = { name: "Jamie Reed", email: "jamie.reed@example.test" }

function subscribe(callback: () => void) {
  window.addEventListener(sessionChange, callback)
  window.addEventListener("pageshow", callback)
  return () => {
    window.removeEventListener(sessionChange, callback)
    window.removeEventListener("pageshow", callback)
  }
}

function readSession() {
  try {
    return sessionStorage.getItem(sessionKey) === "active"
  } catch {
    return false
  }
}

type DemoSession = {
  profile: typeof fictionalProfile
  updateProfile: (profile: typeof fictionalProfile) => void
  signIn: () => boolean
  logout: () => void
}

const SessionContext = createContext<DemoSession | null>(null)

export function useDemoSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error("DemoSessionGate is required.")
  return session
}

export function DemoSessionGate({ children }: { children: ReactNode }) {
  const path = usePathname()
  const router = useRouter()
  const active = useSyncExternalStore<boolean | null>(subscribe, readSession, () => null)
  const [profile, updateProfile] = useState(fictionalProfile)
  const authPage = authRoutes.has(path)

  useEffect(() => {
    if (active === false && !authPage) router.replace("/login")
    if (active === true && authPage) router.replace("/")
  }, [active, authPage, router])

  function signIn() {
    try {
      sessionStorage.setItem(sessionKey, "active")
    } catch {
      return false
    }
    window.dispatchEvent(new Event(sessionChange))
    return true
  }

  function logout() {
    sessionStorage.removeItem(sessionKey)
    updateProfile(fictionalProfile)
    window.dispatchEvent(new Event(sessionChange))
    // A full navigation also discards any cached activity views and their inputs.
    window.location.replace("/login")
  }

  return (
    <SessionContext.Provider value={{ profile, updateProfile, signIn, logout }}>
      {authPage && active !== true && children}
      {!authPage && active === true && <AppShell>{children}</AppShell>}
    </SessionContext.Provider>
  )
}

"use server"

import { validPassword } from "./password"
import { clearRecovery, clearRecoveryIntent, markRecoveryIntent, recoverySession } from "./recovery"
import { createServerSupabase } from "./server"
import { headers } from "next/headers"

export async function requestPasswordRecovery(rawEmail: string) {
  const email = typeof rawEmail === "string" ? rawEmail.trim() : ""
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter a valid email address." }
  try {
    const origin = (await headers()).get("origin")
    if (!origin) return { error: "Could not send a reset link. Please try again." }
    const redirectTo = new URL("/auth/confirm", origin).href
    await clearRecoveryIntent()
    const supabase = await createServerSupabase()
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo })
    if (error?.status === 429) return { error: "Please wait before requesting another email." }
    if (!error) await markRecoveryIntent()
    return { success: true }
  } catch { return { error: "Could not send a reset link. Please try again." } }
}

export async function resetPassword(password: string, confirmation: string) {
  if (!validPassword(password) || password !== confirmation) return { error: "Enter matching passwords that meet the requirements." }
  const supabase = await recoverySession()
  if (!supabase) return { error: "Your recovery link has expired. Request a new link." }
  const { data, error: userError } = await supabase.auth.getUser()
  if (userError || !data.user) return { error: "Your recovery link has expired. Request a new link." }
  const { error } = await supabase.auth.updateUser({ password })
  if (error) return { error: "Your password could not be updated. Choose a different password or request a fresh link." }
  await clearRecovery()
  await supabase.auth.signOut({ scope: "local" })
  return { success: true }
}

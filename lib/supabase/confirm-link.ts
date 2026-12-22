import "server-only"
import { NextResponse, type NextRequest } from "next/server"
import { createServerSupabase } from "./server"
import { clearRecovery, clearRecoveryIntent, markRecovery, verifiedRecoveryIntent } from "./recovery"

export async function confirmAuthLink(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token_hash")
  const type = request.nextUrl.searchParams.get("type")
  const code = request.nextUrl.searchParams.get("code")
  const result = (path: string) => NextResponse.redirect(new URL(path, request.url), { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } })
  // PKCE recovery must be tied to a recovery request signed by this server.
  const recoveryIntent = Boolean(!token && code && await verifiedRecoveryIntent())
  const recovery = type === "recovery" || recoveryIntent
  const invalid = () => result(`/auth/result?status=${recovery ? "recovery-invalid" : "invalid"}`)

  try {
    const supabase = await createServerSupabase()
    if (token && (type === "recovery" || type === "email")) {
      const { error } = await supabase.auth.verifyOtp({ token_hash: token, type })
      if (error) return invalid()
    } else if (code && !token && (type !== "recovery" || recoveryIntent)) {
      const { error, data } = await supabase.auth.exchangeCodeForSession(code)
      await clearRecoveryIntent()
      if (error || !data.session) return invalid()
    } else return invalid()

    if (!recovery) {
      const { data, error } = await supabase.auth.getUser()
      if (error || !data.user?.email_confirmed_at) return invalid()
      await clearRecovery()
      await clearRecoveryIntent()
      return result("/auth/result?status=verified")
    }

    const { data, error } = await supabase.auth.getClaims()
    const sessionId = data?.claims?.session_id
    if (error || typeof sessionId !== "string") return invalid()
    await clearRecovery()
    await clearRecoveryIntent()
    await markRecovery(sessionId)
    return result("/reset-password")
  } catch { return invalid() }
}

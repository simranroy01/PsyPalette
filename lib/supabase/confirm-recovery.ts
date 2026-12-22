import "server-only"
import { NextResponse, type NextRequest } from "next/server"
import { createServerSupabase } from "./server"
import { clearRecovery, clearRecoveryIntent, markRecovery, verifiedRecoveryIntent } from "./recovery"

export async function confirmRecovery(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token_hash")
  const type = request.nextUrl.searchParams.get("type")
  const code = request.nextUrl.searchParams.get("code")
  const result = (path: string) => NextResponse.redirect(new URL(path, request.url), { headers: { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" } })
  const invalid = () => result("/auth/result?status=recovery-invalid")

  try {
    const supabase = await createServerSupabase()
    if (token && type === "recovery") {
      const { error } = await supabase.auth.verifyOtp({ token_hash: token, type: "recovery" })
      if (error) return invalid()
    } else if (code && await verifiedRecoveryIntent()) {
      // The verifier is bound to a server-initiated password recovery request.
      const { error, data } = await supabase.auth.exchangeCodeForSession(code)
      await clearRecoveryIntent()
      if (error || !data.session) return invalid()
    } else return invalid()

    const { data, error } = await supabase.auth.getClaims()
    const sessionId = data?.claims?.session_id
    if (error || typeof sessionId !== "string") return invalid()
    await clearRecovery()
    await clearRecoveryIntent()
    await markRecovery(sessionId)
    return result("/reset-password")
  } catch { return invalid() }
}

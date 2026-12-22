import "server-only"
import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"
import { createServerSupabase } from "./server"
import { authCookieOptions, supabaseConfig } from "./config"

const recoveryCookie = "psypalette-recovery"
const intentCookie = "psypalette-recovery-intent"
const lifetime = 15 * 60
const intentLifetime = 60 * 60

function sign(value: string) {
  const secret = process.env.AUTH_RECOVERY_SECRET
  if (!secret || !/^[a-f0-9]{64}$/i.test(secret)) throw new Error("Recovery configuration is missing.")
  return createHmac("sha256", Buffer.from(secret, "hex")).update(value).digest("hex")
}

export async function markRecovery(sessionId: string) {
  const expires = Math.floor(Date.now() / 1000) + lifetime
  const value = `${sessionId}.${expires}`
  const jar = await cookies()
  jar.set(recoveryCookie, `${value}.${sign(value)}`, { ...authCookieOptions, httpOnly: true, maxAge: lifetime })
}

export async function clearRecovery() {
  const jar = await cookies()
  jar.delete(recoveryCookie)
}

async function recoveryVerifier() {
  const { url } = supabaseConfig()
  const project = new URL(url).hostname.split(".")[0]
  const jar = await cookies()
  return jar.get(`sb-${project}-auth-token-code-verifier`)?.value
}

export async function markRecoveryIntent() {
  const verifier = await recoveryVerifier()
  if (!verifier) throw new Error("Recovery request did not create a verifier.")
  const expires = Math.floor(Date.now() / 1000) + intentLifetime
  const jar = await cookies()
  jar.set(intentCookie, `${expires}.${sign(`intent:${verifier}:${expires}`)}`, { ...authCookieOptions, httpOnly: true, maxAge: intentLifetime })
}

export async function verifiedRecoveryIntent() {
  const jar = await cookies()
  const [expires, signature, extra] = (jar.get(intentCookie)?.value ?? "").split(".")
  const verifier = await recoveryVerifier()
  if (!verifier || extra || !/^\d+$/.test(expires) || Number(expires) <= Math.floor(Date.now() / 1000) || !/^[a-f0-9]{64}$/.test(signature ?? "")) return false
  try {
    return timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(sign(`intent:${verifier}:${expires}`), "hex"))
  } catch { return false }
}

export async function clearRecoveryIntent() {
  const jar = await cookies()
  jar.delete(intentCookie)
}

export async function recoverySession() {
  const jar = await cookies()
  const [sessionId, expires, signature, extra] = (jar.get(recoveryCookie)?.value ?? "").split(".")
  if (extra || !sessionId || !expires || !signature || !/^[a-f0-9]{64}$/.test(signature)) return null
  if (!/^\d+$/.test(expires) || Number(expires) <= Math.floor(Date.now() / 1000)) return null
  try {
    const expected = sign(`${sessionId}.${expires}`)
    if (!timingSafeEqual(Buffer.from(signature, "hex"), Buffer.from(expected, "hex"))) return null
    const supabase = await createServerSupabase()
    const { data, error } = await supabase.auth.getClaims()
    return !error && data?.claims?.session_id === sessionId ? supabase : null
  } catch {
    return null
  }
}

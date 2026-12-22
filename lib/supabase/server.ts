import "server-only"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { authCookieOptions, supabaseConfig } from "./config"

export async function createServerSupabase() {
  const { url, key } = supabaseConfig()
  const jar = await cookies()
  return createServerClient(url, key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => jar.getAll(),
      setAll(values) {
        try {
          values.forEach(({ name, value, options }) => jar.set(name, value, options))
        } catch {
          // Server Components cannot write cookies. Proxy refreshes them before rendering.
        }
      },
    },
  })
}

export async function verifiedAccount() {
  const supabase = await createServerSupabase()
  const { data, error } = await supabase.auth.getUser()
  return { supabase, user: error || !data.user?.email_confirmed_at || data.user.is_anonymous ? null : data.user }
}

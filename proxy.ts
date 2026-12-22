import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { authCookieOptions, supabaseConfig } from "@/lib/supabase/config"

const publicPaths = new Set(["/login", "/signup", "/forgot-password", "/reset-password", "/auth/confirm", "/auth/callback", "/auth/result", "/auth/resend"])

export async function proxy(request: NextRequest) {
  const { url, key } = supabaseConfig()
  let response = NextResponse.next({ request })
  const supabase = createServerClient(url, key, {
    cookieOptions: authCookieOptions,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(values) {
        values.forEach(({ name, value }) => request.cookies.set(name, value))
        const previousCookies = response.cookies.getAll()
        response = NextResponse.next({ request })
        previousCookies.forEach((cookie) => response.cookies.set(cookie))
        values.forEach(({ name, value, options }) => response.cookies.set(name, value, options))
      },
    },
  })
  const { data, error } = await supabase.auth.getClaims()
  const authenticated = !error && Boolean(data?.claims?.sub) && data?.claims?.is_anonymous !== true
  const path = request.nextUrl.pathname
  let destination = !authenticated && !publicPaths.has(path) ? "/login" : null
  if (authenticated && (path === "/login" || path === "/signup")) {
    const { data: account, error: accountError } = await supabase.auth.getUser()
    if (!accountError && account.user?.email_confirmed_at && !account.user.is_anonymous) destination = "/"
  }

  if (destination) {
    const redirect = NextResponse.redirect(new URL(destination, request.url))
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
    response = redirect
  }
  response.headers.set("Cache-Control", "private, no-store, max-age=0")
  response.headers.set("Referrer-Policy", "no-referrer")
  return response
}

export const config = {
  matcher: ["/", "/activities/:path*", "/favourites/:path*", "/recent/:path*", "/profile/:path*", "/settings/:path*", "/login", "/signup", "/forgot-password", "/reset-password", "/auth/:path*"],
}

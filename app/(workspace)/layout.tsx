import { Suspense, type ReactNode } from "react"
import { io } from "next/cache"
import { redirect } from "next/navigation"
import { verifiedAccount } from "@/lib/supabase/server"
import { AccountProvider } from "@/components/account/account-session"
import { AppShell } from "@/components/studio/app-shell"
import { getActivity } from "@/lib/activity-catalog"
import { ConfirmationProvider } from "@/components/ui/confirmation-dialog"

async function AuthenticatedWorkspace({ children }: { children: ReactNode }) {
  await io()
  const { supabase, user } = await verifiedAccount()
  if (!user) redirect("/login")
  const [profileResult, favouriteResult, recentResult] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase.from("favourites").select("resource_id").eq("user_id", user.id).order("created_at"),
    supabase.from("recent_resources").select("resource_id").eq("user_id", user.id).order("opened_at", { ascending: false }),
  ])
  const name = profileResult.data?.full_name ?? (typeof user.user_metadata.full_name === "string" ? user.user_metadata.full_name.slice(0, 60) : "")
  const profile = { id: user.id, name, email: user.email ?? "", emailVerified: Boolean(user.email_confirmed_at) }
  const preferences = {
    favourites: (favouriteResult.data ?? []).map((row) => row.resource_id as string).filter((id) => Boolean(getActivity(id))),
    recent: (recentResult.data ?? []).map((row) => row.resource_id as string).filter((id) => Boolean(getActivity(id))),
    ready: !favouriteResult.error && !recentResult.error,
  }
  return <ConfirmationProvider key={user.id}><AccountProvider initialProfile={profile}>
    <AppShell preferences={preferences}>{children}</AppShell>
  </AccountProvider></ConfirmationProvider>
}

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<main className="p-8" role="status">Opening your workspace…</main>}><AuthenticatedWorkspace>{children}</AuthenticatedWorkspace></Suspense>
}

"use server"

import { getActivity } from "@/lib/activity-catalog"
import { verifiedAccount } from "./server"

export async function updateDisplayName(accountId: string, rawName: string) {
  const name = typeof rawName === "string" ? rawName.trim() : ""
  if (!name || name.length > 60) return { error: "Enter a display name of up to 60 characters." }
  const { supabase, user } = await verifiedAccount()
  if (!user || user.id !== accountId) return { error: "Your session changed. Please sign in again." }
  const { data, error } = await supabase.from("profiles").update({ full_name: name }).eq("id", user.id).select("full_name").single()
  if (error || !data) return { error: "Your profile could not be updated. Please try again." }
  return { name: data.full_name as string }
}

export async function setFavourite(accountId: string, id: string, favourite: boolean) {
  if (!getActivity(id) || typeof favourite !== "boolean") return false
  const { supabase, user } = await verifiedAccount()
  if (!user || user.id !== accountId) return false
  const result = favourite
    ? await supabase.from("favourites").upsert({ user_id: user.id, resource_id: id }, { onConflict: "user_id,resource_id", ignoreDuplicates: true })
    : await supabase.from("favourites").delete().eq("user_id", user.id).eq("resource_id", id)
  return !result.error
}

export async function recordRecent(accountId: string, id: string) {
  if (getActivity(id)?.availability !== "available") return false
  const { supabase, user } = await verifiedAccount()
  if (!user || user.id !== accountId) return false
  const { error } = await supabase.from("recent_resources").upsert({ user_id: user.id, resource_id: id }, { onConflict: "user_id,resource_id" })
  return !error
}

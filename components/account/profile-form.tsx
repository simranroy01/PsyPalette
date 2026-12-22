"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AccountAvatar } from "./account-menu"
import { useAccount } from "./account-session"
import styles from "./account.module.css"

export function ProfileForm() {
  const { profile, updateProfile } = useAccount()
  const [editing, setEditing] = useState(false)
  const [status, setStatus] = useState("")
  const [saving, setSaving] = useState(false)

  return (
    <section className={styles.profileCard} aria-label="My account">
      <div className={styles.profileHead}>
        <AccountAvatar />
        <div><h2>{profile.name || "My account"}</h2><p>My workspace</p></div>
      </div>
      {editing ? (
        <form className={styles.editForm} onSubmit={async (event) => {
          event.preventDefault()
          const form = event.currentTarget
          const name = form.querySelector<HTMLInputElement>("#profile-name")?.value.trim()
          if (!name || saving) {
            setStatus("Enter a display name.")
            return
          }
          setSaving(true)
          setStatus("")
          const error = await updateProfile(name)
          setSaving(false)
          if (!error) setEditing(false)
          setStatus(error ?? "Profile updated.")
        }}>
          <label htmlFor="profile-name">Display name</label>
          <Input id="profile-name" defaultValue={profile.name} autoComplete="name" maxLength={60} required disabled={saving} />
          <div className={styles.actions}>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}</Button>
            <Button type="button" variant="outline" disabled={saving} onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      ) : (
        <>
          <dl className={styles.details}><dt>Email address</dt><dd>{profile.email}</dd><dt>Email verification</dt><dd>{profile.emailVerified ? "Verified" : "Pending verification"}</dd></dl>
          <Button type="button" variant="outline" onClick={() => { setEditing(true); setStatus("") }}>Edit profile</Button>
        </>
      )}
      <p role="status">{status}</p>
    </section>
  )
}

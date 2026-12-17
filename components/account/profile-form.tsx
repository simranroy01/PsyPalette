"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { AccountAvatar } from "./account-menu"
import { useDemoSession } from "./demo-session"
import styles from "./account.module.css"

export function ProfileForm() {
  const { profile, updateProfile } = useDemoSession()
  const [editing, setEditing] = useState(false)
  const [status, setStatus] = useState("")

  return (
    <section className={styles.profileCard} aria-label="Demo account">
      <div className={styles.profileHead}>
        <AccountAvatar />
        <div><h2>{profile.name}</h2><p>Demo therapist</p></div>
      </div>
      {editing ? (
        <form className={styles.editForm} onSubmit={(event) => {
          event.preventDefault()
          const form = event.currentTarget
          const name = form.querySelector<HTMLInputElement>("#profile-name")?.value.trim()
          const email = form.querySelector<HTMLInputElement>("#profile-email")?.value.trim()
          if (!name || !email) {
            setStatus("Enter a fictional name and email address.")
            return
          }
          form.reset()
          updateProfile({ name, email })
          setEditing(false)
          setStatus("Demo profile updated for this visit.")
        }}>
          <label htmlFor="profile-name">Display name</label>
          <Input id="profile-name" defaultValue={profile.name} autoComplete="off" maxLength={60} required />
          <label htmlFor="profile-email">Demo email address</label>
          <Input id="profile-email" type="email" defaultValue={profile.email} autoComplete="off" maxLength={120} required />
          <div className={styles.actions}>
            <Button type="submit">Save changes</Button>
            <Button type="button" variant="outline" onClick={() => setEditing(false)}>Cancel</Button>
          </div>
        </form>
      ) : (
        <>
          <dl className={styles.details}><dt>Email address</dt><dd>{profile.email}</dd></dl>
          <Button type="button" variant="outline" onClick={() => { setEditing(true); setStatus("") }}>Edit profile</Button>
        </>
      )}
      <p role="status">{status}</p>
    </section>
  )
}

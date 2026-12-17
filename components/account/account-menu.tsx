"use client"

import { Menu } from "@base-ui/react/menu"
import { ArrowDown01Icon, Logout01Icon, Settings01Icon, UserIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Link from "next/link"
import { PaletteMascot } from "@/components/ui/palette-mascot"
import { useDemoSession } from "./demo-session"
import styles from "./account.module.css"

export function AccountAvatar() {
  return <span className={styles.avatar}><PaletteMascot kind="bear" prop="leaf" /></span>
}

export function AccountMenu() {
  const { profile, logout } = useDemoSession()

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className={styles.trigger} aria-label={profile.name + " account menu"}>
        <AccountAvatar />
        <span className={styles.identity}><strong>{profile.name}</strong><small>My workspace</small></span>
        <HugeiconsIcon icon={ArrowDown01Icon} size={16} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="top" align="end" sideOffset={8} collisionPadding={12} className={styles.positioner}>
          <Menu.Popup className={styles.menu}>
            <Menu.LinkItem className={styles.item} render={<Link href="/profile" />}>
              <HugeiconsIcon icon={UserIcon} size={19} aria-hidden="true" /> My Profile
            </Menu.LinkItem>
            <Menu.LinkItem className={styles.item} render={<Link href="/settings" />}>
              <HugeiconsIcon icon={Settings01Icon} size={19} aria-hidden="true" /> Settings
            </Menu.LinkItem>
            <Menu.Separator className={styles.divider} />
            <Menu.Item className={styles.item} onClick={logout}>
              <HugeiconsIcon icon={Logout01Icon} size={19} aria-hidden="true" /> Log out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

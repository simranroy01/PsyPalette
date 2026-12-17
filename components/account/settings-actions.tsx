"use client"

import { Button } from "@/components/ui/button"
import { useDemoSession } from "./demo-session"

export function LogoutButton() {
  const { logout } = useDemoSession()
  return <Button type="button" variant="outline" onClick={logout}>Log out</Button>
}

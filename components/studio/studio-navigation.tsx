"use client"

import { Clock01Icon, FavouriteIcon, Home01Icon, LayoutGridIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { usePathname } from "next/navigation"
import { NavigationLink } from "@/components/ui/navigation-link"
import styles from "@/app/studio.module.css"

const navigation = [
  { label: "Studio", icon: Home01Icon, href: "/" },
  { label: "All Activities", icon: LayoutGridIcon, href: "/activities" },
  { label: "Favourites", icon: FavouriteIcon, href: "/favourites" },
  { label: "Recently Used", icon: Clock01Icon, href: "/recent" },
] as const

export function StudioNavigation() {
  const pathname = usePathname()

  return (
    <nav aria-label="Studio">
      <ul className={styles.navigation}>
        {navigation.map(({ label, icon, href }) => (
          <li key={href}>
            <NavigationLink
              href={href}
              aria-current={pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined}
            >
              <HugeiconsIcon icon={icon} size={19} aria-hidden="true" />
              <span>{label}</span>
            </NavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

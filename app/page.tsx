import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight01Icon,
  Clock01Icon,
  FavouriteIcon,
  Flower01Icon,
  Home01Icon,
  LayoutGridIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityLibrary } from "@/components/studio/activity-library"
import { Button } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"
import { NavigationLink } from "@/components/ui/navigation-link"
import styles from "./studio.module.css"

const navigation = [
  { label: "Studio", icon: Home01Icon, href: "/", current: "page" },
  { label: "All Activities", icon: LayoutGridIcon, href: "#activity-library" },
  { label: "Favourites", icon: FavouriteIcon },
  { label: "Recently Used", icon: Clock01Icon },
] as const

export default function Home() {
  return (
    <div className={styles.shell} id="studio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/" aria-label="PsyPalette home">
          <span className={styles.brandMark}><HugeiconsIcon icon={Flower01Icon} size={21} aria-hidden="true" /></span>
          <span>psypalette<span className={styles.brandDot}>.</span></span>
        </Link>
        <nav aria-label="Studio">
          <ul className={styles.navigation}>
            {navigation.map((item) => {
              const content = (
                <>
                  <HugeiconsIcon icon={item.icon} size={19} aria-hidden="true" />
                  <span>{item.label}</span>
                </>
              )
              return (
                <li key={item.label}>
                  {"href" in item ? (
                    <NavigationLink href={item.href} aria-current={"current" in item ? item.current : undefined}>
                      {content}
                    </NavigationLink>
                  ) : (
                    <span className={styles.plannedNavigation}>
                      {content}
                      <span className={styles.plannedLabel}>Planned</span>
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      <main className={styles.main} id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="studio-heading">
          <div className={styles.heroCopy}>
            <h1 id="studio-heading">Your therapy studio<span className={styles.brandDot}>.</span></h1>
            <p>Find illustrated activities to explore together in session.</p>
            <Button nativeButton={false} render={<a href="#activity-library" />}>
              Browse activities
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} aria-hidden="true" />
            </Button>
          </div>
          <Illustration className={styles.heroArt} tone="sage" organic>
            <Image
              src="/studio-companions.webp"
              alt=""
              width={960}
              height={809}
              sizes="(max-width: 575px) 150px, 245px"
              preload
            />
          </Illustration>
        </section>

        <ActivityLibrary />
      </main>
    </div>
  )
}

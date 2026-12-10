import Image from "next/image"
import Link from "next/link"
import { ArrowRight01Icon, Flower01Icon, Home01Icon, LayoutGridIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { ActivityLibrary } from "@/components/studio/activity-library"
import { Button } from "@/components/ui/button"
import { Illustration } from "@/components/ui/illustration"
import { NavigationLink } from "@/components/ui/navigation-link"
import styles from "./studio.module.css"

export default function Home() {
  return (
    <div className={styles.shell} id="studio">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <aside className={styles.sidebar}>
        <Link className={styles.brand} href="/" aria-label="PsyPalette home">
          <span className={styles.brandMark}><HugeiconsIcon icon={Flower01Icon} size={21} aria-hidden="true" /></span>
          <span>psypalette<span className={styles.brandDot}>.</span></span>
        </Link>
        <nav className={styles.navigation} aria-label="Studio">
          <NavigationLink href="#studio">
            <HugeiconsIcon icon={Home01Icon} size={20} aria-hidden="true" />
            Studio
          </NavigationLink>
          <NavigationLink href="#activity-library">
            <HugeiconsIcon icon={LayoutGridIcon} size={20} aria-hidden="true" />
            Activity library
          </NavigationLink>
        </nav>
      </aside>

      <main className={styles.main} id="main-content" tabIndex={-1}>
        <section className={styles.hero} aria-labelledby="studio-heading">
          <div className={styles.heroCopy}>
            <h1 id="studio-heading">Your therapy<br className={styles.heroBreak} /> studio<span className={styles.brandDot}>.</span></h1>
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
              sizes="(max-width: 640px) 245px, (max-width: 900px) 320px, 420px"
              preload
            />
          </Illustration>
        </section>

        <ActivityLibrary />
      </main>
    </div>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { AnimationPreview } from "@/components/studio/animation-preview"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/ui/section-header"
import { animationSample } from "@/lib/activity-catalog"

export const metadata: Metadata = { title: "Animation Sample | PsyPalette" }

export default function AnimationSamplePage() {
  return (
    <section aria-labelledby="animation-heading">
      <SectionHeader id="animation-heading" title={animationSample.title} as="h1">
        <Button variant="outline" nativeButton={false} render={<Link href="/activities" />}>
          All activities
        </Button>
      </SectionHeader>
      <p>Demonstration of motion and illustration.</p>
      <AnimationPreview />
    </section>
  )
}

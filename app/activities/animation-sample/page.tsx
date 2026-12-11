import { permanentRedirect } from "next/navigation"
import { animatedStoriesActivity } from "@/lib/activity-catalog"

export default function AnimationSamplePage() {
  permanentRedirect(animatedStoriesActivity.route)
}

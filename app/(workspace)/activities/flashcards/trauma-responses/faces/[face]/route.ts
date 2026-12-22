import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { showTraumaDraft } from "@/lib/activity-catalog"
import { verifiedAccount } from "@/lib/supabase/server"

const faceName = /^(fight|flight|freeze|fawn|flood|flop)-0[1-4]-(front|back)\.webp$/

export async function GET(_request: Request, { params }: { params: Promise<{ face: string }> }) {
  if (!showTraumaDraft) return new Response(null, { status: 404 })
  const { user } = await verifiedAccount()
  if (!user) return new Response(null, { status: 401, headers: { "Cache-Control": "private, no-store" } })

  const { face } = await params
  if (!faceName.test(face)) return new Response(null, { status: 404 })

  try {
    const bytes = await readFile(join(process.cwd(), "content", "flashcards", "trauma-responses", face))
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    })
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Response(null, { status: 404 })
    throw error
  }
}

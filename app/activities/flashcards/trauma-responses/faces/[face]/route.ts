import { readFile } from "node:fs/promises"
import { join } from "node:path"

const faceName = /^(fight|flight|freeze|fawn|flood|flop)-0[1-4]-(front|back)\.webp$/

export async function GET(_request: Request, { params }: { params: Promise<{ face: string }> }) {
  if (process.env.NODE_ENV !== "development") return new Response(null, { status: 404 })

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

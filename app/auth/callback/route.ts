import { type NextRequest } from "next/server"
import { confirmAuthLink } from "@/lib/supabase/confirm-link"

export function GET(request: NextRequest) {
  return confirmAuthLink(request)
}

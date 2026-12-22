import { type NextRequest } from "next/server"
import { confirmRecovery } from "@/lib/supabase/confirm-recovery"

export function GET(request: NextRequest) {
  return confirmRecovery(request)
}

import type { NextRequest } from "next/server"
import { NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  // Skip all middleware logic in development
  if (process.env.NODE_ENV === "development") {
    return NextResponse.next()
  }

  // In production, you can add the Supabase middleware here
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}

import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"
import { getSupabaseConfig, isSupabaseConfigured } from "./config"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  try {
    // Check if Supabase is configured
    if (!isSupabaseConfigured()) {
      // If environment variables are missing, continue without Supabase auth
      console.warn("⚠️ Supabase middleware disabled due to missing environment variables")
      return supabaseResponse
    }

    const config = getSupabaseConfig()

    // With Fluid compute, don't put this client in a global environment
    // variable. Always create a new one on each request.
    const supabase = createServerClient(
      config.url,
      config.anonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
          },
        },
      },
    )

    // Do not run code between createServerClient and
    // supabase.auth.getUser(). A simple mistake could make it very hard to debug
    // issues with users being randomly logged out.

    // IMPORTANT: If you remove getUser() and you use server-side rendering
    // with the Supabase client, your users may be randomly logged out.
    const {
      data: { user },
      error
    } = await supabase.auth.getUser()

    if (error) {
      console.warn("⚠️ Supabase auth error in middleware:", error.message)
      // Continue with the request even if auth fails
    }

  } catch (error) {
    console.error("❌ Supabase middleware error:", error)
    // Continue with the request even if Supabase fails
  }

  // IMPORTANT: You *must* return the supabaseResponse object as it is.
  return supabaseResponse
}

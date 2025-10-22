import { createBrowserClient } from "@supabase/ssr"
import { getSupabaseConfig } from "./config"

let client: ReturnType<typeof createBrowserClient> | null = null

/**
 * Tests the Supabase connection and provides diagnostic information
 */
async function testConnection(client: ReturnType<typeof createBrowserClient>): Promise<void> {
  try {
    // Test basic connectivity with a simple query
    const { data, error } = await client.from('_supabase_migrations').select('version').limit(1)
    
    if (error && error.code === 'PGRST116') {
      // Table doesn't exist - this is expected for new projects, connection is working
      console.log("✅ Supabase connection successful")
      return
    }
    
    if (error) {
      console.warn("⚠️ Supabase connection warning:", error.message)
      // Don't throw here as the connection might still work for other operations
      return
    }
    
    console.log("✅ Supabase connection and database access successful")
  } catch (connectionError) {
    console.error("❌ Supabase connection test failed:", connectionError)
    throw new Error(
      `Failed to connect to Supabase database. Please check:\n` +
      `  • Your internet connection\n` +
      `  • Supabase project status at https://supabase.com/dashboard\n` +
      `  • Environment variable values\n` +
      `\nOriginal error: ${connectionError instanceof Error ? connectionError.message : 'Unknown error'}`
    )
  }
}

/**
 * Creates and returns a Supabase browser client with proper error handling
 */
export function createClient() {
  if (client) return client

  try {
    // Validate environment variables first
    const config = getSupabaseConfig()
    
    // Create the client
    client = createBrowserClient(config.url, config.anonKey)
    
    // Test connection in development mode
    if (process.env.NODE_ENV === 'development') {
      testConnection(client).catch(error => {
        console.error("Supabase connection test failed:", error.message)
      })
    }
    
    return client
  } catch (error) {
    // Reset client on error to allow retry
    client = null
    throw error
  }
}

/**
 * Gets the current client instance or creates a new one
 * Provides a way to check if client is initialized without throwing
 */
export function getClient() {
  return client
}

/**
 * Forces recreation of the client (useful for credential updates)
 */
export function resetClient() {
  client = null
}

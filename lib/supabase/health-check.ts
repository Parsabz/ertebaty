/**
 * Supabase health check utilities
 */

import { createClient } from "./client"
import { getConfigStatus, isSupabaseConfigured } from "./config"

export interface HealthCheckResult {
  configured: boolean
  connected: boolean
  error?: string
  details: {
    url: boolean
    anonKey: boolean
    serviceRoleKey: boolean
    jwtSecret: boolean
  }
}

/**
 * Performs a comprehensive health check of Supabase configuration and connection
 */
export async function performHealthCheck(): Promise<HealthCheckResult> {
  const result: HealthCheckResult = {
    configured: false,
    connected: false,
    details: getConfigStatus()
  }

  // Check if configuration is valid
  if (!isSupabaseConfigured()) {
    result.error = "Supabase is not properly configured. Please check your environment variables."
    return result
  }

  result.configured = true

  try {
    // Test connection
    const client = createClient()
    
    // Try a simple query to test connectivity
    const { data, error } = await client
      .from('_supabase_migrations')
      .select('version')
      .limit(1)

    if (error) {
      // If the table doesn't exist, that's actually fine - it means we can connect
      if (error.code === 'PGRST116') {
        result.connected = true
      } else {
        result.error = `Connection test failed: ${error.message}`
      }
    } else {
      result.connected = true
    }

  } catch (error) {
    result.error = `Failed to test connection: ${error instanceof Error ? error.message : 'Unknown error'}`
  }

  return result
}

/**
 * Logs health check results to console with formatted output
 */
export async function logHealthCheck(): Promise<void> {
  console.log("🔍 Performing Supabase health check...")
  
  const result = await performHealthCheck()
  
  console.log("\n📊 Configuration Status:")
  console.log(`  URL: ${result.details.url ? '✅' : '❌'}`)
  console.log(`  Anon Key: ${result.details.anonKey ? '✅' : '❌'}`)
  console.log(`  Service Role Key: ${result.details.serviceRoleKey ? '✅' : '⚪'} (optional)`)
  console.log(`  JWT Secret: ${result.details.jwtSecret ? '✅' : '⚪'} (optional)`)
  
  console.log("\n🔗 Connection Status:")
  console.log(`  Configured: ${result.configured ? '✅' : '❌'}`)
  console.log(`  Connected: ${result.connected ? '✅' : '❌'}`)
  
  if (result.error) {
    console.log(`\n❌ Error: ${result.error}`)
  }
  
  if (result.configured && result.connected) {
    console.log("\n🎉 Supabase is ready to use!")
  } else {
    console.log("\n⚠️ Supabase setup needs attention. Check the errors above.")
  }
}

/**
 * Simple connection test that can be used in components
 */
export async function testConnection(): Promise<boolean> {
  try {
    const result = await performHealthCheck()
    return result.configured && result.connected
  } catch {
    return false
  }
}
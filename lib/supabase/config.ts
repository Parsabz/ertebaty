/**
 * Supabase configuration utilities and validation
 */

export interface SupabaseConfig {
  url: string
  anonKey: string
  serviceRoleKey?: string
  jwtSecret?: string
}

/**
 * Validates and returns Supabase configuration
 * Throws detailed error messages if configuration is invalid
 */
export function getSupabaseConfig(): SupabaseConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const jwtSecret = process.env.SUPABASE_JWT_SECRET

  const errors: string[] = []

  // Validate required variables
  if (!url) {
    errors.push("NEXT_PUBLIC_SUPABASE_URL is required")
  } else if (!isValidSupabaseUrl(url)) {
    errors.push("NEXT_PUBLIC_SUPABASE_URL must be a valid Supabase URL (https://your-project.supabase.co)")
  }

  if (!anonKey) {
    errors.push("NEXT_PUBLIC_SUPABASE_ANON_KEY is required")
  } else if (!isValidSupabaseKey(anonKey)) {
    errors.push("NEXT_PUBLIC_SUPABASE_ANON_KEY appears to be invalid")
  }

  if (errors.length > 0) {
    throw new SupabaseConfigError(errors)
  }

  return {
    url: url!,
    anonKey: anonKey!,
    serviceRoleKey,
    jwtSecret
  }
}

/**
 * Validates if a URL is a valid Supabase URL
 */
function isValidSupabaseUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.protocol === 'https:' && 
           (parsedUrl.hostname.endsWith('.supabase.co') || 
            parsedUrl.hostname.endsWith('.supabase.in') ||
            parsedUrl.hostname === 'localhost' || // For local development
            parsedUrl.hostname.startsWith('127.0.0.1')) // For local development
  } catch {
    return false
  }
}

/**
 * Validates if a key looks like a valid Supabase key
 */
function isValidSupabaseKey(key: string): boolean {
  // Supabase keys are typically JWT tokens that are quite long
  return key.length > 100 && key.includes('.')
}

/**
 * Custom error class for Supabase configuration errors
 */
export class SupabaseConfigError extends Error {
  constructor(errors: string[]) {
    const message = [
      "❌ Supabase configuration errors:",
      ...errors.map(error => `  • ${error}`),
      "",
      "📋 Setup instructions:",
      "  1. Create a .env.local file in your project root",
      "  2. Add your Supabase project credentials:",
      "     NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co",
      "     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key",
      "  3. Restart your development server",
      "",
      "🔗 Find your credentials at:",
      "     https://supabase.com/dashboard/project/your-project/settings/api",
      "",
      "💡 Make sure to replace 'your-project' with your actual project reference."
    ].join("\n")
    
    super(message)
    this.name = "SupabaseConfigError"
  }
}

/**
 * Checks if Supabase is properly configured without throwing
 */
export function isSupabaseConfigured(): boolean {
  try {
    getSupabaseConfig()
    return true
  } catch {
    return false
  }
}

/**
 * Gets configuration status for debugging
 */
export function getConfigStatus() {
  const status = {
    url: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    serviceRoleKey: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    jwtSecret: !!process.env.SUPABASE_JWT_SECRET,
    isConfigured: false
  }

  try {
    getSupabaseConfig()
    status.isConfigured = true
  } catch {
    status.isConfigured = false
  }

  return status
}
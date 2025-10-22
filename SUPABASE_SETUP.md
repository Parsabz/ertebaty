# Supabase Setup Guide

This guide will help you set up Supabase for your Persian Customer Management System.

## Prerequisites

1. A Supabase account (sign up at [supabase.com](https://supabase.com))
2. A Supabase project created in your dashboard

## Environment Configuration

### Step 1: Get Your Supabase Credentials

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Navigate to **Settings** → **API**
4. Copy the following values:
   - **Project URL** (looks like `https://your-project.supabase.co`)
   - **Anon/Public Key** (starts with `eyJ...`)

### Step 2: Create Environment File

1. Create a `.env.local` file in your project root (it's already created with placeholders)
2. Replace the placeholder values with your actual credentials:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Optional: Service role key for admin operations (keep secure)
# SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Optional: JWT secret for token validation
# SUPABASE_JWT_SECRET=your_jwt_secret_here
```

### Step 3: Restart Development Server

After updating your environment variables, restart your development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

## Verification

The application will automatically validate your Supabase configuration when it starts. Look for these messages in your console:

- ✅ **Success**: "Supabase connection successful"
- ❌ **Error**: Detailed error messages with setup instructions

### Manual Health Check

You can also perform a manual health check by importing the health check utility:

```typescript
import { logHealthCheck } from '@/lib/supabase/health-check'

// In your component or page
logHealthCheck()
```

## Common Issues

### Invalid URL Error
- Make sure your URL starts with `https://`
- Verify the URL format: `https://your-project.supabase.co`

### Invalid Key Error
- Ensure you copied the complete anon key
- The key should be quite long and contain dots (.)

### Connection Failed
- Check your internet connection
- Verify your Supabase project is active
- Ensure your project hasn't been paused

## Security Notes

- The `.env.local` file is automatically ignored by Git
- Never commit your Supabase credentials to version control
- The anon key is safe to use in client-side code
- Keep the service role key secure and only use it server-side

## Next Steps

Once Supabase is configured, you can proceed to:
1. Initialize the database schema (Task 2)
2. Update the customer form integration (Task 3)
3. Configure search and list components (Task 4)
4. Set up Netlify deployment (Task 5)

## Support

If you encounter issues:
1. Check the console for detailed error messages
2. Verify your credentials in the Supabase dashboard
3. Ensure your project is active and not paused
4. Review the [Supabase documentation](https://supabase.com/docs)
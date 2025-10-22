# Setup Instructions for New Supabase Account

Your new Supabase project is connected! Follow these steps to complete the setup:

## Step 1: Create Local Environment File

1. Copy `.env.local.example` to `.env.local`:
   \`\`\`bash
   cp .env.local.example .env.local
   \`\`\`

2. Replace `[YOUR_PASSWORD]` in the PostgreSQL connection strings with your actual database password
   - Get this from: Supabase Dashboard → Settings → Database → Connection String

## Step 2: Set Up Database Tables

Run the database setup scripts in your Supabase SQL Editor:

1. Go to: https://supabase.com/dashboard/project/dylqyqlfhlbpswnbxeut/sql/new

2. Run `scripts/001_create_customers_table.sql` - Creates the customers table with all required fields

3. Run `scripts/002_setup_rls_policies.sql` - Sets up Row Level Security policies

## Step 3: Restart Development Server

After updating `.env.local`:
\`\`\`bash
npm run dev
\`\`\`

## Step 4: Test the Connection

1. Open http://localhost:3000
2. Try adding a new customer
3. Check if data appears in Supabase Dashboard → Table Editor

## For Netlify Deployment

Update these environment variables in Netlify (Site settings → Environment variables):

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://dylqyqlfhlbpswnbxeut.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5bHF5cWxmaGxicHN3bmJ4ZXV0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMTEyNTMsImV4cCI6MjA3NjY4NzI1M30.pgRU4Hxe3pqvBuCEx0koTYTjVbkCsRrKoLV6LKLvjlA
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR5bHF5cWxmaGxicHN3bmJ4ZXV0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTExMTI1MywiZXhwIjoyMDc2Njg3MjUzfQ.0ZZXor7TEsq03SKFejT8arlCdpv7J1ysH91uuwMRu4A
SUPABASE_JWT_SECRET=W/SH4fNiB1dHXxC9R72HCX736vHaIC/cak3BGxqkWKuLLbH2WfSnGiimLMr2PRitfMdpBPU5hz/Pv4ug0KEDYg==
\`\`\`

All other variables (POSTGRES_*) are optional for this application.

## Troubleshooting

If you see connection errors:
1. Verify `.env.local` exists and has correct values
2. Check that database password is correct
3. Ensure database tables are created (Step 2)
4. Restart the development server

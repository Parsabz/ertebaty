# 🚀 Supabase Database Setup Instructions

## Step 1: Run the Database Setup SQL

1. **Open your Supabase SQL Editor:**
   - Go to: https://supabase.com/dashboard/project/ywqwyymfamvmetqwuabl/sql/new

2. **Copy the SQL script:**
   - Open the file `scripts/complete-database-setup.sql` in this project
   - Copy ALL the contents (Ctrl+A, then Ctrl+C)

3. **Run the SQL:**
   - Paste the SQL into the Supabase SQL Editor
   - Click the "Run" button (or press Ctrl+Enter)
   - You should see success messages confirming table creation

## Step 2: Verify the Setup

After running the SQL, test your connection:

```bash
node scripts/test-connection.js
```

This will:
- ✅ Test database connection
- ✅ Verify the customers table exists
- ✅ Show sample data
- ✅ Test insert/delete operations

## Step 3: Start Your Application

If the test passes, start your development server:

```bash
npm run dev
```

Then open http://localhost:3000 and test:
- ➕ Add a new customer
- 🔍 Search for customers
- 📋 View customer list

## What the SQL Script Creates

### 📋 Customers Table
- All required fields for your Persian customer management system
- Proper data types and constraints
- Unique customer numbers
- Automatic timestamps

### 🔒 Security Setup
- Row Level Security (RLS) enabled
- Public access policies (appropriate for business tool)
- Secure data handling

### ⚡ Performance Optimization
- Search indexes for names, numbers, and products
- Full-text search capabilities
- Optimized queries

### 📝 Sample Data
- 3 sample customers with Persian names
- Test data for immediate functionality verification

## Troubleshooting

### ❌ If SQL execution fails:
1. Make sure you're logged into the correct Supabase project
2. Check that you have admin permissions
3. Try running the SQL in smaller chunks

### ❌ If connection test fails:
1. Verify your `.env.local` file has the correct credentials
2. Check that the SQL script ran successfully
3. Ensure your Supabase project is active

### ❌ If the app doesn't work:
1. Restart your development server (`npm run dev`)
2. Check browser console for errors
3. Verify environment variables are loaded

## Next Steps After Setup

Once your database is working:

1. **Test all features** - Add, search, and view customers
2. **Deploy to Netlify** - Use the environment variables provided
3. **Customize** - Add more fields or features as needed

## Environment Variables for Netlify

When you deploy to Netlify, add these environment variables:

```
NEXT_PUBLIC_SUPABASE_URL=https://ywqwyymfamvmetqwuabl.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3cXd5eW1mYW12bWV0cXd1YWJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA2NzI3MjMsImV4cCI6MjA3NjI0ODcyM30.7W_H554xZV7OyDPVJTqBI4uxKmxdL9_ZsOwqOitNDmw
```

🎉 **You're all set!** Your Persian customer management system should now be fully connected to Supabase.
# Database Setup Guide

This guide walks you through setting up the Supabase database for the Persian Customer Management System.

## Prerequisites

1. **Supabase Project**: You need an active Supabase project
2. **Environment Variables**: Your `.env.local` file should be configured with Supabase credentials
3. **Node.js**: Required for running the setup scripts

## Quick Setup

### Option 1: Automated Setup Instructions (Recommended)

Run the setup script to get detailed instructions:

```bash
npm run db:init
```

This will:
- ✅ Validate your environment configuration
- 📋 Provide step-by-step manual setup instructions
- 📖 Show a preview of the SQL script to execute

### Option 2: Manual SQL Execution

1. **Open Supabase SQL Editor**
   - Go to your [Supabase Dashboard](https://supabase.com/dashboard)
   - Navigate to your project
   - Click on "SQL Editor" in the sidebar

2. **Execute the Initialization Script**
   - Copy the contents of `scripts/init_database.sql`
   - Paste it into the SQL editor
   - Click "Run" to execute

3. **Verify Setup**
   - The script will create all necessary tables, indexes, and policies
   - Sample data will be inserted for testing
   - You should see success messages in the output

## What Gets Created

### 1. Customers Table Structure

```sql
CREATE TABLE public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_number TEXT UNIQUE NOT NULL,
  product_purchased TEXT,
  purchase_date DATE,
  customer_preferences TEXT,
  style_purchased TEXT,
  budget DECIMAL(10,2),
  additional_notes TEXT,
  is_gift BOOLEAN DEFAULT false,
  occasion TEXT,
  phone_number TEXT,
  email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Security Policies (Row Level Security)

- **Public Read Access**: Anyone can view customer records
- **Public Write Access**: Anyone can create, update, and delete records
- **Note**: These policies are designed for a business management tool. In production, you may want to add authentication.

### 3. Performance Indexes

- **Full-text search** on customer names (supports Persian text)
- **Unique index** on customer numbers
- **Full-text search** on products
- **Date-based indexes** for sorting and filtering
- **Composite indexes** for common query patterns

### 4. Sample Data

The script inserts 5 sample customer records with Persian names and realistic data:
- Regular purchases
- Gift purchases  
- High-budget customers
- Budget-conscious customers
- Corporate customers

## Verification

After running the setup, you can verify everything works by:

1. **Starting your development server**:
   ```bash
   npm run dev
   ```

2. **Testing the application**:
   - Try adding a new customer
   - Search for existing customers
   - Verify Persian text displays correctly

3. **Check the database directly**:
   - Go to your Supabase dashboard
   - Navigate to "Table Editor"
   - You should see the `customers` table with sample data

## Troubleshooting

### Common Issues

#### 1. Environment Variables Not Set
```
❌ Configuration errors:
  • NEXT_PUBLIC_SUPABASE_URL is required
  • NEXT_PUBLIC_SUPABASE_ANON_KEY is required
```

**Solution**: Check your `.env.local` file and ensure all required variables are set.

#### 2. Connection Failed
```
❌ Database access error: Invalid API key
```

**Solution**: Verify your Supabase credentials are correct and your project is active.

#### 3. Table Already Exists
```
⚠️ Warning: relation "customers" already exists
```

**Solution**: This is normal if you're re-running the setup. The script handles existing tables gracefully.

#### 4. Permission Denied
```
❌ Error: permission denied for schema public
```

**Solution**: Make sure you're using the correct Supabase project and your API keys are valid.

### Getting Help

1. **Check Supabase Status**: Visit [status.supabase.com](https://status.supabase.com)
2. **Verify Project Settings**: Ensure your project is not paused
3. **Review API Keys**: Make sure you're using the correct project's keys
4. **Check Network**: Ensure you can access supabase.com from your network

## Database Schema Details

### Field Descriptions

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key, auto-generated |
| `customer_name` | TEXT | Customer's full name (supports Persian) |
| `customer_number` | TEXT | Unique customer identifier |
| `product_purchased` | TEXT | Product or service purchased |
| `purchase_date` | DATE | Date of purchase |
| `customer_preferences` | TEXT | Customer preferences and requirements |
| `style_purchased` | TEXT | Style or variant of product |
| `budget` | DECIMAL | Customer budget in local currency |
| `additional_notes` | TEXT | Additional notes about customer |
| `is_gift` | BOOLEAN | Whether purchase is a gift |
| `occasion` | TEXT | Occasion for the purchase |
| `phone_number` | TEXT | Customer phone number |
| `email` | TEXT | Customer email address |
| `created_at` | TIMESTAMP | Record creation time |
| `updated_at` | TIMESTAMP | Last update time |

### Constraints

- `customer_name`: Cannot be empty
- `customer_number`: Must be unique and non-empty
- `budget`: Must be non-negative
- `email`: Must be valid email format (if provided)
- `is_gift`: Defaults to false

### Indexes for Performance

- **Text Search**: Full-text search on names and products
- **Unique Lookups**: Fast customer number lookups
- **Date Sorting**: Efficient date-based queries
- **Gift Filtering**: Optimized gift-related queries

## Next Steps

After successful database setup:

1. **Test the Application**: Verify all CRUD operations work
2. **Customize Data**: Modify sample data to match your business
3. **Configure Deployment**: Set up environment variables for production
4. **Add Authentication**: Consider adding user authentication for production use

## Files Reference

- `scripts/init_database.sql` - Complete SQL initialization script
- `scripts/run-db-init.js` - Setup instruction script
- `scripts/initialize-database.js` - Automated setup script (advanced)
- `lib/supabase/database-init.ts` - TypeScript utilities for database operations
- `DATABASE_SETUP.md` - This documentation file

---

🎯 **Ready to go!** Your Persian Customer Management System database is now set up and ready for use.
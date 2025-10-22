#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function setupDatabase() {
  console.log('🚀 Setting up Supabase database schema...');
  
  try {
    // Create customers table with all required fields
    const createTableSQL = `
      -- Create customers table for Persian customer management system
      CREATE TABLE IF NOT EXISTS public.customers (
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
    `;

    console.log('📋 Creating customers table...');
    const { error: tableError } = await supabase.rpc('exec_sql', { 
      sql: createTableSQL 
    });

    if (tableError) {
      // Try alternative method using direct SQL execution
      const { error: altError } = await supabase
        .from('_supabase_migrations')
        .select('*')
        .limit(1);
      
      if (altError) {
        console.log('⚠️  Using direct table creation method...');
        // Create table using Supabase client methods
        await createTableDirectly();
      } else {
        throw tableError;
      }
    } else {
      console.log('✅ Customers table created successfully');
    }

    // Enable RLS
    console.log('🔒 Setting up Row Level Security...');
    const rlsSQL = `
      -- Enable Row Level Security
      ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
      
      -- Create policies for public access
      DROP POLICY IF EXISTS "Allow all operations on customers" ON public.customers;
      CREATE POLICY "Allow all operations on customers" ON public.customers
        FOR ALL USING (true)
        WITH CHECK (true);
    `;

    const { error: rlsError } = await supabase.rpc('exec_sql', { 
      sql: rlsSQL 
    });

    if (rlsError) {
      console.log('⚠️  RLS setup may need manual configuration');
      console.log('RLS Error:', rlsError.message);
    } else {
      console.log('✅ Row Level Security configured');
    }

    // Create indexes for better performance
    console.log('📊 Creating performance indexes...');
    const indexSQL = `
      -- Create indexes for better search performance
      CREATE INDEX IF NOT EXISTS idx_customers_name ON public.customers USING gin(to_tsvector('english', customer_name));
      CREATE INDEX IF NOT EXISTS idx_customers_number ON public.customers (customer_number);
      CREATE INDEX IF NOT EXISTS idx_customers_product ON public.customers USING gin(to_tsvector('english', product_purchased));
      CREATE INDEX IF NOT EXISTS idx_customers_created_at ON public.customers (created_at DESC);
    `;

    const { error: indexError } = await supabase.rpc('exec_sql', { 
      sql: indexSQL 
    });

    if (indexError) {
      console.log('⚠️  Index creation may need manual setup');
      console.log('Index Error:', indexError.message);
    } else {
      console.log('✅ Performance indexes created');
    }

    // Create update trigger
    console.log('⚙️  Setting up automatic timestamp updates...');
    const triggerSQL = `
      -- Create function to automatically update the updated_at timestamp
      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
          NEW.updated_at = NOW();
          RETURN NEW;
      END;
      $$ language 'plpgsql';

      -- Create trigger to automatically update updated_at on row updates
      DROP TRIGGER IF EXISTS update_customers_updated_at ON public.customers;
      CREATE TRIGGER update_customers_updated_at 
          BEFORE UPDATE ON public.customers 
          FOR EACH ROW 
          EXECUTE FUNCTION update_updated_at_column();
    `;

    const { error: triggerError } = await supabase.rpc('exec_sql', { 
      sql: triggerSQL 
    });

    if (triggerError) {
      console.log('⚠️  Trigger setup may need manual configuration');
      console.log('Trigger Error:', triggerError.message);
    } else {
      console.log('✅ Automatic timestamp updates configured');
    }

    // Insert sample data
    console.log('📝 Adding sample data...');
    const sampleData = [
      {
        customer_name: 'علی احمدی',
        customer_number: 'C001',
        product_purchased: 'کفش ورزشی',
        purchase_date: '2024-01-15',
        customer_preferences: 'کیفیت بالا، رنگ تیره',
        style_purchased: 'کلاسیک',
        budget: 1500000,
        additional_notes: 'مشتری وفادار، علاقه به برندهای معتبر',
        is_gift: false,
        occasion: 'استفاده روزانه',
        phone_number: '09123456789',
        email: 'ali.ahmadi@email.com'
      },
      {
        customer_name: 'فاطمه رضایی',
        customer_number: 'C002',
        product_purchased: 'کیف دستی',
        purchase_date: '2024-01-20',
        customer_preferences: 'طراحی مدرن، رنگ روشن',
        style_purchased: 'مدرن',
        budget: 800000,
        additional_notes: 'اهل خرید آنلاین',
        is_gift: true,
        occasion: 'هدیه تولد',
        phone_number: '09987654321',
        email: 'fatemeh.rezaei@email.com'
      }
    ];

    const { error: insertError } = await supabase
      .from('customers')
      .upsert(sampleData, { 
        onConflict: 'customer_number',
        ignoreDuplicates: true 
      });

    if (insertError) {
      console.log('⚠️  Sample data insertion failed:', insertError.message);
    } else {
      console.log('✅ Sample data added successfully');
    }

    // Verify the setup
    console.log('🔍 Verifying database setup...');
    const { data: customers, error: selectError } = await supabase
      .from('customers')
      .select('*')
      .limit(5);

    if (selectError) {
      console.error('❌ Database verification failed:', selectError.message);
      return false;
    }

    console.log('✅ Database setup completed successfully!');
    console.log(`📊 Found ${customers.length} customers in the database`);
    
    if (customers.length > 0) {
      console.log('Sample customer:', customers[0].customer_name);
    }

    return true;

  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    return false;
  }
}

async function createTableDirectly() {
  // Alternative method to create table using Supabase client
  console.log('📋 Creating table using alternative method...');
  
  // This is a fallback - the user should run the SQL manually if this fails
  console.log(`
  ⚠️  If automatic setup fails, please run this SQL manually in your Supabase SQL Editor:
  
  1. Go to: https://supabase.com/dashboard/project/ywqwyymfamvmetqwuabl/sql/new
  2. Copy and paste the following SQL:
  
  -- Create customers table
  CREATE TABLE IF NOT EXISTS public.customers (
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
  
  -- Enable RLS and create policies
  ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
  CREATE POLICY "Allow all operations on customers" ON public.customers
    FOR ALL USING (true) WITH CHECK (true);
  
  -- Create indexes
  CREATE INDEX IF NOT EXISTS idx_customers_name ON public.customers USING gin(to_tsvector('english', customer_name));
  CREATE INDEX IF NOT EXISTS idx_customers_number ON public.customers (customer_number);
  CREATE INDEX IF NOT EXISTS idx_customers_product ON public.customers USING gin(to_tsvector('english', product_purchased));
  
  3. Click "Run" to execute the SQL
  `);
}

// Run the setup
setupDatabase().then(success => {
  if (success) {
    console.log('\n🎉 Database is ready! You can now use your application.');
    console.log('🌐 Test your connection by running: npm run dev');
  } else {
    console.log('\n❌ Setup incomplete. Please check the errors above.');
    console.log('💡 You may need to run the SQL manually in Supabase dashboard.');
  }
  process.exit(success ? 0 : 1);
});
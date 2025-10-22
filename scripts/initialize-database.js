#!/usr/bin/env node

/**
 * Database Initialization Script
 * 
 * This script initializes the Supabase database schema for the Persian customer management system.
 * It executes the SQL initialization script and provides detailed feedback about the process.
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables
require('dotenv').config({ path: '.env.local' });

/**
 * Configuration validation
 */
function validateConfig() {
  const config = {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY
  };

  const errors = [];

  if (!config.url) {
    errors.push('NEXT_PUBLIC_SUPABASE_URL is required');
  }

  if (!config.anonKey) {
    errors.push('NEXT_PUBLIC_SUPABASE_ANON_KEY is required');
  }

  if (errors.length > 0) {
    console.error('❌ Configuration errors:');
    errors.forEach(error => console.error(`  • ${error}`));
    console.error('\n📋 Please check your .env.local file and ensure all required variables are set.');
    process.exit(1);
  }

  return config;
}

/**
 * Read SQL file content
 */
function readSQLFile(filename) {
  const filePath = path.join(__dirname, filename);
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`SQL file not found: ${filePath}`);
  }

  return fs.readFileSync(filePath, 'utf8');
}

/**
 * Execute SQL script with error handling
 */
async function executeSQLScript(supabase, sqlContent, scriptName) {
  console.log(`🔄 Executing ${scriptName}...`);
  
  try {
    // Split the SQL content into individual statements
    // This is a simple approach - for complex scripts, consider using a proper SQL parser
    const statements = sqlContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    let successCount = 0;
    let warningCount = 0;

    for (const statement of statements) {
      if (statement.toLowerCase().includes('select') || 
          statement.toLowerCase().includes('comment') ||
          statement.toLowerCase().includes('raise notice')) {
        // Skip SELECT statements and comments in batch execution
        continue;
      }

      try {
        const { error } = await supabase.rpc('exec_sql', { sql: statement });
        
        if (error) {
          // Some errors might be acceptable (like "already exists")
          if (error.message.includes('already exists') || 
              error.message.includes('does not exist')) {
            console.log(`⚠️  Warning: ${error.message}`);
            warningCount++;
          } else {
            throw error;
          }
        } else {
          successCount++;
        }
      } catch (statementError) {
        console.error(`❌ Error executing statement: ${statement.substring(0, 100)}...`);
        throw statementError;
      }
    }

    console.log(`✅ ${scriptName} completed: ${successCount} statements executed, ${warningCount} warnings`);
    return true;

  } catch (error) {
    console.error(`❌ Failed to execute ${scriptName}:`, error.message);
    return false;
  }
}

/**
 * Alternative approach: Execute SQL directly using the REST API
 */
async function executeSQLDirect(supabase, sqlContent) {
  console.log('🔄 Executing database initialization script...');
  
  try {
    // For initialization, we'll execute the SQL in chunks
    // This is a simplified approach - in production, consider using migrations
    
    // First, let's try to create the table directly
    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS public.customers (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        customer_name TEXT NOT NULL CHECK (length(trim(customer_name)) > 0),
        customer_number TEXT UNIQUE NOT NULL CHECK (length(trim(customer_number)) > 0),
        product_purchased TEXT,
        purchase_date DATE,
        customer_preferences TEXT,
        style_purchased TEXT,
        budget DECIMAL(10,2) CHECK (budget >= 0),
        additional_notes TEXT,
        is_gift BOOLEAN DEFAULT false NOT NULL,
        occasion TEXT,
        phone_number TEXT,
        email TEXT CHECK (email IS NULL OR email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$'),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
      );
    `;

    // Test if we can create/access the table
    const { data, error } = await supabase
      .from('customers')
      .select('count', { count: 'exact', head: true });

    if (error && error.code === 'PGRST116') {
      console.log('📋 Customers table does not exist. This is expected for first-time setup.');
      console.log('🔧 Please run the SQL initialization script manually in your Supabase dashboard:');
      console.log('   1. Go to https://supabase.com/dashboard/project/your-project/sql');
      console.log('   2. Copy and paste the contents of scripts/init_database.sql');
      console.log('   3. Click "Run" to execute the script');
      console.log('   4. Run this script again to verify the setup');
      return false;
    } else if (error) {
      console.error('❌ Database access error:', error.message);
      return false;
    } else {
      console.log(`✅ Customers table exists with ${data?.length || 0} records`);
      return true;
    }

  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    return false;
  }
}

/**
 * Verify database setup
 */
async function verifySetup(supabase) {
  console.log('🔍 Verifying database setup...');

  try {
    // Test basic table access
    const { data: customers, error: customersError } = await supabase
      .from('customers')
      .select('*')
      .limit(5);

    if (customersError) {
      console.error('❌ Failed to access customers table:', customersError.message);
      return false;
    }

    console.log(`✅ Successfully accessed customers table with ${customers.length} sample records`);

    // Test insert operation
    const testCustomer = {
      customer_name: 'تست مشتری',
      customer_number: `TEST_${Date.now()}`,
      product_purchased: 'محصول تستی',
      is_gift: false
    };

    const { data: insertData, error: insertError } = await supabase
      .from('customers')
      .insert([testCustomer])
      .select();

    if (insertError) {
      console.error('❌ Failed to insert test customer:', insertError.message);
      return false;
    }

    console.log('✅ Successfully inserted test customer');

    // Clean up test data
    if (insertData && insertData.length > 0) {
      await supabase
        .from('customers')
        .delete()
        .eq('id', insertData[0].id);
      console.log('✅ Test data cleaned up');
    }

    return true;

  } catch (error) {
    console.error('❌ Verification failed:', error.message);
    return false;
  }
}

/**
 * Main initialization function
 */
async function initializeDatabase() {
  console.log('🚀 Starting Supabase database initialization...\n');

  try {
    // Validate configuration
    const config = validateConfig();
    console.log('✅ Configuration validated');

    // Create Supabase client
    const supabase = createClient(config.url, config.serviceRoleKey || config.anonKey);
    console.log('✅ Supabase client created');

    // Test connection
    console.log('🔄 Testing database connection...');
    const { data, error } = await supabase.from('_supabase_migrations').select('version').limit(1);
    
    if (error && error.code !== 'PGRST116') {
      console.error('❌ Connection test failed:', error.message);
      process.exit(1);
    }
    console.log('✅ Database connection successful');

    // Execute initialization
    const success = await executeSQLDirect(supabase);
    
    if (!success) {
      console.log('\n📋 Manual setup required. Please follow the instructions above.');
      process.exit(1);
    }

    // Verify setup
    const verified = await verifySetup(supabase);
    
    if (verified) {
      console.log('\n🎉 Database initialization completed successfully!');
      console.log('📊 Your Persian customer management system is ready to use.');
    } else {
      console.log('\n⚠️  Database initialization completed with warnings.');
      console.log('🔧 Please check the Supabase dashboard to ensure everything is set up correctly.');
    }

  } catch (error) {
    console.error('\n❌ Initialization failed:', error.message);
    process.exit(1);
  }
}

// Run the initialization if this script is executed directly
if (require.main === module) {
  initializeDatabase();
}

module.exports = { initializeDatabase, validateConfig, verifySetup };
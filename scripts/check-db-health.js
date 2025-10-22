#!/usr/bin/env node

/**
 * Database Health Check Script
 * 
 * This script checks if the Supabase database is properly set up and accessible.
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function checkDatabaseHealth() {
  console.log('🔍 Checking Supabase database health...\n');

  // Validate environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.log('❌ Environment variables not configured');
    console.log('Please check your .env.local file\n');
    return false;
  }

  console.log('✅ Environment variables found');

  try {
    // Create Supabase client
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Test 1: Basic connection
    console.log('🔄 Testing database connection...');
    const { data: connectionTest, error: connectionError } = await supabase
      .from('customers')
      .select('count', { count: 'exact', head: true });

    if (connectionError) {
      if (connectionError.code === 'PGRST116') {
        console.log('❌ Customers table not found');
        console.log('💡 Run: npm run db:init to set up the database\n');
        return false;
      } else {
        console.log('❌ Connection failed:', connectionError.message);
        return false;
      }
    }

    console.log('✅ Database connection successful');

    // Test 2: Count existing records
    const { count, error: countError } = await supabase
      .from('customers')
      .select('*', { count: 'exact', head: true });

    if (countError) {
      console.log('❌ Failed to count records:', countError.message);
      return false;
    }

    console.log(`✅ Found ${count || 0} customer records`);

    // Test 3: Try to fetch sample data
    const { data: sampleData, error: fetchError } = await supabase
      .from('customers')
      .select('customer_name, customer_number, created_at')
      .limit(3);

    if (fetchError) {
      console.log('❌ Failed to fetch sample data:', fetchError.message);
      return false;
    }

    console.log('✅ Sample data accessible');
    if (sampleData && sampleData.length > 0) {
      console.log('\n📊 Sample Records:');
      sampleData.forEach((customer, index) => {
        console.log(`  ${index + 1}. ${customer.customer_name} (${customer.customer_number})`);
      });
    }

    // Test 4: Try a simple insert and delete (to test permissions)
    console.log('\n🧪 Testing write permissions...');
    const testCustomer = {
      customer_name: 'تست سیستم',
      customer_number: `HEALTH_CHECK_${Date.now()}`,
      is_gift: false,
      additional_notes: 'رکورد تست سلامت سیستم'
    };

    const { data: insertData, error: insertError } = await supabase
      .from('customers')
      .insert([testCustomer])
      .select();

    if (insertError) {
      console.log('❌ Insert test failed:', insertError.message);
      return false;
    }

    console.log('✅ Insert permission working');

    // Clean up test record
    if (insertData && insertData.length > 0) {
      const { error: deleteError } = await supabase
        .from('customers')
        .delete()
        .eq('id', insertData[0].id);

      if (deleteError) {
        console.log('⚠️  Warning: Could not clean up test record:', deleteError.message);
      } else {
        console.log('✅ Delete permission working');
      }
    }

    console.log('\n🎉 Database health check passed!');
    console.log('🚀 Your Persian customer management system is ready to use.');
    return true;

  } catch (error) {
    console.log('❌ Health check failed:', error.message);
    return false;
  }
}

// Run health check if script is executed directly
if (require.main === module) {
  checkDatabaseHealth()
    .then(success => {
      process.exit(success ? 0 : 1);
    })
    .catch(error => {
      console.error('💥 Unexpected error:', error);
      process.exit(1);
    });
}

module.exports = { checkDatabaseHealth };
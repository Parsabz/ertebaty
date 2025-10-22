#!/usr/bin/env node

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔍 Testing Supabase connection...');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseAnonKey ? `${supabaseAnonKey.substring(0, 20)}...` : 'Missing');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    console.log('\n📊 Testing database connection...');
    
    // Test basic connection
    const { data, error } = await supabase
      .from('customers')
      .select('*')
      .limit(5);

    if (error) {
      console.error('❌ Connection failed:', error.message);
      
      if (error.message.includes('relation "public.customers" does not exist')) {
        console.log('\n💡 The customers table does not exist yet.');
        console.log('Please run the SQL script in your Supabase dashboard:');
        console.log('1. Go to: https://supabase.com/dashboard/project/ywqwyymfamvmetqwuabl/sql/new');
        console.log('2. Copy the contents of scripts/complete-database-setup.sql');
        console.log('3. Paste and run the SQL script');
        console.log('4. Run this test again: node scripts/test-connection.js');
      }
      
      return false;
    }

    console.log('✅ Connection successful!');
    console.log(`📋 Found ${data.length} customers in database`);
    
    if (data.length > 0) {
      console.log('\n📝 Sample customers:');
      data.forEach((customer, index) => {
        console.log(`${index + 1}. ${customer.customer_name} (${customer.customer_number})`);
      });
    }

    // Test insert operation
    console.log('\n🧪 Testing insert operation...');
    const testCustomer = {
      customer_name: 'تست کاربر',
      customer_number: `TEST_${Date.now()}`,
      product_purchased: 'محصول تست',
      is_gift: false
    };

    const { data: insertData, error: insertError } = await supabase
      .from('customers')
      .insert([testCustomer])
      .select();

    if (insertError) {
      console.error('❌ Insert test failed:', insertError.message);
      return false;
    }

    console.log('✅ Insert test successful!');
    console.log('📝 Test customer created:', insertData[0].customer_name);

    // Clean up test data
    await supabase
      .from('customers')
      .delete()
      .eq('id', insertData[0].id);

    console.log('🧹 Test data cleaned up');

    return true;

  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
    return false;
  }
}

testConnection().then(success => {
  if (success) {
    console.log('\n🎉 All tests passed! Your Supabase integration is working correctly.');
    console.log('🚀 You can now run your application: npm run dev');
  } else {
    console.log('\n❌ Tests failed. Please check the setup instructions above.');
  }
  process.exit(success ? 0 : 1);
});
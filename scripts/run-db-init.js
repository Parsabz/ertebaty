#!/usr/bin/env node

/**
 * Simple Database Initialization Runner
 * 
 * This script provides a simple way to initialize the database from the command line.
 * It loads the environment variables and provides clear instructions for manual setup.
 */

const path = require('path');
const fs = require('fs');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

function main() {
  console.log('🚀 Supabase Database Initialization\n');

  // Check environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.log('❌ Environment variables not configured properly.\n');
    console.log('📋 Setup Instructions:');
    console.log('1. Make sure you have a .env.local file in your project root');
    console.log('2. Add your Supabase credentials:');
    console.log('   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co');
    console.log('   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key');
    console.log('3. Find your credentials at: https://supabase.com/dashboard/project/your-project/settings/api\n');
    return;
  }

  console.log('✅ Environment variables found');
  console.log(`📍 Supabase URL: ${supabaseUrl}`);
  console.log(`🔑 Anon Key: ${supabaseKey.substring(0, 20)}...\n`);

  // Read the SQL file
  const sqlFilePath = path.join(__dirname, 'init_database.sql');
  
  if (!fs.existsSync(sqlFilePath)) {
    console.log('❌ SQL initialization file not found at:', sqlFilePath);
    return;
  }

  console.log('📋 Manual Database Setup Required:');
  console.log('');
  console.log('Since Supabase requires manual SQL execution for security reasons,');
  console.log('please follow these steps to initialize your database:');
  console.log('');
  console.log('1. 🌐 Open your Supabase dashboard:');
  console.log(`   https://supabase.com/dashboard/project/your-project/sql`);
  console.log('');
  console.log('2. 📄 Copy the SQL script:');
  console.log(`   File location: ${sqlFilePath}`);
  console.log('');
  console.log('3. 📋 Paste and execute:');
  console.log('   - Copy the entire contents of init_database.sql');
  console.log('   - Paste it into the SQL editor in your Supabase dashboard');
  console.log('   - Click "Run" to execute the script');
  console.log('');
  console.log('4. ✅ Verify setup:');
  console.log('   - The script will create the customers table');
  console.log('   - Set up Row Level Security policies');
  console.log('   - Create performance indexes');
  console.log('   - Insert sample data for testing');
  console.log('');
  console.log('5. 🧪 Test your application:');
  console.log('   - Start your Next.js development server');
  console.log('   - Try adding a new customer');
  console.log('   - Verify that search functionality works');
  console.log('');

  // Show a preview of the SQL file
  try {
    const sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
    const lines = sqlContent.split('\n');
    const previewLines = lines.slice(0, 20);
    
    console.log('📖 SQL Script Preview:');
    console.log('```sql');
    previewLines.forEach(line => console.log(line));
    if (lines.length > 20) {
      console.log('... (truncated)');
    }
    console.log('```');
    console.log('');
  } catch (error) {
    console.log('⚠️  Could not read SQL file for preview');
  }

  console.log('💡 After running the SQL script, your database will be ready!');
  console.log('🎯 The Persian customer management system will be fully functional.');
}

if (require.main === module) {
  main();
}
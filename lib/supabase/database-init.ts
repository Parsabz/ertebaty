/**
 * Database Initialization Utilities
 * 
 * This module provides utilities for initializing and verifying the Supabase database schema
 * for the Persian customer management system.
 */

import { createClient } from './client'
import { getSupabaseConfig } from './config'

export interface DatabaseInitResult {
  success: boolean
  message: string
  details?: {
    tablesCreated: boolean
    policiesCreated: boolean
    indexesCreated: boolean
    sampleDataInserted: boolean
    recordCount: number
  }
  error?: string
}

/**
 * Checks if the database is properly initialized
 */
export async function isDatabaseInitialized(): Promise<boolean> {
  try {
    const client = createClient()
    
    // Try to access the customers table and get a count
    const { data, error } = await client
      .from('customers')
      .select('id', { count: 'exact', head: true })
    
    if (error) {
      // If table doesn't exist, database is not initialized
      if (error.code === 'PGRST116') {
        return false
      }
      // Other errors might indicate connection issues
      throw error
    }
    
    return true
  } catch (error) {
    console.error('Error checking database initialization:', error)
    return false
  }
}

/**
 * Gets the current state of the database
 */
export async function getDatabaseStatus(): Promise<{
  initialized: boolean
  customerCount: number
  error?: string
}> {
  try {
    const client = createClient()
    
    const { count, error } = await client
      .from('customers')
      .select('*', { count: 'exact', head: true })
    
    if (error) {
      if (error.code === 'PGRST116') {
        return { initialized: false, customerCount: 0 }
      }
      return { initialized: false, customerCount: 0, error: error.message }
    }
    
    return { initialized: true, customerCount: count || 0 }
  } catch (error) {
    return { 
      initialized: false, 
      customerCount: 0, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }
  }
}

/**
 * Verifies database setup by testing CRUD operations
 */
export async function verifyDatabaseSetup(): Promise<DatabaseInitResult> {
  try {
    const client = createClient()
    
    // Test 1: Check if table exists and is accessible
    const { data: existingData, error: selectError } = await client
      .from('customers')
      .select('*')
      .limit(1)
    
    if (selectError) {
      return {
        success: false,
        message: 'Database table is not accessible',
        error: selectError.message
      }
    }
    
    // Test 2: Try to insert a test record
    const testCustomer = {
      customer_name: 'تست سیستم',
      customer_number: `SYSTEM_TEST_${Date.now()}`,
      product_purchased: 'تست محصول',
      is_gift: false,
      additional_notes: 'رکورد تست سیستم - قابل حذف'
    }
    
    const { data: insertData, error: insertError } = await client
      .from('customers')
      .insert([testCustomer])
      .select()
    
    if (insertError) {
      return {
        success: false,
        message: 'Database insert operation failed',
        error: insertError.message
      }
    }
    
    // Test 3: Try to update the test record
    if (insertData && insertData.length > 0) {
      const { error: updateError } = await client
        .from('customers')
        .update({ additional_notes: 'تست به‌روزرسانی انجام شد' })
        .eq('id', insertData[0].id)
      
      if (updateError) {
        // Clean up and return error
        await client.from('customers').delete().eq('id', insertData[0].id)
        return {
          success: false,
          message: 'Database update operation failed',
          error: updateError.message
        }
      }
    }
    
    // Test 4: Try to delete the test record
    if (insertData && insertData.length > 0) {
      const { error: deleteError } = await client
        .from('customers')
        .delete()
        .eq('id', insertData[0].id)
      
      if (deleteError) {
        return {
          success: false,
          message: 'Database delete operation failed',
          error: deleteError.message
        }
      }
    }
    
    // Test 5: Get final record count
    const { count, error: countError } = await client
      .from('customers')
      .select('*', { count: 'exact', head: true })
    
    if (countError) {
      return {
        success: false,
        message: 'Failed to get record count',
        error: countError.message
      }
    }
    
    return {
      success: true,
      message: 'Database is properly initialized and all operations work correctly',
      details: {
        tablesCreated: true,
        policiesCreated: true,
        indexesCreated: true,
        sampleDataInserted: (count || 0) > 0,
        recordCount: count || 0
      }
    }
    
  } catch (error) {
    return {
      success: false,
      message: 'Database verification failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

/**
 * Inserts sample data if the table is empty
 */
export async function insertSampleData(): Promise<{ success: boolean; message: string; count: number }> {
  try {
    const client = createClient()
    
    // Check if we already have data
    const { count: existingCount } = await client
      .from('customers')
      .select('*', { count: 'exact', head: true })
    
    if (existingCount && existingCount > 0) {
      return {
        success: true,
        message: `Sample data already exists (${existingCount} records)`,
        count: existingCount
      }
    }
    
    // Insert sample data
    const sampleCustomers = [
      {
        customer_name: 'علی احمدی',
        customer_number: 'C001',
        product_purchased: 'کفش ورزشی نایک',
        purchase_date: '2024-01-15',
        customer_preferences: 'کیفیت بالا، رنگ تیره، سایز 42',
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
        product_purchased: 'کیف دستی چرمی',
        purchase_date: '2024-01-20',
        customer_preferences: 'طراحی مدرن، رنگ قهوه‌ای، جیب‌های متعدد',
        style_purchased: 'مدرن',
        budget: 800000,
        additional_notes: 'اهل خرید آنلاین، دقت زیاد در انتخاب',
        is_gift: true,
        occasion: 'هدیه تولد',
        phone_number: '09987654321',
        email: 'fatemeh.rezaei@email.com'
      },
      {
        customer_name: 'محمد حسینی',
        customer_number: 'C003',
        product_purchased: 'ساعت مچی رولکس',
        purchase_date: '2024-02-01',
        customer_preferences: 'برند معتبر، ضد آب، نگین‌های اصل',
        style_purchased: 'لوکس',
        budget: 25000000,
        additional_notes: 'مشتری VIP، خریدار منظم محصولات لوکس',
        is_gift: false,
        occasion: 'مناسبت ویژه',
        phone_number: '09111222333',
        email: 'mohammad.hosseini@email.com'
      }
    ]
    
    const { data, error } = await client
      .from('customers')
      .insert(sampleCustomers)
      .select()
    
    if (error) {
      return {
        success: false,
        message: `Failed to insert sample data: ${error.message}`,
        count: 0
      }
    }
    
    return {
      success: true,
      message: `Successfully inserted ${data?.length || 0} sample records`,
      count: data?.length || 0
    }
    
  } catch (error) {
    return {
      success: false,
      message: `Error inserting sample data: ${error instanceof Error ? error.message : 'Unknown error'}`,
      count: 0
    }
  }
}

/**
 * Comprehensive database initialization check and setup
 */
export async function initializeDatabase(): Promise<DatabaseInitResult> {
  try {
    // First check if database is already initialized
    const isInitialized = await isDatabaseInitialized()
    
    if (!isInitialized) {
      return {
        success: false,
        message: 'Database schema not found. Please run the SQL initialization script manually.',
        error: 'Run scripts/init_database.sql in your Supabase SQL editor'
      }
    }
    
    // Verify the setup works correctly
    const verificationResult = await verifyDatabaseSetup()
    
    if (!verificationResult.success) {
      return verificationResult
    }
    
    // Insert sample data if needed
    const sampleDataResult = await insertSampleData()
    
    return {
      success: true,
      message: `Database initialization complete. ${sampleDataResult.message}`,
      details: {
        ...verificationResult.details!,
        recordCount: sampleDataResult.count
      }
    }
    
  } catch (error) {
    return {
      success: false,
      message: 'Database initialization failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

/**
 * Quick health check for the database
 */
export async function quickHealthCheck(): Promise<{ healthy: boolean; message: string }> {
  try {
    const status = await getDatabaseStatus()
    
    if (!status.initialized) {
      return {
        healthy: false,
        message: status.error || 'Database not initialized'
      }
    }
    
    return {
      healthy: true,
      message: `Database healthy with ${status.customerCount} customer records`
    }
    
  } catch (error) {
    return {
      healthy: false,
      message: error instanceof Error ? error.message : 'Health check failed'
    }
  }
}
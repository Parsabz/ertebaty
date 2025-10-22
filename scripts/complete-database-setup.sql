-- Complete Database Setup for Persian Customer Management System
-- Run this entire script in your Supabase SQL Editor
-- Go to: https://supabase.com/dashboard/project/ywqwyymfamvmetqwuabl/sql/new

-- Step 1: Create customers table with all required fields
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

-- Step 2: Enable Row Level Security (RLS) for data protection
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Step 3: Create policies for public access (business management tool)
-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow all operations on customers" ON public.customers;
DROP POLICY IF EXISTS "Allow public read access" ON public.customers;
DROP POLICY IF EXISTS "Allow public insert access" ON public.customers;
DROP POLICY IF EXISTS "Allow public update access" ON public.customers;
DROP POLICY IF EXISTS "Allow public delete access" ON public.customers;

-- Create comprehensive policy for all operations
CREATE POLICY "Allow all operations on customers" ON public.customers
  FOR ALL USING (true)
  WITH CHECK (true);

-- Step 4: Create indexes for better search performance
CREATE INDEX IF NOT EXISTS idx_customers_name ON public.customers USING gin(to_tsvector('english', customer_name));
CREATE INDEX IF NOT EXISTS idx_customers_number ON public.customers (customer_number);
CREATE INDEX IF NOT EXISTS idx_customers_product ON public.customers USING gin(to_tsvector('english', product_purchased));
CREATE INDEX IF NOT EXISTS idx_customers_created_at ON public.customers (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_customers_phone ON public.customers (phone_number);
CREATE INDEX IF NOT EXISTS idx_customers_email ON public.customers (email);

-- Step 5: Create function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Step 6: Create trigger to automatically update updated_at on row updates
DROP TRIGGER IF EXISTS update_customers_updated_at ON public.customers;
CREATE TRIGGER update_customers_updated_at 
    BEFORE UPDATE ON public.customers 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Step 7: Insert sample data for testing (will not duplicate if already exists)
INSERT INTO public.customers (
  customer_name, 
  customer_number, 
  product_purchased, 
  purchase_date, 
  customer_preferences, 
  style_purchased, 
  budget, 
  additional_notes, 
  is_gift, 
  occasion,
  phone_number,
  email
) VALUES 
(
  'علی احمدی', 
  'C001', 
  'کفش ورزشی', 
  '2024-01-15', 
  'کیفیت بالا، رنگ تیره', 
  'کلاسیک', 
  1500000, 
  'مشتری وفادار، علاقه به برندهای معتبر', 
  false, 
  'استفاده روزانه',
  '09123456789',
  'ali.ahmadi@email.com'
),
(
  'فاطمه رضایی', 
  'C002', 
  'کیف دستی', 
  '2024-01-20', 
  'طراحی مدرن، رنگ روشن', 
  'مدرن', 
  800000, 
  'اهل خرید آنلاین', 
  true, 
  'هدیه تولد',
  '09987654321',
  'fatemeh.rezaei@email.com'
),
(
  'محمد کریمی', 
  'C003', 
  'ساعت هوشمند', 
  '2024-01-25', 
  'تکنولوژی پیشرفته، ضد آب', 
  'اسپرت', 
  2500000, 
  'علاقه‌مند به گجت‌های جدید', 
  false, 
  'استفاده شخصی',
  '09111222333',
  'mohammad.karimi@email.com'
) ON CONFLICT (customer_number) DO NOTHING;

-- Step 8: Verify the setup by selecting sample data
SELECT 
  'Database setup completed successfully!' as status,
  COUNT(*) as total_customers,
  MAX(created_at) as latest_entry
FROM public.customers;

-- Step 9: Show table structure for verification
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'customers' 
  AND table_schema = 'public'
ORDER BY ordinal_position;
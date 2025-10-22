-- =====================================================
-- Supabase Database Initialization Script
-- Persian Customer Management System
-- =====================================================
-- This script initializes the complete database schema including:
-- 1. Customers table with proper structure and constraints
-- 2. Row Level Security policies for data access
-- 3. Performance indexes for search optimization
-- 4. Sample data for testing and validation
-- =====================================================

-- Drop existing objects if they exist (for clean re-initialization)
DROP TRIGGER IF EXISTS update_customers_updated_at ON public.customers;
DROP FUNCTION IF EXISTS update_updated_at_column();
DROP TABLE IF EXISTS public.customers CASCADE;

-- =====================================================
-- 1. CREATE CUSTOMERS TABLE
-- =====================================================

CREATE TABLE public.customers (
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
  email TEXT CHECK (email IS NULL OR email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Add table comment for documentation
COMMENT ON TABLE public.customers IS 'Customer information for Persian customer management system';
COMMENT ON COLUMN public.customers.customer_name IS 'Full name of the customer (supports Persian text)';
COMMENT ON COLUMN public.customers.customer_number IS 'Unique customer identifier/code';
COMMENT ON COLUMN public.customers.product_purchased IS 'Product or service purchased by customer';
COMMENT ON COLUMN public.customers.purchase_date IS 'Date when the purchase was made';
COMMENT ON COLUMN public.customers.customer_preferences IS 'Customer preferences and requirements';
COMMENT ON COLUMN public.customers.style_purchased IS 'Style or variant of the purchased product';
COMMENT ON COLUMN public.customers.budget IS 'Customer budget in local currency';
COMMENT ON COLUMN public.customers.additional_notes IS 'Additional notes about the customer';
COMMENT ON COLUMN public.customers.is_gift IS 'Whether the purchase is a gift';
COMMENT ON COLUMN public.customers.occasion IS 'Occasion for the purchase (if applicable)';
COMMENT ON COLUMN public.customers.phone_number IS 'Customer contact phone number';
COMMENT ON COLUMN public.customers.email IS 'Customer email address';

-- =====================================================
-- 2. CREATE AUTOMATIC TIMESTAMP UPDATE FUNCTION
-- =====================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at on row updates
CREATE TRIGGER update_customers_updated_at 
    BEFORE UPDATE ON public.customers 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 3. ENABLE ROW LEVEL SECURITY
-- =====================================================

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Create comprehensive RLS policies for business application use case
-- Note: These policies allow public access as this is a business management tool
-- In production, you may want to add authentication and restrict access

-- Policy for SELECT operations
CREATE POLICY "Allow public read access to customers" ON public.customers
    FOR SELECT USING (true);

-- Policy for INSERT operations
CREATE POLICY "Allow public insert access to customers" ON public.customers
    FOR INSERT WITH CHECK (true);

-- Policy for UPDATE operations
CREATE POLICY "Allow public update access to customers" ON public.customers
    FOR UPDATE USING (true) WITH CHECK (true);

-- Policy for DELETE operations
CREATE POLICY "Allow public delete access to customers" ON public.customers
    FOR DELETE USING (true);

-- =====================================================
-- 4. CREATE PERFORMANCE INDEXES
-- =====================================================

-- Full-text search index for customer names (supports Persian text)
CREATE INDEX idx_customers_name_search ON public.customers 
    USING gin(to_tsvector('simple', customer_name));

-- Index for customer number lookups (most common query)
CREATE INDEX idx_customers_number ON public.customers (customer_number);

-- Full-text search index for products
CREATE INDEX idx_customers_product_search ON public.customers 
    USING gin(to_tsvector('simple', product_purchased));

-- Index for date-based queries and sorting
CREATE INDEX idx_customers_created_at ON public.customers (created_at DESC);
CREATE INDEX idx_customers_purchase_date ON public.customers (purchase_date DESC);

-- Composite index for common filtering scenarios
CREATE INDEX idx_customers_gift_occasion ON public.customers (is_gift, occasion) 
    WHERE is_gift = true;

-- Index for budget-based queries
CREATE INDEX idx_customers_budget ON public.customers (budget) 
    WHERE budget IS NOT NULL;

-- =====================================================
-- 5. INSERT SAMPLE DATA FOR TESTING
-- =====================================================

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
-- Sample customer 1: Regular purchase
(
    'علی احمدی', 
    'C001', 
    'کفش ورزشی نایک', 
    '2024-01-15', 
    'کیفیت بالا، رنگ تیره، سایز 42', 
    'کلاسیک', 
    1500000, 
    'مشتری وفادار، علاقه به برندهای معتبر. خرید قبلی: کفش رسمی', 
    false, 
    'استفاده روزانه',
    '09123456789',
    'ali.ahmadi@email.com'
),
-- Sample customer 2: Gift purchase
(
    'فاطمه رضایی', 
    'C002', 
    'کیف دستی چرمی', 
    '2024-01-20', 
    'طراحی مدرن، رنگ قهوه‌ای، جیب‌های متعدد', 
    'مدرن', 
    800000, 
    'اهل خرید آنلاین، دقت زیاد در انتخاب', 
    true, 
    'هدیه تولد',
    '09987654321',
    'fatemeh.rezaei@email.com'
),
-- Sample customer 3: High-budget customer
(
    'محمد حسینی', 
    'C003', 
    'ساعت مچی رولکس', 
    '2024-02-01', 
    'برند معتبر، ضد آب، نگین‌های اصل', 
    'لوکس', 
    25000000, 
    'مشتری VIP، خریدار منظم محصولات لوکس', 
    false, 
    'مناسبت ویژه',
    '09111222333',
    'mohammad.hosseini@email.com'
),
-- Sample customer 4: Budget-conscious customer
(
    'زهرا کریمی', 
    'C004', 
    'شال و روسری', 
    '2024-02-05', 
    'پارچه نرم، رنگ‌های ملایم، قابل شستشو', 
    'ساده', 
    150000, 
    'مشتری جوان، اهل خرید اقتصادی', 
    false, 
    'استفاده روزانه',
    '09444555666',
    'zahra.karimi@email.com'
),
-- Sample customer 5: Corporate customer
(
    'شرکت تجاری پارس', 
    'C005', 
    'لباس فرم اداری', 
    '2024-02-10', 
    'پارچه مرغوب، طراحی رسمی، سایزهای مختلف', 
    'رسمی', 
    5000000, 
    'سفارش عمده برای 50 نفر، تحویل فوری', 
    false, 
    'تجهیز پرسنل',
    '02133445566',
    'orders@parstrade.com'
)
ON CONFLICT (customer_number) DO NOTHING;

-- =====================================================
-- 6. VERIFICATION QUERIES
-- =====================================================

-- Verify table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable, 
    column_default
FROM information_schema.columns 
WHERE table_name = 'customers' 
    AND table_schema = 'public'
ORDER BY ordinal_position;

-- Verify indexes
SELECT 
    indexname, 
    indexdef 
FROM pg_indexes 
WHERE tablename = 'customers' 
    AND schemaname = 'public';

-- Verify RLS policies
SELECT 
    policyname, 
    permissive, 
    roles, 
    cmd, 
    qual, 
    with_check 
FROM pg_policies 
WHERE tablename = 'customers' 
    AND schemaname = 'public';

-- Verify sample data
SELECT 
    COUNT(*) as total_customers,
    COUNT(CASE WHEN is_gift = true THEN 1 END) as gift_purchases,
    AVG(budget) as average_budget,
    MIN(purchase_date) as earliest_purchase,
    MAX(purchase_date) as latest_purchase
FROM public.customers;

-- =====================================================
-- INITIALIZATION COMPLETE
-- =====================================================

-- Display success message
DO $$
BEGIN
    RAISE NOTICE '✅ Database initialization completed successfully!';
    RAISE NOTICE '📊 Created customers table with % sample records', (SELECT COUNT(*) FROM public.customers);
    RAISE NOTICE '🔒 Row Level Security enabled with public access policies';
    RAISE NOTICE '⚡ Performance indexes created for search optimization';
    RAISE NOTICE '🎯 Ready for Persian customer management system';
END $$;
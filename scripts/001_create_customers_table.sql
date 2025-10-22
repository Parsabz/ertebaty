-- Create customers table for Persian customer management system
-- This table stores all customer information including preferences and purchase history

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

-- Enable Row Level Security (RLS) for data protection
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a business management tool)
-- In a production environment, you might want to add user authentication and restrict access
CREATE POLICY "Allow all operations on customers" ON public.customers
  FOR ALL USING (true)
  WITH CHECK (true);

-- Create indexes for better search performance
CREATE INDEX IF NOT EXISTS idx_customers_name ON public.customers USING gin(to_tsvector('english', customer_name));
CREATE INDEX IF NOT EXISTS idx_customers_number ON public.customers (customer_number);
CREATE INDEX IF NOT EXISTS idx_customers_product ON public.customers USING gin(to_tsvector('english', product_purchased));
CREATE INDEX IF NOT EXISTS idx_customers_created_at ON public.customers (created_at DESC);

-- Create function to automatically update the updated_at timestamp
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

-- Insert some sample data for testing (optional)
-- Note: This data will be skipped if customers with the same numbers already exist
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
) ON CONFLICT (customer_number) DO NOTHING;

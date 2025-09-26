-- Enable Row Level Security and create policies for customers table
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access" ON customers
FOR SELECT USING (true);

-- Allow public insert access
CREATE POLICY "Allow public insert access" ON customers
FOR INSERT WITH CHECK (true);

-- Allow public update access
CREATE POLICY "Allow public update access" ON customers
FOR UPDATE USING (true);

-- Allow public delete access
CREATE POLICY "Allow public delete access" ON customers
FOR DELETE USING (true);

-- Add search performance indexes
CREATE INDEX IF NOT EXISTS idx_customers_name ON customers USING gin(to_tsvector('english', customer_name));
CREATE INDEX IF NOT EXISTS idx_customers_number ON customers (customer_number);
CREATE INDEX IF NOT EXISTS idx_customers_product ON customers USING gin(to_tsvector('english', product_purchased));

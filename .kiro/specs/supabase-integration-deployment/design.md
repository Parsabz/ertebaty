# Design Document

## Overview

This design document outlines the technical approach for fixing Supabase connection issues, setting up the database schema, and preparing the Persian customer management system for Netlify deployment. The solution focuses on proper environment configuration, database setup, and deployment optimization.

## Architecture

### Current System Architecture
- **Frontend**: Next.js 14+ with TypeScript and Tailwind CSS
- **UI Components**: shadcn/ui with Radix UI primitives
- **Backend**: Supabase (PostgreSQL database with REST API)
- **Deployment Target**: Netlify (static site hosting)
- **Language Support**: Persian (RTL) with English fallback

### Integration Points
1. **Environment Configuration**: Secure credential management
2. **Database Connection**: Supabase client initialization and error handling
3. **Data Layer**: Customer CRUD operations with proper typing
4. **Deployment Pipeline**: Build optimization and environment variable setup

## Components and Interfaces

### 1. Environment Configuration System

#### Environment Variables Structure
```typescript
interface EnvironmentConfig {
  NEXT_PUBLIC_SUPABASE_URL: string
  NEXT_PUBLIC_SUPABASE_ANON_KEY: string
  SUPABASE_SERVICE_ROLE_KEY?: string // Optional for admin operations
  SUPABASE_JWT_SECRET?: string // Optional for token validation
}
```

#### Configuration Validation
- Implement runtime validation of required environment variables
- Provide clear error messages for missing or invalid credentials
- Support both development (.env.local) and production (Netlify) environments

### 2. Database Schema Design

#### Customers Table Structure
```sql
CREATE TABLE customers (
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
```

#### Security and Performance Features
- Row Level Security (RLS) policies for data protection
- Full-text search indexes for customer names and products
- Automatic timestamp updates with triggers
- Sample data for testing and development

### 3. Supabase Client Architecture

#### Client Initialization Pattern
```typescript
// Singleton pattern for browser client
let client: SupabaseClient | null = null

export function createClient(): SupabaseClient {
  if (client) return client
  
  // Validation and initialization logic
  client = createBrowserClient(url, key)
  return client
}
```

#### Error Handling Strategy
- Connection validation on client creation
- Graceful degradation for network issues
- User-friendly error messages in Persian
- Retry mechanisms for transient failures

### 4. Data Access Layer

#### Customer Service Interface
```typescript
interface CustomerService {
  create(customer: CustomerFormData): Promise<Customer>
  findAll(): Promise<Customer[]>
  findBySearch(query: string): Promise<Customer[]>
  findById(id: string): Promise<Customer | null>
  update(id: string, data: Partial<Customer>): Promise<Customer>
  delete(id: string): Promise<void>
}
```

#### Type Safety and Validation
- Strict TypeScript interfaces for all data operations
- Runtime validation for form inputs
- Database constraint enforcement
- Proper error typing and handling

## Data Models

### Customer Data Model
```typescript
interface Customer {
  id: string
  customer_name: string
  customer_number: string
  product_purchased?: string
  purchase_date?: string
  customer_preferences?: string
  style_purchased?: string
  budget?: number
  additional_notes?: string
  is_gift: boolean
  occasion?: string
  phone_number?: string
  email?: string
  created_at: string
  updated_at: string
}
```

### Form Data Model
```typescript
interface CustomerFormData {
  customerName: string
  customerNumber: string
  productPurchased: string
  purchaseDate: string
  customerPreferences: string
  stylePurchased: string
  budget: string
  additionalNotes: string
  isGift: string
  occasion: string
  phoneNumber: string
  email: string
}
```

## Error Handling

### Database Connection Errors
- **Missing Environment Variables**: Clear setup instructions
- **Invalid Credentials**: Credential validation guidance
- **Network Issues**: Retry logic with exponential backoff
- **Permission Errors**: RLS policy troubleshooting

### Data Operation Errors
- **Validation Errors**: Field-specific error messages in Persian
- **Constraint Violations**: User-friendly duplicate handling
- **Network Timeouts**: Graceful degradation with local caching
- **Server Errors**: Fallback mechanisms and error reporting

### User Experience Error Handling
- Toast notifications for all operations
- Loading states during database operations
- Form validation with real-time feedback
- Offline detection and messaging

## Testing Strategy

### Database Setup Testing
1. **Connection Validation**: Test environment variable configurations
2. **Schema Creation**: Verify table structure and constraints
3. **Sample Data**: Validate data insertion and retrieval
4. **RLS Policies**: Test security policy enforcement

### Application Integration Testing
1. **CRUD Operations**: Test all customer data operations
2. **Search Functionality**: Validate search across multiple fields
3. **Form Validation**: Test required field enforcement
4. **Error Scenarios**: Test network failures and invalid data

### Deployment Testing
1. **Build Process**: Verify successful Netlify builds
2. **Environment Variables**: Test production configuration
3. **Static Asset Serving**: Validate CSS, fonts, and images
4. **Routing**: Test client-side navigation

## Deployment Configuration

### Netlify Build Settings
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Environment Variable Configuration
- Secure storage of Supabase credentials in Netlify dashboard
- Separation of development and production configurations
- Validation of required variables during build process

### Performance Optimizations
- Static asset optimization for Persian fonts
- Image optimization for placeholder assets
- Bundle size optimization for faster loading
- CDN configuration for global accessibility

## Security Considerations

### Data Protection
- Row Level Security policies for customer data
- Secure credential storage and transmission
- Input sanitization and validation
- SQL injection prevention through parameterized queries

### Access Control
- Public read/write access for business application use case
- Future authentication system preparation
- Audit logging for data modifications
- Backup and recovery procedures

## Migration Strategy

### From localStorage to Supabase
1. **Data Export**: Extract existing localStorage data
2. **Data Transformation**: Convert to database format
3. **Batch Import**: Bulk insert with conflict resolution
4. **Validation**: Verify data integrity after migration

### Deployment Process
1. **Environment Setup**: Configure Netlify environment variables
2. **Database Initialization**: Run schema creation scripts
3. **Application Deployment**: Deploy with proper build configuration
4. **Smoke Testing**: Verify core functionality in production
// TypeScript types for customer data
export interface Customer {
  id?: string
  customer_name: string
  customer_number: string
  product_purchased?: string
  purchase_date?: string
  customer_preferences?: string
  style_purchased?: string
  budget?: number
  additional_notes?: string
  is_gift?: boolean
  occasion?: string
  phone_number?: string
  email?: string
  created_at?: string
  updated_at?: string
}

export interface CustomerFormData {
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

"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { createClient } from "@/lib/supabase/client"
import type { CustomerFormData } from "@/lib/types/customer"

interface FormErrors {
  customerName?: string
  customerNumber?: string
  phoneNumber?: string
  email?: string
  budget?: string
  general?: string
}

export function CustomerForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState<CustomerFormData>({
    customerName: "",
    productPurchased: "",
    customerNumber: "",
    purchaseDate: "",
    customerPreferences: "",
    stylePurchased: "",
    budget: "",
    additionalNotes: "",
    isGift: "false",
    occasion: "",
    phoneNumber: "",
    email: "",
  })

  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [connectionStatus, setConnectionStatus] = useState<'unknown' | 'connected' | 'error'>('unknown')

  // Form validation function
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    // Required field validation
    if (!formData.customerName.trim()) {
      newErrors.customerName = "نام مشتری الزامی است"
    }

    if (!formData.customerNumber.trim()) {
      newErrors.customerNumber = "شماره مشتری الزامی است"
    }

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "فرمت ایمیل صحیح نیست"
    }

    // Phone number validation (basic Iranian phone number format)
    if (formData.phoneNumber && !/^(\+98|0)?9\d{9}$/.test(formData.phoneNumber.replace(/\s|-/g, ''))) {
      newErrors.phoneNumber = "فرمت شماره تلفن صحیح نیست"
    }

    // Budget validation
    if (formData.budget && (isNaN(Number(formData.budget)) || Number(formData.budget) < 0)) {
      newErrors.budget = "بودجه باید عدد مثبت باشد"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Test Supabase connection
  const testSupabaseConnection = async () => {
    try {
      const supabase = createClient()
      // Test with a simple query to check connection
      const { error } = await supabase.from('customers').select('id').limit(1)
      
      if (error && error.code !== 'PGRST116') { // PGRST116 is "table not found" which is OK
        throw error
      }
      
      setConnectionStatus('connected')
      return true
    } catch (error) {
      console.error('Supabase connection test failed:', error)
      setConnectionStatus('error')
      
      const errorMessage = error instanceof Error ? error.message : 'خطای ناشناخته'
      setErrors(prev => ({ 
        ...prev, 
        general: `خطا در اتصال به پایگاه داده: ${errorMessage}` 
      }))
      
      return false
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Clear previous errors
    setErrors({})
    
    // Validate form
    if (!validateForm()) {
      toast({
        title: "خطا در اعتبارسنجی",
        description: "لطفاً خطاهای فرم را برطرف کنید",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Test connection first
      const connectionOk = await testSupabaseConnection()
      if (!connectionOk) {
        toast({
          title: "خطا در اتصال",
          description: "امکان اتصال به پایگاه داده وجود ندارد. لطفاً اتصال اینترنت خود را بررسی کنید.",
          variant: "destructive",
        })
        return
      }

      const supabase = createClient()

      const customerData = {
        customer_name: formData.customerName.trim(),
        customer_number: formData.customerNumber.trim(),
        product_purchased: formData.productPurchased.trim() || null,
        purchase_date: formData.purchaseDate || null,
        customer_preferences: formData.customerPreferences.trim() || null,
        style_purchased: formData.stylePurchased.trim() || null,
        budget: formData.budget ? Number.parseFloat(formData.budget) : null,
        additional_notes: formData.additionalNotes.trim() || null,
        is_gift: formData.isGift === "true",
        occasion: formData.occasion.trim() || null,
        phone_number: formData.phoneNumber.trim() || null,
        email: formData.email.trim() || null,
      }

      const { data, error } = await supabase.from("customers").insert([customerData]).select()

      if (error) {
        // Handle specific database errors
        if (error.code === '23505') { // Unique constraint violation
          setErrors({ customerNumber: "این شماره مشتری قبلاً ثبت شده است" })
          toast({
            title: "خطا",
            description: "شماره مشتری تکراری است. لطفاً شماره دیگری انتخاب کنید.",
            variant: "destructive",
          })
          return
        }
        
        if (error.code === '23502') { // Not null constraint violation
          toast({
            title: "خطا",
            description: "برخی از فیلدهای الزامی خالی هستند.",
            variant: "destructive",
          })
          return
        }

        throw error
      }

      toast({
        title: "موفقیت",
        description: `اطلاعات مشتری "${customerData.customer_name}" با موفقیت ثبت شد`,
      })

      // Reset form
      setFormData({
        customerName: "",
        productPurchased: "",
        customerNumber: "",
        purchaseDate: "",
        customerPreferences: "",
        stylePurchased: "",
        budget: "",
        additionalNotes: "",
        isGift: "false",
        occasion: "",
        phoneNumber: "",
        email: "",
      })
      
      setConnectionStatus('connected')
      
    } catch (error) {
      console.error('Customer creation error:', error)
      
      let errorMessage = "خطا در ثبت اطلاعات مشتری. لطفاً دوباره تلاش کنید."
      
      if (error instanceof Error) {
        // Handle network errors
        if (error.message.includes('fetch')) {
          errorMessage = "خطا در اتصال به سرور. لطفاً اتصال اینترنت خود را بررسی کنید."
          setConnectionStatus('error')
        } else if (error.message.includes('JWT')) {
          errorMessage = "خطا در احراز هویت. لطفاً تنظیمات پایگاه داده را بررسی کنید."
        } else {
          errorMessage = error.message
        }
      }
      
      setErrors({ general: errorMessage })
      
      toast({
        title: "خطا",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof CustomerFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    
    // Clear field-specific error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    
    // Clear general error when user makes changes
    if (errors.general) {
      setErrors((prev) => ({ ...prev, general: undefined }))
    }
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-2xl font-light text-foreground">فرم ثبت اطلاعات مشتری</CardTitle>
        {connectionStatus === 'error' && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">⚠️ خطا در اتصال به پایگاه داده</p>
          </div>
        )}
        {connectionStatus === 'connected' && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-sm text-green-600">✅ اتصال به پایگاه داده برقرار است</p>
          </div>
        )}
        {errors.general && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{errors.general}</p>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Name */}
            <div className="space-y-2">
              <Label htmlFor="customerName" className="text-sm font-medium">
                نام مشتری *
              </Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => handleInputChange("customerName", e.target.value)}
                placeholder="نام کامل مشتری را وارد کنید"
                required
                className={`text-right ${errors.customerName ? 'border-red-500' : ''}`}
              />
              {errors.customerName && (
                <p className="text-sm text-red-600">{errors.customerName}</p>
              )}
            </div>

            {/* Customer Number */}
            <div className="space-y-2">
              <Label htmlFor="customerNumber" className="text-sm font-medium">
                شماره مشتری *
              </Label>
              <Input
                id="customerNumber"
                value={formData.customerNumber}
                onChange={(e) => handleInputChange("customerNumber", e.target.value)}
                placeholder="شماره یکتای مشتری"
                required
                className={`text-right ${errors.customerNumber ? 'border-red-500' : ''}`}
              />
              {errors.customerNumber && (
                <p className="text-sm text-red-600">{errors.customerNumber}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-sm font-medium">
                شماره تلفن
              </Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                placeholder="09123456789"
                className={`text-right ${errors.phoneNumber ? 'border-red-500' : ''}`}
              />
              {errors.phoneNumber && (
                <p className="text-sm text-red-600">{errors.phoneNumber}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                ایمیل
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="example@email.com"
                className={`text-right ${errors.email ? 'border-red-500' : ''}`}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Product Purchased */}
            <div className="space-y-2">
              <Label htmlFor="productPurchased" className="text-sm font-medium">
                محصول خریداری شده
              </Label>
              <Input
                id="productPurchased"
                value={formData.productPurchased}
                onChange={(e) => handleInputChange("productPurchased", e.target.value)}
                placeholder="نام محصول خریداری شده"
                className="text-right"
              />
            </div>

            {/* Purchase Date */}
            <div className="space-y-2">
              <Label htmlFor="purchaseDate" className="text-sm font-medium">
                تاریخ خرید
              </Label>
              <Input
                id="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={(e) => handleInputChange("purchaseDate", e.target.value)}
                className="text-right"
              />
            </div>

            {/* Style Purchased */}
            <div className="space-y-2">
              <Label htmlFor="stylePurchased" className="text-sm font-medium">
                سبک خریداری شده
              </Label>
              <Input
                id="stylePurchased"
                value={formData.stylePurchased}
                onChange={(e) => handleInputChange("stylePurchased", e.target.value)}
                placeholder="سبک یا نوع محصول"
                className="text-right"
              />
            </div>

            {/* Budget */}
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm font-medium">
                بودجه (تومان)
              </Label>
              <Input
                id="budget"
                type="number"
                value={formData.budget}
                onChange={(e) => handleInputChange("budget", e.target.value)}
                placeholder="محدوده بودجه مشتری"
                className={`text-right ${errors.budget ? 'border-red-500' : ''}`}
                min="0"
              />
              {errors.budget && (
                <p className="text-sm text-red-600">{errors.budget}</p>
              )}
            </div>

            {/* Occasion */}
            <div className="space-y-2">
              <Label htmlFor="occasion" className="text-sm font-medium">
                مناسبت
              </Label>
              <Input
                id="occasion"
                value={formData.occasion}
                onChange={(e) => handleInputChange("occasion", e.target.value)}
                placeholder="مناسبت خرید"
                className="text-right"
              />
            </div>

            {/* Gift Toggle */}
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <Label htmlFor="isGift" className="text-sm font-medium">
                آیا این خرید هدیه بوده است؟
              </Label>
              <Switch
                id="isGift"
                checked={formData.isGift === "true"}
                onCheckedChange={(checked) => handleInputChange("isGift", checked ? "true" : "false")}
              />
            </div>
          </div>

          {/* Customer Preferences */}
          <div className="space-y-2">
            <Label htmlFor="customerPreferences" className="text-sm font-medium">
              ترجیحات مشتری
            </Label>
            <Textarea
              id="customerPreferences"
              value={formData.customerPreferences}
              onChange={(e) => handleInputChange("customerPreferences", e.target.value)}
              placeholder="ترجیحات، سلیقه و علایق مشتری را شرح دهید"
              className="text-right min-h-[100px]"
            />
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="additionalNotes" className="text-sm font-medium">
              یادداشت‌های اضافی
            </Label>
            <Textarea
              id="additionalNotes"
              value={formData.additionalNotes}
              onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
              placeholder="اطلاعات اضافی که مشتری ارائه داده (مثل اینکه سگ دارد)"
              className="text-right min-h-[100px]"
            />
          </div>

          <div className="flex justify-center pt-6">
            <Button type="submit" size="lg" className="px-12" disabled={isLoading}>
              {isLoading ? "در حال ثبت..." : "ثبت اطلاعات مشتری"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

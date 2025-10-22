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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      console.log("[v0] Starting customer submission...")
      const supabase = createClient()
      console.log("[v0] Supabase client created successfully")

      const customerData = {
        customer_name: formData.customerName,
        customer_number: formData.customerNumber,
        product_purchased: formData.productPurchased || null,
        purchase_date: formData.purchaseDate || null,
        customer_preferences: formData.customerPreferences || null,
        style_purchased: formData.stylePurchased || null,
        budget: formData.budget ? Number.parseFloat(formData.budget) : null,
        additional_notes: formData.additionalNotes || null,
        is_gift: formData.isGift === "true",
        occasion: formData.occasion || null,
        phone_number: formData.phoneNumber || null,
        email: formData.email || null,
      }

      console.log("[v0] Inserting customer data:", customerData)
      const { data, error } = await supabase.from("customers").insert([customerData]).select()

      if (error) {
        console.error("[v0] Supabase error:", error)
        throw error
      }

      console.log("[v0] Customer saved successfully:", data)

      toast({
        title: "موفقیت",
        description: "اطلاعات مشتری با موفقیت در پایگاه داده ثبت شد",
      })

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
    } catch (error) {
      console.error("[v0] Error saving customer:", error)
      toast({
        title: "خطا",
        description: error instanceof Error ? error.message : "خطا در ثبت اطلاعات مشتری. لطفاً دوباره تلاش کنید.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof CustomerFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader className="text-center pb-8">
        <CardTitle className="text-2xl font-light text-foreground">فرم ثبت اطلاعات مشتری</CardTitle>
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
                className="text-right"
              />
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
                className="text-right"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber" className="text-sm font-medium">
                شماره تلفن
              </Label>
              <Input
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                placeholder="شماره تلفن مشتری"
                className="text-right"
              />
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
                placeholder="آدرس ایمیل مشتری"
                className="text-right"
              />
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
                className="text-right"
              />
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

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
import type { Customer } from "@/app/page"

export function CustomerForm() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    productPurchased: "",
    customerNumber: "",
    purchaseDate: "",
    preferences: "",
    stylePurchased: "",
    budget: "",
    additionalNotes: "",
    isGift: false,
    occasion: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const customer: Customer = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
    }

    // Save to localStorage
    const existingCustomers = JSON.parse(localStorage.getItem("customers") || "[]")
    const updatedCustomers = [...existingCustomers, customer]
    localStorage.setItem("customers", JSON.stringify(updatedCustomers))

    toast({
      title: "موفقیت",
      description: "اطلاعات مشتری با موفقیت ثبت شد",
    })

    // Reset form
    setFormData({
      name: "",
      productPurchased: "",
      customerNumber: "",
      purchaseDate: "",
      preferences: "",
      stylePurchased: "",
      budget: "",
      additionalNotes: "",
      isGift: false,
      occasion: "",
    })
  }

  const handleInputChange = (field: string, value: string | boolean) => {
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
              <Label htmlFor="name" className="text-sm font-medium">
                نام مشتری *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="نام کامل مشتری را وارد کنید"
                required
                className="text-right"
              />
            </div>

            {/* Customer Number */}
            <div className="space-y-2">
              <Label htmlFor="customerNumber" className="text-sm font-medium">
                شماره مشتری
              </Label>
              <Input
                id="customerNumber"
                value={formData.customerNumber}
                onChange={(e) => handleInputChange("customerNumber", e.target.value)}
                placeholder="شماره یکتای مشتری"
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
                بودجه
              </Label>
              <Input
                id="budget"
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
                checked={formData.isGift}
                onCheckedChange={(checked) => handleInputChange("isGift", checked)}
              />
            </div>
          </div>

          {/* Customer Preferences */}
          <div className="space-y-2">
            <Label htmlFor="preferences" className="text-sm font-medium">
              ترجیحات مشتری
            </Label>
            <Textarea
              id="preferences"
              value={formData.preferences}
              onChange={(e) => handleInputChange("preferences", e.target.value)}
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
            <Button type="submit" size="lg" className="px-12">
              ثبت اطلاعات مشتری
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

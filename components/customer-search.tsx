"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Search, User, Mail, Phone } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Customer } from "@/lib/types/customer"

interface CustomerSearchProps {
  onCustomerSelect: (customer: Customer) => void
}

export function CustomerSearch({ onCustomerSelect }: CustomerSearchProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  useEffect(() => {
    const searchCustomers = async () => {
      if (searchTerm.trim() === "") {
        setSearchResults([])
        setHasSearched(false)
        return
      }

      setIsLoading(true)
      setHasSearched(true)

      try {
        const supabase = createClient()

        // Search across multiple fields using ilike for case-insensitive search
        const { data, error } = await supabase
          .from("customers")
          .select("*")
          .or(
            `customer_name.ilike.%${searchTerm}%,customer_number.ilike.%${searchTerm}%,product_purchased.ilike.%${searchTerm}%`,
          )
          .order("created_at", { ascending: false })

        if (error) {
          throw error
        }

        setSearchResults(data || [])
      } catch (error) {
        console.error("Error searching customers:", error)
        setSearchResults([])
      } finally {
        setIsLoading(false)
      }
    }

    // Debounce search to avoid too many database calls
    const timeoutId = setTimeout(searchCustomers, 300)
    return () => clearTimeout(timeoutId)
  }, [searchTerm])

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "تاریخ نامشخص"
    return new Date(dateString).toLocaleDateString("fa-IR")
  }

  const formatBudget = (budget: number | null) => {
    if (!budget) return null
    return new Intl.NumberFormat("fa-IR").format(budget) + " تومان"
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Search Header */}
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-light text-foreground flex items-center justify-center gap-3">
            <Search className="w-6 h-6" />
            جستجوی مشتری
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search" className="text-sm font-medium">
                جستجو بر اساس نام، شماره مشتری یا محصول
              </Label>
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="نام مشتری، شماره مشتری یا نام محصول را وارد کنید..."
                  className="text-right pr-10"
                />
              </div>
            </div>

            {isLoading && <div className="text-sm text-muted-foreground text-center">در حال جستجو...</div>}

            {hasSearched && !isLoading && searchTerm && (
              <div className="text-sm text-muted-foreground text-center">
                {searchResults.length} نتیجه برای "{searchTerm}" یافت شد
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && !isLoading && (
        <div className="space-y-4">
          {searchResults.map((customer) => (
            <Card key={customer.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Customer Header */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground">{customer.customer_name}</h3>
                        {customer.customer_number && (
                          <p className="text-sm text-muted-foreground">شماره مشتری: {customer.customer_number}</p>
                        )}
                      </div>
                    </div>

                    {(customer.phone_number || customer.email) && (
                      <div className="flex gap-4 text-sm">
                        {customer.phone_number && (
                          <div className="flex items-center gap-1">
                            <Phone className="w-4 h-4 text-muted-foreground" />
                            <span className="text-foreground">{customer.phone_number}</span>
                          </div>
                        )}
                        {customer.email && (
                          <div className="flex items-center gap-1">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span className="text-foreground">{customer.email}</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Customer Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      {customer.product_purchased && (
                        <div>
                          <span className="font-medium text-muted-foreground">محصول: </span>
                          <span className="text-foreground">{customer.product_purchased}</span>
                        </div>
                      )}

                      {customer.purchase_date && (
                        <div>
                          <span className="font-medium text-muted-foreground">تاریخ خرید: </span>
                          <span className="text-foreground">{formatDate(customer.purchase_date)}</span>
                        </div>
                      )}

                      {customer.style_purchased && (
                        <div>
                          <span className="font-medium text-muted-foreground">سبک: </span>
                          <span className="text-foreground">{customer.style_purchased}</span>
                        </div>
                      )}

                      {customer.budget && (
                        <div>
                          <span className="font-medium text-muted-foreground">بودجه: </span>
                          <span className="text-foreground">{formatBudget(customer.budget)}</span>
                        </div>
                      )}

                      {customer.occasion && (
                        <div>
                          <span className="font-medium text-muted-foreground">مناسبت: </span>
                          <span className="text-foreground">{customer.occasion}</span>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2 flex-wrap">
                      {customer.is_gift && (
                        <Badge variant="secondary" className="text-xs">
                          هدیه
                        </Badge>
                      )}
                      {customer.customer_preferences && (
                        <Badge variant="outline" className="text-xs">
                          دارای ترجیحات ثبت شده
                        </Badge>
                      )}
                      {customer.additional_notes && (
                        <Badge variant="outline" className="text-xs">
                          یادداشت اضافی
                        </Badge>
                      )}
                    </div>

                    {/* Preferences Preview */}
                    {customer.customer_preferences && (
                      <div className="bg-muted/30 p-3 rounded-lg">
                        <p className="text-xs font-medium text-muted-foreground mb-1">ترجیحات:</p>
                        <p className="text-sm text-foreground line-clamp-2">{customer.customer_preferences}</p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 mr-4">
                    <Button onClick={() => onCustomerSelect(customer)} size="sm" className="whitespace-nowrap">
                      <Mail className="w-4 h-4 ml-2" />
                      ارسال پیام
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* No Results */}
      {hasSearched && searchResults.length === 0 && !isLoading && searchTerm && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">نتیجه‌ای یافت نشد</h3>
            <p className="text-muted-foreground">
              هیچ مشتری با عبارت "{searchTerm}" پیدا نشد. لطفاً عبارت دیگری امتحان کنید.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {!searchTerm && (
        <Card>
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">جستجوی مشتری</h3>
            <p className="text-muted-foreground">
              برای یافتن مشتری، نام، شماره مشتری یا نام محصول را در کادر بالا وارد کنید.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

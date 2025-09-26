"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, Mail, Filter, SortAsc, SortDesc, User, Phone } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Customer } from "@/lib/types/customer"

interface CustomerListProps {
  onCustomerSelect: (customer: Customer) => void
}

type SortField = "customer_name" | "purchase_date" | "created_at" | "customer_number"
type SortOrder = "asc" | "desc"

export function CustomerList({ onCustomerSelect }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([])
  const [filterText, setFilterText] = useState("")
  const [sortField, setSortField] = useState<SortField>("created_at")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const [filterType, setFilterType] = useState<"all" | "gift" | "personal">("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.from("customers").select("*").order("created_at", { ascending: false })

        if (error) {
          throw error
        }

        setCustomers(data || [])
      } catch (error) {
        console.error("Error fetching customers:", error)
        setCustomers([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCustomers()
  }, [])

  useEffect(() => {
    let filtered = [...customers]

    // Apply text filter
    if (filterText) {
      filtered = filtered.filter(
        (customer) =>
          customer.customer_name?.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.customer_number?.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.product_purchased?.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.customer_preferences?.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.phone_number?.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.email?.toLowerCase().includes(filterText.toLowerCase()),
      )
    }

    // Apply type filter
    if (filterType === "gift") {
      filtered = filtered.filter((customer) => customer.is_gift)
    } else if (filterType === "personal") {
      filtered = filtered.filter((customer) => !customer.is_gift)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: string | number = ""
      let bValue: string | number = ""

      switch (sortField) {
        case "customer_name":
          aValue = (a.customer_name || "").toLowerCase()
          bValue = (b.customer_name || "").toLowerCase()
          break
        case "purchase_date":
          aValue = new Date(a.purchase_date || "").getTime() || 0
          bValue = new Date(b.purchase_date || "").getTime() || 0
          break
        case "created_at":
          aValue = new Date(a.created_at || "").getTime()
          bValue = new Date(b.created_at || "").getTime()
          break
        case "customer_number":
          aValue = (a.customer_number || "").toLowerCase()
          bValue = (b.customer_number || "").toLowerCase()
          break
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredCustomers(filtered)
  }, [customers, filterText, sortField, sortOrder, filterType])

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-"
    return new Date(dateString).toLocaleDateString("fa-IR")
  }

  const formatBudget = (budget: number | null) => {
    if (!budget) return null
    return new Intl.NumberFormat("fa-IR").format(budget) + " تومان"
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("asc")
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return null
    return sortOrder === "asc" ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto space-y-6">
        <Card>
          <CardContent className="text-center py-12">
            <div className="text-muted-foreground">در حال بارگذاری مشتریان...</div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <Card>
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-2xl font-light text-foreground flex items-center justify-center gap-3">
            <Users className="w-6 h-6" />
            لیست مشتریان
          </CardTitle>
          <p className="text-muted-foreground">مدیریت و مشاهده تمامی مشتریان ثبت شده</p>
        </CardHeader>
      </Card>

      {/* Filters and Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Filter */}
            <div className="flex-1">
              <Input
                placeholder="جستجو در نام، شماره مشتری، محصول، ترجیحات، تلفن یا ایمیل..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="text-right"
              />
            </div>

            {/* Type Filter */}
            <Select value={filterType} onValueChange={(value: "all" | "gift" | "personal") => setFilterType(value)}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">همه مشتریان</SelectItem>
                <SelectItem value="gift">خریدهای هدیه</SelectItem>
                <SelectItem value="personal">خریدهای شخصی</SelectItem>
              </SelectContent>
            </Select>

            {/* Sort Field */}
            <Select value={sortField} onValueChange={(value: SortField) => setSortField(value)}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="created_at">تاریخ ثبت</SelectItem>
                <SelectItem value="customer_name">نام مشتری</SelectItem>
                <SelectItem value="purchase_date">تاریخ خرید</SelectItem>
                <SelectItem value="customer_number">شماره مشتری</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              {filteredCustomers.length} مشتری از {customers.length} مشتری
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Filter className="w-4 h-4" />
              مرتب‌سازی: {sortOrder === "asc" ? "صعودی" : "نزولی"}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Customer Table */}
      {filteredCustomers.length > 0 ? (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead
                      className="text-right cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSort("customer_name")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        نام مشتری
                        {getSortIcon("customer_name")}
                      </div>
                    </TableHead>
                    <TableHead
                      className="text-right cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSort("customer_number")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        شماره مشتری
                        {getSortIcon("customer_number")}
                      </div>
                    </TableHead>
                    <TableHead className="text-right">اطلاعات تماس</TableHead>
                    <TableHead className="text-right">محصول</TableHead>
                    <TableHead
                      className="text-right cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSort("purchase_date")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        تاریخ خرید
                        {getSortIcon("purchase_date")}
                      </div>
                    </TableHead>
                    <TableHead className="text-right">وضعیت</TableHead>
                    <TableHead className="text-right">عملیات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id} className="hover:bg-muted/30">
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div>
                            <div className="font-medium">{customer.customer_name}</div>
                            {customer.customer_preferences && (
                              <div className="text-xs text-muted-foreground line-clamp-1">
                                {customer.customer_preferences.substring(0, 50)}...
                              </div>
                            )}
                          </div>
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{customer.customer_number || "-"}</TableCell>
                      <TableCell className="text-right">
                        <div className="space-y-1">
                          {customer.phone_number && (
                            <div className="flex items-center justify-end gap-1 text-xs">
                              <span>{customer.phone_number}</span>
                              <Phone className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )}
                          {customer.email && (
                            <div className="flex items-center justify-end gap-1 text-xs">
                              <span>{customer.email}</span>
                              <Mail className="w-3 h-3 text-muted-foreground" />
                            </div>
                          )}
                          {!customer.phone_number && !customer.email && (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div>
                          <div className="font-medium">{customer.product_purchased || "-"}</div>
                          {customer.style_purchased && (
                            <div className="text-xs text-muted-foreground">{customer.style_purchased}</div>
                          )}
                          {customer.budget && (
                            <div className="text-xs text-muted-foreground">{formatBudget(customer.budget)}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{formatDate(customer.purchase_date)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          {customer.is_gift && (
                            <Badge variant="secondary" className="text-xs">
                              هدیه
                            </Badge>
                          )}
                          {customer.occasion && (
                            <Badge variant="outline" className="text-xs">
                              {customer.occasion}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" onClick={() => onCustomerSelect(customer)} className="text-xs">
                          <Mail className="w-3 h-3 ml-1" />
                          تماس
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {customers.length === 0 ? "هنوز مشتری‌ای ثبت نشده" : "نتیجه‌ای یافت نشد"}
            </h3>
            <p className="text-muted-foreground">
              {customers.length === 0
                ? 'ابتدا از بخش "ثبت مشتری جدید" اطلاعات مشتریان خود را وارد کنید.'
                : "فیلترهای جستجو را تغییر دهید تا نتایج بیشتری ببینید."}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

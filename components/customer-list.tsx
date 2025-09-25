"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, Mail, Filter, SortAsc, SortDesc, User } from "lucide-react"
import type { Customer } from "@/app/page"

interface CustomerListProps {
  onCustomerSelect: (customer: Customer) => void
}

type SortField = "name" | "purchaseDate" | "createdAt" | "customerNumber"
type SortOrder = "asc" | "desc"

export function CustomerList({ onCustomerSelect }: CustomerListProps) {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([])
  const [filterText, setFilterText] = useState("")
  const [sortField, setSortField] = useState<SortField>("createdAt")
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc")
  const [filterType, setFilterType] = useState<"all" | "gift" | "personal">("all")

  useEffect(() => {
    // Load customers from localStorage
    const savedCustomers = JSON.parse(localStorage.getItem("customers") || "[]")
    setCustomers(savedCustomers)
  }, [])

  useEffect(() => {
    let filtered = [...customers]

    // Apply text filter
    if (filterText) {
      filtered = filtered.filter(
        (customer) =>
          customer.name.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.customerNumber.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.productPurchased.toLowerCase().includes(filterText.toLowerCase()) ||
          customer.preferences.toLowerCase().includes(filterText.toLowerCase()),
      )
    }

    // Apply type filter
    if (filterType === "gift") {
      filtered = filtered.filter((customer) => customer.isGift)
    } else if (filterType === "personal") {
      filtered = filtered.filter((customer) => !customer.isGift)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: string | number = ""
      let bValue: string | number = ""

      switch (sortField) {
        case "name":
          aValue = a.name.toLowerCase()
          bValue = b.name.toLowerCase()
          break
        case "purchaseDate":
          aValue = new Date(a.purchaseDate || "").getTime() || 0
          bValue = new Date(b.purchaseDate || "").getTime() || 0
          break
        case "createdAt":
          aValue = new Date(a.createdAt).getTime()
          bValue = new Date(b.createdAt).getTime()
          break
        case "customerNumber":
          aValue = a.customerNumber.toLowerCase()
          bValue = b.customerNumber.toLowerCase()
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

  const formatDate = (dateString: string) => {
    if (!dateString) return "-"
    return new Date(dateString).toLocaleDateString("fa-IR")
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
                placeholder="جستجو در نام، شماره مشتری، محصول یا ترجیحات..."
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
                <SelectItem value="createdAt">تاریخ ثبت</SelectItem>
                <SelectItem value="name">نام مشتری</SelectItem>
                <SelectItem value="purchaseDate">تاریخ خرید</SelectItem>
                <SelectItem value="customerNumber">شماره مشتری</SelectItem>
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
                      onClick={() => handleSort("name")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        نام مشتری
                        {getSortIcon("name")}
                      </div>
                    </TableHead>
                    <TableHead
                      className="text-right cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSort("customerNumber")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        شماره مشتری
                        {getSortIcon("customerNumber")}
                      </div>
                    </TableHead>
                    <TableHead className="text-right">محصول</TableHead>
                    <TableHead
                      className="text-right cursor-pointer hover:bg-muted/50"
                      onClick={() => handleSort("purchaseDate")}
                    >
                      <div className="flex items-center justify-end gap-2">
                        تاریخ خرید
                        {getSortIcon("purchaseDate")}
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
                            <div className="font-medium">{customer.name}</div>
                            {customer.preferences && (
                              <div className="text-xs text-muted-foreground line-clamp-1">
                                {customer.preferences.substring(0, 50)}...
                              </div>
                            )}
                          </div>
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <User className="w-4 h-4 text-primary" />
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{customer.customerNumber || "-"}</TableCell>
                      <TableCell className="text-right">
                        <div>
                          <div className="font-medium">{customer.productPurchased || "-"}</div>
                          {customer.stylePurchased && (
                            <div className="text-xs text-muted-foreground">{customer.stylePurchased}</div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{formatDate(customer.purchaseDate)}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          {customer.isGift && (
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

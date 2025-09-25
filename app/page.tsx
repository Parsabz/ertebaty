"use client"

import { useState } from "react"
import { CustomerForm } from "@/components/customer-form"
import { CustomerSearch } from "@/components/customer-search"
import { CustomerList } from "@/components/customer-list"
import { ContactModal } from "@/components/contact-modal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export interface Customer {
  id: string
  name: string
  productPurchased: string
  customerNumber: string
  purchaseDate: string
  preferences: string
  stylePurchased: string
  budget: string
  additionalNotes: string
  isGift: boolean
  occasion: string
  createdAt: string
}

export default function CustomerManagement() {
  const [activeTab, setActiveTab] = useState<"form" | "search" | "list">("form")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [showContactModal, setShowContactModal] = useState(false)

  const handleCustomerSelect = (customer: Customer) => {
    setSelectedCustomer(customer)
    setShowContactModal(true)
  }

  return (
    <div className="min-h-screen bg-background animate-fade-in" dir="rtl">
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-light text-foreground mb-6 tracking-tight text-balance">
            سیستم مدیریت اطلاعات مشتریان
          </h1>
          <p className="text-muted-foreground text-xl font-light max-w-2xl mx-auto text-pretty">
            مدیریت جامع اطلاعات مشتریان و ارتباط مؤثر با رویکرد شخصی‌سازی
          </p>
        </div>

        <Card className="mb-12 p-2 bg-muted/20 backdrop-blur-sm border-0 shadow-sm">
          <div className="flex gap-2">
            <Button
              variant={activeTab === "form" ? "default" : "ghost"}
              onClick={() => setActiveTab("form")}
              className="flex-1 font-medium py-3 text-base transition-all duration-200 hover:scale-[1.02]"
            >
              ثبت مشتری جدید
            </Button>
            <Button
              variant={activeTab === "search" ? "default" : "ghost"}
              onClick={() => setActiveTab("search")}
              className="flex-1 font-medium py-3 text-base transition-all duration-200 hover:scale-[1.02]"
            >
              جستجوی مشتری
            </Button>
            <Button
              variant={activeTab === "list" ? "default" : "ghost"}
              onClick={() => setActiveTab("list")}
              className="flex-1 font-medium py-3 text-base transition-all duration-200 hover:scale-[1.02]"
            >
              لیست مشتریان
            </Button>
          </div>
        </Card>

        <div className="space-y-8 animate-fade-in">
          {activeTab === "form" && <CustomerForm />}
          {activeTab === "search" && <CustomerSearch onCustomerSelect={handleCustomerSelect} />}
          {activeTab === "list" && <CustomerList onCustomerSelect={handleCustomerSelect} />}
        </div>

        {/* Contact Modal */}
        {showContactModal && selectedCustomer && (
          <ContactModal
            customer={selectedCustomer}
            onClose={() => {
              setShowContactModal(false)
              setSelectedCustomer(null)
            }}
          />
        )}
      </div>
    </div>
  )
}

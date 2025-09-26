"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Mail, MessageSquare, User, Send, Sparkles, Phone } from "lucide-react"
import type { Customer } from "@/lib/types/customer"

interface ContactModalProps {
  customer: Customer
  onClose: () => void
}

export function ContactModal({ customer, onClose }: ContactModalProps) {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<"email" | "sms">("email")
  const [emailData, setEmailData] = useState({
    subject: "",
    message: "",
  })
  const [smsData, setSmsData] = useState({
    message: "",
  })

  const generatePersonalizedContent = (type: "email" | "sms") => {
    const preferences = customer.customer_preferences || "محصولات با کیفیت"
    const lastProduct = customer.product_purchased || "محصول"

    if (type === "email") {
      const emailSubject = `محصول جدید مناسب سلیقه شما - ${customer.customer_name} عزیز`
      const emailMessage = `${customer.customer_name} عزیز،

با سلام و احترام،

با توجه به علاقه شما به ${preferences} و خرید قبلی‌تان (${lastProduct})، محصول جدیدی را برای شما پیدا کرده‌ایم که فکر می‌کنیم بسیار مورد پسندتان قرار خواهد گرفت.

این محصول جدید دارای ویژگی‌های منحصر به فردی است که کاملاً با سلیقه و نیازهای شما هماهنگ است.

برای اطلاعات بیشتر و مشاهده محصول، لطفاً با ما تماس بگیرید.

با تشکر از اعتماد شما
تیم فروش`

      setEmailData({
        subject: emailSubject,
        message: emailMessage,
      })
    } else {
      const smsMessage = `${customer.customer_name} عزیز، با توجه به علاقه‌تان به ${preferences}، محصول جدیدی داریم که حتماً دوست خواهید داشت! برای اطلاعات بیشتر تماس بگیرید.`

      setSmsData({
        message: smsMessage,
      })
    }
  }

  const handleSendEmail = () => {
    // Simulate sending email
    toast({
      title: "ایمیل ارسال شد",
      description: `ایمیل با موضوع "${emailData.subject}" برای ${customer.customer_name} ارسال شد.`,
    })

    // Save to contact history (in a real app, this would go to a database)
    const contactHistory = JSON.parse(localStorage.getItem("contactHistory") || "[]")
    const newContact = {
      id: Date.now().toString(),
      customerId: customer.id,
      customerName: customer.customer_name,
      type: "email",
      subject: emailData.subject,
      message: emailData.message,
      sentAt: new Date().toISOString(),
    }
    contactHistory.push(newContact)
    localStorage.setItem("contactHistory", JSON.stringify(contactHistory))

    onClose()
  }

  const handleSendSMS = () => {
    // Simulate sending SMS
    toast({
      title: "پیامک ارسال شد",
      description: `پیامک برای ${customer.customer_name} ارسال شد.`,
    })

    // Save to contact history
    const contactHistory = JSON.parse(localStorage.getItem("contactHistory") || "[]")
    const newContact = {
      id: Date.now().toString(),
      customerId: customer.id,
      customerName: customer.customer_name,
      type: "sms",
      message: smsData.message,
      sentAt: new Date().toISOString(),
    }
    contactHistory.push(newContact)
    localStorage.setItem("contactHistory", JSON.stringify(contactHistory))

    onClose()
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "تاریخ نامشخص"
    return new Date(dateString).toLocaleDateString("fa-IR")
  }

  const formatBudget = (budget: number | null) => {
    if (!budget) return null
    return new Intl.NumberFormat("fa-IR").format(budget) + " تومان"
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle className="text-xl font-light flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            ارتباط با {customer.customer_name}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Customer Summary */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-muted-foreground">نام مشتری: </span>
                  <span className="text-foreground">{customer.customer_name}</span>
                </div>
                {customer.customer_number && (
                  <div>
                    <span className="font-medium text-muted-foreground">شماره مشتری: </span>
                    <span className="text-foreground">{customer.customer_number}</span>
                  </div>
                )}
                {customer.phone_number && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-muted-foreground">تلفن: </span>
                    <span className="text-foreground">{customer.phone_number}</span>
                  </div>
                )}
                {customer.email && (
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="font-medium text-muted-foreground">ایمیل: </span>
                    <span className="text-foreground">{customer.email}</span>
                  </div>
                )}
                {customer.product_purchased && (
                  <div>
                    <span className="font-medium text-muted-foreground">آخرین خرید: </span>
                    <span className="text-foreground">{customer.product_purchased}</span>
                  </div>
                )}
                {customer.purchase_date && (
                  <div>
                    <span className="font-medium text-muted-foreground">تاریخ خرید: </span>
                    <span className="text-foreground">{formatDate(customer.purchase_date)}</span>
                  </div>
                )}
                {customer.budget && (
                  <div>
                    <span className="font-medium text-muted-foreground">بودجه: </span>
                    <span className="text-foreground">{formatBudget(customer.budget)}</span>
                  </div>
                )}
              </div>

              {customer.customer_preferences && (
                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground mb-1">ترجیحات مشتری:</p>
                  <p className="text-sm text-foreground">{customer.customer_preferences}</p>
                </div>
              )}

              {customer.additional_notes && (
                <div className="mt-4 p-3 bg-muted/30 rounded-lg">
                  <p className="text-xs font-medium text-muted-foreground mb-1">یادداشت‌های اضافی:</p>
                  <p className="text-sm text-foreground">{customer.additional_notes}</p>
                </div>
              )}

              <div className="flex gap-2 mt-4">
                {customer.is_gift && (
                  <Badge variant="secondary" className="text-xs">
                    خرید هدیه
                  </Badge>
                )}
                {customer.occasion && (
                  <Badge variant="outline" className="text-xs">
                    {customer.occasion}
                  </Badge>
                )}
                {customer.style_purchased && (
                  <Badge variant="outline" className="text-xs">
                    {customer.style_purchased}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Contact Tabs */}
          <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "email" | "sms")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                ایمیل
              </TabsTrigger>
              <TabsTrigger value="sms" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                پیامک
              </TabsTrigger>
            </TabsList>

            {/* Email Tab */}
            <TabsContent value="email" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium flex items-center justify-between">
                    ارسال ایمیل
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => generatePersonalizedContent("email")}
                      className="flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      تولید محتوای شخصی‌سازی شده
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-subject">موضوع ایمیل</Label>
                    <Input
                      id="email-subject"
                      value={emailData.subject}
                      onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })}
                      placeholder="موضوع ایمیل را وارد کنید"
                      className="text-right"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email-message">متن ایمیل</Label>
                    <Textarea
                      id="email-message"
                      value={emailData.message}
                      onChange={(e) => setEmailData({ ...emailData, message: e.target.value })}
                      placeholder="متن ایمیل خود را بنویسید..."
                      className="text-right min-h-[200px]"
                    />
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose}>
                      انصراف
                    </Button>
                    <Button
                      onClick={handleSendEmail}
                      disabled={!emailData.subject || !emailData.message}
                      className="flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      ارسال ایمیل
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* SMS Tab */}
            <TabsContent value="sms" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg font-medium flex items-center justify-between">
                    ارسال پیامک
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => generatePersonalizedContent("sms")}
                      className="flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      تولید محتوای شخصی‌سازی شده
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="sms-message">متن پیامک</Label>
                    <Textarea
                      id="sms-message"
                      value={smsData.message}
                      onChange={(e) => setSmsData({ ...smsData, message: e.target.value })}
                      placeholder="متن پیامک خود را بنویسید..."
                      className="text-right min-h-[120px]"
                      maxLength={160}
                    />
                    <div className="text-xs text-muted-foreground text-left">{smsData.message.length}/160 کاراکتر</div>
                  </div>

                  <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose}>
                      انصراف
                    </Button>
                    <Button onClick={handleSendSMS} disabled={!smsData.message} className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      ارسال پیامک
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}

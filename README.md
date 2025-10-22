# سیستم مدیریت اطلاعات مشتریان
## Customer Information Management System

یک سیستم جامع مدیریت اطلاعات مشتریان با رابط کاربری فارسی و طراحی الهام‌گرفته از Apple

A comprehensive customer information management system with Persian UI and Apple-inspired design.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/YOUR_REPO_NAME)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Then edit `.env.local` with your Supabase credentials.

4. **Set up the database:**
   - Go to your Supabase SQL Editor
   - Run the SQL from `scripts/complete-database-setup.sql`

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Open your browser:**
   Visit http://localhost:3000

## 🌐 Live Demo

[View Live Demo](https://your-app-name.netlify.app) (Replace with your actual Netlify URL)

## 🛠️ Tech Stack

- **Frontend:** Next.js 14+ with TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui + Radix UI
- **Database:** Supabase (PostgreSQL)
- **Deployment:** Netlify
- **Language Support:** Persian (RTL) + English

## 📋 فهرست مطالب / Table of Contents

- [نمای کلی / Overview](#نمای-کلی--overview)
- [ویژگی‌ها / Features](#ویژگیها--features)
- [معماری فنی / Technical Architecture](#معماری-فنی--technical-architecture)
- [ساختار فایل‌ها / File Structure](#ساختار-فایلها--file-structure)
- [نحوه استفاده / How to Use](#نحوه-استفاده--how-to-use)
- [راهنمای توسعه / Development Guide](#راهنمای-توسعه--development-guide)
- [امکانات آینده / Future Enhancements](#امکانات-آینده--future-enhancements)

## 🎯 نمای کلی / Overview

این سیستم برای مدیریت جامع اطلاعات مشتریان طراحی شده است و امکان ثبت، جستجو، مشاهده و ارتباط با مشتریان را فراهم می‌کند. سیستم با هدف درک بهتر ترجیحات و نیازهای مشتریان و معرفی محصولات متناسب با سلیقه آن‌ها توسعه یافته است.

This system is designed for comprehensive customer information management, providing capabilities for registration, search, viewing, and communication with customers. The system is developed with the goal of better understanding customer preferences and needs, and introducing products that match their taste.

### 🎨 طراحی / Design Philosophy

- **الهام از Apple**: طراحی مینیمال، تمیز و ساده
- **بهینه‌سازی برای فارسی**: پشتیبانی کامل از راست‌به‌چپ و تایپوگرافی فارسی
- **تجربه کاربری بهینه**: رابط کاربری شهودی و قابل استفاده

## ✨ ویژگی‌ها / Features

### 📝 ثبت اطلاعات مشتری / Customer Registration
- **فرم جامع**: شامل تمام فیلدهای ضروری برای ثبت اطلاعات مشتری
- **فیلدهای قابل تنظیم**: امکان خالی گذاشتن فیلدها و تکمیل بعدی
- **ذخیره محلی**: ذخیره اطلاعات در localStorage مرورگر

#### فیلدهای فرم / Form Fields:
- نام مشتری (Customer Name) - اجباری
- محصول خریداری شده (Product Purchased)
- شماره مشتری (Customer Number)
- تاریخ خرید (Purchase Date)
- ترجیحات مشتری (Customer Preferences)
- سبک خریداری شده (Style Purchased)
- بودجه (Budget)
- یادداشت‌های اضافی (Additional Notes)
- هدیه یا شخصی (Gift or Personal)
- مناسبت (Occasion)

### 🔍 جستجوی مشتری / Customer Search
- **جستجوی چندگانه**: جستجو بر اساس نام، شماره مشتری یا محصول
- **نتایج زنده**: نمایش نتایج به‌روزرسانی شده در زمان واقعی
- **کارت‌های اطلاعاتی**: نمایش اطلاعات مشتری در قالب کارت‌های زیبا
- **دکمه‌های عملیاتی**: دسترسی سریع به امکانات تماس

### 📊 لیست مشتریان / Customer List
- **جدول کامل**: نمایش تمام اطلاعات مشتریان در قالب جدول
- **مرتب‌سازی**: قابلیت مرتب‌سازی بر اساس هر ستون
- **فیلترینگ**: فیلتر بر اساس نوع خرید (هدیه/شخصی)
- **جستجوی سریع**: جعبه جستجو برای یافتن سریع مشتریان

### 📧 سیستم ارتباطات / Communication System
- **ارسال ایمیل**: قابلیت ارسال ایمیل شخصی‌سازی شده
- **ارسال پیامک**: امکان ارسال پیامک به مشتریان
- **محتوای هوشمند**: تولید خودکار محتوای پیام بر اساس ترجیحات مشتری
- **قالب‌های آماده**: قالب‌های پیش‌تعریف شده برای انواع مختلف پیام

## 🏗️ معماری فنی / Technical Architecture

### Frontend Framework
- **Next.js 14+**: React framework با App Router
- **TypeScript**: برای type safety و بهتر شدن تجربه توسعه
- **Tailwind CSS v4**: برای styling و طراحی responsive

### UI Components
- **shadcn/ui**: مجموعه کامپوننت‌های UI مدرن و قابل تنظیم
- **Radix UI**: کامپوننت‌های accessible و headless
- **Lucide React**: آیکون‌های مدرن و زیبا

### State Management
- **React Hooks**: useState, useEffect برای مدیریت state محلی
- **localStorage**: ذخیره‌سازی داده‌ها در مرورگر
- **Context API**: برای اشتراک‌گذاری state بین کامپوننت‌ها

### Styling & Design
- **CSS Custom Properties**: برای theme system
- **RTL Support**: پشتیبانی کامل از راست‌به‌چپ
- **Responsive Design**: طراحی واکنش‌گرا برای همه دستگاه‌ها
- **Apple-inspired**: طراحی مینیمال با انیمیشن‌های ظریف

## 📁 ساختار فایل‌ها / File Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Layout اصلی با تنظیمات فونت و theme
│   ├── page.tsx            # صفحه اصلی با مدیریت tab ها
│   └── globals.css         # استایل‌های سراسری و theme variables
├── components/
│   ├── customer-form.tsx   # فرم ثبت اطلاعات مشتری
│   ├── customer-search.tsx # کامپوننت جستجوی مشتری
│   ├── customer-list.tsx   # لیست و جدول مشتریان
│   ├── contact-modal.tsx   # مودال ارتباط با مشتری
│   └── ui/                 # کامپوننت‌های UI پایه (shadcn/ui)
├── hooks/
│   └── use-toast.ts        # Hook برای نمایش toast notifications
├── lib/
│   └── utils.ts            # توابع کمکی و utilities
└── README.md               # مستندات پروژه
\`\`\`

### توضیح کامپوننت‌های اصلی / Main Components Description

#### `app/page.tsx`
- **نقش**: کامپوننت اصلی که تمام بخش‌های سیستم را مدیریت می‌کند
- **ویژگی‌ها**: 
  - مدیریت tab navigation
  - مدیریت state انتخاب مشتری
  - کنترل نمایش مودال ارتباطات
- **Interface**: تعریف Customer interface برای type safety

#### `components/customer-form.tsx`
- **نقش**: فرم ثبت اطلاعات مشتری جدید
- **ویژگی‌ها**:
  - validation فیلدهای اجباری
  - ذخیره در localStorage
  - reset فرم پس از ثبت موفق
  - toast notifications

#### `components/customer-search.tsx`
- **نقش**: جستجو و یافتن مشتریان
- **ویژگی‌ها**:
  - جستجوی real-time
  - جستجو در چندین فیلد همزمان
  - نمایش نتایج در قالب کارت
  - دکمه‌های عملیاتی

#### `components/customer-list.tsx`
- **نقش**: نمایش لیست کامل مشتریان
- **ویژگی‌ها**:
  - جدول sortable
  - فیلترینگ پیشرفته
  - جستجوی سریع
  - pagination (آماده برای پیاده‌سازی)

#### `components/contact-modal.tsx`
- **نقش**: ارتباط با مشتریان از طریق ایمیل و پیامک
- **ویژگی‌ها**:
  - تولید محتوای هوشمند
  - قالب‌های پیش‌تعریف شده
  - پیش‌نمایش پیام
  - شخصی‌سازی بر اساس اطلاعات مشتری

## 🚀 نحوه استفاده / How to Use

### راه‌اندازی اولیه / Initial Setup

1. **نصب dependencies**:
\`\`\`bash
npm install
# یا
yarn install
\`\`\`

2. **اجرای پروژه**:
\`\`\`bash
npm run dev
# یا
yarn dev
\`\`\`

3. **دسترسی به سیستم**:
   - مرورگر را باز کنید و به `http://localhost:3000` بروید

### استفاده از سیستم / Using the System

#### 1. ثبت مشتری جدید / Register New Customer
- روی تب "ثبت مشتری جدید" کلیک کنید
- فیلدهای مورد نیاز را پر کنید (حداقل نام مشتری اجباری است)
- روی "ثبت اطلاعات مشتری" کلیک کنید

#### 2. جستجوی مشتری / Search Customer
- روی تب "جستجوی مشتری" کلیک کنید
- نام، شماره مشتری یا نام محصول را وارد کنید
- نتایج به‌صورت خودکار نمایش داده می‌شوند
- برای ارتباط با مشتری روی "ارتباط" کلیک کنید

#### 3. مشاهده لیست مشتریان / View Customer List
- روی تب "لیست مشتریان" کلیک کنید
- از جعبه جستجو برای فیلتر کردن استفاده کنید
- روی هر ستون کلیک کنید تا مرتب‌سازی شود
- از dropdown فیلتر برای نمایش خریدهای هدیه یا شخصی استفاده کنید

#### 4. ارتباط با مشتری / Contact Customer
- از طریق جستجو یا لیست، روی "ارتباط" کلیک کنید
- نوع پیام (ایمیل یا پیامک) را انتخاب کنید
- محتوای پیام را بنویسید یا از قالب‌های آماده استفاده کنید
- روی "ارسال" کلیک کنید

## 👨‍💻 راهنمای توسعه / Development Guide

### اضافه کردن فیلد جدید / Adding New Fields

برای اضافه کردن فیلد جدید به فرم مشتری:

1. **به‌روزرسانی Interface**:
\`\`\`typescript
// در app/page.tsx
export interface Customer {
  // فیلدهای موجود...
  newField: string; // فیلد جدید
}
\`\`\`

2. **اضافه کردن به فرم**:
\`\`\`tsx
// در components/customer-form.tsx
const [formData, setFormData] = useState({
  // فیلدهای موجود...
  newField: "",
});

// اضافه کردن input در JSX
<div className="space-y-2">
  <Label htmlFor="newField">برچسب فیلد جدید</Label>
  <Input
    id="newField"
    value={formData.newField}
    onChange={(e) => handleInputChange("newField", e.target.value)}
    placeholder="placeholder متن"
    className="text-right"
  />
</div>
\`\`\`

### تغییر طراحی / Customizing Design

#### تغییر رنگ‌ها / Changing Colors
\`\`\`css
/* در app/globals.css */
@theme inline {
  --background: 255 255 255;      /* رنگ پس‌زمینه */
  --foreground: 15 23 42;         /* رنگ متن اصلی */
  --primary: 59 130 246;          /* رنگ اصلی */
  --muted: 248 250 252;           /* رنگ کم‌رنگ */
}
\`\`\`

#### تغییر فونت / Changing Fonts
\`\`\`tsx
// در app/layout.tsx
import { Cute_Font as YourFont } from 'next/font/google'

const yourFont = YourFont({
  subsets: ['latin'],
  variable: '--font-your-font',
})
\`\`\`

### اضافه کردن ویژگی جدید / Adding New Features

#### مثال: اضافه کردن فیلتر تاریخ / Example: Adding Date Filter

1. **اضافه کردن state**:
\`\`\`tsx
const [dateFilter, setDateFilter] = useState({ from: '', to: '' });
\`\`\`

2. **اضافه کردن UI**:
\`\`\`tsx
<div className="flex gap-4">
  <Input
    type="date"
    value={dateFilter.from}
    onChange={(e) => setDateFilter(prev => ({ ...prev, from: e.target.value }))}
  />
  <Input
    type="date"
    value={dateFilter.to}
    onChange={(e) => setDateFilter(prev => ({ ...prev, to: e.target.value }))}
  />
</div>
\`\`\`

3. **اعمال فیلتر**:
\`\`\`tsx
const filteredCustomers = customers.filter(customer => {
  if (dateFilter.from && customer.purchaseDate < dateFilter.from) return false;
  if (dateFilter.to && customer.purchaseDate > dateFilter.to) return false;
  return true;
});
\`\`\`

### بهینه‌سازی عملکرد / Performance Optimization

#### استفاده از useMemo برای فیلترینگ / Using useMemo for Filtering
\`\`\`tsx
const filteredCustomers = useMemo(() => {
  return customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
}, [customers, searchTerm]);
\`\`\`

#### Lazy Loading برای لیست‌های بزرگ / Lazy Loading for Large Lists
\`\`\`tsx
import { useMemo, useState } from 'react';

const ITEMS_PER_PAGE = 50;

const paginatedCustomers = useMemo(() => {
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  return filteredCustomers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
}, [filteredCustomers, currentPage]);
\`\`\`

## 🔮 امکانات آینده / Future Enhancements

### امکانات فنی / Technical Features

#### 1. پایگاه داده / Database Integration
- **اولویت**: بالا
- **توضیح**: جایگزینی localStorage با پایگاه داده واقعی
- **پیشنهادات**: Supabase, PostgreSQL, MongoDB
- **مزایا**: 
  - ذخیره‌سازی دائمی و قابل اعتماد
  - امکان دسترسی چند کاربره
  - backup و recovery

#### 2. احراز هویت / Authentication System
- **اولویت**: بالا
- **توضیح**: سیستم ورود و مدیریت کاربران
- **ویژگی‌ها**:
  - ثبت‌نام و ورود کاربران
  - نقش‌های مختلف (ادمین، کاربر عادی)
  - محدودیت دسترسی

#### 3. API Integration
- **اولویت**: متوسط
- **توضیح**: اتصال به سرویس‌های خارجی
- **امکانات**:
  - ارسال واقعی ایمیل (SendGrid, Mailgun)
  - ارسال واقعی پیامک (Twilio, Kavenegar)
  - تقویم و یادآوری

#### 4. Analytics و گزارش‌گیری / Analytics & Reporting
- **اولویت**: متوسط
- **ویژگی‌ها**:
  - آمار فروش و مشتریان
  - نمودارهای تحلیلی
  - گزارش‌های قابل صادرات (PDF, Excel)

### امکانات کاربری / User Features

#### 1. مدیریت محصولات / Product Management
- **توضیح**: سیستم مدیریت کاتالوگ محصولات
- **ویژگی‌ها**:
  - افزودن و ویرایش محصولات
  - دسته‌بندی محصولات
  - قیمت‌گذاری و موجودی

#### 2. سیستم CRM پیشرفته / Advanced CRM
- **ویژگی‌ها**:
  - تاریخچه تعاملات با مشتری
  - یادداشت‌های فروش
  - پیگیری فرصت‌های فروش
  - تنظیم یادآوری‌ها

#### 3. هوش مصنوعی / AI Integration
- **امکانات**:
  - پیشنهاد محصول بر اساس تاریخچه خرید
  - تحلیل احساسات در یادداشت‌ها
  - پیش‌بینی رفتار مشتری
  - تولید خودکار محتوای بازاریابی

#### 4. موبایل اپلیکیشن / Mobile Application
- **پلتفرم**: React Native یا PWA
- **ویژگی‌ها**:
  - دسترسی آفلاین
  - اعلان‌های push
  - عکس‌برداری و ضمیمه فایل

### بهبودهای UI/UX / UI/UX Improvements

#### 1. طراحی پیشرفته / Advanced Design
- **Dark Mode**: حالت تاریک
- **Themes**: قالب‌های رنگی مختلف
- **Accessibility**: بهبود دسترسی‌پذیری
- **Animation**: انیمیشن‌های پیشرفته‌تر

#### 2. تجربه کاربری بهتر / Better User Experience
- **Drag & Drop**: کشیدن و رها کردن فایل‌ها
- **Bulk Operations**: عملیات دسته‌جمعی
- **Advanced Search**: جستجوی پیشرفته با فیلترهای متعدد
- **Export/Import**: صادرات و وارد کردن داده‌ها

## 🛠️ عیب‌یابی / Troubleshooting

### مشکلات رایج / Common Issues

#### 1. داده‌ها ذخیره نمی‌شوند / Data Not Saving
**علت**: مشکل در localStorage
**راه‌حل**:
\`\`\`javascript
// بررسی پشتیبانی localStorage
if (typeof Storage !== "undefined") {
  // localStorage پشتیبانی می‌شود
} else {
  // localStorage پشتیبانی نمی‌شود
  console.error("localStorage is not supported");
}
\`\`\`

#### 2. مشکل در نمایش فارسی / Persian Display Issues
**علت**: عدم تنظیم صحیح RTL
**راه‌حل**:
\`\`\`tsx
// اضافه کردن dir="rtl" به المان‌های مورد نیاز
<div dir="rtl" className="text-right">
  محتوای فارسی
</div>
\`\`\`

#### 3. مشکل در responsive design / Responsive Issues
**راه‌حل**: بررسی breakpoint های Tailwind
\`\`\`css
/* استفاده از responsive classes */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
\`\`\`

### لاگ‌گیری / Logging

برای debug کردن مشکلات:

\`\`\`javascript
// اضافه کردن console.log در نقاط مهم
console.log("[Customer System] Saving customer:", customer);
console.log("[Customer System] Search results:", results);
\`\`\`

## 📞 پشتیبانی / Support

برای سوالات فنی یا گزارش باگ:

1. **مستندات**: ابتدا این README را مطالعه کنید
2. **کد منبع**: کامنت‌های موجود در کد را بررسی کنید
3. **تست**: تغییرات را در محیط development تست کنید

## 📄 مجوز / License

این پروژه تحت مجوز MIT منتشر شده است.

---

**نسخه**: 1.0.0  
**آخرین به‌روزرسانی**: دسامبر 2024  
**زبان**: فارسی/Persian & English  
**فریمورک**: Next.js 14+ with TypeScript

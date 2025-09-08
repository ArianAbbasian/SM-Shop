# 🛍️ SM-Shop - Admin Panel & E-commerce Project



## - **Arian Abbasian** - توسعه‌دهنده 👨‍💻
👉 [Live Demo](https://arianabbasian.github.io/SM-Shop)

یک پروژه کامل مدیریت محصولات و فروشگاه آنلاین با قابلیت‌های پیشرفته

![HomePage](public/Images/ScreenShots/HomePage.jpeg)
![HomePage2](public/Images/ScreenShots/Dark-homePage.jpeg)
![Admin-panel](public/Images/ScreenShots/Admin-panel.jpeg)
![Admin-panel2](public/Images/ScreenShots/Dark-Admin-Panel.jpeg)

---

## 🚀 معماری پروژه

### 📡 مدیریت داده‌ها بدون Backend

این پروژه به صورت کامل Frontend-only توسعه داده شده و از هیچ backend یا API اختصاصی استفاده نمی‌کند. روش کار به این صورت است:

1. **دریافت داده اولیه از Fake Store API** - در اولین بارگیری، داده‌ها از API عمومی دریافت می‌شوند
2. **ذخیره در localStorage** - تمام داده‌ها در مرورگر کاربر ذخیره می‌شوند
3. **مدیریت Real-time با React Context** - تغییرات بلافاصله در کل اپلیکیشن اعمال می‌شوند
4. **همگام‌سازی بین تب‌ها** - با استفاده از event listeners، تغییرات بین تب‌های مختلف مرورگر sync می‌شوند

### 🔄 قابلیت Real-time

تغییرات در این پروژه به صورت بلادرنگ اعمال می‌شوند:

- افزودن محصول جدید → نمایش فوری در صفحه اصلی
- ویرایش محصول → آپدیت همزمان در همه جای سایت
- حذف محصول → حذف فوری از لیست محصولات
- تغییر تم → اعمال سریع در تمام کامپوننت‌ها

## ✨ ویژگی‌های اصلی

### 🎯 مدیریت محصولات (CRUD کامل)

- افزودن محصول جدید با فرم پیشرفته
- ویرایش محصولات موجود با حفظ داده‌ها
- حذف محصول با تأییدیه امنیتی
- جستجوی زنده در بین محصولات

### 🎨 طراحی حرفه‌ای

- تم تاریک/روشن هوشمند با قابلیت یادگیری ترجیح کاربر
- طراحی کاملاً ریسپانسیو برای همه دستگاه‌ها
- انیمیشن‌های نرم و تجربه کاربری روان
- سیستم نوتیفیکیشن برای تعامل بهتر

## 🔧 فناوری‌های استفاده شده

| Technology    | Version | Usage                |
| ------------- | ------- | -------------------- |
| React         | 19.1.1  | Framework اصلی       |
| React Router  | 6.30.1  | Routing و Navigation |
| Redux Toolkit | 2.5.0   | State Management     |
| React Redux   | 9.2.0   | اتصال React و Redux  |
| TailwindCSS   | 3.4.17  | Styling و UI         |
| React Icons   | 5.4.0   | آیکون‌های زیبا       |
| Fontsource    | latest  | فونت Poppins         |

---

## 🚀 نحوه راه‌اندازی

### پیش‌نیازها

- Node.js 18 یا بالاتر
- npm یا yarn

### نصب و اجرا

```bash
# کلون کردن پروژه
git clone [repository-url]
cd sm-shop

# نصب dependencies
npm install

# اجرای پروژه در حالت توسعه
npm run dev

# ساخت برای production
npm run build
```

````

---

## 📁 ساختار پروژه

```
src/
├── Components/
│   ├── Admin/
│   │   ├── Modal.jsx
│   │   ├── ProductForm.jsx
│   │   ├── ProductsTable.jsx
│   │   ├── DeleteConfirmation.jsx
│   │   └── AdminHeader.jsx
│   ├── Home/
│   │   ├── Header/
│   │   ├── Products/
│   │   ├── Categories/
│   │   └── Footer/
│   └── Common/
│       └── Toast.jsx
│       └── Button.jsx
├── Contexts/
│   └── ProductContext.jsx
├── Hooks/
│   ├── useDarkMode.js
│   ├── useModal.js
│   ├── useToast.js
│   └── useLocalStorageProducts.js
├── Pages/
│   ├── Home/
│   │   └── Home.jsx
│   └── Panel/
│       └── Panel.jsx
├── Store/
│   ├── index.js
│   └── slices/
│       └── darkModeSlice.js
└── Routes/
    └── index.js
```

---

## 🎮 نحوه استفاده

### 📋 مدیریت محصولات در Admin Panel

1. **افزودن محصول جدید**:

   - کلیک روی "Add Product"
   - پر کردن فرم با اطلاعات محصول
   - اعتبارسنجی خودکار فیلدها
   - ذخیره و نمایش بلادرنگ

2. **ویرایش محصول**:

   - کلیک روی آیکون edit در جدول محصولات
   - ویرایش اطلاعات در modal
   - ذخیره تغییرات

3. **حذف محصول**:

   - کلیک روی آیکون delete
   - تأیید عمل حذف
   - حذف از لیست

### 🔍 جستجو و فیلتر

- جستجوی real-time در بین محصولات
- فیلتر بر اساس دسته‌بندی
- مرتب‌سازی بر اساس قیمت و محبوبیت

### 🌙 مدیریت تم

- تغییر خودکار بر اساس سیستم کاربر
- ذخیره preference در localStorage
- قابلیت تغییر دستی

---

## 🛠️ هوک‌های سفارشی

### useProductContext

مدیریت global state محصولات با قابلیت sync خودکار با localStorage

```jsx
const { products, loading, error, setProducts } = useProductContext();
```

### useDarkMode

مدیریت حالت تاریک/روشن با پشتیبانی از localStorage و Redux

```jsx
const { isDark, toggleDarkMode } = useDarkMode();
```

### useModal

مدیریت state modal‌ها به صورت reusable

```jsx
const modal = useModal();
// modal.isOpen, modal.openModal(), modal.closeModal()
```

### useToast

سیستم اطلاع‌رسانی برای عملیات موفق/خطا

```jsx
const { addToast } = useToast();
addToast("Operation successful!", "success");
```

---

## 🔄 قابلیت‌های فنی

### Real-time Sync

- تغییرات بلادرنگ بین تب‌های مختلف مرورگر
- auto-sync با localStorage
- event listeners برای تغییرات

### State Management

- Redux Toolkit برای مدیریت تم (Dark Mode)
- React Context برای محصولات
- Local state برای کامپوننت‌ها

### Performance Optimization

- Lazy loading کامپوننت‌ها
- Memoization برای جلوگیری از رندرهای غیرضروری
- Efficient event listeners

---

## 🎨 طراحی و UI

### Color Palette

```css
/* Primary */
--color-blue: #3b82f6;
--color-gray: #6b7280;
--color-red: #ef4444;

/* Dark Mode */
--color-dark-bg: #1f2937;
--color-dark-text: #f9fafb;
```

### Typography

- Font: Poppins
- Sizes: Responsive scale
- Weights: 400, 500, 700

---

## 📱 Responsive Breakpoints

| Device  | Breakpoint   | Layout            |
| ------- | ------------ | ----------------- |
| Mobile  | < 640px      | Vertical stack    |
| Tablet  | 640px-1023px | Hybrid layout     |
| Desktop | 1024px+      | Horizontal layout |

---

## 🤝 مشارکت در پروژه

1. Fork کردن پروژه
2. ایجاد branch جدید (`git checkout -b feature/amazing-feature`)
3. Commit تغییرات (`git commit -m 'Add amazing feature'`)
4. Push به branch (`git push origin feature/amazing-feature`)
5. ایجاد Pull Request

---


**⭐ اگر این پروژه رو دوست داشتید، حتما star بدید!**

```
````

![Mobile](public/Images/ScreenShots/Mobile.jpeg)
![Mobile2](public/Images/ScreenShots/Dark-Mobile.jpeg)

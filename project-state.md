# 📋 Project State — MoinWP Portfolio Website

> **این فایل حافظه بلندمدت پروژه است. هر بار قبل از ادامه کار، این فایل را بخوانید تا ساختار، کلاس‌ها و پیشرفت پروژه را به‌خاطر بسپارید و از همان‌جا ادامه دهید.**

---

## 🎯 اطلاعات کلی پروژه

| مورد | مقدار |
|------|-------|
| **نام پروژه** | MoinWP Portfolio Website |
| **صاحب پروژه** | امیرحسین معینی (Amirhossein Moeini) |
| **موضوع** | طراحی وب‌سایت‌های کدنویسی، وردپرسی، المنتوری و سئو |
| **تکنولوژی** | HTML, CSS, Vanilla JavaScript, Cloudflare (Pages, Workers, D1, KV, Email Routing) |
| **زبان‌ها** | فارسی (FA) + انگلیسی (EN) — دو زبانه کامل |
| **رابط** | RTL (فارسی) / LTR (انگلیسی) |
| **پلتفرم میزبان** | Cloudflare Pages |
| **آخرین آپدیت** | فاز ۲ — تکمیل صفحات داخلی (نمونه‌کار/کتابخانه/آموزش) |

---

## 📁 ساختار پوشه‌ها (Folder Structure)

```
F:\WEB\
├── index.html                 ✅ صفحه اصلی
├── project-state.md           ✅ این فایل (حافظه پروژه)
├── css\
│   ├── style.css              ✅ استایل اصلی (متغیرها، کامپوننت‌ها، ریسپانسیو)
│   └── pages.css              ✅ استایل صفحات داخلی (درباره/تماس/نمونه‌کار/کتابخانه/آموزش/احراز هویت)
├── js\
│   ├── i18n.js                ✅ سیستم دو زبانه + آبجکت ترجمه‌ها (FA/EN)
│   ├── dark-mode.js           ✅ مدیریت تم تاریک/روشن
│   ├── navigation.js          ✅ هدر، منوی موبایل، اسکرول، بک‌به‌بالا
│   ├── animations.js          ✅ انیمیشن‌های reveal و شمارنده‌ها
│   ├── forms.js               ✅ اعتبارسنجی فرم تماس (Validation + Honeypot)
│   ├── portfolio.js           ✅ گرید نمونه‌کار + فیلتر + ویو/لایک واقعی
│   ├── library.js             ✅ کتابخانه آیکون (SVG/PNG) + کپی + دانلود
│   ├── education.js           ✅ گرید آموزش + فیلتر دسته‌بندی
│   └── app.js                 ✅ کنترلر اصلی (راه‌اندازی همه ماژول‌ها)
├── assets\
│   ├── img\                   ⏳ تصاویر پروژه‌ها و نمونه‌کارها
│   ├── icons\
│   │   └── favicon.svg        ✅ آیکون سایت (لوگوی M)
│   └── fonts\                 ⏳ فونت‌ها (فعلاً از CDN استفاده می‌شود)
└── pages\
    ├── portfolio\             ✅ وردپرس/المنتور/کدنویسی/پایتون/لوگو + صفحه کلی
    │   ├── index.html         ✅ صفحه کلی با فیلتر دسته‌بندی
    │   ├── wordpress.html     ✅ زیرصفحه (data-cat="wordpress")
    │   ├── elementor.html     ✅ زیرصفحه (data-cat="elementor")
    │   ├── coding.html        ✅ زیرصفحه (data-cat="coding")
    │   ├── python.html        ✅ زیرصفحه (data-cat="python")
    │   └── logo.html          ✅ زیرصفحه (data-cat="logo")
    ├── library\               ✅ SVG/PNG + صفحه کلی
    │   ├── index.html         ✅ صفحه کلی با تب SVG/PNG + جستجو
    │   ├── svg.html           ✅ زیرصفحه آیکون‌های SVG (data-tab="svg")
    │   └── png.html           ✅ زیرصفحه آیکون‌های PNG (data-tab="png")
    ├── education\             ✅ آموزش رایگان + صفحه کلی
    │   ├── index.html         ✅ صفحه کلی با فیلتر دسته‌بندی
    │   └── free.html          ✅ زیرصفحه آموزش رایگان (data-edu="free")
    ├── about\                 ✅ درباره ما + تماس با ما
    │   ├── index.html         ✅ صفحه درباره ما (معرفی، مهارت‌ها، تایم‌لاین، CTA)
    │   └── contact.html       ✅ صفحه تماس با ما (فرم سفارش + اطلاعات تماس)
    └── auth\                  🔄 ورود/ثبت‌نام/داشبورد/ادمین (در حال ساخت)
        ├── login.html         ⏳
        ├── register.html      ⏳
        ├── dashboard.html     ⏳
        └── admin.html         ⏳
```

---

## 🎨 سیستم رنگ‌بندی (CSS Variables)

### Light Mode (حالت روشن — پیش‌فرض)
- `--bg-primary: #FFF5E4` (پس‌زمینه اصلی)
- `--bg-secondary: #FFE3E1` (پس‌زمینه ثانویه)
- `--bg-box-hover: #FFD1D1` (باکس‌ها/هاور)
- `--text-accent: #FF9494` (متن/اکسنت)
- `--bg-sections: #F7F7F7` (پس‌زمینه بخش‌ها)

### Dark Mode (حالت تاریک)
- `--bg-primary: #393E46`
- `--bg-secondary: #6D9886`
- `--bg-box-hover: #4a5057`
- `--text-accent: #F2E7D5`
- `--bg-sections: #2d3239`

**نکته:** تم با `data-theme="dark"` روی `<html>` سوییچ می‌شود و در `localStorage` کلید `moinwp-theme` ذخیره می‌گردد.

---

## 🌐 سیستم دو زبانه (i18n)

- **فایل اصلی:** `js/i18n.js`
- **کلاس:** `I18nManager`
- **نمونه (Singleton):** `i18n`
- **روش کار:** المان‌ها ویژگی `data-i18n="key"` دارند؛ با سوییچ زبان، متن‌ها بدون رفرش جایگزین می‌شوند.
- **کلید localStorage:** `moinwp-lang` (مقدار: `fa` یا `en`)
- **سوییچ RTL/LTR:** صفت `dir` روی `<html>` و `<body>` ست می‌شود.
- **فونت‌ها:** `Vazirmatn` برای فارسی، `Inter` برای انگلیسی (از CDN).

**دکمه سوییچر زبان:** `id="langSwitcher"` در هدر با کلاس‌های:
- `.lang-switcher__current` (زبان فعلی)
- `.lang-switcher__alt` (زبان مقابل)

---

## 🏗️ کلاس‌ها و ID های کلیدی (Naming Convention)

### HTML Structure
| المان | کلاس/ID | توضیح |
|-------|---------|-------|
| هدر | `#siteHeader` `.header` | ناوبری ثابت بالای صفحه |
| لوگو | `.logo` `.logo__mark` `.logo__text` | برند سایت |
| ناوبری | `#mainNav` `.nav` `.nav__list` `.nav__item` `.nav__link` | منوی اصلی |
| دراپ‌داون | `.nav__item--has-dropdown` `.dropdown` | زیرمنوها |
| هیرو | `#hero` `.hero` `.hero__inner` `.hero__content` `.hero__visual` | بخش معرفی |
| بخش‌ها | `.section` `.section--alt` `.section__head` `.section__title` `.section__subtitle` | ساختار بخش‌ها |
| کارت سرویس | `.service-card` `.service-card__icon` `.service-card__title` | خدمات |
| آمار | `.stats` `.stat` `.stat__num` `[data-count]` | شمارنده‌ها |
| کارت پروژه | `.project-card` `.project-card__img` `.project-card__body` | نمونه‌کارها |
| فوتر | `.footer` `.footer__inner` `.footer__col` `.footer__bottom` | پاورقی |

### دکمه‌ها (BEM)
- `.btn` `.btn--primary` `.btn--ghost` `.btn--sm` `.btn--lg`
- `.icon-btn` (دکمه‌های آیکونی: تم، زبان)

### ابزارها
- `#preloader` `.preloader` (صفحه بارگذاری)
- `#scrollProgress` `.scroll-progress` (نوار پیشرفت اسکرول)
- `#backToTop` `.back-to-top` (دکمه بازگشت به بالا)
- `#menuToggle` `.menu-toggle` (همبرگر منوی موبایل)
- `[data-reveal]` `[data-reveal-delay]` (انیمیشن‌های ظاهر شدن)

### صفحات داخلی (فاز ۲)
| المان | کلاس/ID | توضیح |
|-------|---------|-------|
| هدر صفحه | `.page-header` `.page-header__title` `.breadcrumb` | بنر بالای صفحات داخلی |
| درباره ما | `.about-intro__avatar` `.skills__group` `.skill__bar` `.skill__fill` `.timeline` | صفحه درباره |
| تماس با ما | `.contact-info` `.contact-form` `.form-control` `.form-feedback` `.filter-btn` | فرم سفارش |
| نمونه‌کار | `#portfolioGrid` `.portfolio-filter` `.project-card__like` | گرید + فیلتر + لایک |
| کتابخانه | `#libraryGrid` `.library-tabs` `.library-card` `.library-search` | آیکون + کپی/دانلود |
| آموزش | `#eduGrid` `.edu-grid` `.edu-card` | کارت آموزش |
| احراز هویت | `.auth-card` `.otp-inputs` `.auth-tab` `.dash-stat` `.dash-panel` | ورود/OTP/داشبورد |

---

## 📝 اطلاعات تماس و محتوای «درباره ما»

| مورد | مقدار |
|------|-------|
| **نام** | امیرحسین معینی (Amirhossein Moeini) |
| **سن** | ۲۷ سال |
| **ساکن** | تهران |
| **تلفن** | 09103209906 |
| **ایمیل** | amiir.moeini.30@gmail.com |
| **تحصیلات** | کارشناسی مهندسی معماری — دانشگاه آزاد اسلامی یادگار امام خمینی (ره) شهر ری — معدل: ۱۷ — ۱۳۹۵ تا ۱۴۰۲ |

**شبکه‌های اجتماعی:**
- تلگرام: https://t.me/moinwp_ir
- گیت‌هاب: https://github.com/moinwp-ir
- اینستاگرام: https://www.instagram.com/moinwp.ir
- یوتوب: (لینک بعداً وارد می‌شود)

**مهارت‌های نرم‌افزاری:** WordPress (متوسط)، AutoCAD (متوسط)، Revit (مقدماتی)، Figma (مقدماتی)، Photoshop (مقدماتی)، Office (متوسط)

---

## ✅ چک‌لیست پیشرفت پروژه

### فاز ۱ — پایه و صفحه اصلی (تکمیل شده ✅)
- [x] ساختار پوشه‌های پروژه
- [x] فایل `js/i18n.js` — سیستم دو زبانه (FA/EN) با ۱۲۰+ کلید ترجمه
- [x] فایل `index.html` — صفحه اصلی کامل (هدر، هیرو، خدمات، آمار، نمونه‌کار، درباره، CTA، فوتر)
- [x] فایل `css/style.css` — استایل کامل (متغیرها، کامپوننت‌ها، RTL/LTR، ریسپانسیو، انیمیشن)
- [x] فایل `js/dark-mode.js` — مدیریت تم
- [x] فایل `js/navigation.js` — هدر و منوی موبایل
- [x] فایل `js/animations.js` — انیمیشن‌های اسکرول
- [x] فایل `js/app.js` — کنترلر اصلی

### فاز ۲ — صفحات داخلی (تکمیل شده ✅)
- [x] صفحه کلی نمونه‌کارها (`pages/portfolio/index.html`) — با فیلتر دسته‌بندی
- [x] صفحه زیرمنوهای نمونه‌کار (وردپرس/المنتور/کدنویسی/پایتون/لوگو) — ۵ زیرصفحه
- [x] صفحه کلی کتابخانه (`pages/library/index.html`) — با تب SVG/PNG + جستجو زنده
- [x] زیرمنو کتابخانه (`svg.html`, `png.html`)
- [x] صفحه کلی آموزش (`pages/education/index.html`) — با فیلتر دسته‌بندی
- [x] زیرمنو آموزش رایگان (`free.html`)
- [x] صفحه درباره ما (با محتوای کامل) — `pages/about/index.html`
- [x] صفحه تماس با ما (با فرم سفارش) — `pages/about/contact.html`
- [x] آیکون favicon.svg
- [x] استایل صفحات داخلی `css/pages.css`
- [x] اعتبارسنجی فرم تماس `js/forms.js` (Validation + Honeypot anti-spam)
- [x] `js/portfolio.js` — گرید نمونه‌کار + فیلتر + سیستم ویو/لایک واقعی
- [x] `js/library.js` — کتابخانه آیکون (۱۵ آیکون SVG + ۶ PNG) + کپی/دانلود
- [x] `js/education.js` — گرید آموزش + فیلتر

### فاز ۳ — احراز هویت و پنل کاربری (در انتظار ⏳)
- [ ] صفحه ورود/ثبت‌نام با OTP
- [ ] داشبورد کاربری
- [ ] سیستم کامنت (فقط کاربران ثبت‌نام‌شده)
- [ ] سیستم لایک/دیسلایک/ویو واقعی

### فاز ۴ — پنل ادمین (در انتظار ⏳)
- [ ] ورود ادمین با OTP به تلگرام
- [ ] داشبورد ادمین
- [ ] CRUD کامل نمونه‌کارها و محتوا

### فاز ۵ — بک‌اند Cloudflare (در انتظار ⏳)
- [ ] راه‌اندازی Cloudflare Workers
- [ ] دیتابیس D1 (کاربران، پروژه‌ها، کامنت‌ها)
- [ ] KV (session، view tracking)
- [ ] Email Routing (تایید ایمیل، OTP)
- [ ] ربات تلگرام (OTP ادمین، فرم تماس)
- [ ] امنیت: CSP, Sanitization, Rate Limiting

### فاز ۶ — بهینه‌سازی و سئو (در انتظار ⏳)
- [ ] تست Lighthouse (هدف ۹۵-۱۰۰)
- [ ] Lazy Loading تصاویر
- [ ] Schema.org کامل
- [ ] Sitemap.xml و robots.txt
- [ ] Open Graph و Twitter Cards برای همه صفحات

---

## 🔧 نکات فنی و تصمیمات معماری

1. **بدون فریم‌ورک:** فقط HTML/CSS/Vanilla JS برای پرفورمنس بهینه.
2. **CSS Logical Properties:** استفاده از `margin-inline`, `padding-inline`, `inset-inline` برای پشتیبانی خودکار RTL/LTR.
3. **BEM Naming:** کلاس‌ها به روش Block__Element--Modifier نام‌گذاری شده‌اند.
4. **localStorage:** تم (`moinwp-theme`) و زبان (`moinwp-lang`) ذخیره می‌شوند.
5. **IntersectionObserver:** برای انیمیشن‌های reveal و شمارنده‌ها (پرفورمنس بالا).
6. **prefers-reduced-motion:** احترام به تنظیمات کاربر برای کاهش انیمیشن.
7. **فونت‌ها از CDN:** Vazirmatn (jsdelivr) و Inter (Google Fonts).

---

## 📌 گام بعدی پیشنهادی

**فاز ۳:** ساخت صفحات احراز هویت (ورود/ثبت‌نام با OTP ۷ رقمی، داشبورد کاربری، پنل ادمین) + فایل `js/auth.js`. استایل‌های مربوطه (`css/pages.css` بخش Auth) قبلاً اضافه شده است.

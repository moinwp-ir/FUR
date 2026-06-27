/**
 * ============================================================
 *  i18n.js — Internationalization Module (FA / EN)
 *  Project: MoinWP Portfolio Website
 * ============================================================
 *  Uses data-i18n attributes on HTML elements to swap text.
 *  No page reload required — instant language switch.
 * ============================================================
 */

const translations = {
  fa: {
    // --- Header / Navigation ---
    "nav.home": "صفحه اصلی",
    "nav.portfolio": "نمونه کارها",
    "nav.portfolio.wordpress": "وردپرس",
    "nav.portfolio.elementor": "المنتور",
    "nav.portfolio.coding": "کدنویسی",
    "nav.portfolio.python": "پایتون",
    "nav.portfolio.logo": "لوگو",
    "nav.library": "کتابخانه",
    "nav.library.svg": "آیکون SVG",
    "nav.library.png": "آیکون PNG",
    "nav.education": "آموزش",
    "nav.education.free": "آموزش رایگان",
    "nav.about": "درباره ما",
    "nav.about.contact": "تماس با ما",
    "nav.login": "ورود / ثبت‌نام",
    "nav.dashboard": "داشبورد",
    "nav.admin": "پنل ادمین",

    // --- Hero Section ---
    "hero.greeting": "سلام، من امیرحسین معینی هستم",
    "hero.title": "طراح وب، توسعه‌دهنده و معمار",
    "hero.subtitle": "طراحی وب‌سایت‌های حرفه‌ای با وردپرس، المنتور و کدنویسی",
    "hero.cta.portfolio": "مشاهده نمونه کارها",
    "hero.cta.contact": "تماس با من",

    // --- Services Section ---
    "services.heading": "خدمات من",
    "services.subtitle": "با بهره‌گیری از تکنولوژی‌های مدرن، پروژه‌های شما را به واقعیت تبدیل می‌کنم",
    "services.card1.title": "طراحی وب وردپرس",
    "services.card1.desc": "طراحی وب‌سایت‌های حرفه‌ای وردپرسی با قابلیت سفارشی‌سازی کامل",
    "services.card2.title": "المنتور",
    "services.card2.desc": "طراحی صفحات خلاقانه با المنتور پرو و ابزارک‌های سفارشی",
    "services.card3.title": "کدنویسی",
    "services.card3.desc": "توسعه وب با HTML, CSS, JavaScript و پایتون",
    "services.card4.title": "سئو",
    "services.card4.desc": "بهینه‌سازی موتور جستجو برای رتبه‌بندی بهتر در گوگل",

    // --- Portfolio Section ---
    "portfolio.heading": "نمونه کارها",
    "portfolio.subtitle": "مجموعه‌ای از بهترین پروژه‌های انجام‌شده",
    "portfolio.viewAll": "مشاهده همه",
    "portfolio.filter.all": "همه",
    "portfolio.filter.wordpress": "وردپرس",
    "portfolio.filter.elementor": "المنتور",
    "portfolio.filter.coding": "کدنویسی",
    "portfolio.filter.python": "پایتون",
    "portfolio.filter.logo": "لوگو",
    "portfolio.views": "بازدید",
    "portfolio.likes": "لایک",
    "portfolio.comments": "نظر",

    // --- Stats Section ---
    "stats.projects": "پروژه",
    "stats.clients": "مشتری",
    "stats.years": "سال تجربه",
    "stats.satisfaction": "رضایت",

    // --- About Preview ---
    "about.heading": "درباره من",
    "about.subtitle": "آشنایی با من و مسیر حرفه‌ای‌ام",
    "about.text": "من امیرحسین معینی، ۲۷ ساله، ساکن تهران هستم. دانش‌آموخته مقطع کارشناسی مهندسی معماری از دانشگاه آزاد اسلامی یادگار امام خمینی (ره) شهر ری هستم. به طراحی وب، المنتور، کدنویسی و هوش مصنوعی علاقه‌مندم.",
    "about.cta": "بیشتر بدانید",

    // --- Library Section ---
    "library.heading": "کتابخانه",
    "library.subtitle": "مجموعه‌ای از آیکون‌ها و منابع کاربردی",
    "library.cta": "ورود به کتابخانه",
    "library.copy": "کپی کد",
    "library.copied": "کپی شد!",
    "library.download": "دانلود",

    // --- Education Section ---
    "education.heading": "آموزش",
    "education.subtitle": "آموزش‌های رایگان در حوزه وب و طراحی",
    "education.cta": "مشاهده آموزش‌ها",

    // --- CTA Section ---
    "cta.heading": "آماده شروع پروژه جدید هستید؟",
    "cta.subtitle": "همین حالا با من تماس بگیرید تا پروژه شما را شروع کنیم",
    "cta.button": "ارسال سفارش",

    // --- Footer ---
    "footer.about.title": "درباره مون‌وی‌پی",
    "footer.about.text": "پلتفرم طراحی و توسعه وب حرفه‌ای با رویکرد مینیمال و کاربرپسند.",
    "footer.links.title": "دسترسی سریع",
    "footer.contact.title": "ارتباط با ما",
    "footer.contact.phone": "تلفن",
    "footer.contact.email": "ایمیل",
    "footer.social.title": "شبکه‌های اجتماعی",
    "footer.copyright": "تمامی حقوق محفوظ است.",
    "footer.creator": "طراحی و توسعه توسط امیرحسین معینی",

    // --- Contact Form ---
    "contact.heading": "تماس با ما",
    "contact.name": "نام و نام خانوادگی",
    "contact.email": "ایمیل",
    "contact.subject": "موضوع",
    "contact.message": "پیام شما",
    "contact.send": "ارسال پیام",
    "contact.sent": "پیام شما با موفقیت ارسال شد!",
    "contact.error": "خطا در ارسال پیام. لطفاً دوباره تلاش کنید.",

    // --- Auth ---
    "auth.login": "ورود",
    "auth.register": "ثبت‌نام",
    "auth.email": "ایمیل",
    "auth.password": "رمز عبور",
    "auth.otp": "کد تایید ۷ رقمی",
    "auth.sendOtp": "ارسال کد تایید",
    "auth.verify": "تایید",
    "auth.resend": "ارسال مجدد",
    "auth.noAccount": "حساب کاربری ندارید؟",
    "auth.hasAccount": "قبلاً ثبت‌نام کرده‌اید؟",

    // --- Comments ---
    "comments.heading": "نظرات",
    "comments.placeholder": "نظر خود را بنویسید...",
    "comments.submit": "ارسال نظر",
    "comments.loginRequired": "برای ثبت نظر ابتدا وارد شوید.",
    "comments.like": "لایک",
    "comments.dislike": "دیسلایک",

    // --- Common ---
    "common.loading": "در حال بارگذاری...",
    "common.error": "خطایی رخ داد",
    "common.back": "بازگشت",
    "common.search": "جستجو...",
    "common.close": "باز",
    "common.menu": "منو",

    // --- About Page Full ---
    "aboutPage.name": "امیرحسین معینی",
    "aboutPage.age": "۲۷ سال",
    "aboutPage.location": "تهران",
    "aboutPage.education": "تحصیلات",
    "aboutPage.educationDetail": "کارشناسی مهندسی معماری — دانشگاه آزاد اسلامی یادگار امام خمینی (ره) شهر ری — معدل: ۱۷ — ۱۳۹۵ تا ۱۴۰۲",
    "aboutPage.skills": "مهارت‌ها",
    "aboutPage.skill.web": "طراحی وب وردپرس",
    "aboutPage.skill.elementor": "المنتور",
    "aboutPage.skill.htmlcss": "HTML & CSS",
    "aboutPage.skill.ui": "طراحی UI (Figma)",
    "aboutPage.skill.ai": "هوش مصنوعی",
    "aboutPage.skill.architecture": "طراحی معماری",
    "aboutPage.skill.software": "مهارت‌های نرم‌افزاری",
    "aboutPage.sw.wordpress": "WordPress (متوسط)",
    "aboutPage.sw.autocad": "AutoCAD (متوسط)",
    "aboutPage.sw.revit": "Revit (مقدماتی)",
    "aboutPage.sw.figma": "Figma (مقدماتی)",
    "aboutPage.sw.photoshop": "Photoshop (مقدماتی)",
    "aboutPage.sw.office": "Office (متوسط)",
    "aboutPage.extra": "مهارت‌های تکمیلی",
    "aboutPage.ex1": "پیاده‌سازی وبسایت با وردپرس و المنتور",
    "aboutPage.ex2": "سفارشی‌سازی با HTML/CSS",
    "aboutPage.ex3": "طراحی واکنش‌گرا",
    "aboutPage.ex4": "استفاده از AI در طراحی",
    "aboutPage.ex5": "طراحی فاز ۱ و ۲ معماری",
    "aboutPage.ex6": "مدل‌سازی سه‌بعدی و رندر",
    "aboutPage.ex7": "پرامپت‌نویسی",

    // --- About Page (New) ---
    "aboutPage.hero.title": "درباره من",
    "aboutPage.hero.subtitle": "آشنایی با من، تخصص‌ها و مسیر حرفه‌ای‌ام",
    "aboutPage.intro.role": "طراح وب، توسعه‌دهنده و معمار",
    "aboutPage.intro.text": "من امیرحسین معینی هستم؛ ۲۷ ساله و ساکن تهران. علاقه‌مند به ترکیب خلاقیت طراحی با منطق کدنویسی برای خلق تجربه‌های وب حرفه‌ای و کاربرپسند. در حوزه‌های طراحی وب با وردپرس و المنتور، کدنویسی، طراحی UI، هوش مصنوعی و همچنین طراحی معماری فعالیت می‌کنم.",
    "aboutPage.cards.age": "سن",
    "aboutPage.cards.location": "محل سکونت",
    "aboutPage.cards.degree": "مدرک تحصیلی",
    "aboutPage.skills.title": "مهارت‌ها و تخصص‌ها",
    "aboutPage.skills.subtitle": "ترکیبی از مهارت‌های فنی و خلاقانه برای ارائه بهترین نتایج",
    "aboutPage.skills.specialized": "حوزه‌های تخصصی",
    "aboutPage.skills.software": "مهارت‌های نرم‌افزاری",
    "aboutPage.skills.extra": "مهارت‌های تکمیلی",
    "aboutPage.skills.level.advanced": "پیشرفته",
    "aboutPage.skills.level.intermediate": "متوسط",
    "aboutPage.skills.level.beginner": "مقدماتی",
    "aboutPage.timeline.title": "تحصیلات و مسیر آکادمیک",
    "aboutPage.timeline.subtitle": "پیشینه تحصیلی من در رشته معماری",
    "aboutPage.timeline.date": "۱۳۹۵ — ۱۴۰۲",
    "aboutPage.cta.title": "آماده همکاری هستم",
    "aboutPage.cta.subtitle": "اگر پروژه‌ای در ذهن دارید، بیایید آن را به واقعیت تبدیل کنیم",
    "aboutPage.cta.btn": "شروع همکاری",

    // --- Contact Page (New) ---
    "contactPage.hero.title": "تماس با ما",
    "contactPage.hero.subtitle": "برای سفارش پروژه یا پرسش سوال با ما در ارتباط باشید",
    "contactPage.info.title": "اطلاعات تماس",
    "contactPage.info.text": "از طریق راه‌های ارتباطی زیر می‌توانید با من در تماس باشید. معمولاً ظرف کمتر از ۲۴ ساعت پاسخ می‌دهم.",
    "contactPage.info.phone": "تلفن",
    "contactPage.info.email": "ایمیل",
    "contactPage.info.location": "محل سکونت",
    "contactPage.info.social": "شبکه‌های اجتماعی",
    "contactPage.form.title": "فرم سفارش و تماس",
    "contactPage.form.text": "فرم زیر را پر کنید تا در اسرع وقت با شما تماس بگیریم",
    "contactPage.form.fullname": "نام و نام خانوادگی",
    "contactPage.form.fullname.ph": "نام کامل خود را وارد کنید",
    "contactPage.form.email": "ایمیل",
    "contactPage.form.email.ph": "example@email.com",
    "contactPage.form.phone": "شماره تماس",
    "contactPage.form.phone.ph": "09xxxxxxxxx",
    "contactPage.form.service": "نوع خدمت",
    "contactPage.form.service.wordpress": "طراحی وردپرس",
    "contactPage.form.service.elementor": "طراحی المنتور",
    "contactPage.form.service.coding": "کدنویسی اختصاصی",
    "contactPage.form.service.seo": "سئو و بهینه‌سازی",
    "contactPage.form.service.logo": "طراحی لوگو",
    "contactPage.form.service.other": "سایر",
    "contactPage.form.budget": "بودجه (تومان)",
    "contactPage.form.budget.ph": "بودجه تقریبی پروژه",
    "contactPage.form.message": "توضیحات پروژه",
    "contactPage.form.message.ph": "پروژه خود را به طور کامل توضیح دهید...",
    "contactPage.form.submit": "ارسال سفارش",
    "contactPage.form.sending": "در حال ارسال...",
    "contactPage.form.success": "سفارش شما با موفقیت ثبت شد! به زودی با شما تماس می‌گیریم.",
    "contactPage.form.error": "خطایی رخ داد. لطفاً مجدداً تلاش کنید یا مستقیماً از طریق تلگرام در تماس باشید.",
    "contactPage.form.err.name": "لطفاً نام خود را وارد کنید",
    "contactPage.form.err.email": "لطفاً یک ایمیل معتبر وارد کنید",
    "contactPage.form.err.message": "لطفاً توضیحات پروژه را وارد کنید",
    "contactPage.form.err.phone": "لطفاً یک شماره تماس معتبر وارد کنید",
    "contactPage.telegram.cta": "گفتگوی سریع در تلگرام",

    // --- Portfolio Page (New) ---
    "portfolioPage.hero.title": "نمونه کارها",
    "portfolioPage.hero.subtitle": "مجموعه‌ای از پروژه‌های انجام‌شده در حوزه‌های مختلف طراحی و توسعه وب",
    "portfolioPage.empty.title": "به‌زودی...",
    "portfolioPage.empty.text": "نمونه‌کارهای این دسته به‌زودی اضافه خواهند شد. فعلاً می‌توانید دسته‌های دیگر را مشاهده کنید.",

    // --- Library Page (New) ---
    "libraryPage.hero.title": "کتابخانه",
    "libraryPage.hero.subtitle": "مجموعه‌ای از آیکون‌ها و منابع کاربردی برای پروژه‌های شما",
    "libraryPage.empty.title": "به‌زودی...",
    "libraryPage.empty.text": "آیکون‌های این بخش به‌زودی اضافه خواهند شد.",

    // --- Education Page (New) ---
    "educationPage.hero.title": "آموزش",
    "educationPage.hero.subtitle": "آموزش‌های رایگان در حوزه طراحی وب، کدنویسی و سئو",
    "educationPage.empty.title": "به‌زودی...",
    "educationPage.empty.text": "آموزش‌های جدید به‌زودی در این بخش منتشر خواهند شد.",

    // --- Meta ---
    "meta.description": "پلتفرم طراحی و توسعه وب حرفه‌ای — وردپرس، المنتور، کدنویسی و سئو توسط امیرحسین معینی",
    "meta.keywords": "طراحی وب, وردپرس, المنتور, سئو, کدنویسی, امیرحسین معینی, moinwp"
  },

  en: {
    // --- Header / Navigation ---
    "nav.home": "Home",
    "nav.portfolio": "Portfolio",
    "nav.portfolio.wordpress": "WordPress",
    "nav.portfolio.elementor": "Elementor",
    "nav.portfolio.coding": "Coding",
    "nav.portfolio.python": "Python",
    "nav.portfolio.logo": "Logo",
    "nav.library": "Library",
    "nav.library.svg": "SVG Icons",
    "nav.library.png": "PNG Icons",
    "nav.education": "Education",
    "nav.education.free": "Free Tutorials",
    "nav.about": "About",
    "nav.about.contact": "Contact",
    "nav.login": "Login / Register",
    "nav.dashboard": "Dashboard",
    "nav.admin": "Admin Panel",

    // --- Hero Section ---
    "hero.greeting": "Hello, I'm Amirhossein Moeini",
    "hero.title": "Web Designer, Developer & Architect",
    "hero.subtitle": "Building professional websites with WordPress, Elementor & Custom Code",
    "hero.cta.portfolio": "View Portfolio",
    "hero.cta.contact": "Contact Me",

    // --- Services Section ---
    "services.heading": "My Services",
    "services.subtitle": "Turning your ideas into reality using modern technologies",
    "services.card1.title": "WordPress Web Design",
    "services.card1.desc": "Professional WordPress websites with full customization capabilities",
    "services.card2.title": "Elementor",
    "services.card2.desc": "Creative page designs with Elementor Pro and custom widgets",
    "services.card3.title": "Web Development",
    "services.card3.desc": "Web development with HTML, CSS, JavaScript & Python",
    "services.card4.title": "SEO",
    "services.card4.desc": "Search engine optimization for better Google rankings",

    // --- Portfolio Section ---
    "portfolio.heading": "Portfolio",
    "portfolio.subtitle": "A collection of my best completed projects",
    "portfolio.viewAll": "View All",
    "portfolio.filter.all": "All",
    "portfolio.filter.wordpress": "WordPress",
    "portfolio.filter.elementor": "Elementor",
    "portfolio.filter.coding": "Coding",
    "portfolio.filter.python": "Python",
    "portfolio.filter.logo": "Logo",
    "portfolio.views": "Views",
    "portfolio.likes": "Likes",
    "portfolio.comments": "Comments",

    // --- Stats Section ---
    "stats.projects": "Projects",
    "stats.clients": "Clients",
    "stats.years": "Years Experience",
    "stats.satisfaction": "Satisfaction",

    // --- About Preview ---
    "about.heading": "About Me",
    "about.subtitle": "Get to know me and my professional journey",
    "about.text": "I'm Amirhossein Moeini, 27 years old, based in Tehran. I hold a Bachelor's degree in Architecture from Islamic Azad University, Yadegar-e Imam Khomeini (RA) campus in Shahr-e Rey. I'm passionate about web design, Elementor, coding, and artificial intelligence.",
    "about.cta": "Learn More",

    // --- Library Section ---
    "library.heading": "Library",
    "library.subtitle": "A collection of icons and useful resources",
    "library.cta": "Enter Library",
    "library.copy": "Copy Code",
    "library.copied": "Copied!",
    "library.download": "Download",

    // --- Education Section ---
    "education.heading": "Education",
    "education.subtitle": "Free tutorials on web development and design",
    "education.cta": "View Tutorials",

    // --- CTA Section ---
    "cta.heading": "Ready to Start a New Project?",
    "cta.subtitle": "Get in touch right now and let's start your project",
    "cta.button": "Send Order",

    // --- Footer ---
    "footer.about.title": "About MoinWP",
    "footer.about.text": "Professional web design and development platform with a minimal and user-friendly approach.",
    "footer.links.title": "Quick Access",
    "footer.contact.title": "Contact Us",
    "footer.contact.phone": "Phone",
    "footer.contact.email": "Email",
    "footer.social.title": "Social Media",
    "footer.copyright": "All rights reserved.",
    "footer.creator": "Designed & Developed by Amirhossein Moeini",

    // --- Contact Form ---
    "contact.heading": "Contact Us",
    "contact.name": "Full Name",
    "contact.email": "Email",
    "contact.subject": "Subject",
    "contact.message": "Your Message",
    "contact.send": "Send Message",
    "contact.sent": "Your message was sent successfully!",
    "contact.error": "Error sending message. Please try again.",

    // --- Auth ---
    "auth.login": "Login",
    "auth.register": "Register",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.otp": "7-digit verification code",
    "auth.sendOtp": "Send Verification Code",
    "auth.verify": "Verify",
    "auth.resend": "Resend",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",

    // --- Comments ---
    "comments.heading": "Comments",
    "comments.placeholder": "Write your comment...",
    "comments.submit": "Submit Comment",
    "comments.loginRequired": "Please login to comment.",
    "comments.like": "Like",
    "comments.dislike": "Dislike",

    // --- Common ---
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.back": "Back",
    "common.search": "Search...",
    "common.close": "Close",
    "common.menu": "Menu",

    // --- About Page Full ---
    "aboutPage.name": "Amirhossein Moeini",
    "aboutPage.age": "27 years old",
    "aboutPage.location": "Tehran",
    "aboutPage.education": "Education",
    "aboutPage.educationDetail": "Bachelor of Architecture — Islamic Azad University, Yadegar-e Imam Khomeini (RA), Shahr-e Rey — GPA: 17 — 2016 to 2023",
    "aboutPage.skills": "Skills",
    "aboutPage.skill.web": "WordPress Web Design",
    "aboutPage.skill.elementor": "Elementor",
    "aboutPage.skill.htmlcss": "HTML & CSS",
    "aboutPage.skill.ui": "UI Design (Figma)",
    "aboutPage.skill.ai": "Artificial Intelligence",
    "aboutPage.skill.architecture": "Architectural Design",
    "aboutPage.skill.software": "Software Skills",
    "aboutPage.sw.wordpress": "WordPress (Intermediate)",
    "aboutPage.sw.autocad": "AutoCAD (Intermediate)",
    "aboutPage.sw.revit": "Revit (Beginner)",
    "aboutPage.sw.figma": "Figma (Beginner)",
    "aboutPage.sw.photoshop": "Photoshop (Beginner)",
    "aboutPage.sw.office": "Office (Intermediate)",
    "aboutPage.extra": "Additional Skills",
    "aboutPage.ex1": "Website implementation with WordPress & Elementor",
    "aboutPage.ex2": "Customization with HTML/CSS",
    "aboutPage.ex3": "Responsive design",
    "aboutPage.ex4": "Using AI in design",
    "aboutPage.ex5": "Phase 1 & 2 architectural design",
    "aboutPage.ex6": "3D modeling and rendering",
    "aboutPage.ex7": "Prompt engineering",

    // --- About Page (New) ---
    "aboutPage.hero.title": "About Me",
    "aboutPage.hero.subtitle": "Get to know me, my expertise and professional journey",
    "aboutPage.intro.role": "Web Designer, Developer & Architect",
    "aboutPage.intro.text": "I'm Amirhossein Moeini, 27 years old, based in Tehran. I'm passionate about combining design creativity with coding logic to craft professional and user-friendly web experiences. I work in WordPress & Elementor web design, coding, UI design, artificial intelligence, and architectural design.",
    "aboutPage.cards.age": "Age",
    "aboutPage.cards.location": "Location",
    "aboutPage.cards.degree": "Degree",
    "aboutPage.skills.title": "Skills & Expertise",
    "aboutPage.skills.subtitle": "A blend of technical and creative skills to deliver the best results",
    "aboutPage.skills.specialized": "Specialized Fields",
    "aboutPage.skills.software": "Software Skills",
    "aboutPage.skills.extra": "Additional Skills",
    "aboutPage.skills.level.advanced": "Advanced",
    "aboutPage.skills.level.intermediate": "Intermediate",
    "aboutPage.skills.level.beginner": "Beginner",
    "aboutPage.timeline.title": "Education & Academic Path",
    "aboutPage.timeline.subtitle": "My academic background in architecture",
    "aboutPage.timeline.date": "2016 — 2023",
    "aboutPage.cta.title": "Ready to Collaborate",
    "aboutPage.cta.subtitle": "If you have a project in mind, let's bring it to reality",
    "aboutPage.cta.btn": "Start a Collaboration",

    // --- Contact Page (New) ---
    "contactPage.hero.title": "Contact Us",
    "contactPage.hero.subtitle": "Get in touch to order a project or ask a question",
    "contactPage.info.title": "Contact Information",
    "contactPage.info.text": "You can reach me through the following channels. I usually respond within 24 hours.",
    "contactPage.info.phone": "Phone",
    "contactPage.info.email": "Email",
    "contactPage.info.location": "Location",
    "contactPage.info.social": "Social Media",
    "contactPage.form.title": "Order & Contact Form",
    "contactPage.form.text": "Fill out the form below and we'll get back to you as soon as possible",
    "contactPage.form.fullname": "Full Name",
    "contactPage.form.fullname.ph": "Enter your full name",
    "contactPage.form.email": "Email",
    "contactPage.form.email.ph": "example@email.com",
    "contactPage.form.phone": "Phone Number",
    "contactPage.form.phone.ph": "+98 9xx xxx xxxx",
    "contactPage.form.service": "Service Type",
    "contactPage.form.service.wordpress": "WordPress Design",
    "contactPage.form.service.elementor": "Elementor Design",
    "contactPage.form.service.coding": "Custom Coding",
    "contactPage.form.service.seo": "SEO & Optimization",
    "contactPage.form.service.logo": "Logo Design",
    "contactPage.form.service.other": "Other",
    "contactPage.form.budget": "Budget (USD)",
    "contactPage.form.budget.ph": "Approximate project budget",
    "contactPage.form.message": "Project Details",
    "contactPage.form.message.ph": "Describe your project in detail...",
    "contactPage.form.submit": "Send Order",
    "contactPage.form.sending": "Sending...",
    "contactPage.form.success": "Your order was submitted successfully! We'll contact you soon.",
    "contactPage.form.error": "An error occurred. Please try again or contact directly via Telegram.",
    "contactPage.form.err.name": "Please enter your name",
    "contactPage.form.err.email": "Please enter a valid email",
    "contactPage.form.err.message": "Please enter project details",
    "contactPage.form.err.phone": "Please enter a valid phone number",
    "contactPage.telegram.cta": "Quick chat on Telegram",

    // --- Portfolio Page (New) ---
    "portfolioPage.hero.title": "Portfolio",
    "portfolioPage.hero.subtitle": "A collection of completed projects across various web design and development fields",
    "portfolioPage.empty.title": "Coming Soon...",
    "portfolioPage.empty.text": "Projects in this category will be added soon. Meanwhile, you can explore other categories.",

    // --- Library Page (New) ---
    "libraryPage.hero.title": "Library",
    "libraryPage.hero.subtitle": "A collection of icons and useful resources for your projects",
    "libraryPage.empty.title": "Coming Soon...",
    "libraryPage.empty.text": "Icons for this section will be added soon.",

    // --- Education Page (New) ---
    "educationPage.hero.title": "Education",
    "educationPage.hero.subtitle": "Free tutorials on web design, coding and SEO",
    "educationPage.empty.title": "Coming Soon...",
    "educationPage.empty.text": "New tutorials will be published here soon.",

    // --- Meta ---
    "meta.description": "Professional web design and development platform — WordPress, Elementor, coding and SEO by Amirhossein Moeini",
    "meta.keywords": "Web design, WordPress, Elementor, SEO, Coding, Amirhossein Moeini, moinwp"
  }
};

/**
 * i18n Manager Class
 * Handles language switching, RTL/LTR toggle, and text updates.
 */
class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem('moinwp-lang') || 'fa';
    this.supportedFonts = {
      fa: "'Vazirmatn', 'IRANSans', Tahoma, Arial, sans-serif",
      en: "'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif"
    };
  }

  /**
   * Initialize i18n system
   */
  init() {
    this.applyDirection();
    this.updateTexts();
    this.updateFont();
    this.updateLangAttribute();
    this.updateMetaTags();
  }

  /**
   * Switch language between FA and EN
   */
  switchLang() {
    this.currentLang = this.currentLang === 'fa' ? 'en' : 'fa';
    localStorage.setItem('moinwp-lang', this.currentLang);
    this.init();
    document.documentElement.setAttribute('lang', this.currentLang);
    // Notify other modules (portfolio, library...) to re-render
    document.dispatchEvent(new CustomEvent('moinwp:langchange', { detail: { lang: this.currentLang } }));
  }

  /**
   * Apply RTL/LTR direction to document
   */
  applyDirection() {
    const dir = this.currentLang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.body.setAttribute('dir', dir);
  }

  /**
   * Update all elements with data-i18n attribute
   * Also handles data-i18n-placeholder="true" for input/textarea placeholders
   */
  updateTexts() {
    // Text content updates
    document.querySelectorAll('[data-i18n]').forEach(el => {
      if (el.getAttribute('data-i18n-placeholder') === 'true') return; // skip, handled below
      const key = el.getAttribute('data-i18n');
      const translation = translations[this.currentLang][key];
      if (translation) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = translation;
          el.setAttribute('placeholder', translation);
        } else {
          el.textContent = translation;
        }
      }
    });
    // Placeholder-only updates
    document.querySelectorAll('[data-i18n-placeholder="true"]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translation = translations[this.currentLang][key];
      if (translation) {
        el.placeholder = translation;
        el.setAttribute('placeholder', translation);
      }
    });
  }

  /**
   * Update font family based on language
   */
  updateFont() {
    document.body.style.fontFamily = this.supportedFonts[this.currentLang];
  }

  /**
   * Update lang attribute on html element
   */
  updateLangAttribute() {
    document.documentElement.setAttribute('lang', this.currentLang);
  }

  /**
   * Update meta tags for SEO
   */
  updateMetaTags() {
    const descMeta = document.querySelector('meta[name="description"]');
    const keyMeta = document.querySelector('meta[name="keywords"]');
    if (descMeta) descMeta.content = translations[this.currentLang]['meta.description'];
    if (keyMeta) keyMeta.content = translations[this.currentLang]['meta.keywords'];
  }

  /**
   * Get a translation by key
   */
  t(key) {
    return translations[this.currentLang][key] || key;
  }
}

// Export singleton instance
const i18n = new I18nManager();

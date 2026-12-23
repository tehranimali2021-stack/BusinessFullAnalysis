# BusinessFullAnalysis
This module helps to automate financial accounting and using in the different situation, also adding more tools and dashboards etc to make it more simple and user-friendly modules which has great productivity and efficiency for almost all business to use it
# تحلیل‌گر هوشمند کسب‌وکار — نسخه GitHub Pages (V09)

## ساختار فایل‌ها
- `index.html` — صفحه عمومی (بدون بخش‌های مدیریتی)
- `admin.html` — پنل ادمین (به آن لینک داده نشده؛ آدرسش را فقط خودتان بدانید)
- `css/style.css` — ظاهر و اینفوگرافیک
- `js/app.js` — هسته برنامه · `js/mode.js` — حالت عمومی/ادمین و بارگذاری داده
- `js/forms.js` — فرم ورود اطلاعات ماهانه · `js/infographics.js` — داشبوردهای تصویری
- `js/github.js` — انتشار آنلاین با توکن + پیش‌نمایش زنده (فقط در admin.html)
- `data/data.json` — داده‌ای که سایت عمومی نمایش می‌دهد (با پنل ادمین به‌روز می‌شود)

## راه‌اندازی
1. در GitHub یک مخزن Public بسازید (مثلاً `business-app`).
2. **همه فایل‌ها و پوشه‌ها را با همین ساختار** در ریشه مخزن بگذارید (در کامپیوتر: Add file ← Upload files ← کشیدن محتوای پوشه، نه خود زیپ).
3. Settings ← Pages ← Deploy from a branch ← `main` ← `/ (root)` ← Save.
4. چند دقیقه بعد: `https://نام‌کاربری.github.io/business-app/` (عمومی) و `.../admin.html` (ادمین).

## ویرایش و انتشار آنلاین
1. توکن بسازید: Settings ← Developer settings ← Personal access tokens ← **Fine-grained tokens** ← فقط همین مخزن ← Contents: **Read and write**.
2. `admin.html` را باز کنید، داده‌ها را با فرم تب مدیریت وارد یا ویرایش کنید.
3. تب «انتشار آنلاین»: نام کاربری، مخزن و توکن را بدهید، پیش‌نمایش زنده را ببینید و «انتشار» را بزنید.

## نکات امنیتی
- هر چه در `data/data.json` منتشر شود برای همه قابل مشاهده است. فهرست گیرندگان و داده‌های دریافتی هرگز منتشر نمی‌شود و فقط در فایل محلی شما می‌ماند.
- `admin.html` رمز عبور ندارد؛ بدون توکن شما کسی نمی‌تواند چیزی را در مخزن تغییر دهد. توکن را به کسی ندهید و در صورت لو رفتن حذفش کنید.
- ساخت «نسخه اختصاصی» برای گیرندگان فقط روی آدرس اینترنتی (GitHub Pages) یا سرور محلی کار می‌کند.

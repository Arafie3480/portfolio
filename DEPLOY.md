# استقرار پورتفولیو

سایت استاتیک است و روی GitHub Pages با دامنه `devbyamir.com` منتشر می‌شود. منبع حقیقت، ریشه همین پروژه است:

- `index.html`
- `404.html`
- `styles.css`
- `script.js`
- `assets/`
- `robots.txt`
- `sitemap.xml`
- `CNAME`

پیش‌نمایش محلی در [PREVIEW.md](PREVIEW.md) آمده است.

## پیش از انتشار

1. صفحه را روی سرور محلی باز کنید، نه با `file://`.
2. سوییچ فارسی/انگلیسی، منوی موبایل و دیالوگ پرونده را بررسی کنید.
3. مطمئن شوید تنها لینک ارتباطی، پروفایل کارلنسر است.
4. نام پروژه می‌تواند دیده شود. دامنه کارفرما، راه تماس، و داده خام نمونه پژوهشی نباید داخل صفحه بیاید.

## انتشار

- برنچ `master` نسخه توسعه است.
- GitHub Pages از ریشه برنچ `main` منتشر می‌کند.

برای انتشار، تغییرات را در `master` ادغام کنید و سپس همان فایل‌ها را با یک commit تازه روی `main` بگذارید. تاریخچه دو برنچ جداست، پس از force push استفاده نکنید.

```bash
git fetch origin master main
git switch main
git pull --ff-only origin main
git restore --source=origin/master --staged --worktree -- .
git commit -m "Publish portfolio update"
git push origin main
```

پس از پایان build در GitHub Pages، `https://devbyamir.com` را با Hard Refresh بررسی کنید.

## دامنه

فایل `CNAME` باید مقدار `devbyamir.com` را نگه دارد.

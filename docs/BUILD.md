# البناء والنشر — ليلة القدر

كل الأوامر بتتنفّذ من جذر الريبو.

## ١) بناء محلي

```bash
python3 build/gen.py          # يولّد surah/N/index.html لكل سورة من index.html
```

`gen.py` بيقرأ `index.html` + `surahs-data.js` + `parts.py` ويكتب صفحات السور. **لازم يتشغّل بعد أي تعديل في `index.html`** قبل أي اختبار أو نشر.

تشغيل محلي للمعاينة:

```bash
python3 -m http.server 8099
# افتح http://localhost:8099/surah/2/
```

## ٢) اختبارات الحارس (guard)

```bash
node build/guard.mjs weight    # وزن أول فتح (الحد الافتراضي ٨٠ ك.ب، تقدر تغيّره بـ LAQ_BUDGET)
node build/guard.mjs parity    # Cloudflare مقابل GitHub Pages: نفس البايتات + 200 على الاتنين
node build/guard.mjs offline   # سورة محمّلة بتفتح من غير شبكة
node build/guard.mjs all       # التلاتة + سطر الملخّص
```

`guard.mjs` محتاج `playwright-core` + Chrome مثبّتين على الجهاز.

## ٣) النشر

الترتيب مهم: بناء → رفع على Cloudflare Pages → دفع على GitHub → انتظار بناء GitHub Pages (~٤٥ ثانية) → guard.

**Cloudflare Pages:**

```bash
cp -a . /tmp/pub && rm -rf /tmp/pub/.git
cd /tmp/pub
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... \
  npx --yes wrangler@latest pages deploy . --project-name laylat-al-qadr --branch main --commit-dirty=true
```

**GitHub Pages:**

```bash
git add -A && git commit -m "deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push origin HEAD:main
```

ثم:

```bash
sleep 45 && node build/guard.mjs all
```

## ٤) التوكنات

**محتاج توكن من صاحب الحساب — مش بيتبعت.**

- `CLOUDFLARE_API_TOKEN`: توكن API بصلاحية Pages على حساب صاحب المشروع.
- GitHub: توكن بصلاحية `repo` على `abdalrahman-alqadi/laylat-al-qadr`.

ممنوع تحط أي توكن في الريبو أو في أي ملف بيتعمل commit. خلّيها في متغيّرات بيئة أو في مخزن أسرار على جهازك.

## ٥) الإصدار

رفع الإصدار = ملفين لازم يتغيّروا مع بعض:

1. `version.json` → `version` و`build` (بصيغة `YYYYMMDD-HHMM`) و`notes`.
2. `sw.js` → اسم الكاش `laylat-al-qadr-vX.Y.Z` في السطر `CACHE`.

بعدهم `gen.py` ثم النشر.

## ٦) نقاط حرجة

- **الوزن**: أول فتح ≤ ٨٠ ك.ب. أي إضافة كبيرة (زي أسماء السور) تتحمّل **عند الطلب** مش في الحمولة الأولى.
- **الاستضافتين لازم يبقوا متطابقين** بايت ببايت — `guard parity` بيتأكد.
- **الأوفلاين**: الـ service worker لازم يفضل شغال بعد كل نشر — `guard offline` بيتأكد.
- ملفات `names/*.svg` (أسماء السور) بتتحمّل عند الطلب؛ لو مش موجودة في الكاش والجهاز أوفلاين، الاسم بيرجع نص عادي (fallback).

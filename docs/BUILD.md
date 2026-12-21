# البناء والنشر — ليلة القدر

كل الأوامر بتتنفّذ من جذر الريبو.

## ١) بناء محلي

```bash
python3 docs/build/gen.py     # يولّد surah/N/index.html لكل سورة من index.html
```

`gen.py` بيقرأ `index.html` + `surahs-data.js` + `parts.py` ويكتب صفحات السور. **لازم يتشغّل بعد أي تعديل في `index.html`** قبل أي اختبار أو نشر.

تشغيل محلي للمعاينة:

```bash
python3 -m http.server 8099
# افتح http://localhost:8099/surah/2/
```

## ٢) اختبارات الحارس (guard)

```bash
node docs/build/guard.mjs weight    # وزن أول فتح (الحد ٨٠ KiB = ٨١٩٢٠ بايت، تقدر تغيّره بـ LAQ_BUDGET)
node docs/build/guard.mjs parity    # Cloudflare مقابل GitHub Pages: نفس البايتات + 200 على الاتنين
node docs/build/guard.mjs offline   # سورة محمّلة بتفتح من غير شبكة
node docs/build/guard.mjs all       # التلاتة + سطر الملخّص
```

`guard.mjs` محتاج `playwright-core` + Chrome مثبّتين على الجهاز.

**كل الأوامر دي جوه `docs/build/`.** `ROOT` جوه `gen.py` و`guard.mjs` **بيتحسب نسبيًا** من مكان الملف: `docs/build/…` → مستويين لفوق = جذر المشروع، فالشغل بيشتغل على أي جهاز من غير تعديل. نسخة الأدوات اللي بره الريبو بترجع للمسار الافتراضي. `playwright-core` كذلك بيتحل من `node_modules` بتاع المشروع الأول.

`guard.js` في جذر الريبو **مش نسخة مكررة** من `guard.mjs`: ده سكربت حماية من التأطير (frame-buster) بيتحمّل في صفحات السور — سايبه زي ما هو.


## ٢-ب) حارس الوزن — بيقيس إيه بالظبط

ده الجواب الدقيق، مقيس من الكود ومن التشغيل الفعلي:

**بيقيس:** مجموع البايتات اللي المتصفح بيطلبها فعليًا أول ما يفتح `/` (نسخة سطح المكتب؟ لأ — نافذة ٣٩٠×٨٤٤) لمدة ٢٫٥ ثانية بعد `load`. اللي بيتقاس هو `transferSize` لكل طلب، مش حجم الملف على القرص.

**gzip ولا raw؟** النصوص بتتقاس **gzip مستوى ٩**: `.html`, `.js`, `.css`, `.json`, `.webmanifest`, `.xml`, `.txt`. الملفات الثنائية (`.woff2`, `.png`) بتتقاس **خام بدون ضغط**، لأنها مضغوطة أصلًا.

**الـ٨٠:** `80 * 1024 = 81920` بايت — يعني **KiB ثنائي** مش كيلوبايت عشري (لو عشري كان هيبقى ٨٠٠٠٠).

**الخط والنص داخلين ولا لأ؟** داخلين **لو اتحمّلوا في أول فتحة**، ومش داخلين لو بيتحمّلوا عند الطلب. القياس الحالي (١٫٤٢٫٠):

| الملف | بايت (gzip) | ملاحظة |
|---|---|---|
| `/` (index.html) | 8868 | |
| `app.js` | 45147 | الأكبر |
| `app.css` | 13629 | |
| `surahs-data.js` | 4085 | |
| `qadr-data.js` | 1984 | |
| `rub-data.js` | 948 | |
| `guard.js` | 601 | |
| `version.json` | 511 | |
| `manifest.webmanifest` | 399 | |
| `icons/icon-192.png` | 5349 | خام، مش gzip |
| **الإجمالي** | **81521 (79.6 KiB)** | الحد 81920 |

**مش داخل في القياس:** خط `fonts/amiri-quran.woff2` (بيتحمّل أول ما نص المصحف يظهر، مش في الرئيسية)، `quran-text.js`، `pages-data.js`، `juz-data.js`، `names/*.svg`، وصفحات السور. كل دول بيتحمّلوا عند الطلب.

يعني لو حد قاس ٧٤٫٥٩ KiB، الفرق (حوالي ٥ ك.ب) هو غالبًا: أيقونة ٥٣٤٩ بايت خام + `version.json` + `rub-data.js`، أو إنه قاس نسخة أقدم من `app.js`.

## ٣) النشر

الترتيب مهم: بناء → رفع على Cloudflare Pages → دفع على GitHub → انتظار بناء GitHub Pages (~٤٥ ثانية) → guard.

**Cloudflare Pages:**

```bash
cp -a . ../pub && rm -rf ../pub/.git
cd ../pub
CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... \
  npx --yes wrangler@latest pages deploy . --project-name laylat-al-qadr --branch main --commit-dirty=true
```

**GitHub Pages:**

```bash
git add version.json sw.js index.html app.js app.css surah names docs
git commit -m "deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push origin HEAD:main
```

ثم:

```bash
sleep 45 && node docs/build/guard.mjs all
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

- **الوزن**: أول فتح ≤ ٨٠ KiB (٨١٩٢٠ بايت) — التفصيل في القسم ٢-ب. أي إضافة كبيرة (زي أسماء السور) تتحمّل **عند الطلب** مش في الحمولة الأولى.
- **الاستضافتين لازم يبقوا متطابقين** بايت ببايت — `guard parity` بيتأكد.
- **الأوفلاين**: الـ service worker لازم يفضل شغال بعد كل نشر — `guard offline` بيتأكد.
- ملفات `names/*.svg` (أسماء السور) بتتحمّل عند الطلب؛ لو مش موجودة في الكاش والجهاز أوفلاين، الاسم بيرجع نص عادي (fallback).

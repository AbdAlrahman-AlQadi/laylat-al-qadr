import re, json, os, html, unicodedata
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math

# ROOT is resolved relative to this file so the docs/build copy works on any machine:
# docs/build/gen.py -> two levels up is the repo root. A copy that sits outside the repo
# (the build box) falls back to the project folder on this machine.
_HERE = os.path.dirname(os.path.abspath(__file__))
_CAND = os.path.dirname(os.path.dirname(_HERE))
ROOT = os.environ.get('LAQ_ROOT') or (
    _CAND if os.path.exists(os.path.join(_CAND, 'quran-text.js'))
    else os.path.join(os.path.dirname(_HERE), 'laq'))
OUT = ROOT
BASE = 'https://laylat-al-qadr.pages.dev'

src = open(f'{ROOT}/index.html', encoding='utf-8').read()
# one source of truth: the security tags live in index.html and are copied into every page
_m_csp = re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]*)"', src)
CSP = _m_csp.group(1) if _m_csp else ''
FRAMEBUSTER = '<script src="../../guard.js" charset="utf-8"></script>'
sdata = open(f'{ROOT}/surahs-data.js', encoding='utf-8').read()
SURAHS = json.loads(re.search(r'window\.__LAQ_SURAHS__\s*=\s*(\[.*\]);', sdata, re.S).group(1))
tdata = open(f'{ROOT}/quran-text.js', encoding='utf-8').read()
TEXT = json.loads(tdata[len('window.__LAQ_TEXT__='):].rstrip().rstrip(';'))

AR = '٠١٢٣٤٥٦٧٨٩'
def toAr(n):
    return ''.join(AR[int(c)] if c.isdigit() else c for c in str(n))

_app = open(f'{ROOT}/app.js', encoding='utf-8').read()
_m = re.search(r"var RECITERS = \[(.*?)\n  \];", _app, re.S)
RECITER_COUNT = len(re.findall(r"\{ id: '", _m.group(1))) if _m else 0
RECITER_PEOPLE = len(set(re.findall(r"name: '([^']+)'", _m.group(1)))) if _m else 0
if RECITER_COUNT:
    _idx_path = f'{ROOT}/index.html'
    _idx = open(_idx_path, encoding='utf-8').read()
    _label = ('تلاوات بـ%s إصدارًا من %s قارئًا' % (toAr(RECITER_COUNT), toAr(RECITER_PEOPLE))
              if RECITER_PEOPLE and RECITER_PEOPLE != RECITER_COUNT
              else 'تلاوات لـ%s قارئًا' % toAr(RECITER_COUNT))
    _new = re.sub(r'تلاوات (?:لـ[^,،\.]*?|بـ[^,،\.]*?) قارئًا', _label, _idx)
    if _new != _idx:
        open(_idx_path, 'w', encoding='utf-8').write(_new)
        print('reciter count set to', RECITER_COUNT)

def esc(s):
    return html.escape(str(s), quote=True)

def norm(s):
    s = re.sub(r'[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]', '', s)
    s = re.sub(r'[\u0623\u0625\u0622\u0671]', '\u0627', s)
    s = s.replace('\u0649', '\u064A').replace('\u0629', '\u0647')
    s = re.sub(r'[\u0660-\u0669]', lambda m: str(ord(m.group(0)) - 0x0660), s)
    s = re.sub(r'[أإآ]', 'ا', s)
    return re.sub(r'\s+', ' ', s).strip().lower()


def ayah_word(n):
    if n == 1: return 'آية واحدة'
    if n == 2: return 'آيتان'
    if 3 <= n <= 10: return toAr(n) + ' آيات'
    return toAr(n) + ' آية'

BASMALA = norm('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ')
def strip_basmala(t):
    w = t.split()
    if len(w) > 4 and norm(' '.join(w[:4])) == BASMALA:
        return ' '.join(w[4:])
    return t

def reader_html(n, ayahs):
    m = SURAHS[n-1]
    out = ['<div class="surah-head"><h2>سورة %s</h2><div class="sm">%s · %s</div></div>' % (esc(m['name']), esc(m['type']), ayah_word(len(ayahs)))]
    if n not in (1, 9):
        out.append('<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ الرَّحِيمِ</div>')
    wc = sum(len(str(x).split()) for x in ayahs)
    out.append('<p class="mushaf%s">' % (' mushaf-short' if wc < 60 else ''))
    for i, a in enumerate(ayahs):
        body = strip_basmala(a) if i == 0 and n not in (1, 9) else a
        out.append('<span class="ayah" id="a%d" data-n="%d">%s\u00a0<span class="ayah-mark">﴿%s﴾</span></span> ' % (i+1, i+1, esc(body), toAr(i+1)))
    out.append('</p><div class="reader-end" aria-hidden="true">۞</div>')
    return ''.join(out)

# ---- per-surah share image ----
FONT_B = '/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf'
FONT_R = '/usr/share/fonts/truetype/noto/NotoNaskhArabic-Regular.ttf'
FONT_L = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
os.makedirs(f'{OUT}/og', exist_ok=True)

def make_og(n, name, ayah_count):
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), (7, 11, 22))
    d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=(int(7 + 9*t), int(11 + 15*t), int(22 + 24*t)))
    glow = Image.new('L', (W, H), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([W//2-320, 150-320, W//2+320, 150+320], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(130))
    im = Image.composite(Image.new('RGB', (W, H), (60, 44, 18)), im, glow.point(lambda v: int(v*0.55)))
    d = ImageDraw.Draw(im)
    gold = (224, 190, 122)
    cx, cy, r = W//2, 140, 56
    d.ellipse([cx-r, cy-r, cx+r, cy+r], fill=gold)
    d.ellipse([cx-r+30, cy-r-6, cx+r+30, cy+r-6], fill=(10, 15, 28))
    def star(cx, cy, R, r2):
        pts = []
        for i in range(10):
            ang = math.pi/2 + i*math.pi/5
            rad = R if i % 2 == 0 else r2
            pts.append((cx+rad*math.cos(ang), cy-rad*math.sin(ang)))
        return pts
    d.polygon(star(cx+66, cy-30, 13, 5), fill=(232, 200, 133))
    fb = ImageFont.truetype(FONT_B, 84 if len(name) < 16 else 66)
    fs = ImageFont.truetype(FONT_R, 38)
    fl = ImageFont.truetype(FONT_L, 24)
    d.text((W//2, 300), 'سورة ' + name, font=fb, fill=(236, 231, 220), anchor='mm', direction='rtl', language='ar')
    d.line([(W//2-120, 372), (W//2+120, 372)], fill=gold, width=2)
    d.text((W//2, 424), '%s · %s' % (ayah_word(ayah_count), 'مكية' if SURAHS[n-1]['type'] == 'مكية' else 'مدنية'), font=fs, fill=gold, anchor='mm', direction='rtl', language='ar')
    d.text((W//2, 556), 'laylat-al-qadr.pages.dev', font=fl, fill=(150, 160, 178), anchor='mm')
    im.save(f'{OUT}/og/surah-{n}.jpg', 'JPEG', quality=84, optimize=True)

# ---- page template ----
HEAD_END = src.index('</head>')
BODY = src[src.index('</head>')+len('</head>'):]

def build_page(n):
    m = SURAHS[n-1]
    ayahs = TEXT[str(n)]
    title = 'سورة %s — المصحف · ليلة القدر' % m['name']
    first = strip_basmala(ayahs[0]) if n not in (1, 9) else ayahs[0]
    desc = ('سورة %s (%s، %s) بالرسم العثماني: %s… اقرأ واستمع بتلاوة %s قارئًا، مع التفسير والبحث — ويعمل أوفلاين.'
            % (m['name'], m['type'], ayah_word(len(ayahs)), first[:110], toAr(RECITER_COUNT)))
    desc = re.sub(r'\s+', ' ', desc)[:300]
    url = '%s/surah/%d/' % (BASE, n)
    img = '%s/og/surah-%d.jpg' % (BASE, n)
    jsonld = {
        "@context": "https://schema.org",
        "@type": ["Article", "Chapter"],
        "headline": "سورة %s" % m['name'],
        "name": "سورة %s" % m['name'],
        "description": desc,
        "inLanguage": "ar",
        "url": url,
        "image": img,
        "position": n,
        "isPartOf": {"@type": "Book", "name": "القرآن الكريم", "inLanguage": "ar", "bookEdition": "الرسم العثماني", "numberOfPages": 604},
        "publisher": {"@type": "Organization", "name": "ليلة القدر · المصحف", "url": BASE},
        "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "الفهرس", "item": BASE + "/"},
            {"@type": "ListItem", "position": 2, "name": "سورة %s" % m['name'], "item": url}
        ]}
    }
    head = f'''<!doctype html>
<html lang="ar" dir="rtl" data-surah="{n}">
<head>
<meta charset="utf-8">
<script src="../../theme-boot.js" charset="utf-8"></script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta name="theme-color" content="#000000">
<meta http-equiv="Content-Security-Policy" content="{CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
{FRAMEBUSTER}
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="ليلة القدر">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="ليلة القدر · المصحف">
<meta property="og:locale" content="ar_AR">
<meta property="og:title" content="{esc('سورة ' + m['name'] + ' — ليلة القدر')}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{esc('سورة ' + m['name'])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc('سورة ' + m['name'] + ' — ليلة القدر')}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{img}">
<script type="application/ld+json">
{json.dumps(jsonld, ensure_ascii=False, indent=2)}
</script>
<link rel="manifest" href="../../manifest.webmanifest">
<link rel="icon" href="../../icons/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="../../icons/icon-192.png">
<link rel="stylesheet" href="../../app.css">
<link rel="preload" href="../../fonts/amiri-quran.woff2" as="font" type="font/woff2" crossorigin>
</head>'''
    body = BODY
    # pre-render the reader
    body = body.replace('<section id="view-index" class="view">', '<section id="view-index" class="view" hidden>', 1)
    body = body.replace('<section id="view-surah" class="view" hidden>', '<section id="view-surah" class="view">', 1)
    body = body.replace('<div id="reader-body"></div>', '<div id="reader-body">' + reader_html(n, ayahs) + '</div>', 1)
    body = body.replace('<b id="reader-name">—</b>', '<b id="reader-name">سورة %s</b>' % esc(m['name']), 1)
    body = body.replace('<small id="reader-meta"></small>', '<small id="reader-meta">%s · %s آية</small>' % (esc(m['type']), ayah_word(len(ayahs))), 1)
    # absolute asset paths for nested folder
    for a, b in [('src="surahs-data.js"', 'src="../../surahs-data.js"'), ('src="qadr-data.js"', 'src="../../qadr-data.js"'),
                 ('src="juz-data.js"', 'src="../../juz-data.js"'), ('src="app.js"', 'src="../../app.js"'),
                 ('href="app.css"', 'href="../../app.css"')]:
        body = body.replace(a, b)
    seed = json.dumps({"n": n, "ayahs": ayahs}, ensure_ascii=False, separators=(',', ':'))
    body = re.sub(r'<script src="\.\./\.\./surahs-data\.js"[^>]*></script>',
                  lambda m: '<script type="application/json" id="surah-data">' + seed + '</script>\n' + m.group(0),
                  body, count=1)
    return head + body

os.makedirs(f'{OUT}/surah', exist_ok=True)
for n in range(1, 115):
    d = f'{OUT}/surah/{n}'
    os.makedirs(d, exist_ok=True)
    open(f'{d}/index.html', 'w', encoding='utf-8').write(build_page(n))
    make_og(n, SURAHS[n-1]['name'], len(TEXT[str(n)]))
print('pages+og done')

# sitemap
urls = [BASE + '/'] + ['%s/surah/%d/' % (BASE, n) for n in range(1, 115)]
sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for i, u in enumerate(urls):
    pr = '1.0' if i == 0 else '0.8'
    sm.append('  <url><loc>%s</loc><lastmod>2026-12-19</lastmod><changefreq>weekly</changefreq><priority>%s</priority></url>' % (u, pr))
sm.append('</urlset>')
open(f'{OUT}/sitemap.xml', 'w', encoding='utf-8').write('\n'.join(sm) + '\n')
print('sitemap urls', len(urls))

# Build guard: the first-open weight must stay within budget, or the build fails.
import subprocess, sys
sys.stdout.flush()
print('--- build guard ---', flush=True)
sys.exit(subprocess.run([ 'node', '/downloads/build/guard.mjs', 'weight' ]).returncode)

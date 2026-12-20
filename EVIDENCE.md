# Evidence — laylat-al-qadr 1.15.0 (Quran text source)

## Text source
- Source: Tanzil Project — https://tanzil.net
- Request used (public download endpoint, terms accepted via `agree=true`):
  `https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&agree=true`
- `quranType=uthmani` (Uthmani script), `outType=txt-2` (line format `sura|aya|text`)
- Downloaded: 2026-12-20 (UTC), HTTP 200
- Bytes: **1,370,878**
- sha256: **bf4f57b968d03f4131c070b1e285da9be0e0a108a21c910e872801ca273312c8**
- Local copy kept at: `/tmp/tanzil.txt` (session) — re-download with the exact URL above and compare the hash.

## Integrity checks
- Surahs: 114 · Ayahs: 6236 (both before and after the switch)
- Per-surah ayah counts compared with the previous source (alquran.cloud `quran-uthmani`): 0 differences
  (full 114-row table: `/downloads/ayah-counts.txt`)
- No character was edited: the app text is the Tanzil text, only re-serialised into the app's JSON shape.
- Derived files in the app: `quran-text.js` (1,346,927 B) and `text/1.js … text/114.js`.

## License
Tanzil Quran Text — CC BY 3.0. Attribution shown in the app footer with a link to tanzil.net.
The text must not be modified.

## What did NOT change
- Tafsir source: Quran.com / Muyassar bundle, shown with its own source line under each ayah.
- Recitations: mp3quran.net.

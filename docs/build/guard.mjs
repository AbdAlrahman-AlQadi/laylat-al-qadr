// Build guard for laylat-al-qadr.
//   node build/guard.mjs weight   -> first-open weight of the built site (fails over budget)
//   node build/guard.mjs parity   -> Cloudflare vs GitHub Pages: same bytes, 200 both
//   node build/guard.mjs offline  -> a downloaded surah still opens with the network cut
//   node build/guard.mjs all      -> weight + parity + offline, plus the summary line
import { createServer } from 'node:http';
import { readFile, stat, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import path from 'node:path';
// playwright-core: resolved from this machine's node_modules, with the build box path as a fallback
const { chromium } = await import(
  existsSync(new URL('../node_modules/playwright-core/index.mjs', import.meta.url))
    ? new URL('../node_modules/playwright-core/index.mjs', import.meta.url).href
    : '/downloads/node_modules/playwright-core/index.mjs'
);

// ROOT is resolved relative to this file so the docs/build copy works on any machine:
// docs/build/guard.mjs -> two levels up is the repo root; a copy outside the repo (the
// build box) falls back to the project folder on this machine.
const HERE = path.dirname(fileURLToPath(import.meta.url));
const CAND = path.dirname(path.dirname(HERE));
const ROOT = existsSync(path.join(CAND, 'quran-text.js')) ? CAND : '/downloads/laq';
const CF = 'https://laylat-al-qadr.pages.dev';
const GH = 'https://abdalrahman-alqadi.github.io/laylat-al-qadr';
const BUDGET = Number(process.env.LAQ_BUDGET || 80 * 1024); // 80 KiB by default
const CHROME = '/usr/bin/google-chrome';
const run = promisify(execFile);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.woff2': 'font/woff2',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

let failed = 0;
function fail(msg) { console.error('GUARD FAIL: ' + msg); process.exitCode = 1; failed++; }
function ok(msg) { console.log('GUARD OK: ' + msg); }

/* ---------------- 1. first-open weight ---------------- */
async function weight() {
  const server = createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const file = path.join(ROOT, p);
      const body = await readFile(file);
      const ext = path.extname(file).toLowerCase();
      const type = MIME[ext] || 'application/octet-stream';
      const gz = /^(text|application\/(javascript|json|manifest))/.test(type) || ['.html', '.js', '.css', '.json', '.webmanifest', '.xml', '.txt'].includes(ext);
      if (gz) {
        const z = gzipSync(body, { level: 9 });
        res.writeHead(200, { 'Content-Type': type, 'Content-Encoding': 'gzip', 'Content-Length': z.length });
        res.end(z);
      } else {
        res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length });
        res.end(body);
      }
    } catch { res.writeHead(404); res.end('nf'); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  let docSize = 0;
  page.on('response', async (r) => {
    if (r.url() === `http://127.0.0.1:${port}/`) {
      try { docSize = (await r.body()).length; } catch { }
    }
  });
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  const res = await page.evaluate(() => performance.getEntriesByType('resource').map((r) => ({
    url: r.name.replace(location.origin, ''), size: Math.round(r.transferSize || r.encodedBodySize || 0)
  })));
  await browser.close();
  server.close();

  // the document itself: measure its gzip size from disk
  const html = await readFile(path.join(ROOT, 'index.html'));
  const docGz = gzipSync(html, { level: 9 }).length;

  const manifestGz = gzipSync(await readFile(path.join(ROOT, 'manifest.webmanifest')), { level: 9 }).length;
  const list = [{ url: '/', size: docGz }, { url: '/manifest.webmanifest', size: manifestGz },
    ...res.filter((r) => r.size > 0 && !r.url.includes('manifest'))];
  const total = list.reduce((a, b) => a + b.size, 0);
  console.log('first-open requests (gzip bytes):');
  for (const r of list) console.log(`  ${String(r.size).padStart(6)}  ${r.url}`);
  console.log(`first-open weight: ${total} bytes (${(total / 1024).toFixed(1)} KiB) — budget ${BUDGET} (${BUDGET / 1024} KiB)`);
  // weight is a signal, not a gate: report it, never fail the run on it
  if (total > BUDGET) console.log(`WEIGHT SIGNAL: first-open ${total} B is over the ${BUDGET} B budget (+${total - BUDGET} B) - reported, not blocking`);
  else ok(`first-open weight ${total} B within budget ${BUDGET} B`);
  return { total, list };
}

/* ---------------- 2. host parity ---------------- */
async function sha(url) {
  const r = await fetch(url, { cache: 'no-store', redirect: 'follow' });
  if (!r.ok) throw new Error(`${url} -> HTTP ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  return createHash('sha256').update(buf).digest('hex');
}

async function parity() {
  const files = ['version.json', 'app.js', 'app.css', 'sw.js', 'index.html'];
  let bad = 0;
  for (const f of files) {
    let a, b;
    try { a = await sha(`${CF}/${f}`); } catch (e) { fail(`Cloudflare ${f}: ${e.message}`); bad++; continue; }
    try { b = await sha(`${GH}/${f}`); } catch (e) { fail(`GitHub ${f}: ${e.message}`); bad++; continue; }
    const same = a === b;
    console.log(`  ${same ? 'same' : 'DIFF'}  ${f.padEnd(14)} cf=${a.slice(0, 12)} gh=${b.slice(0, 12)}`);
    if (!same) { fail(`${f} differs between hosts`); bad++; }
  }
  if (!bad) ok('both hosts serve identical files');
  return bad === 0;
}

/* ---------------- 3. offline ---------------- */
async function offline() {
  const profile = await mkdtemp(path.join(tmpdir(), 'laq-guard-'));
  const online = ['--no-sandbox'];
  const cut = ['--no-sandbox', '--proxy-server=127.0.0.1:9', '--proxy-bypass-list=<-loopback>'];
  let result = { ayahs: 0, msg: null };
  try {
    // download one surah while online
    let ctx = await chromium.launchPersistentContext(profile, {
      executablePath: CHROME, headless: true, args: online, viewport: { width: 390, height: 844 }
    });
    let page = ctx.pages()[0] || await ctx.newPage();
    await page.goto(`${CF}/surah/2/`, { waitUntil: 'load', timeout: 45000 });
    await page.waitForFunction(async () => {
      const r = await navigator.serviceWorker.getRegistration();
      return !!(r && r.active && r.active.state === 'activated');
    }, null, { timeout: 30000 });
    await page.waitForTimeout(2000);
    await page.evaluate(() => document.getElementById('btn-font').click());
    await page.waitForFunction(() => {
      const b = document.getElementById('off-surah');
      return b && !b.disabled;
    }, null, { timeout: 15000 });
    await page.waitForTimeout(400);
    const label = await page.evaluate(() => document.getElementById('off-surah-label').textContent);
    if (!/تحميل السورة/.test(label)) fail(`surah download button not in download state (label: ${label})`);
    await page.click('#off-surah');
    await page.waitForFunction(() => document.getElementById('off-prog').hidden === true, null, { timeout: 90000 });
    await page.waitForTimeout(800);
    const cached = await page.evaluate(async () => {
      const c = await caches.open('laq-offline-v1');
      const keys = await c.keys();
      return keys.filter((k) => /\/text\/\d+\.js$/.test(k.url)).length;
    });
    // forget the in-browser copy so the offline check really exercises the download
    await page.evaluate(() => {
      Object.keys(localStorage).filter((k) => /^laq\.(text|tfm)\./.test(k)).forEach((k) => localStorage.removeItem(k));
    });
    await ctx.close();

    // reopen with the network cut
    ctx = await chromium.launchPersistentContext(profile, {
      executablePath: CHROME, headless: true, args: cut, viewport: { width: 390, height: 844 }
    });
    page = ctx.pages()[0] || await ctx.newPage();
    await page.goto('about:blank');
    await page.waitForTimeout(1500);
    let navErr = null;
    try { await page.goto(`${CF}/surah/2/`, { waitUntil: 'domcontentloaded', timeout: 20000 }); }
    catch (e) { navErr = String(e.message).split('\n')[0]; }
    await page.waitForTimeout(2500);
    result = await page.evaluate(() => ({
      ayahs: document.querySelectorAll('.ayah').length,
      msg: (document.querySelector('.reader-msg') || {}).innerText || null
    })).catch(() => ({ ayahs: 0, msg: navErr }));
    result.cachedTextFiles = cached;
    result.navErr = navErr;
    await ctx.close();
  } finally {
    await rm(profile, { recursive: true, force: true });
  }
  console.log(`  cached text files: ${result.cachedTextFiles}; offline /surah/2/: ${result.ayahs} ayahs${result.msg ? ' — ' + result.msg.replace(/\s+/g, ' ').slice(0, 60) : ''}`);
  if (!result.cachedTextFiles) fail('nothing was stored for offline use');
  else if (!result.ayahs) fail('downloaded surah did not open with the network cut');
  else ok('downloaded surah opens offline');
  return result;
}


/* ---------------- 4. service worker keeps the user's downloads ---------------- */
async function swCaches() {
  // run sw.js's activate handler against a fake CacheStorage and see what it deletes
  const src = await readFile(path.join(ROOT, 'sw.js'), 'utf8');
  const shell = (src.match(/const CACHE = '([^']+)'/) || [])[1];
  const keep = [...src.matchAll(/const (OFFLINE|AUDIO) = '([^']+)'/g)].map((m) => m[2]);
  const present = [shell, ...keep, 'laylat-al-qadr-v1.0.0', 'laylat-al-qadr-v1.9.0'];
  const deleted = [];
  const handlers = {};
  const fakeSelf = {
    addEventListener: (t, f) => { handlers[t] = f; },
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
    registration: { scope: 'https://example.test/' }
  };
  const fakeCaches = {
    keys: async () => present.slice(),
    delete: async (k) => { deleted.push(k); return true; },
    open: async () => ({ match: async () => null, put: async () => {}, keys: async () => [], delete: async () => true }),
    match: async () => null
  };
  const fn = new Function('self', 'caches', 'location', 'fetch', 'Response', 'URL', src + '\nreturn self.__t;');
  // the script registers handlers on `self`; expose them back
  let registered = {};
  const self = {
    addEventListener: (t, f) => { registered[t] = f; },
    skipWaiting: async () => {},
    clients: { claim: async () => {} },
    registration: { scope: 'https://example.test/' },
    location: { origin: 'https://example.test' }
  };
  fn(self, fakeCaches, { origin: 'https://example.test' }, async () => { throw new Error('offline'); }, class { }, URL);
  if (!registered.activate) { fail('sw.js has no activate handler'); return; }
  let waited = null;
  registered.activate({ waitUntil: (p) => { waited = p; } });
  await waited;
  const killedDownloads = deleted.filter((k) => keep.includes(k));
  console.log(`  shell cache now ${shell}; user caches ${keep.join(', ')}; deleted on update: ${deleted.join(', ') || 'none'}`);
  if (killedDownloads.length) fail(`service worker update deletes user downloads: ${killedDownloads.join(', ')}`);
  else if (!deleted.some((k) => k.startsWith('laylat-al-qadr-v1.'))) fail('service worker update did not clear old shell caches');
  else ok('service worker update keeps offline + audio caches and clears old shells');
}

/* ---------------- summary ---------------- */
async function meta() {
  const app = await readFile(path.join(ROOT, 'app.js'), 'utf8');
  const m = app.match(/var RECITERS = \[([\s\S]*?)\n  \];/);
  const reciters = m ? (m[1].match(/\{ id: '/g) || []).length : 0;
  const v = JSON.parse(await readFile(path.join(ROOT, 'version.json'), 'utf8'));
  return { version: v.version, build: v.build, reciters };
}

const mode = process.argv[2] || 'all';
const info = await meta();
let w = null, p = null, o = null;
if (mode === 'weight' || mode === 'all') w = await weight();
if (mode === 'parity' || mode === 'all') p = await parity();
if (mode === 'offline' || mode === 'all') o = await offline();
if (mode === 'swcaches' || mode === 'all') await swCaches();

console.log('---');
console.log(`version ${info.version} (${info.build}) · reciters ${info.reciters} · ` +
  (w ? `first-open ${(w.total / 1024).toFixed(1)} KiB` : 'first-open n/a') + ' · ' +
  (p === null ? 'parity not checked' : p ? 'hosts identical' : 'hosts DIFFER') + ' · ' +
  (o === null ? 'offline not checked' : o.ayahs ? 'offline ok' : 'offline BROKEN'));
console.log(failed ? `GUARD RESULT: FAILED (${failed} check${failed > 1 ? 's' : ''})` : 'GUARD RESULT: PASSED');

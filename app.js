/* ليلة القدر — تطبيق المصحف: فهرس، قراءة، واستماع */
(function () {
  'use strict';

  var SURAHS = window.__LAQ_SURAHS__ || [];
  var API = 'https://api.alquran.cloud/v1/surah/';
  var AUDIO = 'https://cdn.mp3quran.net/audio/';

  var RECITERS = [
    { id: 'minshawi', name: 'محمد صديق المنشاوي', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'muhammad-minshawi/r1/', py: { e: 'ar.minshawi', q: 128 }, qdc: 9 },
    { id: 'dosari',   name: 'ياسر الدوسري',      ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'yasser-dosari/r1/' },
    { id: 'alafasy',  name: 'مشاري راشد العفاسي', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'mishary-alafasy/r1/', py: { e: 'ar.alafasy', q: 64 }, qdc: 7 },
    { id: 'sudais',   name: 'عبدالرحمن السديس',   ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'abdulrahman-sudais/r1/', py: { e: 'ar.abdurrahmaansudais', q: 64 }, qdc: 3 },
    { id: 'muaiqly',  name: 'ماهر المعيقلي',     ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'maher-muaiqly/r1/', py: { e: 'ar.mahermuaiqly', q: 64 } },
    { id: 'ghamdi',   name: 'سعد الغامدي',        ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'saad-ghamdi/r1/' },
    { id: 'shatri',   name: 'أبو بكر الشاطري',    ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'abubakr-shatri/r1/', py: { e: 'ar.shaatree', q: 64 }, qdc: 4 },
    { id: 'husary',   name: 'محمود خليل الحصري',  ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'mahmoud-husary/r1/', py: { e: 'ar.husary', q: 64 }, qdc: 6 },
    { id: 'ajmi',     name: 'أحمد بن علي العجمي', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'ahmad-ajmi/r1/', py: { e: 'ar.ahmedajamy', q: 64 } },
    { id: 'juhani',   name: 'عبدالله عواد الجهني', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'abdullah-juhani/r1/' },
    { id: 'shuraim',  name: 'سعود الشريم',        ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'saud-shuraim/r1/', py: { e: 'ar.saoodshuraym', q: 64 }, qdc: 10 },
    { id: 'basit',    name: 'عبدالباسط عبدالصمد', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'abdulbasit-abdulsamad/r3/', py: { e: 'ar.abdulbasitmurattal', q: 64 }, qdc: 2 },
    { id: 'jalil',    name: 'خالد الجليل',        ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'khalid-jalil/r1/' },
    { id: 'ayyub',    name: 'محمد أيوب',          ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'muhammad-ayyub/r1/', py: { e: 'ar.muhammadayyoub', q: 128 } },
    { id: 'hudhaifi', name: 'علي بن عبدالرحمن الحذيفي', ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'ali-hudhaifi/r1/', py: { e: 'ar.hudhaify', q: 64 } },
    { id: 'rifai',    name: 'هاني الرفاعي',       ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'hani-rifai/r1/', py: { e: 'ar.hanirifai', q: 64 }, qdc: 5 },
    { id: 'banna',    name: 'محمود علي البنا',    ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'mahmoud-banna/r1/' },
    { id: 'abkar',    name: 'إدريس أبكر',         ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'idrees-abkar/r1/' },
    { id: 'jaber',    name: 'علي جابر',           ed: 'حفص عن عاصم · مرتل', sec: 'مرتل', path: 'ali-jaber/r1/' },
    /* مجود: نفس القرّاء بإصدار تاني — مسارات مؤكدة من mp3quran، وبدون تتبّع آية */
    { id: 'minshawi-mj', name: 'محمد صديق المنشاوي', ed: 'مجود · بدون تتبّع آية', sec: 'مجود', path: 'muhammad-minshawi/r2/', noTrack: true },
    { id: 'husary-mj',   name: 'محمود خليل الحصري',  ed: 'مجود · بدون تتبّع آية', sec: 'مجود', path: 'mahmoud-husary/r2/', noTrack: true },
    { id: 'basit-mj',    name: 'عبدالباسط عبدالصمد', ed: 'مجود · بدون تتبّع آية', sec: 'مجود', path: 'abdulbasit-abdulsamad/r1/', noTrack: true },
    { id: 'banna-mj',    name: 'محمود علي البنا',    ed: 'مجود · بدون تتبّع آية', sec: 'مجود', path: 'mahmoud-banna/r2/', noTrack: true },
    { id: 'muaiqly-mj',  name: 'ماهر المعيقلي',      ed: 'مجود · بدون تتبّع آية', sec: 'مجود', path: 'maher-muaiqly/r3/', noTrack: true }
  ];

  /* ---------- storage ---------- */
  var LS = (function () {
    try { var k = '__laq'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return localStorage; }
    catch (e) { var mem = {}; return { getItem: function (k) { return k in mem ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; } }; }
  })();
  var store = {
    get: function (k, d) {
      var v;
      try { v = LS.getItem('laq.' + k); } catch (e) { return d; }
      if (v == null) return d;
      try { return JSON.parse(v); } catch (e) { }
      /* قيمة قديمة/تالفة مكتوبة كنص عادي (مش JSON): بنستخدمها زي ما هي بدل ما نرجّع الافتراضي */
      if (v === 'true') return true;
      if (v === 'false') return false;
      if (v !== '' && isFinite(v)) return +v;
      return v;
    },
    set: function (k, v) { try { LS.setItem('laq.' + k, JSON.stringify(v)); } catch (e) { } }
  };

  var state = {
    surah: null,
    reciter: store.get('reciter', 'minshawi'),
    fontSize: store.get('fontSize', 26),
    pageFont: store.get('pageFont', 0),
    rate: store.get('rate', 1),
    theme: (function () { var t = store.get('theme', 'light'); return t === 'dark' ? 'dark' : 'light'; })(),
    last: store.get('last', null),
    positions: store.get('positions', {}),
    textPos: store.get('textPos', {}),
    audioSurah: null,
    audioMode: store.get('audioMode', 'surah'),
    audioAyah: 1,
    downloading: false,
    playerCollapsed: false,
    hlAyah: 0,
    repeat: { on: false, from: 0, to: 0, times: 0, left: 0 },
    sleepAt: 0,
    duration: 0,
    dragging: false,
    loading: false
  };
  if (!RECITERS.some(function (r) { return r.id === state.reciter; })) state.reciter = 'minshawi';

  /* ---------- helpers ---------- */
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function fromAr(v) {
    return String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); }).replace(/[^0-9]/g, '');
  }
  function num(x) { return toAr(x); }
  function toAr(n) { return String(n).replace(/\d/g, function (d) { return AR_DIGITS[+d]; }); }
  function pad3(n) { return String(n).padStart(3, '0'); }
  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    var m = Math.floor(s / 60), r = s % 60;
    if (m >= 60) { var h = Math.floor(m / 60); return toAr(h) + ':' + toAr(String(m % 60).padStart(2, '0')) + ':' + toAr(String(r).padStart(2, '0')); }
    return toAr(m) + ':' + toAr(String(r).padStart(2, '0'));
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function norm(s) {
    return String(s)
      /* «وٰ» في الرسم العثماني = ألف: الصلوٰة -> الصلاة · الحيوٰة -> الحياة · الزكوٰة -> الزكاة */
      .replace(/\u0648\u0670/g, '\u0627')
      /* التشكيل وعلامات الوقف والمدّة والألف الخنجرية (U+0670) — الخنجرية تتشال مش تتحوّل ألف */
      .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640\u0670]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      /* طي الهمزات على الحروف: أولئك/هؤلاء/مؤمن */
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[أإآ]/g, 'ا')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  var BASMALA_NORM = norm('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ');
  function stripBasmala(t) {
    var w = String(t).split(/\s+/);
    if (w.length > 4 && norm(w.slice(0, 4).join(' ')) === BASMALA_NORM) return w.slice(4).join(' ');
    return t;
  }
  function reciter() { return RECITERS.filter(function (r) { return r.id === state.reciter; })[0] || RECITERS[0]; }
  function ayahWord(n) {
    if (n === 1) return 'آية واحدة';
    if (n === 2) return 'آيتان';
    if (n >= 3 && n <= 10) return toAr(n) + ' آيات';
    return toAr(n) + ' آية';
  }
  function surahMeta(n) { return SURAHS[n - 1] || { n: n, name: 'سورة ' + n, ayahs: 0, type: '' }; }

  /* ---------- elements ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var viewIndex = $('view-index'), viewSurah = $('view-surah');
  var listEl = $('surah-list'), searchEl = $('search'), noRes = $('no-results');
  var contEl = $('continue'), contTitle = $('continue-title'), contAyah = $('continue-ayah');
  var playerMin = $('player-min'), fab = $('player-fab'), fabTx = $('player-fab-tx'), fabIc = $('player-fab-ic');
  var readerBody = $('reader-body'), readerName = $('reader-name'), readerMeta = $('reader-meta');
  var playerEl = $('player'), pName = $('p-name'), pSub = $('p-sub');
  var seekEl = $('seek'), tCur = $('t-cur'), tDur = $('t-dur');
  var btnPlay = $('btn-play'), btnPrev = $('btn-prev'), btnNext = $('btn-next'), pErr = $('p-err');
  var reciterBtn = $('reciter-btn'), reciterName = $('reciter-name');
  var sheetReciter = $('sheet-reciter'), reciterList = $('reciter-list');
  var sheetRecInfo = $('sheet-rec-info'), riName = $('ri-name'), riBody = $('ri-body');
  var sheetSettings = $('sheet-settings'), fontRange = $('font-range'), fontVal = $('font-val');
  var themeSwitch = $('theme-switch'), backdrop = $('backdrop'), preview = $('font-preview');
  var installBtn = $('install-btn');
  var segSurah = $('seg-surah'), segJuz = $('seg-juz'), segHizb = $('seg-hizb'), segRub = $('seg-rub');
  var ayahResults = $('ayah-results'), arList = $('ar-list'), arCount = $('ar-count');
  var viewQadr = $('view-qadr'), qadrBody = $('qadr-body'), qadrBtn = $('qadr-btn'), qadrBack = $('qadr-back');
  var modeBtn = $('mode-btn'), dlBtn = $('dl-btn'), sleepBtn = $('sleep-btn');
  var pCloseBtn = $('p-close'), pMoreBtn = $('p-more'), pLoad = $('p-load'), pBar = $('p-bar'), pLoadTx = $('p-load-tx');
  var sheetMore = $('sheet-more'), sheetSearch = $('sheet-search'), sheetPlan = $('sheet-plan'), sheetPage = $('sheet-page');
  var qSearch = $('q-search'), qResults = $('q-results');
  var qBox = $('q-results-box'), qCount = $('q-count');
  var recScreen = $('rec-screen'), rsBody = $('rs-body'), rsName = $('rs-name'), rsIntro = $('rs-intro'), rsBack = $('rs-back');
  var actRepeat = $('act-repeat'), actRepeatLabel = $('act-repeat-label'), repPanel = $('rep-panel'), repStop = $('rep-stop');
  var wirdEl = $('wird'), wirdCount = $('wird-count'), wirdFill = $('wird-fill'), wirdGoal = $('wird-goal');

  var ICON = {
    play: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    pause: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.4"/><rect x="13.5" y="5" width="4" height="14" rx="1.4"/></svg>',
    prev: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5.5c0-.6.4-1 1-1s1 .4 1 1v5.1l8.3-5.5c.7-.4 1.7.1 1.7 1v12.8c0 .9-1 1.4-1.7 1l-8.3-5.5v5.1c0 .6-.4 1-1 1s-1-.4-1-1z"/></svg>',
    next: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 5.5c0-.6-.4-1-1-1s-1 .4-1 1v5.1L7.7 5.1C7 4.7 6 5.2 6 6.1v11.8c0 .9 1 1.4 1.7 1l8.3-5.5v5.1c0 .6.4 1 1 1s1-.4 1-1z"/></svg>',
    back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    tick: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    x: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6L6 18"/></svg>',
    phones: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13.5" width="4.5" height="7" rx="2"/><rect x="17" y="13.5" width="4.5" height="7" rx="2"/></svg>',
    info: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/></svg>',
    cloudDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17a4 4 0 0 1-.6-8 5.5 5.5 0 0 1 10.6 1.2A3.6 3.6 0 0 1 17 17"/><path d="M12 11v7"/><path d="M9.2 15.4L12 18.2l2.8-2.8"/></svg>',
    playSm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    chevron: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>'
  };

  /* ---------- theme + font ---------- */
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    var bg = state.theme === 'dark' ? '#0b1426' : '#f8f4ea';
    /* لون الخلفية على <html> كمان عشان أول فريم يطلع بلون الثيم الصح */
    try { document.documentElement.style.backgroundColor = bg; } catch (e) { }
    var m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', bg);
    if (themeSwitch) themeSwitch.setAttribute('aria-checked', state.theme === 'dark' ? 'true' : 'false');
  }
  function applyFont() {
    document.documentElement.style.setProperty('--mushaf', state.fontSize + 'px');
    if (fontRange) fontRange.value = state.fontSize;
    if (fontVal) fontVal.textContent = toAr(state.fontSize);
    if (preview) preview.style.fontSize = state.fontSize + 'px';
  }

  /* ---------- index ---------- */
  var idxMode = 'surah';
  var textIndex = null;

  function setIdxMode(m) {
    idxMode = m;
    [[segSurah, 'surah'], [segJuz, 'juz'], [segRub, 'rub'], [segHizb, 'hizb']].forEach(function (pair) {
      if (!pair[0]) return;
      var on = pair[1] === m;
      pair[0].classList.toggle('on', on);
      pair[0].setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (m === 'juz' && !window.__LAQ_JUZ__) { loadScript(BASEURL + 'juz-data.js').then(function () { renderList(searchEl.value); }, function () { toast('مش قادر أحمّل فهرس الأجزاء'); }); }
    if (m === 'hizb' && !window.__LAQ_JUZ__) { loadScript(BASEURL + 'juz-data.js').then(function () { renderList(searchEl.value); }, function () { toast('مش قادر أحمّل فهرس الأجزاء'); }); }
    if (m === 'rub' && !window.__LAQ_RUB__) {
      loadScript(BASEURL + 'rub-data.js').then(function () { renderList(searchEl.value); }, function () { toast('مش قادر أحمّل فهرس الأرباع'); });
    }
    renderList(searchEl.value);
  }

  function renderJuzList(which) {
    var D = window.__LAQ_JUZ__ || {};
    var arr = which === 'juz' ? (D.juz || []) : which === 'hizb' ? (D.hizb || []) : (window.__LAQ_RUB__ || []);
    var label = which === 'juz' ? 'الجزء ' : which === 'hizb' ? 'الحزب ' : 'الربع ';
    var out = arr.map(function (ref, i) {
      var m = surahMeta(ref[0]);
      return '<li><div class="surah-item" data-goto="' + ref[0] + ':' + ref[1] + '" role="button" tabindex="0">' +
        '<span class="num">' + toAr(i + 1) + '</span>' +
        '<span class="body"><span class="nm">' + label + toAr(i + 1) + '</span>' +
        '<span class="mt">يبدأ من سورة ' + esc(m.name) + ' · الآية ' + num(ref[1]) + '</span></span>' +
        '</div></li>';
    });
    listEl.innerHTML = out.join('');
    noRes.hidden = arr.length > 0;
  }

  /* شكل تاني للبحث: الألف الخنجرية تتحوّل ألف (الصِّرَٰط -> الصراط، الكِتَٰب -> الكتاب)
     عشان الكلمات اللي الألف فيها بتتنطق تتلقى، والشكل الأول (بدونها) بيلاقي هذا/أولئك/لكن. */
  function normA(s) {
    return String(s)
      .replace(/\u0648\u0670/g, '\u0627')
      .replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g, '')
      .replace(/\u0670/g, '\u0627')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  function buildTextIndex() {
    if (textIndex) return textIndex;
    var T = window.__LAQ_TEXT__;
    if (!T || !T[1]) return null;
    var out = [];
    for (var n = 1; n <= 114; n++) {
      var arr = T[n] || [];
      for (var i = 0; i < arr.length; i++) {
        var src = (i === 0 && n !== 1 && n !== 9) ? stripBasmala(arr[i]) : arr[i];
        out.push({ n: n, a: i + 1, t: norm(src), t2: normA(src) });
      }
    }
    textIndex = out;
    return out;
  }

  var swrapQ = document.querySelector('.searchwrap');
  function srow(g, ref, tx) { return '<li class="ar-row" data-goto="' + g + '" role="button" tabindex="0"><span class="ar-ref">' + ref + '</span><span class="ar-tx">' + tx + '</span></li>'; }
  /* قصاصة نتيجة البحث تتمركز على الكلمة المطابقة — عشان الكلمة تبان في كل نتيجة */
  function snipAyah(body, query) {
    var words = String(body).split(/\s+/), k = 0, p = -1;
    if (query) {
      p = norm(body).indexOf(query);
      if (p < 0) p = normA(body).indexOf(query);
    }
    if (p > 0) {
      for (var i = 1; i <= words.length; i++) {
        if (norm(words.slice(0, i).join(' ')).length > p) { k = i - 1; break; }
      }
    }
    var start = Math.max(0, k - 3), end = Math.min(words.length, k + 13);
    var s = words.slice(start, end).join(' ');
    if (start > 0) s = '… ' + s;
    if (end < words.length) s = s + ' …';
    return s;
  }
  function searchAyahs(q, T) {
    var home = !T;
    T = T || { results: ayahResults, count: arCount, list: arList };
    var query = norm(q || '');
    if (!T.results) return;
    var qraw = (q || '').trim();
    if (home) {
      if (listEl) listEl.hidden = !!qraw;
      if (swrapQ) swrapQ.classList.toggle('srch-on', !!qraw);
    }
    if (!qraw) { T.results.hidden = true; T.list.innerHTML = ''; T.count.textContent = ''; return; }
    var qn = fromAr(query);
    var doText = query.length >= 3;
    var idx = doText ? buildTextIndex() : [];
    if (doText && !idx) {
      T.results.hidden = false;
      T.count.textContent = '';
      T.list.innerHTML = '<li class="ar-empty">جارٍ تجهيز فهرس النص…</li>';
      var done = false;
      var retry = function () {
        if (done) return; done = true;
        if (!buildTextIndex()) { T.list.innerHTML = '<li class="ar-empty">البحث في الآيات بيتحمّل… اكتب الكلمة تاني بعد لحظة</li>'; return; }
        searchAyahs(q, T);
      };
      loadAllText().then(retry).catch(function () { done = true; T.list.innerHTML = '<li class="ar-empty">البحث في الآيات محتاج نت مرة واحدة</li>'; });
      setTimeout(function () { if (!buildTextIndex() && !done) { done = true; T.list.innerHTML = '<li class="ar-empty">البحث في الآيات بيتحمّل… اكتب الكلمة تاني بعد لحظة</li>'; } }, 3000);
      return;
    }
    // reference form: 36:39 · ٣٦:٣٩ · يس 39 · يس:٣٩ · سورة يس 39 -> jump straight to that ayah
    var refSrc = qraw.replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
    var refM = /^\s*(?:(\d{1,3})\s*[:：]\s*(\d{1,3})|(.+?)\s*[:：]\s*(\d{1,3})|(.+?)\s+(\d{1,3}))\s*$/.exec(refSrc);
    if (refM) {
      var rn = 0, ra = 0;
      if (refM[1]) { rn = +refM[1]; ra = +refM[2]; }
      else {
        var refName = refM[3] || refM[5];
        var refAyah = refM[4] || refM[6];
        var nameQ = norm(String(refName).replace(/^سورة\s+/, ''));
        for (var s2 = 0; s2 < SURAHS.length; s2++) {
          if (norm(SURAHS[s2].name) === nameQ) { rn = SURAHS[s2].n; ra = +refAyah; break; }
        }
      }
      if (rn >= 1 && rn <= 114 && ra >= 1 && ra <= surahMeta(rn).ayahs) {
        var rm = surahMeta(rn);
        T.results.hidden = false;
        T.count.textContent = '(' + toAr(1) + ')';
        T.list.innerHTML = srow(rn + ':' + ra, 'سورة ' + esc(rm.name) + ' · ' + toAr(ra), 'الآية ' + toAr(ra) + ' من ' + toAr(rm.ayahs));
        return;
      }
    }

    var hits = [];
    for (var i = 0; doText && i < idx.length && hits.length < 60; i++) {
      if (idx[i].t.indexOf(query) > -1 || idx[i].t2.indexOf(query) > -1) hits.push(idx[i]);
    }
    var secs = [], tot = 0;
    var surRows = '';
    for (var si = 0; si < SURAHS.length; si++) {
      var sm = SURAHS[si];
      if (norm(sm.name).indexOf(query) > -1 || norm(sm.en).indexOf(query) > -1 || norm(sm.tr).indexOf(query) > -1 || String(sm.n) === fromAr(query)) {
        surRows += srow(sm.n + ':1', 'سورة ' + esc(sm.name), esc(sm.type) + ' · ' + ayahWord(sm.ayahs) + (sm.p1 ? ' · ص. ' + toAr(sm.p1) : ''));
      }
    }
    if (surRows) { secs.push('<li class="sr-h">السور (' + toAr(surRows.split('data-goto').length-1) + ')</li>' + surRows); tot++; }
    var JZ = (window.__LAQ_JUZ__ || {}).juz || [], jzRows = '', qnum = qn;
    if (!window.__LAQ_JUZ__ && qnum) loadScript(BASEURL + 'juz-data.js').then(function () { searchAyahs(q); }, function () { });
    for (var ji = 0; ji < JZ.length; ji++) {
      if (String(ji + 1) === qnum || ('الجزء ' + (ji + 1)) === query || ('الجزء ' + JUZ_WORDS[ji]) === query) {
        jzRows += srow(JZ[ji][0] + ':' + JZ[ji][1], 'الجزء ' + JUZ_WORDS[ji], esc('سورة ' + surahMeta(JZ[ji][0]).name + ' · الآية ' + num(JZ[ji][1])));
      }
    }
    if (jzRows) { secs.push('<li class="sr-h">الأجزاء (' + toAr(jzRows.split('data-goto').length-1) + ')</li>' + jzRows); tot++; }
    if (hits.length) {
      var ayRows = hits.map(function (h) {
        var body = ayahBody(h.n, h.a);
        var snippet = snipAyah(body, query);
        return srow(h.n + ':' + h.a, esc('سورة ' + surahMeta(h.n).name + ' · ' + toAr(h.a)), esc(snippet));
      }).join('');
      secs.push('<li class="sr-h">الآيات (' + toAr(hits.length) + (hits.length === 60 ? '+' : '') + ')</li>' + ayRows);
      tot++;
    }
    T.results.hidden = false;
    T.count.textContent = tot ? '' : '(٠)';
    T.list.innerHTML = secs.length ? secs.join('') : '<li class="ar-empty">مفيش نتايج للكلمة دي</li>';
  }

  function renderList(q) {
    if (idxMode === 'juz' || idxMode === 'hizb' || idxMode === 'rub') { renderJuzList(idxMode); return; }
    var query = norm(q || '');
    var out = [];
    if (!query) {
      for (var jz = 1; jz <= 30; jz++) {
        var items = [], i2;
        for (i2 = 0; i2 < SURAHS.length; i2++) {
          var q0 = SURAHS[i2];
          if ((q0.jz || 1) <= jz && (q0.jz2 || q0.jz || 1) >= jz) items.push(q0);
        }
        if (!items.length) continue;
        var starter = items[0];
        var jp0 = JUZP[jz - 1] || 0;
        out.push('<li class="jz-head"><span class="jz-b">الجزء ' + JUZ_WORDS[jz - 1] + '</span><span class="jz-t">' + esc(starter.name) + (jp0 ? ' · ص. ' + toAr(jp0) : '') + '</span></li>');
        for (i2 = 0; i2 < items.length; i2++) {
          var q = items[i2];
          var pgT = q.p1 ? (q.p1 === q.p2 ? 'ص. ' + toAr(q.p1) : 'ص. ' + toAr(q.p1) + '–' + toAr(q.p2)) : '';
          if ((q.jz || 1) === jz) {
            out.push('<li><a class="surah-card" href="surah/' + q.n + '/" data-n="' + q.n + '">' +
              '<span class="sc-num">' + toAr(q.n) + '</span>' +
              '<span class="sc-name" data-sn="' + q.n + '">' + esc(q.name) + '</span>' +
              '<span class="sc-meta">' + esc(q.type) + ' · ' + ayahWord(q.ayahs) + (pgT ? ' · ' + pgT : '') + '</span>' +
              '</a></li>');
          } else {
            out.push('<li><a class="surah-card surah-cont" href="surah/' + q.n + '/" data-n="' + q.n + '">' +
              '<span class="sc-cont-b">تابع</span>' +
              '<span class="sc-name">' + esc(q.name) + '</span>' +
              '<span class="sc-meta">بقية السورة في هذا الجزء</span>' +
              '</a></li>');
          }
        }
      }
      listEl.innerHTML = out.join('');
      noRes.hidden = true;
      return;
    }
    for (var i = 0; i < SURAHS.length; i++) {
      var s = SURAHS[i];
      var hit = !query || norm(s.name).indexOf(query) > -1 || norm(s.en).indexOf(query) > -1 || String(s.n) === query || norm(s.tr).indexOf(query) > -1;
      if (!hit) continue;
      var p1 = s.p1 || 0, p2 = s.p2 || 0;
      var pgTxt = p1 ? (p1 === p2 ? 'ص. ' + toAr(p1) : 'ص. ' + toAr(p1) + '–' + toAr(p2)) : '';
      out.push(
        '<li><a class="surah-card" href="surah/' + s.n + '/" data-n="' + s.n + '">' +
          '<span class="sc-num">' + toAr(s.n) + '</span>' +
          '<span class="sc-name" data-sn="' + s.n + '">' + esc(s.name) + '</span>' +
          '<span class="sc-meta">' + esc(s.type) + ' · ' + ayahWord(s.ayahs) + (pgTxt ? ' · ' + pgTxt : '') + '</span>' +
        '</a></li>'
      );
    }
    listEl.innerHTML = out.join('');
    noRes.hidden = out.length > 0;
  }

  function renderContinue() {
    if (!state.last || !state.last.n) { contEl.hidden = true; return; }
    contEl.hidden = false;
    var m = surahMeta(state.last.n);
    var pg = PAGES ? pageOfAyah(state.last.n, state.last.ayah || 1) : (m.p1 || 0);
    contTitle.textContent = m.name;
    if (contAyah) contAyah.textContent = (pg ? 'صفحة ' + toAr(pg) + ' · ' : '') + 'الآية ' + num(state.last.ayah || 1);
  }

  function showIndex() {
    if (state.audioSurah) { state.playerCollapsed = true; playerEl.hidden = true; updateFab(); }
    var rc = document.querySelectorAll('.rdbar, .pcap');
    for (var ri = 0; ri < rc.length; ri++) rc[ri].style.display = 'none';
    viewIndex.hidden = false;
    viewSurah.hidden = true;
    if (viewQadr) viewQadr.hidden = true;
    renderContinue();
    document.title = 'ليلة القدر · المصحف';
    window.scrollTo(0, 0);
  }

  /* ---------- text loading ---------- */
  var BASEURL = (function () {
    var sc = (document.currentScript && document.currentScript.src) || '';
    return sc.replace(/app\.js(\?.*)?$/, '');
  })();
  var TX = window.__LAQ_TX || (window.__LAQ_TX = {});
  var STATIC_SURAH = +(document.documentElement.getAttribute('data-surah') || 0) || (function () {
    var m = (location.pathname || '').match(/\/surah\/(\d+)\/?$/);
    return m ? +m[1] : 0;
  })();
  (function seedFromPage() {
    var el = document.getElementById('surah-data');
    if (!el) return;
    try {
      var j = JSON.parse(el.textContent);
      if (j && j.n && j.ayahs && j.ayahs.length) { TX[j.n] = j.ayahs; store.set('text.' + j.n, j.ayahs); }
    } catch (e) { }
  })();
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var sc = document.createElement('script');
      sc.src = src;
      sc.async = true;
      sc.onload = function () { resolve(); };
      sc.onerror = function () { reject(new Error('load failed')); };
      document.head.appendChild(sc);
    });
  }
  function cacheKey(n) { return 'text.' + n; }
  function getCached(n) {
    if (TX[n] && TX[n].length) return TX[n];
    var c = store.get(cacheKey(n), null);
    if (c && c.length) { TX[n] = c; return c; }
    return null;
  }
  function loadSurahText(n) {
    var c = getCached(n);
    if (c) return Promise.resolve(c);
    return loadScript(BASEURL + 'text/' + n + '.js').then(function () {
      var x = TX[n];
      if (!x || !x.length) throw new Error('empty');
      store.set(cacheKey(n), x);
      return x;
    });
  }
  var allTextPromise = null;
  function loadAllText() {
    if (window.__LAQ_TEXT__ && window.__LAQ_TEXT__[1]) return Promise.resolve(window.__LAQ_TEXT__);
    if (allTextPromise) return allTextPromise;
    allTextPromise = loadScript(BASEURL + 'quran-text.js').then(function () {
      var t = window.__LAQ_TEXT__;
      if (!t || !t[1]) throw new Error('empty');
      return t;
    }).catch(function (e) { allTextPromise = null; throw e; });
    return allTextPromise;
  }
  function apiText(n) {
    return fetch(API + n + '/quran-uthmani', { cache: 'default' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) {
        if (!j || !j.data || !j.data.ayahs) throw new Error('bad payload');
        var arr = j.data.ayahs.map(function (a) { return String(a.text).replace(/\uFEFF/g, '').trim(); });
        store.set(cacheKey(n), arr);
        return arr;
      });
  }
  function fetchText(n) {
    return loadSurahText(n).catch(function () { return apiText(n); });
  }

  /* ---------- reader ---------- */
  function renderSurah(n, ayahs) {
    state.cur = { n: n, arr: ayahs };
    setTimeout(paintKhatmah, 0);
    setTimeout(paintRails, 0);
    if (!khatmah && khAuto) khSet(n, 1);
    var m = surahMeta(n);
    var html = '<div class="surah-head">' +
      '<span class="sh-juz"></span>' +
      '<h2>سورة ' + esc(m.name) + '</h2>' +
      '<span class="sh-type">' + esc(m.type) + ' · ' + ayahWord(ayahs.length) + '</span></div>';
    if (n !== 1 && n !== 9) {
      html += '<div class="bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
    }
    var wc = 0;
    for (var wi = 0; wi < ayahs.length; wi++) wc += String(ayahs[wi]).split(/\s+/).length;
    html += '<p class="mushaf' + (wc < 60 ? ' mushaf-short' : '') + '">';
    for (var i = 0; i < ayahs.length; i++) {
      var body = (i === 0 && n !== 1 && n !== 9) ? stripBasmala(ayahs[i]) : ayahs[i];
      html += '<span class="ayah" id="a' + (i + 1) + '" data-n="' + (i + 1) + '">' + esc(body) +
        '\u00A0<span class="ayah-mark">﴿' + toAr(i + 1) + '﴾</span></span> ';
    }
    html += '</p><div class="reader-end" aria-hidden="true">۞</div>';
    readerBody.innerHTML = html;
    fillJuz(n);
    setTimeout(function () { buildInlineTf(n); }, 0);
  }

  function readerMessage(msg, retry) {
    readerBody.innerHTML = '<div class="reader-msg">' + esc(msg) +
      (retry ? '<br><button id="retry">إعادة المحاولة</button>' : '') + '</div>';
    if (retry) {
      var b = $('retry');
      if (b) b.onclick = function () { openSurah(state.surah, { restore: true, force: true }); };
    }
  }

  function showReaderChrome() {
    var rc = document.querySelectorAll('.rdbar, .pcap');
    for (var ri = 0; ri < rc.length; ri++) rc[ri].style.display = '';
  }
  function fillJuz(n) {
    var m = surahMeta(n);
    var put = function () {
      var el = document.querySelector('.sh-juz');
      if (el) el.textContent = 'الجزء ' + toAr(juzOfAyah(n, 1));
      if (readerMeta) readerMeta.textContent = 'الجزء ' + toAr(juzOfAyah(n, 1)) + ' · ' + m.type + ' · ' + ayahWord(m.ayahs);
    };
    if (window.__LAQ_JUZ__) { put(); return; }
    loadScript(BASEURL + 'juz-data.js').then(put, function () { });
  }
  function openSurah(n, opts) {
    opts = opts || {};
    if (!n || n < 1 || n > 114) { showIndex(); return; }
    state.surah = n;
    var m = surahMeta(n);
    viewIndex.hidden = true;
    viewSurah.hidden = false;
    /* بنعرض نص السورة، فالوضع الباين على الشاشة هو وضع السورة حتى لو وضع الصفحات متفضّل */
    document.body.classList.remove('pagemode');
    showReaderChrome();
    readerName.textContent = 'سورة ' + m.name;
    readerMeta.textContent = m.type + ' · ' + ayahWord(m.ayahs);
    document.title = 'سورة ' + m.name + ' · ليلة القدر';
    if (!(STATIC_SURAH === n && !location.hash) && location.hash !== '#/surah/' + n) {
      try { location.hash = '#/surah/' + n; } catch (e) { }
    }
    bindPlayerTo(n);

    var cached = getCached(n);
    if (cached && !opts.force) {
      renderSurah(n, cached);
      afterRender(n, opts);
      return;
    }
    readerBody.innerHTML = '<div class="reader-msg">جارٍ تحميل السورة…</div>';
    fetchText(n).then(function (arr) {
      if (state.surah !== n) return;
      renderSurah(n, arr);
      afterRender(n, opts);
    }).catch(function () {
      if (state.surah !== n) return;
      if (cached) { renderSurah(n, cached); afterRender(n, opts); return; }
      readerMessage(navigator.onLine === false
        ? 'مفيش اتصال بالإنترنت، والسورة دي مش محمّلة على الجهاز. من زر الإعدادات فوق حمّل السورة دي بس أو المصحف كامل، وتقرأ من غير نت.'
        : 'تعذّر تحميل نص السورة. لو النت واقف: السورة دي مش محمّلة على الجهاز — تقدر تحمّلها من زر الإعدادات فوق. لو النت شغال: جرّب تاني.', true);
    });
  }

  function afterRender(n, opts) {
    setTimeout(syncRdBar, 0);
    var saved = (opts && opts.goto) || (state.last && state.last.n === n ? state.last.ayah : (state.textPos[n] && state.textPos[n].a) || 0);
    window.scrollTo(0, 0);
    if (opts && opts.deep && saved > 0) {
      /* هبوط رابط آية: نتحرك فورًا (قبل أول رسم للمحتوى) ونفتح الشيت على طول */
      suppressSaveUntil = Date.now() + 2500;
      var dEl = ayahEl(saved);
      if (dEl) {
        dEl.scrollIntoView({ block: 'start' });
        if (!DEEP.quiet) openAyahSheet(n, saved);
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          if (state.surah !== n) return;
          var e2 = ayahEl(saved);
          if (e2) e2.scrollIntoView({ block: 'start' });
        });
      }
      if (khAuto) khSet(n, saved); else paintKhatmah();
      return;
    }
    if (saved > 1) {
      suppressSaveUntil = Date.now() + 1200;
      requestAnimationFrame(function () {
        var el = ayahEl(saved);
        if (el) {
          el.scrollIntoView({ block: 'start' });
          if (opts && opts.goto) {
            el.classList.add('flash');
            setTimeout(function () { el.classList.remove('flash'); }, 1600);
          }
        }
        if (opts && opts.goto && khAuto) khSet(n, saved); else paintKhatmah();
      });
    }
  }

  /* ---------- position memory ---------- */
  var saveTimer = null;
  var suppressSaveUntil = 0;
  function ayahEl(a, s) {
    return document.getElementById('a' + (s ? s + '-' : '') + a) ||
      document.getElementById('a' + (state.surah || 0) + '-' + a) ||
      document.getElementById('a' + a);
  }
  function currentAyah() {
    var els = readerBody.querySelectorAll('.ayah');
    if (!els.length) return 1;
    var line = (document.querySelector('.reader-bar').offsetHeight || 60) + 20;
    var cur = 1;
    for (var i = 0; i < els.length; i++) {
      if (els[i].getBoundingClientRect().top <= line) cur = +(els[i].getAttribute('data-n') || (i + 1)); else break;
    }
    return cur;
  }
  function savePosition() {
    if (!state.surah || viewSurah.hidden) return;
    if (Date.now() < suppressSaveUntil) return;
    var ayah = currentAyah();
    state.last = { n: state.surah, ayah: ayah, at: Date.now() };
    store.set('last', state.last);
    syncRdBar();
    state.textPos[state.surah] = { a: ayah, at: Date.now() };
    store.set('textPos', state.textPos);
    var dk = 'wpos.' + todayKey() + '.' + state.surah;
    var prev = store.get(dk, 0) || 0;
    /* القفز مش قراءة: بنحتسب الفرق بس لو خطوة طبيعية (شاشة أو أقل) */
    if (ayah > prev && (ayah - prev) <= 15) { addWird(ayah - prev); store.set(dk, ayah); }
    else if (ayah > prev) { store.set(dk, ayah); }
  }
  function flushPosition() {
    suppressSaveUntil = 0;
    savePosition();
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (viewSurah.hidden) return;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(savePosition, 350);
    });
  }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { flushPosition(); saveAudioPos(); } });
  window.addEventListener('pagehide', function () { flushPosition(); saveAudioPos(); });

  /* ---------- ayah actions ---------- */
  var sheetAyah = $('sheet-ayah'), ayahPreview = $('ayah-preview'), ayahSheetTitle = $('ayah-sheet-title');
  var tfName = $('tf-name'), tfText = $('tf-text'), tfSrc = $('tf-src'), tfMore = $('tf-more'), tfChips = $('tf-chips');
  var actCopy = $('act-copy'), actShare = $('act-share'), actMark = $('act-mark'), actMarkLabel = $('act-mark-label');
  var toastEl = $('toast'), marksEl = $('marks'), marksList = $('marks-list'), marksCount = $('marks-count');
  /* أسماء الفواصل بتتحفظ — الواجهة بتقول «دوسة على الاسم تعدّله» فالتعديل لازم يفضل */
  var MK_NAMES = store.get('mkNames', {}) || {};
  function paintMkNames() {
    var rows = document.querySelectorAll('#mk-card .mk-row');
    for (var i = 0; i < rows.length; i++) {
      var k = rows[i].getAttribute('data-mkf');
      var el = rows[i].querySelector('.mk-nm');
      if (el && MK_NAMES[k]) el.textContent = MK_NAMES[k];
    }
    var lbl = $('act-mark-label');
    if (lbl && MK_NAMES.red) lbl.textContent = 'الفاصل ' + MK_NAMES.red;
  }
  (function bindMkRename() {
    var rows = document.querySelectorAll('#mk-card .mk-row');
    for (var i = 0; i < rows.length; i++) {
      (function (row) {
        var nm = row.querySelector('.mk-nm');
        if (!nm) return;
        nm.addEventListener('click', function (e) {
          if (!mkEditOn) return;
          e.preventDefault(); e.stopPropagation();
          var k = row.getAttribute('data-mkf');
          var v = window.prompt('اسم الفاصل', nm.textContent.trim());
          if (v && v.trim()) { MK_NAMES[k] = v.trim().slice(0, 20); store.set('mkNames', MK_NAMES); paintMkNames(); }
        });
      })(rows[i]);
    }
  })();
  var mkEdit = $('mk-edit'), mkCard = $('mk-card');
  var mkEditOn = false;
  var mkSel = {}, mkConfirmOn = false;
  var mkSelBar = $('mk-sel'), mkAllBtn = $('mk-all'), mkDelBtn = $('mk-del');
  var mkEcolors = $('mk-ecolors'), mkHintEl = $('mk-hint'), mkConfirmEl = $('mk-confirm');
  function mkSelCount() { var n = 0; Object.keys(mkSel).forEach(function (k) { if (mkSel[k]) n++; }); return n; }
  function mkSyncBar() {
    var n = mkSelCount();
    if (mkSelBar) mkSelBar.hidden = !mkEditOn;
    if (mkDelBtn) { mkDelBtn.textContent = 'حذف (' + toAr(n) + ')'; mkDelBtn.disabled = !n; }
    if (mkEcolors) { mkEcolors.hidden = !mkEditOn; mkEcolors.classList.toggle('off', !n); }
    if (mkHintEl) mkHintEl.hidden = !mkEditOn;
    if (mkConfirmEl && !mkConfirmOn) mkConfirmEl.hidden = true;
  }
  var selected = null;
  var marks = store.get('marks', []);
  if (!Array.isArray(marks)) marks = [];
  var favs = store.get('favs', []);
  if (!Array.isArray(favs)) favs = [];
  var favsEl = $('favs'), favsList = $('favs-list'), favsCount = $('favs-count'), actStar = $('act-star');

  function ayahBody(n, i) {
    var arr = state.cur && state.cur.n === n ? state.cur.arr : null;
    if (!arr) {
      var T = window.__LAQ_TEXT__;
      if (T && T[n] && T[n].length) arr = T[n];
      else arr = getCached(n);
    }
    if (!arr || !arr[i - 1]) return '';
    var t = arr[i - 1];
    return (i === 1 && n !== 1 && n !== 9) ? stripBasmala(t) : t;
  }
  function ayahRef(n, i) { return 'سورة ' + surahMeta(n).name + ' — الآية ' + num(i); }
  function surahUrl(n) { return BASEURL + 'surah/' + n + '/'; }
  function ayahShareText(n, i) {
    return '﴿' + ayahBody(n, i) + '﴾\n' + ayahRef(n, i) + '\n' + surahUrl(n) + '?a=' + i;
  }
  function shareSurah() {
    var n = state.surah || 1;
    var t = 'سورة ' + surahMeta(n).name + ' — ليلة القدر\n' + surahUrl(n);
    if (navigator.share) navigator.share({ text: t, url: surahUrl(n) }).catch(function () { copyText(t + '\n' + surahUrl(n)).then(function () { toast('مفيش مشاركة — اتنسخ'); }, function () { }); });
    else copyText(t).then(function () { toast('اتنسخ لينك السورة'); });
  }
  var toastTimer = null;
  function toast(msg, sub) {
    if (!toastEl) return;
    if (sub) toastEl.innerHTML = '<b>' + esc(msg) + '</b><span>' + esc(sub) + '</span>';
    else toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2000);
  }
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).catch(function () { return legacyCopy(t); });
    }
    return Promise.resolve(legacyCopy(t));
  }
  function legacyCopy(t) {
    try {
      var ta = document.createElement('textarea');
      ta.value = t;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) { }
  }
  var MK_COLORS = { red: '#B37419', yellow: '#A9502F', green: '#6B7440', blue: '#2B3A55' };
  var MK_COLORS_DARK = { red: '#E0AE55', yellow: '#D98B63', green: '#A8B472', blue: '#8FA6C9' };
  var KH_COLOR = '#e0be7a';
  function mkPalette() { return (state.theme === 'dark') ? MK_COLORS_DARK : MK_COLORS; }
  function markColor(m) { var p = mkPalette(); return (m && p[m.c]) || p.red; }
  function findMark(n, i) {
    for (var k = 0; k < marks.length; k++) if (marks[k].n === n && marks[k].a === i) return marks[k];
    return null;
  }
  function isMarked(n, i) { return !!findMark(n, i); }
  /* ---------- the mark itself, drawn on the page margin ---------- */
  function paintRails() {
    var box = $('mk-rails');
    if (!box) return;
    if (viewSurah.hidden || !readerBody) { box.innerHTML = ''; return; }
    var els = readerBody.querySelectorAll('.ayah');
    if (!els.length) { box.innerHTML = ''; return; }
    var items = [];
    if (khatmah) items.push({ n: khatmah.n, a: khatmah.a, c: KH_COLOR });
    for (var k = 0; k < marks.length; k++) items.push({ n: marks[k].n, a: marks[k].a, c: markColor(marks[k]) });
    var frag = document.createDocumentFragment(), vh = window.innerHeight;
    for (var j = 0; j < items.length; j++) {
      var it = items[j], el = null;
      for (var i = 0; i < els.length; i++) {
        if (+els[i].getAttribute('data-n') === it.a && (+els[i].getAttribute('data-s') || state.surah) === it.n) { el = els[i]; break; }
      }
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      var rail = document.createElement('i');
      rail.className = 'mk-rail';
      rail.style.top = Math.round(r.top) + 'px';
      rail.style.setProperty('--mk', it.c);
      frag.appendChild(rail);
    }
    box.innerHTML = '';
    box.appendChild(frag);
  }
  function scheduleRails() {
    if (scheduleRails.pending) return;
    scheduleRails.pending = true;
    requestAnimationFrame(function () { scheduleRails.pending = false; paintRails(); });
  }
  /* ---------- tafsir ---------- */
  var TAFSIRS = [
    { key: 'muyassar', name: 'الميسر', embedded: true, file: 'tafsir-muyassar.js', src: 'مجمع الملك فهد لطباعة المصحف الشريف — عبر alquran.cloud (edition ar.muyassar)' },
    { key: 'saadi', name: 'السعدي', qid: 91, src: 'تيسير الكريم الرحمن — عبر Quran.com' },
    { key: 'ibnkathir', name: 'ابن كثير', qid: 14, src: 'تفسير القرآن العظيم — عبر Quran.com' },
    { key: 'tabari', name: 'الطبري', qid: 15, src: 'جامع البيان — عبر Quran.com' },
    { key: 'qurtubi', name: 'القرطبي', qid: 90, src: 'الجامع لأحكام القرآن — عبر Quran.com' },
    { key: 'baghawi', name: 'البغوي', qid: 94, src: 'معالم التنزيل — عبر Quran.com' },
    { key: 'wasit', name: 'الوسيط', qid: 93, src: 'التفسير الوسيط — عبر Quran.com' }
  ];
  function tfByKey(k) {
    for (var i = 0; i < TAFSIRS.length; i++) if (TAFSIRS[i].key === k) return TAFSIRS[i];
    return TAFSIRS[0];
  }
  var tfSel = store.get('tafsir', 'muyassar');
  if (typeof tfSel !== 'string' || !tfByKey(tfSel)) tfSel = 'muyassar';
  var tfLoading = {};
  function tfCacheKey(t, n, a) { return 'tfc.' + t.key + '.' + n + '.' + a; }
  function stripTags(h) {
    return String(h || '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }
  var TFM = window.__LAQ_TFM || (window.__LAQ_TFM = {});
  function loadMuyassar(n) {
    if (TFM[n] && TFM[n].length) return Promise.resolve(TFM[n]);
    var c = store.get('tfm.' + n, null);
    if (c && c.length) { TFM[n] = c; return Promise.resolve(c); }
    return loadScript(BASEURL + 'tafsir/muyassar/' + n + '.js').then(function () {
      var x = TFM[n];
      if (!x || !x.length) throw new Error('empty');
      store.set('tfm.' + n, x);
      return x;
    });
  }
  function renderTfChips() {
    if (!tfChips) return;
    tfChips.innerHTML = TAFSIRS.map(function (t) {
      return '<button class="tf-chip' + (t.key === tfSel ? ' on' : '') + '" type="button" data-tf="' + t.key + '">' + esc(t.name) + '</button>';
    }).join('');
  }
  /* ---------- التفسير المتداخل: كل آية في كارت وتفسيرها تحتها (spec 17) ---------- */
  var inlineTfOn = store.get('inlineTf', false) === true;
  function inlineTfText(t, n, a, cb) {
    if (t.embedded) {
      loadMuyassar(n).then(function (arr) { cb((arr && arr[a - 1]) || ''); }).catch(function () { cb(''); });
      return;
    }
    var ck = tfCacheKey(t, n, a);
    var cached = store.get(ck, null);
    if (cached) { cb(cached); return; }
    fetch('https://api.qurancdn.com/api/qdc/tafsirs/' + t.qid + '/by_ayah/' + n + ':' + a, { cache: 'default' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) {
        var tx = (j && j.tafsir && j.tafsir.text) || '';
        tx = String(tx).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (tx) { try { store.set(ck, tx); } catch (e) { } }
        cb(tx);
      }).catch(function () { cb(''); });
  }
  function buildInlineTf(n) {
    var old = document.getElementById('inline-tf-list');
    if (old) old.parentNode.removeChild(old);
    var m = document.querySelector('#reader-body .mushaf');
    if (!m) return;
    if (!inlineTfOn) { m.hidden = false; return; }
    var list = document.createElement('div');
    list.id = 'inline-tf-list';
    list.className = 'itf-list';
    var spans = m.querySelectorAll('.ayah');
    for (var i = 0; i < spans.length; i++) {
      var sp = spans[i], an = +sp.getAttribute('data-n');
      var card = document.createElement('div');
      card.className = 'itf-card'; card.setAttribute('data-n', an);
      var tx = document.createElement('p');
      tx.className = 'itf-ayah';
      // keep the same ornate ayah mark the reader uses, not a bare number
      tx.innerHTML = sp.innerHTML;
      var body = document.createElement('div');
      body.className = 'itf-body'; body.textContent = '…';
      card.appendChild(tx); card.appendChild(body); list.appendChild(card);
    }
    m.hidden = true;
    m.parentNode.insertBefore(list, m.nextSibling);
    var t = tfByKey(tfSel);
    var io = null;
    function load(card) {
      var an = +card.getAttribute('data-n');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      (function (cardEl, ayahN) {
        var openIt = function (e) {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          var sp2 = document.getElementById('a' + (n) + '-' + ayahN) || document.getElementById('a' + ayahN);
          if (sp2) { sp2.classList.add('sel'); sp2.scrollIntoView({ block: 'center' }); }
          openAyahSheet(n, ayahN);
        };
        cardEl.addEventListener('click', openIt);
        cardEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') openIt(e); });
      })(card, an);
      var body = card.querySelector('.itf-body');
      if (card.getAttribute('data-done') === '1') return;
      card.setAttribute('data-done', '1');
      inlineTfText(t, n, an, function (txt) {
        body.textContent = txt || 'مفيش تفسير محمّل للآية دي — محتاج نت مرة واحدة.';
      });
    }
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } });
      }, { rootMargin: '300px' });
      [].forEach.call(list.children, function (c) { io.observe(c); });
    } else {
      [].forEach.call(list.children, load);
    }
  }

  function showTafsir() {
    if (!selected) return;
    var t = tfByKey(tfSel);
    tfName.textContent = t.name;
    renderTfChips();
    tfText.textContent = 'جارٍ تحميل التفسير…';
    tfSrc.textContent = '';
    var n = selected.n, a = selected.a;
    if (t.embedded) {
      loadMuyassar(n).then(function (arr) {
        if (!selected || selected.n !== n || selected.a !== a) return;
        tfText.textContent = (arr && arr[a - 1]) || 'لا يوجد تفسير لهذه الآية في هذا التفسير.';
        tfSrc.textContent = 'المصدر: ' + t.src;
      }).catch(function () {
        tfText.textContent = 'التفسير مش محمّل على الجهاز ومفيش اتصال. اتصل بالنت مرة واحدة وهو هيتحفظ للاستخدام أوفلاين.';
      });
      return;
    }
    var ck = tfCacheKey(t, n, a);
    var cached = store.get(ck, null);
    if (cached) {
      tfText.textContent = cached;
      tfSrc.textContent = 'المصدر: ' + t.src;
      return;
    }
    fetch('https://api.qurancdn.com/api/qdc/tafsirs/' + t.qid + '/by_ayah/' + n + ':' + a, { cache: 'default' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (j) {
        var txt = stripTags(j && j.tafsir && j.tafsir.text);
        if (!txt) throw new Error('empty');
        store.set(ck, txt);
        if (!selected || selected.n !== n || selected.a !== a || tfSel !== t.key) return;
        tfText.textContent = txt;
        tfSrc.textContent = 'المصدر: ' + t.src;
      })
      .catch(function () {
        if (!selected || selected.n !== n || selected.a !== a) return;
        tfText.textContent = 'مش قادر أجيب التفسير ده دلوقتي (محتاج اتصال أول مرة، وبعدها بيتحفظ).';
        tfSrc.textContent = '';
      });
  }

  function openAyahSheet(n, i) {
    selected = { n: n, a: i };
    setTimeout(renderNote, 0);
    var prev = document.querySelectorAll('#reader-body .ayah.sel');
    for (var k = 0; k < prev.length; k++) prev[k].classList.remove('sel');
    var el = document.getElementById('a' + i);
    if (el) el.classList.add('sel');
    ayahSheetTitle.innerHTML = esc(surahMeta(n).name) + ': <span class="ay-num">' + num(i) + '</span>';
    ayahPreview.textContent = ayahBody(n, i);
    showTafsir();
    syncMarkBtn();
    syncStarBtn();
    openSheet(sheetAyah);
  }
  var mkColorsEl = $('mk-colors');
  function syncMarkBtn() {
    if (!selected || !actMark) return;
    var cur = findMark(selected.n, selected.a);
    actMark.classList.toggle('on', !!cur);
    actMarkLabel.textContent = cur ? 'شيل الفاصل' : 'الفاصل العنبري';
    var subEl = $('act-mark-sub');
    if (subEl) {
      if (cur) {
        var mm = latestMarkOfColor(markKey(cur));
        subEl.textContent = mm ? (markWhen(mm.at) + ' · ' + surahMeta(mm.n).name + ': ' + num(mm.a) + (PAGES ? ' - الصفحة ' + num(pageOfAyah(mm.n, mm.a)) : '')) : '';
      } else {
        var lm = latestMarkOfColor('red');
        subEl.textContent = lm ? ('آخر عنبري: ' + markWhen(lm.at) + ' · ' + surahMeta(lm.n).name + ': ' + num(lm.a)) : 'مفيش فاصل عنبري لسه';
      }
    }
    actMark.setAttribute('aria-pressed', cur ? 'true' : 'false');
    if (mkColorsEl) {
      var dots = mkColorsEl.querySelectorAll('[data-mkc]');
      for (var i = 0; i < dots.length; i++) {
        dots[i].setAttribute('aria-pressed', cur && cur.c === dots[i].getAttribute('data-mkc') ? 'true' : 'false');
      }
    }
  }
  function toggleMark(n, i, color) {
    var cur = findMark(n, i);
    // spec 6: one separator per colour. Tapping the same colour on the same ayah removes it,
    // picking a colour on another ayah moves that colour's separator.
    if (cur && (!color || (cur.c || 'red') === color)) {
      marks = marks.filter(function (m) { return !(m.n === n && m.a === i); });
      toast('اتشال الفاصل');
    } else if (cur) {
      cur.c = color;
      toast('اتغير لون الفاصل');
    } else {
      var col = color || 'red';
      marks = marks.filter(function (m) { return (m.c || 'red') !== col; });
      marks.unshift({ n: n, a: i, c: col, at: Date.now() });
      marks = marks.slice(0, 50);
      toast('اتحط الفاصل');
    }
    store.set('marks', marks);
    syncMarkBtn();
    renderMarks();
    paintRails();
  }
  function isFav(n, i) {
    for (var k = 0; k < favs.length; k++) if (favs[k].n === n && favs[k].a === i) return true;
    return false;
  }
  function syncStarBtn() {
    if (!selected || !actStar) return;
    var on = isFav(selected.n, selected.a);
    actStar.classList.toggle('on', on);
    actStar.setAttribute('aria-pressed', on ? 'true' : 'false');
    actStar.setAttribute('aria-label', on ? 'شيل من المفضلة' : 'أضف للمفضلة');
  }
  function toggleFav(n, i) {
    if (isFav(n, i)) {
      favs = favs.filter(function (m) { return !(m.n === n && m.a === i); });
      toast('اتشالت من المفضلة');
    } else {
      favs.unshift({ n: n, a: i, at: Date.now() });
      favs = favs.slice(0, 200);
      toast('اتضافت للمفضلة');
    }
    store.set('favs', favs);
    syncStarBtn();
    renderFavs();
  }
  function renderFavs() {
    if (!favsEl) return;
    var fe = $('favs-empty');
    if (fe) fe.hidden = !!favs.length;
    if (!favs.length) { favsEl.hidden = false; favsList.innerHTML = ''; if (favsCount) favsCount.textContent = ''; return; }
    favsEl.hidden = false;
    favsCount.textContent = toAr(favs.length) + ' آية';
    favsList.innerHTML = favs.map(function (m, idx) {
      return '<li class="mark-row" data-fav="' + idx + '">' +
        '<span class="mk-dot-c star" aria-hidden="true">★</span>' +
        '<span class="mt">' + esc('سورة ' + surahMeta(m.n).name + ' — الآية ' + num(m.a)) + '</span>' +
        '<span class="md">' + markDate(m.at) + '</span>' +
        '<button class="mx" type="button" data-favx="' + idx + '" aria-label="حذف من المفضلة">✕</button>' +
        '</li>';
    }).join('');
  }
  function markDate(ts) {
    try { return new Date(ts).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }); } catch (e) { return ''; }
  }
  var mkFilter = '';
  function markKey(m) { return MK_COLORS[m.c] ? m.c : 'red'; }
  function latestMarkOfColor(k) {
    var best = null;
    marks.forEach(function (m) { if (markKey(m) === k && (!best || (m.at || 0) > (best.at || 0))) best = m; });
    return best;
  }
  function markWhen(ts) {
    if (!ts) return '';
    var d = new Date(ts), now = new Date();
    var d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var t0 = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    var diff = Math.round((d0 - t0) / 86400000);
    var hh = d.getHours();
    var part = hh < 12 ? 'الصبح' : hh < 17 ? 'الظهر' : hh < 20 ? 'المساء' : 'بالليل';
    if (diff === 0) return 'النهاردة ' + part;
    if (diff === 1) return 'أمس ' + part;
    if (diff < 7) return 'من ' + toAr(diff) + ' أيام ' + part;
    return num(d.getDate()) + '/' + num(d.getMonth() + 1);
  }
  function markTime(ts) {
    try {
      var d = new Date(ts);
      var h = d.getHours(), mm = d.getMinutes(), sfx = h < 12 ? 'ص' : 'م';
      var h12 = h % 12; if (h12 === 0) h12 = 12;
      return toAr(h12) + ':' + toAr(String(mm).padStart(2, '0')) + ' ' + sfx;
    } catch (e) { return ''; }
  }
  function markLine(m) {
    var pg = PAGES ? ' - الصفحة ' + num(pageOfAyah(m.n, m.a)) : '';
    return markTime(m.at) + ' ' + surahMeta(m.n).name + ': ' + num(m.a) + pg;
  }
  function renderMarks() {
    var mst = $('marks-state');
    if (mst) mst.textContent = marks.length ? toAr(marks.length) + ' فاصل محفوظ على الجهاز — تصدّرها كملف أو تستوردها على جهاز تاني.' : 'مفيش فواصل لسه. اضغط على آية واختار «الفاصل العنبري» أو «فاصل آخر…».';
    if (marks.length && !PAGES) loadPages().then(renderMarks, function () { });
    var latest = {};
    marks.forEach(function (m) { var k = markKey(m); if (!latest[k] || (m.at || 0) > (latest[k].at || 0)) latest[k] = m; });
    var rows = document.querySelectorAll('.mk-row');
    for (var r = 0; r < rows.length; r++) {
      var k2 = rows[r].getAttribute('data-mkf'), m2 = latest[k2];
      rows[r].classList.toggle('used', !!m2);
      var sub = rows[r].querySelector('[data-mksub]');
      if (sub) sub.textContent = m2 ? markLine(m2) : '';
    }
    if (marksEl) marksEl.hidden = false;
    if (mkEdit) mkEdit.hidden = !marks.length;
    if (mkCard) mkCard.hidden = mkEditOn;
    if (!marksList) return;
    if (!marks.length || !mkEditOn) { marksList.innerHTML = ''; marksList.hidden = true; mkSel = {}; mkConfirmOn = false; mkSyncBar(); return; }
    marksList.hidden = false;
    marksList.innerHTML = marks.map(function (m, idx) {
      var on = !!mkSel[idx];
      return '<li class="mark-row' + (on ? ' sel' : '') + '" data-mi="' + idx + '">' +
        '<button class="mcb' + (on ? ' on' : '') + '" type="button" data-misel="' + idx + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="تحديد الفاصل"></button>' +
        '<button class="mk-dot-c ' + markKey(m) + '" type="button" data-midot="' + idx + '" aria-label="تغيير لون الفاصل"></button>' +
        '<span class="mt" data-miname="' + idx + '">' + esc(m.nm || (surahMeta(m.n).name + ': ' + num(m.a))) + '</span>' +
        '<span class="md">' + markDate(m.at) + '</span>' +
        '</li>';
    }).join('');
    mkSyncBar();
  }
  function ayahImageBlob(n, a, cb) {
    var text = ayahBody(n, a);
    if (!text) { cb(null); return; }
    var W = 1080, pad = 72, fs = 46, lh = fs * 1.85;
    var cv = document.createElement('canvas');
    var ctx = cv.getContext('2d');
    var font = fs + 'px "Amiri Quran", "Traditional Arabic", serif';
    var draw = function () {
      ctx.font = font;
      // wrap
      var words = text.split(/\s+/), lines = [], line = '';
      for (var i = 0; i < words.length; i++) {
        var t = line ? line + ' ' + words[i] : words[i];
        if (ctx.measureText(t).width > W - pad * 2 && line) { lines.push(line); line = words[i]; }
        else line = t;
      }
      if (line) lines.push(line);
      var H = pad * 2 + 110 + lines.length * lh + 90;
      cv.width = W; cv.height = H;
      ctx = cv.getContext('2d');
      ctx.fillStyle = '#0b1426';
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = '#e0be7a'; ctx.lineWidth = 4;
      ctx.strokeRect(18, 18, W - 36, H - 36);
      ctx.fillStyle = '#e0be7a';
      ctx.font = '34px "Amiri Quran", serif';
      ctx.textAlign = 'center';
      ctx.fillText('سورة ' + surahMeta(n).name + ' — الآية ' + num(a), W / 2, pad + 30);
      ctx.fillStyle = '#ece7dc';
      ctx.font = font;
      ctx.direction = 'rtl';
      var blockTop = (H - 90 - lines.length * lh) / 2 + lh * 0.75;
      for (var j = 0; j < lines.length; j++) {
        ctx.fillText(lines[j], W / 2, blockTop + j * lh);
      }
      ctx.fillStyle = '#98a5bb';
      ctx.font = '26px "Amiri Quran", serif';
      ctx.fillText('ليلة القدر · laylat-al-qadr.pages.dev', W / 2, H - 42);
      try { cv.toBlob(function (b) { cb(b); }, 'image/png'); } catch (e) { cb(null); }
    };
    if (document.fonts && document.fonts.load) {
      document.fonts.load(font).then(draw).catch(draw);
    } else draw();
  }
  function shareAyahImage() {
    if (!selected) return;
    var n = selected.n, a = selected.a;
    ayahImageBlob(n, a, function (blob) {
      if (!blob) { toast('مش قادر أعمل الصورة'); return; }
      var file = new File([blob], 'ayah-' + n + '-' + a + '.png', { type: 'image/png' });
      var saveFile = function () {
        var u2 = URL.createObjectURL(blob);
        var l2 = document.createElement('a');
        l2.href = u2; l2.download = file.name;
        document.body.appendChild(l2); l2.click(); l2.remove();
        setTimeout(function () { URL.revokeObjectURL(u2); }, 5000);
        toast('اتنزلت صورة الآية');
      };
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: ayahRef(n, a) }).catch(function () { saveFile(); });
        return;
      }
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url; link.download = file.name;
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('الصورة اتحفظت');
    });
  }

  function marksExport() {
    var out = {
      app: 'laylat-al-qadr', kind: 'marks', version: 1,
      exportedAt: new Date().toISOString(),
      marks: marks.map(function (m) { return { surah: m.n, ayah: m.a, color: m.c || 'red', at: m.at }; })
    };
    try {
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'laylat-al-qadr-marks-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('العلامات اتصدّرت في ملف JSON');
    } catch (e) { toast('مش قادر أصدّر العلامات'); }
  }
  function marksImport(file) {
    if (!file) return;
    var fr = new FileReader();
    fr.onload = function () {
      var added = 0;
      try {
        var j = JSON.parse(String(fr.result));
        var arr = Array.isArray(j) ? j : (j && Array.isArray(j.marks) ? j.marks : null);
        if (!arr) throw new Error('bad');
        var seen = {};
        marks.forEach(function (m) { seen[m.n + ':' + m.a] = 1; });
        arr.forEach(function (m) {
          if (!m || typeof m !== 'object') return;
          var n = Math.trunc(+(m.surah != null ? m.surah : m.n));
          var a = Math.trunc(+(m.ayah != null ? m.ayah : m.a));
          if (!(n >= 1 && n <= 114)) return;
          if (!(a >= 1 && a <= surahMeta(n).ayahs)) return;
          if (seen[n + ':' + a]) return;
          seen[n + ':' + a] = 1;
          var at = +(m.at || 0);
          marks.unshift({ n: n, a: a, c: MK_COLORS[m.color] ? m.color : 'red', at: (at > 0 && at < 4e12) ? at : Date.now() });
          added++;
        });
        marks = marks.slice(0, 200);
        store.set('marks', marks);
        renderMarks();
        toast(added ? 'اتضاف ' + toAr(added) + ' علامة' : 'مفيش علامات جديدة في الملف');
      } catch (e) { toast('الملف مش صالح'); }
    };
    fr.onerror = function () { toast('مش قادر أقرأ الملف'); };
    fr.readAsText(file);
  }
  function gotoAyah(n, a) {
    if (pageMode && PAGES) {
      var p = pageOfAyah(n, a);
      if (p !== curPage || state.surah !== n || !ayahEl(a, n)) {
        renderPage(p, { goto: a });
        return;
      }
    }
    if (state.surah === n && !viewSurah.hidden) {
      suppressSaveUntil = Date.now() + 900;
      var el = document.getElementById('a' + a);
      if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); setTimeout(function () { el.classList.remove('flash'); }, 1600); }
      if (khAuto) khSet(n, a); else paintKhatmah();
      return;
    }
    openSurah(n, { goto: a });
  }

  /* ---------- daily reminder (in-app, no server) ---------- */
  var rem = store.get('reminder', { on: false, hour: 6, day: '' });
  function remToday() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  var MAGHRIB_CACHE = { key: '', at: null };
  var prayerPromise = null;
  function loadPrayer() {
    if (window.__LAQ_PRAYER__) return Promise.resolve(window.__LAQ_PRAYER__);
    if (!prayerPromise) prayerPromise = loadScript(BASEURL + 'prayer.js').then(function () {
      return window.__LAQ_PRAYER__;
    }).catch(function () { prayerPromise = null; return null; });
    return prayerPromise;
  }
  function remMaghrib() {
    var key = remToday();
    if (MAGHRIB_CACHE.key === key) return MAGHRIB_CACHE.at;
    if (!window.__LAQ_PRAYER__) {
      loadPrayer().then(function (P) { if (P) { MAGHRIB_CACHE.key = ''; renderReminder(); } });
      return null;
    }
    var tz = 'Africa/Cairo';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) { }
    var c = store.get('coords', null) || window.__LAQ_PRAYER__.coordsFor(tz);
    var t = null;
    try { t = window.__LAQ_PRAYER__.maghrib(new Date(), c.lat, c.lon); } catch (e) { t = null; }
    MAGHRIB_CACHE.key = key;
    MAGHRIB_CACHE.at = t;
    return t;
  }
  function remMinutes() {
    if (rem.hour === 18) {
      var t = remMaghrib();
      if (t) return t.getHours() * 60 + t.getMinutes();
    }
    return rem.hour * 60;
  }
  function fmtClock(t) {
    var h = t.getHours(), m = t.getMinutes();
    var ap = h < 12 ? 'ص' : 'م';
    var h12 = h % 12; if (h12 === 0) h12 = 12;
    return toAr(h12) + ':' + toAr(String(m).padStart(2, '0')) + ' ' + ap;
  }
  function remDue() {
    if (!rem.on) return false;
    var now = new Date();
    if (now.getHours() * 60 + now.getMinutes() < remMinutes()) return false;
    return rem.day !== remToday();
  }
  // optional browser notification: only after the user turns the reminder on and grants permission
  function notifyReminder(title, body) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      new Notification(title, { body: body, icon: 'icons/icon-192.png', tag: 'laq-reminder' });
    } catch (e) { }
  }
  function askNotify() {
    try {
      if (!('Notification' in window)) return;
      if (Notification.permission === 'default') Notification.requestPermission();
    } catch (e) { }
  }

  function renderReminder() {
    var sw = $('rem-switch'), times = $('rem-times'), banner = $('rem-banner');
    if (sw) sw.setAttribute('aria-checked', rem.on ? 'true' : 'false');
    if (times) times.hidden = !rem.on;
    var chips = document.querySelectorAll('[data-h]');
    for (var i = 0; i < chips.length; i++) chips[i].classList.toggle('on', +chips[i].getAttribute('data-h') === rem.hour);
    if (banner) banner.hidden = !remDue();
    var tx = $('rem-text');
    if (tx) {
      var lbl = '';
      if (rem.on) {
        var mt = rem.hour === 18 ? remMaghrib() : null;
        lbl = mt ? ' (بعد المغرب ' + fmtClock(mt) + ')' : ' (بعد ' + toAr(rem.hour) + ':٠٠)';
      }
      tx.textContent = 'تذكير: وقت الورد اليومي' + lbl;
      if (remDue() && store.get('remNotified', '') !== remToday()) {
        store.set('remNotified', remToday());
        notifyReminder('ليلة القدر', 'وقت الورد اليومي' + lbl);
      }
    }
  }
  function remDone() {
    rem.day = remToday();
    store.set('reminder', rem);
    renderReminder();
  }

  /* ---------- ayah notes ---------- */
  var notes = store.get('notes', {});
  if (!notes || typeof notes !== 'object') notes = {};
  function noteKey(n, a) { return n + ':' + a; }
  function renderNote() {
    var box = $('ayah-note'), add = $('ayah-note-add');
    if (!box || !selected) return;
    var t = notes[noteKey(selected.n, selected.a)] || '';
    box.textContent = t;
    box.hidden = !t;
    var addL = $('ayah-note-add-l');
    if (addL) addL.textContent = t ? 'تعديل الملاحظات' : 'الملاحظات';
  }
  function editNote() {
    if (!selected) return;
    var k = noteKey(selected.n, selected.a);
    var cur = notes[k] || '';
    var v = window.prompt('ملاحظتك على ' + ayahRef(selected.n, selected.a) + ':', cur);
    if (v === null) return;
    v = String(v).trim().slice(0, 600);
    if (v) notes[k] = v; else delete notes[k];
    store.set('notes', notes);
    renderNote();
    toast(v ? 'الملاحظة اتحفظت' : 'الملاحظة اتمسحت');
  }

  /* ---------- khatmah: bookmark + خطة ورد ---------- */
  var khatmah = store.get('khatmah', null);
  var khAuto = store.get('khAuto', true) !== false;
  var plan = store.get('plan', null);
  var PL = { per: 0, days: 0 };
  function khSet(n, a) {
    if (!(n >= 1 && n <= 114)) return;
    a = Math.max(1, Math.min(a, surahMeta(n).ayahs));
    if (khatmah && khatmah.n === n && khatmah.a === a) return;
    khatmah = { n: n, a: a, at: Date.now() };
    store.set('khatmah', khatmah);
    renderKhatmah();
    paintKhatmah();
    scheduleRails();
  }
  function ensureRub() {
    if (window.__LAQ_RUB__) return Promise.resolve(window.__LAQ_RUB__);
    return loadScript(BASEURL + 'rub-data.js').then(function () { return window.__LAQ_RUB__; }).catch(function () { return null; });
  }
  function rubIdx(n, a) {
    var arr = window.__LAQ_RUB__ || [], best = 0;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][0] < n || (arr[i][0] === n && arr[i][1] <= a)) best = i; else break;
    }
    return best;
  }
  function rubStart(i) {
    var arr = window.__LAQ_RUB__ || [];
    return arr[Math.max(0, Math.min(239, i))] || [1, 1];
  }
  function rubEnd(i) {
    var arr = window.__LAQ_RUB__ || [];
    if (i >= 239) return [114, 6];
    var nx = arr[i + 1];
    if (!nx) return [114, 6];
    var a = nx[1] - 1;
    return a >= 1 ? [nx[0], a] : [nx[0] - 1, surahMeta(nx[0] - 1).ayahs];
  }
  function khPos() {
    if (khatmah) return khatmah;
    if (state.last && state.last.n) return state.last;
    return null;
  }
  function planDay() {
    if (!plan) return 0;
    var d0 = new Date(plan.start + 'T00:00:00');
    var d = Math.floor((Date.now() - d0.getTime()) / 86400000);
    return Math.max(0, d);
  }
  function planWard(day) {
    if (!plan) return null;
    var from = plan.startRub + day * plan.per;
    if (from > 239) return null;
    var to = Math.min(239, plan.startRub + (day + 1) * plan.per - 1);
    var s = rubStart(from), e = rubEnd(to);
    var pg = PAGES ? pageOfAyah(s[0], s[1]) : 0;
    return { from: from, to: to, n: s[0], a: s[1], en: e[0], ea: e[1], page: pg };
  }
  function planPct() {
    if (!plan) return 0;
    var p = khPos();
    if (!p) return 0;
    var cur = rubIdx(p.n, p.a);
    if (cur >= 239) return 100;
    var total = 240 - plan.startRub;
    var done = Math.max(0, Math.min(total, cur - plan.startRub + 1));
    return Math.round(done / total * 100);
  }
  function renderKhatmah() {
    var card = $('kh-card'), empty = $('kh-empty'), live = $('kh-live');
    if (!card) return;
    card.hidden = false;
    document.body.classList.toggle('kh-empty-mode', !plan);
    if (!plan) {
      if (empty) empty.hidden = false;
      if (live) live.hidden = true;
      return;
    }
    if (empty) empty.hidden = true;
    if (live) live.hidden = false;
    var pct = planPct();
    var ring = $('kh-ring'), pctEl = $('kh-pct');
    if (pctEl) pctEl.textContent = num(pct) + '٪';
    if (ring) ring.style.background = 'conic-gradient(var(--gold) ' + pct + '%, var(--line-strong) 0)';
    var day = planDay();
    var dayEl = $('kh-day');
    if (dayEl) dayEl.textContent = 'يوم ' + num(Math.min(day + 1, plan.days)) + ' من ' + num(plan.days);
    var w = planWard(day), wEl = $('kh-ward'), readBtn = $('kh-read');
    if (pct >= 100) w = null;
    if (w) {
      var sn = surahMeta(w.n).name;
      var range = w.n === w.en
        ? 'سورة ' + sn + ': ' + num(w.a) + '–' + num(w.ea)
        : 'من ' + sn + ' ' + num(w.a) + ' إلى ' + surahMeta(w.en).name + ' ' + num(w.ea);
      wEl.textContent = 'ورد النهاردة: ' + range + (w.page ? ' · الصفحة ' + num(w.page) : '');
      if (readBtn) readBtn.hidden = false;
    } else {
      wEl.textContent = 'خلصت ختمتك — تقبّل الله.';
      if (readBtn) readBtn.hidden = true;
    }
    var wid = $('wird');
    if (wid) wid.hidden = true;
  }
  function paintKhatmah() {
    var els = document.querySelectorAll('.ayah');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var sn = +el.getAttribute('data-s') || state.surah, an = +el.getAttribute('data-n');
      el.classList.toggle('kh', !!khatmah && sn === khatmah.n && an === khatmah.a);
    }
  }
  function pageFrac(per) {
    var r = Math.round((604 / 240 * per) * 2) / 2;
    return toAr(String(r).replace('.', '٫')) + ' صفحة';
  }
  function renderPlanSheet() {
    ['1', '2', '4', '8'].forEach(function (k) {
      var el = $('pg' + k);
      if (el) el.textContent = pageFrac(+k);
    });
    var chips = document.querySelectorAll('.pl-chip');
    for (var i = 0; i < chips.length; i++) {
      var c = chips[i];
      var on = (+c.getAttribute('data-per') === PL.per && PL.per) || (c.getAttribute('data-days') === String(PL.days) && PL.days);
      c.classList.toggle('on', !!on);
    }
    var note = $('pl-note'), go = $('pl-go');
    if (note) {
      if (PL.per) note.textContent = 'وردك: ' + num(PL.per) + ' ربع في اليوم (حوالي ' + pageFrac(PL.per) + ') — الختمة في ' + num(Math.ceil(240 / PL.per)) + ' يوم.';
      else if (PL.days) note.textContent = 'وردك: ' + num(Math.ceil(240 / PL.days)) + ' ربع في اليوم (حوالي ' + pageFrac(Math.ceil(240 / PL.days)) + ') على ' + num(PL.days) + ' يوم.';
      else note.textContent = 'اختار وحدة، وهنحسبلك ورد كل يوم من الأرباع الـ٢٤٠.';
    }
    if (go) go.disabled = !(PL.per || PL.days);
  }
  function startPlan() {
    var per = PL.per || Math.ceil(240 / (PL.days || 60));
    var days = PL.per ? Math.ceil(240 / per) : (PL.days || 60);
    var p = khPos();
    var startRub = p ? rubIdx(p.n, p.a) : 0;
    plan = { start: remToday(), days: days, per: per, startRub: startRub, at: Date.now() };
    store.set('plan', plan);
    renderWird();
    PL = { per: 0, days: 0 };
    closeSheets();
    renderKhatmah();
    toast('ختمتك بدأت — وردك ' + num(per) + ' ربع في اليوم');
  }

  /* ---------- ayah notes ---------- */
  var notes = store.get('notes', {});
  if (!notes || typeof notes !== 'object') notes = {};
  function noteKey(n, a) { return n + ':' + a; }
  function renderNote() {
    var box = $('ayah-note'), add = $('ayah-note-add');
    if (!box || !selected) return;
    var t = notes[noteKey(selected.n, selected.a)] || '';
    box.textContent = t;
    box.hidden = !t;
    var addL = $('ayah-note-add-l');
    if (addL) addL.textContent = t ? 'تعديل الملاحظات' : 'الملاحظات';
  }
  function editNote() {
    if (!selected) return;
    var k = noteKey(selected.n, selected.a);
    var cur = notes[k] || '';
    var v = window.prompt('ملاحظتك على ' + ayahRef(selected.n, selected.a) + ':', cur);
    if (v === null) return;
    v = String(v).trim().slice(0, 600);
    if (v) notes[k] = v; else delete notes[k];
    store.set('notes', notes);
    renderNote();
    toast(v ? 'الملاحظة اتحفظت' : 'الملاحظة اتمسحت');
  }

  function khTrackScroll() {
    if (!khAuto) return;
    var els = readerBody.querySelectorAll('.ayah');
    for (var i = 0; i < els.length; i++) {
      var r = els[i].getBoundingClientRect();
      if (r.bottom > 110) {
        var sn = +els[i].getAttribute('data-s') || state.surah;
        var an = +els[i].getAttribute('data-n');
        if (sn && an) khSet(sn, an);
        return;
      }
    }
  }

  /* ---------- mushaf page mode ---------- */
  var PAGES = null, pageMode = store.get('pageMode', false) === true, curPage = store.get('page', 1) || 1;
  function loadPages() {
    if (PAGES) return Promise.resolve(PAGES);
    return loadScript(BASEURL + 'pages-data.js').then(function () {
      PAGES = window.__LAQ_PAGES__;
      if (!PAGES || PAGES.length !== 604) throw new Error('bad pages');
      return PAGES;
    });
  }
  function pageStart(p) { return PAGES[p - 1]; }
  function pageOfAyah(n, a) {
    if (!PAGES) return 1;
    var lo = 0, hi = PAGES.length - 1, res = 1;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1, r = PAGES[mid];
      if (r[0] < n || (r[0] === n && r[1] <= a)) { res = mid + 1; lo = mid + 1; }
      else hi = mid - 1;
    }
    return res;
  }
  function pageAyahs(p) {
    // list of {n, a} covered by page p, using the page start markers only
    var start = PAGES[p - 1];
    var end = p < 604 ? PAGES[p] : [114, surahMeta(114).ayahs + 1];
    var out = [], n = start[0], a = start[1];
    while (n < end[0] || (n === end[0] && a < end[1])) {
      out.push({ n: n, a: a });
      a++;
      if (a > surahMeta(n).ayahs) { n++; a = 1; }
      if (n > 114) break;
    }
    return out;
  }
  function autoPageFont(w) { return w < 300 ? 14 : (w < 340 ? 16 : (w < 430 ? 17 : 20)); }
  function pageFontNow() {
    if (state.pageFont) return state.pageFont;
    var b = $('page-body');
    return autoPageFont(b && b.clientWidth ? b.clientWidth : window.innerWidth);
  }
  function syncFontControls() {
    if (!fontRange) return;
    var pm = document.body.classList.contains('pagemode');
    var hint = $('font-hint');
    if (pm) {
      var f = pageFontNow();
      fontRange.min = 14; fontRange.max = 24; fontRange.step = 1; fontRange.value = f;
      if (fontVal) fontVal.textContent = toAr(f);
      if (preview) preview.style.fontSize = f + 'px';
      if (hint) hint.textContent = 'بتحكّم في حجم خط صفحات المصحف، من ١٤ لـ٢٤';
    } else {
      fontRange.min = 20; fontRange.max = 44; fontRange.step = 2; fontRange.value = state.fontSize;
      if (fontVal) fontVal.textContent = toAr(state.fontSize);
      if (preview) preview.style.fontSize = state.fontSize + 'px';
      if (hint) hint.textContent = 'بتحكّم في حجم خط وضع القراءة العادي';
    }
  }
  function fitPage() {
    var body = $('page-body');
    if (!body) return;
    var bar = document.querySelector('.reader-bar');
    var sheet = document.querySelector('.pg-sheet');
    var hd = document.querySelector('.pg-hd'), ft = document.querySelector('.pg-ft');
    var rb = $('rdbar');
    var pl = $('player');
    var rdTop = window.innerHeight;
    // عنصر مخفي بـ display:none بيرجع rect.top = 0 — مايصحّش نحسبه
    if (rb && !rb.hidden && rb.offsetHeight > 0) rdTop = Math.min(rdTop, rb.getBoundingClientRect().top);
    if (pcap && !pcap.hidden && pcap.offsetHeight > 0) rdTop = Math.min(rdTop, pcap.getBoundingClientRect().top);
    // الكارت العايم: بنحجز مساحته وقت ما يكون مفتوح عشان ما يغطيش أي حرف
    if (pl && !pl.hidden && pl.offsetHeight > 0) rdTop = Math.min(rdTop, pl.getBoundingClientRect().top);
    var bottom = window.innerHeight - rdTop + 10;
    if (!bar || bar.offsetHeight < 20) { setTimeout(fitPage, 150); return; }
    var top0 = sheet ? sheet.getBoundingClientRect().top : (bar.offsetHeight + 6);
    var avail = Math.max(240, window.innerHeight - top0 - bottom);
    if (sheet) {
      sheet.style.setProperty('height', avail + 'px');
      var chrome = (hd ? hd.offsetHeight : 0) + (ft ? ft.offsetHeight : 0) + 26;
      avail = Math.max(200, sheet.clientHeight - chrome);
    }
    // خط ثابت لكل المصحف = حجم المستخدم. الملء بالمسافة بين السطور (لحد ١٫٨×)، وبعدها توسيط رأسي.
    var w = body.clientWidth || window.innerWidth;
    var fs = state.pageFont || autoPageFont(w);
    var availH = body.clientHeight;
    if (!availH) { setTimeout(fitPage, 120); return; }
    body.classList.add('fit');
    var pad = 8, room = Math.max(120, availH - pad);
    var lhBase = fs * 2.05, lhCap = lhBase, lhFloor = fs * 1.5;
    body.style.setProperty('font-size', fs + 'px');
    body.style.setProperty('line-height', '2.05');
    body.style.setProperty('padding-top', '0px');
    var lines = Math.max(1, Math.round(pageH(fs) / lhBase));
    var lhPx = Math.max(lhFloor, Math.min(lhCap, room / lines));
    body.style.setProperty('line-height', (lhPx / fs).toFixed(3));
    for (var k = 0; k < 6; k++) {
      var hh = pageH(fs);
      if (hh <= room && hh >= room - 3) break;
      lhPx = Math.max(lhFloor, Math.min(lhCap, lhPx * room / hh));
      body.style.setProperty('line-height', (lhPx / fs).toFixed(3));
    }
    var used = pageH(fs);
    for (var m = 0; m < 3 && used > room; m++) {
      lhPx = Math.max(lhFloor, lhPx * room / used * 0.995);
      body.style.setProperty('line-height', (lhPx / fs).toFixed(3));
      used = pageH(fs);
    }
    if (used < room - 2) body.style.setProperty('padding-top', Math.round((room - used) / 2) + 'px');
    body.classList.toggle('pg-ov', used > room + 3);
    body.setAttribute('data-fill', String(Math.round((used / availH) * 1000) / 10));
    body.setAttribute('data-fs', String(fs));
  }
  function pageH(fs) {
    var body = $('page-body');
    if (!body) return 0;
    body.style.setProperty('font-size', fs + 'px');
    var r = document.createRange();
    r.selectNodeContents(body);
    return r.getBoundingClientRect().height;
  }
  function pageTurn(dir) {
    var np = (curPage || 1) + dir;
    if (np < 1 || np > 604) return;
    renderPage(np);
    var sh = document.querySelector('.pg-sheet');
    if (sh) {
      var cls = dir > 0 ? 'slide-next' : 'slide-prev';
      sh.classList.add(cls);
      setTimeout(function () { sh.classList.remove('slide-next', 'slide-prev'); }, 300);
    }
  }
  (function swipePages() {
    // spec 3: right >= 45px = next page, left >= 45px = previous, within ~900ms.
    // the page follows the finger up to +/-90px; a label shows surah + page while dragging.
    var sx = 0, sy = 0, st = 0, live = false, dragging = false, MAXF = 90, THRESH = 45;
    function sheetEl() { return document.querySelector('.pg-sheet'); }
    function labelEl() {
      var l = document.getElementById('pg-swipe-label');
      if (!l) {
        l = document.createElement('div');
        l.id = 'pg-swipe-label'; l.className = 'pg-swipe-label'; l.hidden = true;
        document.body.appendChild(l);
      }
      return l;
    }
    function showLabel(dir) {
      var l = labelEl(), np = (curPage || 1) + dir;
      if (np < 1 || np > 604) { l.hidden = true; return; }
      var st2 = pageStart(np);
      var nm = st2 ? surahMeta(st2[0]).name : '';
      l.textContent = (nm ? 'سورة ' + nm + ' · ' : '') + 'صفحة ' + num(np);
      l.hidden = false;
    }
    function reset() {
      var sh = sheetEl();
      if (sh) { sh.style.transition = 'transform .18s ease'; sh.style.transform = ''; }
      var l = labelEl(); l.hidden = true;
      dragging = false;
    }
    document.addEventListener('touchstart', function (e) {
      live = false; dragging = false;
      if (!pageMode || e.touches.length !== 1) return;
      if (document.body.classList.contains('sheet-open')) return;
      var t = e.target;
      if (!t.closest || !t.closest('.pg-sheet')) return;
      var p = $('player'); if (p && !p.hidden) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); live = true;
    }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (!live || !pageMode || e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
      if (Math.abs(dy) > Math.abs(dx) * 1.2) { return; }
      if (!dragging) {
        if (Math.abs(dx) < 12) return;
        dragging = true;
        var sh0 = sheetEl(); if (sh0) sh0.style.transition = 'none';
      }
      if (e.cancelable) e.preventDefault();
      var sh = sheetEl();
      if (sh) sh.style.transform = 'translateX(' + Math.max(-MAXF, Math.min(MAXF, dx)) + 'px)';
      showLabel(dx > 0 ? 1 : -1);
    }, { passive: false });
    document.addEventListener('touchcancel', function () { swipeT = null; });
    document.addEventListener('touchend', function (e) {
      if (!live || !pageMode) { return; }
      live = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy, dt = Date.now() - st;
      var wasDragging = dragging;
      reset();
      if (dt > 900) return;
      if (Math.abs(dx) < THRESH || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      // RTL: a right swipe goes to the next page
      pageTurn(dx > 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (!pageMode || document.body.classList.contains('sheet-open')) return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') { pageTurn(1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { pageTurn(-1); e.preventDefault(); }
    });
  })();
  function renderPage(p, opts) {
    setTimeout(syncRdBar, 0);
    if (!PAGES) return;
    opts = opts || {};
    p = Math.min(604, Math.max(1, p));
    curPage = p;
    store.set('page', p);
    try {
      var u = new URL(location.href);
      if (!STATIC_SURAH) { u.searchParams.set('page', p); history.replaceState(null, '', u.pathname + u.search + u.hash); }
    } catch (e) { }
    var items = pageAyahs(p);
    var surahs = [];
    items.forEach(function (it) { if (surahs.indexOf(it.n) === -1) surahs.push(it.n); });
    viewIndex.hidden = true; viewSurah.hidden = false;
    document.body.classList.add('pagemode');
    pcapOpen = false;
    setTimeout(syncPcap, 0);
    readerName.textContent = 'صفحة ' + toAr(p);
    readerMeta.textContent = 'من ٦٠٤ · مصحف';
    var jz = window.__LAQ_JUZ__ ? juzOfAyah(items[0].n, items[0].a) : 0;
    var snTxt = surahs.map(function (x) { return esc(surahMeta(x).name); }).join(' · ');
    readerBody.innerHTML = '<div class="page-head"><button type="button" id="pg-prev"' + (p === 1 ? ' disabled' : '') + '>السابقة</button>' +
      '<span><b>صفحة ' + toAr(p) + '</b> / ' + toAr(604) + '</span>' +
      '<button type="button" id="pg-next"' + (p === 604 ? ' disabled' : '') + '>التالية</button></div>' +
      '<div class="page-jump"><input id="pg-jump" type="text" inputmode="numeric" placeholder="رقم الصفحة" aria-label="اذهب إلى صفحة"><button type="button" id="pg-go">اذهب</button></div>' +
      '<div class="pg-sheet">' +
        '<div class="pg-hd"><span class="pg-juz">' + (jz ? 'الجزء ' + toAr(jz) : '') + '</span><span class="pg-sn">' + snTxt + '</span></div>' +
        '<div id="page-body"></div>' +
        pillsHTML(items[0].n, items[0].a, p) +
      '</div>';
    if (!window.__LAQ_JUZ__) {
      loadScript(BASEURL + 'juz-data.js').then(function () {
        var el = document.querySelector('.pg-juz');
        if (el && curPage === p) el.textContent = 'الجزء ' + toAr(juzOfAyah(items[0].n, items[0].a));
      }, function () { });
    }
    var pb = $('pg-prev'), nb = $('pg-next');
    if (pb) pb.addEventListener('click', function () { renderPage(curPage - 1); });
    if (nb) nb.addEventListener('click', function () { renderPage(curPage + 1); });
    var jg = $('pg-go'), ji = $('pg-jump');
    if (jg && ji) {
      jg.addEventListener('click', function () {
        var v = parseInt(fromAr(ji.value), 10);
        if (v >= 1 && v <= 604) renderPage(v); else toast('اكتب رقم صفحة من ١ إلى ٦٠٤');
      });
      ji.addEventListener('keydown', function (e) { if (e.key === 'Enter') jg.click(); });
    }
    Promise.all(surahs.map(function (n) { return fetchText(n).then(function (arr) { return arr; }).catch(function () { return null; }); }))
      .then(function (lists) {
        var byn = {};
        surahs.forEach(function (n, i) { byn[n] = lists[i]; });
        if (surahs.some(function (n) { return !byn[n]; })) {
          readerMessage(navigator.onLine === false
            ? 'مفيش اتصال بالإنترنت، وصفحة المصحف دي فيها سور مش محمّلة على الجهاز. من زر الإعدادات حمّل المصحف كامل.'
            : 'تعذّر تحميل نص الصفحة. تحقّق من الاتصال ثم أعد المحاولة.', true);
          return;
        }
        var html = '', lastN = 0;
        items.forEach(function (it) {
          var arr = byn[it.n];
          var t = arr && arr[it.a - 1];
          if (!t) return;
          if (!lastN && it.a === 1) {
            html += surahBanner(it.n);
            if (it.n !== 1 && it.n !== 9) html += '<div class="page-basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
          }
          if (it.n !== lastN) {
            if (lastN) {
              html += surahBanner(it.n);
              if (it.n !== 1 && it.n !== 9) html += '<div class="page-basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
            }
            lastN = it.n;
          }
          html += '<span class="ayah" id="a' + it.n + '-' + it.a + '" data-n="' + it.a + '" data-s="' + it.n + '" role="button" tabindex="0">' +
            esc(it.a === 1 && it.n !== 1 && it.n !== 9 ? stripBasmala(t) : t) +
            ' <span class="anum">' + '\u06DD' + toAr(it.a) + '</span></span> ';
        });
        var body = $('page-body');
        if (body) {
          body.innerHTML = html;
          var slots = body.querySelectorAll('.pg-banner-t[data-sn]');
          for (var si = 0; si < slots.length; si++) {
            var snn = slots[si].getAttribute('data-sn');
            if (NAME_CACHE[snn]) paintName(slots[si], NAME_CACHE[snn]); else loadSurahName(+snn);
          }
          setTimeout(fitPage, 280); setTimeout(fitPage, 700); setTimeout(fitPage, 1400);
        }
        state.cur = { n: items[0].n, arr: byn[items[0].n], page: p };
        state.surah = items[0].n;
        var target = opts.goto || 0;
        if (target > 1) {
          suppressSaveUntil = Date.now() + 1200;
          requestAnimationFrame(function () {
            var el = document.getElementById('a' + target);
            if (el) {
              el.scrollIntoView({ block: 'start' });
              el.classList.add('flash');
              setTimeout(function () { el.classList.remove('flash'); }, 1600);
            }
            if (khAuto) khSet(state.surah, target); else paintKhatmah();
          });
        } else {
          window.scrollTo(0, 0);
          paintKhatmah();
          paintRails();
          if (khAuto) khTrackScroll();
        }
      });
  }
  function togglePageMode() {
    var btn = $('btn-page');
    if (!pageMode) {
      pageMode = true;
      store.set('pageMode', true);
      if (btn) btn.setAttribute('aria-pressed', 'true');
      loadPages().then(function () {
        var p = state.surah ? pageOfAyah(state.surah, currentAyah()) : curPage;
        renderPage(p);
        setTimeout(syncRdBar, 50);
      }).catch(function () { toast('مش قادر أحمّل بيانات الصفحات. جرّب تاني.'); pageMode = false; store.set('pageMode', false); });
    } else {
      pageMode = false;
      document.body.classList.remove('pagemode');
      if (pcap) pcap.hidden = true;
      if ($('player')) $('player').hidden = false;
      store.set('pageMode', false);
      if (btn) btn.setAttribute('aria-pressed', 'false');
      if (state.surah) openSurah(state.surah, {});
      else showIndex();
    }
    setTimeout(syncRdBar, 50);
    setTimeout(function () { fitPage(); syncFontControls(); }, 60);
  }

  /* ---------- audio ---------- */
  var pseekEl = $('pseek'), pCurEl = $('p-cur'), pDurEl = $('p-dur');
  if (pseekEl) {
    pseekEl.addEventListener('input', function () {
      var d = audio.duration || state.duration || 0;
      if (!d) return;
      audio.currentTime = (+pseekEl.value / 1000) * d;
      var pct = (+pseekEl.value) / 10;
      pseekEl.style.setProperty('--pct', pct.toFixed(2) + '%');
    });
  }
  var audio = new Audio();
  audio.preload = 'metadata';
  audio.setAttribute('playsinline', '');

  /* ---------- سرعة التلاوة ---------- */
  var rateChips = document.querySelectorAll('[data-rate]');
  function applyRate() {
    try { audio.playbackRate = state.rate; } catch (e) { }
    for (var i = 0; i < rateChips.length; i++) {
      rateChips[i].classList.toggle('on', Math.abs(+rateChips[i].getAttribute('data-rate') - state.rate) < 0.01);
    }
  }
  for (var rci = 0; rci < rateChips.length; rci++) {
    rateChips[rci].addEventListener('click', function (e) {
      var v = +e.currentTarget.getAttribute('data-rate');
      if (!(v >= 0.5 && v <= 2)) return;
      state.rate = v;
      store.set('rate', v);
      applyRate();
      toast('سرعة التلاوة ' + toAr(String(v).replace('.', '٫')) + '×');
    });
  }
  audio.addEventListener('loadstart', applyRate);
  audio.addEventListener('play', applyRate);

  var AYAH_OFFSET = (function () {
    var off = [], t = 0;
    for (var i = 0; i < 114; i++) { off[i] = t; t += (SURAHS[i] ? SURAHS[i].ayahs : 0); }
    return off;
  })();
  function globalAyah(n, a) { return (AYAH_OFFSET[n - 1] || 0) + a; }
  function hasAyahAudio() { return !!(reciter().py); }
  function ayahUrl(n, a) {
    var p = reciter().py;
    return 'https://cdn.islamic.network/quran/audio/' + p.q + '/' + p.e + '/' + globalAyah(n, a) + '.mp3';
  }
  function audioUrl(n) { return AUDIO + reciter().path + pad3(n) + '.mp3'; }
  function posKey(n) { return n + '|' + state.reciter; }
  function ayahMode() { return state.audioMode === 'ayah' && hasAyahAudio(); }
  function hasSync() { return !reciter().noTrack && !!(reciter().qdc || reciter().path); }
  var TM = {};
  function tmKey(n) { return 'tm.' + state.reciter + '.' + n; }
  function loadTimingsMpq(n) {
    var p = reciter().path;
    if (!p) return Promise.reject(new Error('no path'));
    var b = 'https://api.mp3quran.net/v4/recitations/' + p + 'surahs/' + n;
    return Promise.all([
      fetch(b + '/ayah-timings', { cache: 'default' }).then(function (r) { if (!r.ok) throw new Error('t'); return r.json(); }),
      fetch(b, { cache: 'default' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (a) {
      var j = a[0], meta = a[1];
      var list = j && j.data && j.data.ayahs;
      if (!list || !list.length) throw new Error('empty');
      var t = list.filter(function (v) { return +v[0] > 0; }).map(function (v) { return { a: +v[0], from: +v[1], to: +v[2] }; });
      if (!t.length) throw new Error('empty');
      var u = meta && meta.data && meta.data.files && meta.data.files.original && meta.data.files.original.url;
      var out = { url: u || audioUrl(n), t: t };
      TM[n] = out;
      store.set(tmKey(n), out);
      return out;
    });
  }
  function loadTimings(n) {
    if (reciter().noTrack) return Promise.reject(new Error('no track'));
    if (TM[n]) return Promise.resolve(TM[n]);
    var cached = store.get(tmKey(n), null);
    if (cached && cached.url && cached.t && cached.t.length) { TM[n] = cached; return Promise.resolve(cached); }
    return loadTimingsMpq(n).catch(function () { return loadTimingsQdc(n); });
  }
  function loadTimingsQdc(n) {
    var id = reciter().qdc;
    if (!id) return Promise.reject(new Error('no qdc'));
    var u = 'https://api.qurancdn.com/api/qdc/audio/reciters/' + id + '/audio_files?chapter=' + n + '&segments=true';
    return fetch(u, { cache: 'default' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (j) {
      var f = j && j.audio_files && j.audio_files[0];
      if (!f || !f.audio_url) throw new Error('no audio');
      var t = (f.verse_timings || []).map(function (v) {
        return { a: +String(v.verse_key).split(':')[1], from: v.timestamp_from, to: v.timestamp_to };
      }).sort(function (x, y) { return x.from - y.from; });
      var out = { url: f.audio_url, t: t };
      TM[n] = out;
      store.set(tmKey(n), out);
      return out;
    });
  }
  function ayahAt(ms) {
    var d = TM[state.audioSurah];
    if (!d || !d.t || !d.t.length) return 0;
    var lo = 0, hi = d.t.length - 1, res = d.t[0].a;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (ms < d.t[mid].from) hi = mid - 1;
      else { res = d.t[mid].a; lo = mid + 1; }
    }
    return res;
  }
  function syncHighlight() {
    if (ayahMode()) return;
    var a = ayahAt((audio.currentTime || 0) * 1000);
    if (a && a !== state.hlAyah) { state.hlAyah = a; highlightAyah(a); }
  }
  function srcFor(n, a) { return ayahMode() ? ayahUrl(n, a) : audioUrl(n); }

  var swapPending = null;
  function readyUrl(n, a) {
    if (!ayahMode() && hasSync()) {
      var d = TM[n];
      if (d && d.url) return d.url;
    }
    return srcFor(n, a);
  }
  function swapTo(url, n) {
    var at = audio.currentTime || 0;
    var playing = !!audio.src && !audio.paused && !audio.ended;
    swapPending = { n: n, at: at };
    audio.src = url;
    audio.load();
    if (playing) playAudio();
  }
  function upgradeToSync(n) {
    if (ayahMode() || !hasSync()) return;
    if (state.audioSurah !== n) return;
    var d0 = TM[n];
    if (d0 && d0.url) {
      if (audio.src !== d0.url) swapTo(d0.url, n);
      return;
    }
    loadTimings(n).then(function (d) {
      if (!d || !d.url || state.audioSurah !== n || ayahMode()) return;
      if (audio.src === d.url) return;
      swapTo(d.url, n);
    }).catch(function () { });
  }
  function bindPlayerTo(n) {
    /* المشغل بيبان، بس ما بيحمّلش صوت غير لما المستخدم يطلب تلاوة */
    if (state.playerArmed !== true) {
      state.audioSurah = n;
      playerEl.hidden = !!state.playerCollapsed;
      syncPlayerPad();
      updatePlayerText();
      return;
    }
    playerEl.hidden = !!state.playerCollapsed;
    syncPlayerPad();
    if (state.audioMode === 'ayah' && !hasAyahAudio()) state.audioMode = 'surah';
    if (state.audioSurah === n && audio.src) { updatePlayerText(); return; }
    /* لو فيه تلاوة شغالة لسورة تانية، بنسيبها تكمّل — فتح سورة للقراءة مش أمر تشغيل */
    if (!audio.paused && audio.src && state.audioSurah && state.audioSurah !== n) { updatePlayerText(); return; }
    var wasPlaying = !audio.paused && !!audio.src;
    var a = 1;
    if (ayahMode()) a = state.positions[posKey(n) + '#a'] || 1;
    state.audioSurah = n;
    state.audioAyah = a;
    state.hlAyah = 0;
    pErr.hidden = true;
    swapPending = null;
    audio.src = readyUrl(n, a);
    audio.load();
    updatePlayerText();
    highlightAyah(ayahMode() ? a : 0);
    if (wasPlaying) playAudio();
    upgradeToSync(n);
  }

  function highlightAyah(a) {
    var els = readerBody.querySelectorAll('.ayah.playing');
    for (var i = 0; i < els.length; i++) els[i].classList.remove('playing');
    if (!a) return;
    var el = ayahEl(a);
    if (!el) return;
    el.classList.add('playing');
    if (!viewSurah.hidden) {
      var r = el.getBoundingClientRect();
      if (r.top < 90 || r.bottom > window.innerHeight - 130) el.scrollIntoView({ block: 'center' });
    }
  }

  function updatePlayerText() {
    var bound = state.audioSurah || state.surah;
    pName.textContent = reciter().name;
    if (pSub && !bound) { pSub.hidden = true; pSub.textContent = ''; }
    if (pSub && bound && state.playerArmed !== true) {
      pSub.hidden = false;
      pSub.textContent = 'دوس تشغيل عشان تسمع التلاوة';
      return;
    }
    var m = surahMeta(bound || 1);
    if (pSub && bound) {
      pSub.hidden = false;
      pSub.textContent = 'سورة ' + m.name + (ayahMode()
        ? ' · آية بآية · الآية ' + num(state.audioAyah || 1)
        : (reciter().noTrack ? ' · السورة كاملة · مجود' : (hasSync() ? ' · تتبّع الآية' : '')));
    }
    updateModeBtn();
    updateDlBtn();
    setPlayIcon();
  }
  function setLoading(on) {
    state.loading = !!on;
    if (pLoad) { pLoad.hidden = !on; if (!on && pBar) pBar.style.width = '0%'; }
    if (btnPlay) btnPlay.classList.toggle('busy', !!on);
  }
  function setLoadPct(f) {
    if (pBar) pBar.style.width = Math.max(0, Math.min(100, Math.round(f * 100))) + '%';
  }
  function setPlayIcon() {
    var playing = audio.src && !audio.paused && !audio.ended;
    btnPlay.innerHTML = playing ? ICON.pause : ICON.play;
    btnPlay.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
    updateFab();
  }
  var fabT = null;
  window.addEventListener('scroll', function () {
    if (!fab || fab.hidden) return;
    fab.classList.add('fab-hide');
    clearTimeout(fabT);
    fabT = setTimeout(function () { fab.classList.remove('fab-hide'); }, 300);
  }, { passive: true });
  // the fixed player covers the bottom of the reading area: keep the padding equal to its measured height
  function syncPlayerPad() {
    try {
      var vis = playerEl && !playerEl.hidden && playerEl.getBoundingClientRect().height > 0;
      document.body.classList.toggle('has-player', !!vis);
      var h = vis ? Math.round(playerEl.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--player-h', h + 'px');
    } catch (e) { }
  }
  window.addEventListener('resize', syncPlayerPad);
  window.addEventListener('orientationchange', syncPlayerPad);

  function updateFab() {
    syncPlayerPad();
    if (!fab) return;
    var show = state.playerCollapsed && !!state.audioSurah && !!(audio && audio.src) && (!audio.paused || audio.currentTime > 0);
    document.body.classList.toggle('has-fab', show);
    fab.hidden = !show;
    if (!show) return;
    var m = surahMeta(state.audioSurah);
    var playing = !!audio.src && !audio.paused && !audio.ended;
    fabTx.textContent = (reciter() && reciter().name) || 'القارئ';
    fab.classList.toggle('on', playing);
    if (fabIc) fabIc.innerHTML = playing ? ICON.pause : ICON.play;
    var dur = (audio && isFinite(audio.duration) && audio.duration > 0) ? audio.duration : 0;
    var pct = dur ? Math.max(0, Math.min(100, (audio.currentTime / dur) * 100)) : 0;
    fab.style.setProperty('--pm', pct.toFixed(1));
  }

  /* فشل التشغيل ما يظهرش غير بعد محاولة تانية و١٠ ثواني — الملفات الكبيرة بتحتاج وقت */
  var failTimer = null, retried = false;
  function clearAudioFail() {
    if (failTimer) { clearTimeout(failTimer); failTimer = null; }
    retried = false;
    if (pErr) { pErr.hidden = true; pErr.textContent = ''; }
  }
  function scheduleAudioFail() {
    if (failTimer) return;
    setLoading(true);
    if (pErr) { pErr.hidden = false; pErr.textContent = 'بيحمّل التلاوة…'; }
    failTimer = setTimeout(function () {
      failTimer = null;
      if (!audio.paused) { clearAudioFail(); return; }
      if (pErr) pErr.textContent = 'تعذّر تشغيل التلاوة. تحقّق من الاتصال بالإنترنت.';
      setLoading(false);
    }, 10000);
  }
  function retryPlayback() {
    if (retried) return;
    retried = true;
    setTimeout(function () {
      if (!audio.paused) return;
      try { audio.load(); } catch (e) { }
      var p2 = audio.play();
      if (p2 && p2.catch) p2.catch(function () { });
    }, 1200);
  }
  function playAudio() {
    state.playerArmed = true;
    var p = audio.play();
    if (p && p.catch) p.catch(function (e) {
      /* إلغاء من load() تاني أو منع autoplay مش أخطاء للمستخدم */
      if (e && (e.name === 'AbortError' || e.name === 'NotAllowedError')) return;
      scheduleAudioFail();
      retryPlayback();
    });
  }
  function togglePlay() {
    if (!audio.src) { bindPlayerTo(state.surah || 1); playAudio(); return; }
    if (audio.paused) playAudio(); else audio.pause();
  }
  function changeSurah(delta) {
    var cur = state.audioSurah || state.surah || 1;
    var n = cur + delta;
    if (n < 1) n = 114;
    if (n > 114) n = 1;
    var wasPlaying = !audio.paused;
    state.audioSurah = n;
    state.audioAyah = 1;
    state.hlAyah = 0;
    pErr.hidden = true;
    swapPending = null;
    audio.src = readyUrl(n, 1);
    audio.load();
    updatePlayerText();
    if (wasPlaying) playAudio();
    upgradeToSync(n);
    if (!viewSurah.hidden) openSurah(n, {});
  }

  function setAudioMode(m) {
    if (m === 'ayah' && !hasAyahAudio()) { toast('القارئ ده مالوش تلاوة آية بآية'); return; }
    if (m === state.audioMode) return;
    state.audioMode = m;
    store.set('audioMode', m);
    var n = state.audioSurah || state.surah || 1;
    var wasPlaying = !audio.paused && !!audio.src;
    state.audioSurah = null;
    bindPlayerTo(n);
    updatePlayerText();
    if (wasPlaying) playAudio();
  }
  function updateModeBtn() {
    if (!modeBtn) return;
    var m = ayahMode() ? 'ayah' : 'surah';
    modeBtn.textContent = m === 'ayah' ? 'آية بآية' : 'سورة كاملة';
    modeBtn.classList.toggle('on', m === 'ayah');
    modeBtn.setAttribute('aria-pressed', m === 'ayah' ? 'true' : 'false');
    modeBtn.hidden = !hasAyahAudio();
  }

  function updateSeek() {
    if (state.dragging) return;
    var d = audio.duration || state.duration || 0;
    var c = audio.currentTime || 0;
    var pct = d ? (c / d) * 100 : 0;
    seekEl.value = String(Math.round(pct * 10));
    seekEl.style.setProperty('--pct', pct.toFixed(2) + '%');
    tCur.textContent = fmt(c);
    tDur.textContent = fmt(d);
    if (pseekEl) { pseekEl.value = String(Math.round(pct * 10)); pseekEl.style.setProperty('--pct', pct.toFixed(2) + '%'); }
    if (pCurEl) pCurEl.textContent = fmt(c);
    if (pDurEl) pDurEl.textContent = fmt(d);
  }

  audio.addEventListener('loadedmetadata', function () {
    state.duration = audio.duration || 0;
    var sp = swapPending; swapPending = null;
    if (sp && sp.n === state.audioSurah) {
      try { audio.currentTime = sp.at || 0; } catch (e) { }
    } else {
      var saved = state.positions[posKey(state.audioSurah)] || 0;
      if (saved > 5 && state.duration && saved < state.duration - 8) {
        try { audio.currentTime = saved; } catch (e) { }
      }
    }
    updateSeek();
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: 'سورة ' + surahMeta(state.audioSurah).name,
          artist: reciter().name,
          album: 'ليلة القدر'
        });
      } catch (e) { }
    }
  });
  function saveAudioPos() {
    if (!state.audioSurah || !audio.src) return;
    if (ayahMode()) {
      state.positions[posKey(state.audioSurah) + '#a'] = state.audioAyah || 1;
      store.set('positions', state.positions);
      return;
    }
    var t = Math.floor(audio.currentTime || 0);
    if (t > 0) {
      state.positions[posKey(state.audioSurah)] = t;
      store.set('positions', state.positions);
    }
  }
  audio.addEventListener('waiting', function () { setLoading(true); });
  audio.addEventListener('stalled', function () { setLoading(true); });
  audio.addEventListener('canplay', function () { setLoading(false); clearAudioFail(); });
  audio.addEventListener('playing', function () { setLoading(false); });
  audio.addEventListener('loadedmetadata', function () { setLoading(false); if (!audio.paused) clearAudioFail(); });
  audio.addEventListener('progress', function () {
    try {
      if (audio.buffered.length && audio.duration) setLoadPct(audio.buffered.end(audio.buffered.length - 1) / audio.duration);
    } catch (e) { }
  });
  audio.addEventListener('error', function () { setLoading(false); });
  audio.addEventListener('timeupdate', function () { updateSeek(); syncHighlight(); updateFab(); });
  audio.addEventListener('seeked', function () { state.hlAyah = 0; syncHighlight(); });
  audio.addEventListener('play', function () { state.hlAyah = 0; syncHighlight(); });
  audio.addEventListener('play', setPlayIcon);
  audio.addEventListener('pause', function () { setPlayIcon(); saveAudioPos(); });
  setInterval(function () { if (!audio.paused && audio.src) saveAudioPos(); }, 5000);
  audio.addEventListener('ended', function () {
    if (state.repeat.on && ayahMode()) {
      var rn = state.audioSurah, cur = state.audioAyah || 1, rr = state.repeat;
      var nx;
      if (cur < rr.to) nx = cur + 1;
      else {
        nx = rr.from;
        if (rr.times > 0) {
          rr.left = (rr.left || 1) - 1;
          if (rr.left <= 0) { stopRepeat(); return; }
        }
      }
      state.audioAyah = nx;
      audio.src = ayahUrl(rn, nx);
      audio.load();
      updatePlayerText();
      highlightAyah(nx);
      playAudio();
      return;
    }
    if (ayahMode()) {
      var n = state.audioSurah, a = state.audioAyah || 1, total = surahMeta(n).ayahs;
      if (a < total) {
        state.audioAyah = a + 1;
        state.positions[posKey(n) + '#a'] = a + 1;
        store.set('positions', state.positions);
        audio.src = ayahUrl(n, a + 1);
        audio.load();
        updatePlayerText();
        highlightAyah(a + 1);
        playAudio();
        return;
      }
      state.positions[posKey(n) + '#a'] = 1;
      store.set('positions', state.positions);
      changeSurah(1);
      return;
    }
    delete state.positions[posKey(state.audioSurah)];
    store.set('positions', state.positions);
    changeSurah(1);
  });
  audio.addEventListener('playing', function () {
    clearAudioFail();
  });
  audio.addEventListener('error', function () {
    if (!audio.src) return;
    scheduleAudioFail();
    retryPlayback();
  });

  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', playAudio);
      navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
      navigator.mediaSession.setActionHandler('previoustrack', function () { changeSurah(-1); });
      navigator.mediaSession.setActionHandler('nexttrack', function () { changeSurah(1); });
      navigator.mediaSession.setActionHandler('seekto', function (d) { if (d && d.seekTime != null) audio.currentTime = d.seekTime; });
    } catch (e) { }
  }

  /* ---------- offline reading (text + Muyassar tafsir) ---------- */
  var OFF_CACHE = 'laq-offline-v1';
  var offBusy = false, offCancel = false;
  var offRow = $('offline-row'), offRowState = $('offline-row-state');
  var offStateEl = $('off-state'), offFullBtn = $('off-full'), offSurahBtn = $('off-surah'),
    offProgEl = $('off-prog'), offBarEl = $('off-bar'), offPctEl = $('off-pct'),
    offCancelBtn = $('off-cancel'), offDelBtn = $('off-del'),
    offSurahLabel = $('off-surah-label'), offSurahSz = $('off-surah-sz'), offTfBtn = $('off-tf');

  function offOk() { return typeof caches !== 'undefined' && !!caches.open; }
  function offTextUrl(n) { return BASEURL + 'text/' + n + '.js'; }
  function offTfUrl(n) { return BASEURL + 'tafsir/muyassar/' + n + '.js'; }
  function offOpen() { return caches.open(OFF_CACHE); }
  function offFmt(b) {
    /* الأرقام عربية زي باقي الواجهة */
    if (b >= 1048576) return toAr((b / 1048576).toFixed(1)).replace('.', '٫') + ' م.ب';
    return toAr(Math.max(1, Math.round(b / 1024))) + ' ك.ب';
  }
  function offScan() {
    if (!offOk()) return Promise.resolve({ list: [], bytes: 0 });
    return offOpen().then(function (c) {
      return c.keys().then(function (keys) {
        var list = [];
        keys.forEach(function (r) {
          var m = r.url.match(/\/text\/(\d+)\.js$/);
          if (m) list.push(+m[1]);
        });
        var tfCount = 0;
        keys.forEach(function (r) { if (/\/tafsir\/muyassar\/\d+\.js$/.test(r.url)) tfCount++; });
        return Promise.all(keys.map(function (r) {
          return c.match(r).then(function (res) { return res ? res.clone().blob() : null; })
            .then(function (b) { return b ? b.size : 0; }).catch(function () { return 0; });
        })).then(function (arr) {
          return { list: list.sort(function (a, b) { return a - b; }), tafsir: tfCount, bytes: arr.reduce(function (a, b) { return a + b; }, 0) };
        });
      });
    }).catch(function () { return { list: [], bytes: 0 }; });
  }
  function offRender() {
    if (!offStateEl || offBusy) return;
    var cur = state.surah || STATIC_SURAH || 0;
    offScan().then(function (s) {
      var n = s.list.length;
      if (offRowState) offRowState.textContent = n >= 114 ? 'المصحف كامل محمّل ✓' : (n ? toAr(n) + ' سورة محمّلة' : 'مش محمّل — اضغط للتحميل');
      var tfPart = s.tafsir ? ' · التفسير الميسر ' + toAr(s.tafsir) + '/١١٤' : '';
      offStateEl.textContent = n >= 114
        ? 'المصحف كامل محمّل على الجهاز (' + offFmt(s.bytes) + tfPart + ') — بيقرأ من غير نت.'
        : (n ? 'محمّل: ' + toAr(n) + ' سورة من ١١٤ (' + offFmt(s.bytes) + tfPart + ').' : 'مفيش حاجة محمّلة. اختار تحميل المصحف كامل أو السورة اللي فاتحة بس.');
      offDelBtn.hidden = !(n || s.tafsir);
      var hasCur = !!cur && s.list.indexOf(cur) !== -1;
      offSurahBtn.disabled = !cur;
      offSurahLabel.textContent = !cur ? 'افتح سورة الأول' : (hasCur ? 'حذف السورة دي' : 'تحميل السورة دي بس');
      offSurahSz.textContent = !cur ? '' : (hasCur ? 'محمّلة ✓' : 'سورة ' + surahMeta(cur).name);
      offFullBtn.disabled = n >= 114;
      offFullBtn.querySelector('b').textContent = n >= 114 ? 'المصحف محمّل ✓' : 'تحميل المصحف كامل';
      var szEl = $('off-full-sz');
      if (szEl) szEl.textContent = n >= 114 ? ('محمّل ' + offFmt(s.bytes) + ' على الجهاز') : 'هيتنزّل ~٣١٢ ك.ب (مضغوط) · ١١٤ سورة';
      if (offTfBtn) {
        offTfBtn.hidden = !(n >= 114 && s.tafsir < 114);
        offTfBtn.disabled = offBusy;
      }
    });
  }
  function offSetProgress(done, total) {
    var pct = total ? Math.round(done * 100 / total) : 0;
    if (offBarEl) offBarEl.style.width = pct + '%';
    if (offPctEl) offPctEl.textContent = toAr(pct) + '٪ · ' + toAr(done) + '/' + toAr(total);
  }
  function offRun(urls, doneMsg) {
    if (offBusy || !offOk()) return;
    offBusy = true; offCancel = false;
    offProgEl.hidden = false;
    offFullBtn.disabled = true; offSurahBtn.disabled = true;
    var done = 0, failed = 0, total = urls.length, i = 0, cache = null;
    offSetProgress(0, total);
    function next() {
      if (offCancel) return Promise.resolve('cancel');
      if (i >= total) return Promise.resolve('done');
      var u = urls[i++];
      return fetch(u, { cache: 'reload' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.blob().then(function (b) {
          return cache.put(u, new Response(b, { headers: { 'Content-Type': 'application/javascript; charset=utf-8' } }));
        });
      }).catch(function () { failed++; }).then(function () {
        done++; offSetProgress(done, total);
        return next();
      });
    }
    offOpen().then(function (c) { cache = c; return next(); }).then(function (res) {
      offBusy = false;
      offProgEl.hidden = true;
      offRender();
      if (res === 'cancel') toast('اتلغى التحميل — اللي اتنزل فضل محفوظ');
      else if (failed) toast('خلص، بس ' + toAr(failed) + ' ملف مش اتنزل. جرب تاني وانت متصل.');
      else toast(doneMsg);
    }).catch(function () {
      offBusy = false; offProgEl.hidden = true; offRender();
      toast('التحميل مش كمل. اتأكد من الاتصال وجرب تاني.');
    });
  }
  function offDownloadAll() {
    if (offBusy || !offOk()) return;
    offBusy = true; offCancel = false;
    offProgEl.hidden = false;
    offFullBtn.disabled = true; offSurahBtn.disabled = true;
    if (offTfBtn) offTfBtn.disabled = true;
    offSetProgress(0, 1);
    var cache = null;
    fetch(BASEURL + 'quran-text.js', { cache: 'reload' }).then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text();
    }).then(function (code) {
      var all = JSON.parse(code.slice(code.indexOf('=') + 1).replace(/;\s*$/, ''));
      if (!all || !all[1]) throw new Error('bad');
      return offOpen().then(function (c) {
        cache = c;
        var n = 0;
        function step() {
          if (offCancel) return Promise.resolve('cancel');
          n++;
          if (n > 114) return Promise.resolve('done');
          var arr = all[n] || [];
          var body = 'window.__LAQ_TX_PART__=' + JSON.stringify(arr) + ';(window.__LAQ_TX=window.__LAQ_TX||{})[' + n + ']=window.__LAQ_TX_PART__;';
          return cache.put(offTextUrl(n), new Response(body, { headers: { 'Content-Type': 'application/javascript; charset=utf-8' } }))
            .then(function () { offSetProgress(n, 114); return step(); });
        }
        return step();
      });
    }).then(function (res) {
      offBusy = false;
      offProgEl.hidden = true;
      offRender();
      if (res === 'cancel') toast('اتلغى التحميل — اللي اتنزل فضل محفوظ');
      else toast('المصحف كامل اتنزل — بيشتغل من غير نت');
    }).catch(function () {
      offBusy = false; offProgEl.hidden = true; offRender();
      toast('التحميل مش كمل. اتأكد من الاتصال وجرب تاني.');
    });
  }
  function offDownloadTafsirAll() {
    var urls = [];
    for (var n = 1; n <= 114; n++) urls.push(offTfUrl(n));
    offRun(urls, 'التفسير الميسر اتنزل كله — يفتح من غير نت');
  }
  function offDownloadOne(n) {
    offRun([offTextUrl(n), offTfUrl(n)], 'سورة ' + surahMeta(n).name + ' اتنزلت — بتشتغل من غير نت');
  }
  function offDeleteOne(n) {
    offOpen().then(function (c) {
      return Promise.all([c.delete(offTextUrl(n)), c.delete(offTfUrl(n))]);
    }).then(function () {
      try { LS.removeItem('laq.text.' + n); LS.removeItem('laq.tfm.' + n); } catch (e) { }
      offRender();
      toast('سورة ' + surahMeta(n).name + ' اتمسحت من الجهاز');
    }).catch(function () { toast('مقدرتش أمسح'); });
  }
  function offDeleteAll() {
    offOpen().then(function (c) { return c.keys(); }).then(function (keys) {
      return offOpen().then(function (c) { return Promise.all(keys.map(function (k) { return c.delete(k); })); });
    }).then(function () {
      try {
        var rm = [];
        for (var i = 0; i < LS.length; i++) {
          var k = LS.key(i);
          if (/^laq\.(text|tfm)\./.test(k)) rm.push(k);
        }
        rm.forEach(function (k) { LS.removeItem(k); });
      } catch (e) { }
      offRender();
      toast('التحميل اتمسح من الجهاز');
    }).catch(function () { toast('مقدرتش أمسح'); });
  }

  /* ---------- offline audio ---------- */
  var AUDIO_CACHE = 'laq-audio-v1';
  function dlKey(n) { return 'dl.' + state.reciter + '.' + n + '.' + (ayahMode() ? 'a' : 's'); }
  function getDl(n) { return store.get(dlKey(n), null); }
  function fmtMB(b) { return (b / 1048576).toFixed(1) + ' م.ب'; }
  function updateDlBtn() {
    if (!dlBtn) return;
    if (state.downloading) return;
    var n = state.audioSurah || state.surah || 1;
    var d = getDl(n);
    dlBtn.classList.toggle('on', !!d);
    if (d) dlBtn.textContent = 'منزّلة ✓' + (d.bytes ? ' · ' + fmtMB(d.bytes) : '');
    else dlBtn.textContent = 'نزّل السورة';
    dlBtn.setAttribute('aria-label', d ? 'امسح تنزيل السورة' : 'نزّل السورة للاستماع أوفلاين');
  }
  function openAudioCache() {
    if (!('caches' in window)) return Promise.reject(new Error('no cache'));
    return caches.open(AUDIO_CACHE);
  }
  function downloadSurah() {
    var n = state.audioSurah || state.surah || 1;
    if (getDl(n)) { removeDownload(n); return; }
    if (state.downloading) return;
    state.downloading = true;
    dlBtn.textContent = 'بينزل…';
    openAudioCache().then(function (cache) {
      if (ayahMode()) {
        var total = surahMeta(n).ayahs, i = 1;
        var step = function () {
          if (i > total) throw new Error('done');
          dlBtn.textContent = 'بينزل… ' + toAr(i) + '/' + toAr(total);
          var u = ayahUrl(n, i);
          return cache.match(u).then(function (hit) {
            if (hit) return null;
            return fetch(u, { mode: 'no-cors' }).then(function (r) { return cache.put(u, r); });
          }).then(function () { i++; return step(); });
        };
        return step().catch(function (e) {
          if (e && e.message === 'done') { store.set(dlKey(n), { at: Date.now(), mode: 'ayah' }); return null; }
          throw e;
        });
      }
      var url = (!ayahMode() && hasSync() && TM[n]) ? TM[n].url : audioUrl(n);
      return fetch(url).then(function (res) {
        if (!res.ok) throw new Error('http ' + res.status);
        var len = +(res.headers.get('content-length') || 0);
        if (!res.body || !res.body.getReader) {
          return res.clone().blob().then(function (b) {
            return cache.put(url, new Response(b, { headers: { 'Content-Type': 'audio/mpeg' } })).then(function () {
              store.set(dlKey(n), { at: Date.now(), mode: 'surah', bytes: b.size });
            });
          });
        }
        var reader = res.body.getReader(), chunks = [], got = 0;
        var pump = function () {
          return reader.read().then(function (r) {
            if (r.done) return null;
            chunks.push(r.value);
            got += r.value.length;
            dlBtn.textContent = len ? 'بينزل… ' + toAr(Math.round(got * 100 / len)) + '٪' : 'بينزل… ' + fmtMB(got);
            return pump();
          });
        };
        return pump().then(function () {
          var blob = new Blob(chunks, { type: 'audio/mpeg' });
          return cache.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(blob.size) } })).then(function () {
            store.set(dlKey(n), { at: Date.now(), mode: 'surah', bytes: blob.size });
          });
        });
      });
    }).then(function () {
      toast('السورة اتنزلت — هتشتغل أوفلاين');
    }).catch(function () {
      toast('التنزيل فشل — جرّب تاني');
    }).then(function () {
      state.downloading = false;
      updateDlBtn();
    });
  }
  function removeDownload(n) {
    var d = getDl(n);
    openAudioCache().then(function (cache) {
      if (d && d.mode === 'ayah') {
        var total = surahMeta(n).ayahs, i = 1;
        var del = function () {
          if (i > total) return null;
          return cache.delete(ayahUrl(n, i)).then(function () { i++; return del(); });
        };
        return del();
      }
      return cache.delete(audioUrl(n));
    }).catch(function () { }).then(function () {
      store.set(dlKey(n), null);
      updateDlBtn();
      toast('اتمسح التنزيل');
    });
  }

  /* ---------- repeat / sleep / wird ---------- */
  function repeatLabel() {
    var r = state.repeat;
    if (!r.on) return 'تكرار';
    return 'تكرار ' + (r.times ? toAr(r.times) : '∞');
  }
  function syncRepeatUI() {
    if (actRepeatLabel) actRepeatLabel.textContent = repeatLabel();
    if (actRepeat) actRepeat.classList.toggle('on', state.repeat.on);
    if (repPanel) repPanel.hidden = !state.repeat.on;
    var chips = document.querySelectorAll('[data-rep]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].classList.toggle('on', state.repeat.on && (+chips[i].getAttribute('data-rep')) === state.repeat.times);
    }
    var rng = document.querySelectorAll('[data-range]');
    for (var j = 0; j < rng.length; j++) {
      var isRest = rng[j].getAttribute('data-range') === 'rest';
      rng[j].classList.toggle('on', state.repeat.on && (isRest ? state.repeat.to > state.repeat.from : state.repeat.to === state.repeat.from));
    }
  }
  function startRepeatRange(from, to, times) {
    if (!selected) return;
    var n = selected.n;
    var max = surahMeta(n).ayahs;
    from = Math.max(1, Math.min(max, from || 1));
    to = Math.max(from, Math.min(max, to || from));
    if (!ayahMode()) {
      if (!hasAyahAudio()) {
        toast(reciter().noTrack
          ? 'القارئ المجود بيشغّل السورة كاملة — التكرار آية بآية محتاج قارئ مرتل'
          : 'القارئ ده مالوش تلاوة آية بآية — اختار قارئ تاني للتكرار');
        return;
      }
      setAudioMode('ayah');
    }
    state.repeat = { on: true, from: from, to: to, times: times || 0, left: times || 0 };
    if (state.audioSurah !== n) { state.audioSurah = null; bindPlayerTo(n); }
    state.audioAyah = from;
    audio.src = ayahUrl(n, from);
    audio.load();
    updatePlayerText();
    highlightAyah(from);
    playAudio();
    syncRepeatUI();
    toast('تكرار من ' + toAr(from) + ' إلى ' + toAr(to) + (times ? ' · ' + toAr(times) + ' مرات' : ''));
  }
  function startRepeat(times, range) {
    if (!selected) return;
    var n = selected.n, a = selected.a;
    if (!ayahMode()) {
      if (!hasAyahAudio()) {
        toast(reciter().noTrack
          ? 'القارئ المجود بيشغّل السورة كاملة — التكرار آية بآية محتاج قارئ مرتل'
          : 'القارئ ده مالوش تلاوة آية بآية — اختار قارئ تاني للتكرار');
        return;
      }
      setAudioMode('ayah');
    }
    var to = range === 'rest' ? surahMeta(n).ayahs : a;
    state.repeat = { on: true, from: a, to: to, times: times, left: times };
    if (state.audioSurah !== n) { state.audioSurah = null; bindPlayerTo(n); }
    state.audioAyah = a;
    audio.src = ayahUrl(n, a);
    audio.load();
    updatePlayerText();
    highlightAyah(a);
    playAudio();
    syncRepeatUI();
    toast(times ? 'هيتكرر ' + toAr(times) + ' مرات' : 'تكرار مستمر');
  }
  function playUntil() {
    if (!selected) return;
    var n = selected.n, from = selected.a, total = surahMeta(n).ayahs;
    var v = window.prompt('شغّل من ' + ayahRef(n, from) + ' لحد آية رقم: (١ – ' + total + ')', String(Math.min(total, from + 5)));
    if (v === null) return;
    var to = parseInt(v, 10);
    if (!(to >= from && to <= total)) { toast('اختار رقم آية من ' + toAr(from) + ' إلى ' + toAr(total)); return; }
    if (!ayahMode()) {
      if (!hasAyahAudio()) {
        toast(reciter().noTrack
          ? 'القارئ المجود بيشغّل السورة كاملة — مش آية واحدة'
          : 'القارئ ده مالوش تلاوة آية بآية — اختار قارئ تاني');
        return;
      }
      setAudioMode('ayah');
    }
    state.repeat = { on: true, from: from, to: to, times: 1, left: 1 };
    if (state.audioSurah !== n) { state.audioSurah = null; bindPlayerTo(n); }
    state.audioAyah = from;
    audio.src = ayahUrl(n, from);
    audio.load();
    updatePlayerText();
    highlightAyah(from);
    playAudio();
    syncRepeatUI();
    closeSheets();
    toast('هيتلا ' + ayahRef(n, from) + ' لحد ' + ayahRef(n, to));
  }
  function stopRepeat() {
    state.repeat = { on: false, from: 0, to: 0, times: 0, left: 0 };
    syncRepeatUI();
    toast('اتوقف التكرار');
  }
  function sleepLabel() {
    if (!state.sleepAt) return 'مؤقت النوم';
    var m = Math.max(1, Math.round((state.sleepAt - Date.now()) / 60000));
    return 'نوم بعد ' + toAr(m) + ' د';
  }
  function setSleep(minutes) {
    if (!minutes) { state.sleepAt = 0; toast('اتلغى مؤقت النوم'); }
    else { state.sleepAt = Date.now() + minutes * 60000; toast('هيقف بعد ' + toAr(minutes) + ' دقيقة'); }
    if (sleepBtn) { sleepBtn.textContent = sleepLabel(); sleepBtn.classList.toggle('on', !!state.sleepAt); }
  }
  setInterval(function () {
    if (sleepBtn && state.sleepAt) sleepBtn.textContent = sleepLabel();
    if (state.sleepAt && Date.now() >= state.sleepAt) {
      state.sleepAt = 0;
      audio.pause();
      if (sleepBtn) { sleepBtn.textContent = sleepLabel(); sleepBtn.classList.remove('on'); }
      toast('مؤقت النوم: وقفنا التلاوة');
    }
  }, 20000);
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function getWird() {
    var w = store.get('wird', null);
    if (!w || w.date !== todayKey()) w = { date: todayKey(), count: 0, goal: (w && w.goal) || 20 };
    return w;
  }
  function addWird(n) {
    if (!n || n <= 0) return;
    var w = getWird();
    w.count += n;
    store.set('wird', w);
    renderWird();
  }
  function renderWird() {
    if (!wirdEl) return;
    var w = getWird();
    var pct = Math.min(100, Math.round(w.count * 100 / w.goal));
    wirdEl.hidden = !!plan;
    wirdCount.textContent = toAr(w.count) + '/' + toAr(w.goal) + (pct >= 100 ? ' ✓' : '');
    wirdFill.style.width = pct + '%';
    if (wirdGoal) wirdGoal.textContent = 'الهدف ' + toAr(w.goal) + ' آية';
    wirdEl.setAttribute('aria-label', 'ورد اليوم ' + toAr(w.count) + ' من ' + toAr(w.goal) + ' آية، اضغط لتغيير الهدف');
  }

  /* ---------- sheets ---------- */
  function openSheet(el) {
    document.body.classList.add('sheet-open');
    backdrop.hidden = false;
    el.hidden = false;
    requestAnimationFrame(function () {
      backdrop.classList.add('show'); el.classList.add('show');
      /* التركيز يروح لأول عنصر في الشيت عشان الكيبورد وقارئ الشاشة */
      try {
        var f = el.querySelector('input:not([type=hidden]), button:not([disabled]), [tabindex="0"]');
        if (f && !el.querySelector('input:focus')) f.focus({ preventScroll: true });
      } catch (e) { }
    });
  }
  function closeSheets() {
    backdrop.classList.remove('show');
    [sheetReciter, sheetRecInfo, sheetSettings, sheetAyah, sheetMore, sheetSearch, sheetPlan, sheetPage].forEach(function (s) { if (s) s.classList.remove('show'); });
    setTimeout(function () {
      var any = [sheetReciter, sheetRecInfo, sheetSettings, sheetAyah, sheetMore, sheetSearch, sheetPlan, sheetPage].some(function (s) { return s && s.classList.contains('show'); });
      if (!any) {
        document.body.classList.remove('sheet-open');
        backdrop.hidden = true;
        sheetReciter.hidden = true;
        sheetSettings.hidden = true;
        if (sheetRecInfo) sheetRecInfo.hidden = true;
        if (sheetAyah) sheetAyah.hidden = true;
        if (sheetMore) sheetMore.hidden = true;
        if (sheetSearch) sheetSearch.hidden = true;
        if (sheetPlan) sheetPlan.hidden = true;
        var sel = document.querySelectorAll('#reader-body .ayah.sel');
        for (var i = 0; i < sel.length; i++) sel[i].classList.remove('sel');
        // بعد قفل الشيت المساحة المتاحة للصفحة بتتغير — لازم نعيد القياس
        setTimeout(function () { if (document.body.classList.contains('pagemode')) fitPage(); }, 60);
      }
    }, 260);
  }
  var SEC_TITLE = { 'مرتل': 'تلاوات مرتلة', 'مجود': 'تلاوات مجودة', 'معلم': 'المصحف المعلم' };
  function countWord(n) {
    if (n === 1) return 'قارئ';
    if (n === 2) return 'قارئان';
    return (n >= 3 && n <= 10) ? 'قرّاء' : 'قارئًا';
  }
  /* الرقم الهندي ٥ شكله زي الصفر — فعدّاد القسم بيتكتب بالحروف */
  function arWords(n) {
    var ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
    var teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
    var tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
    n = +n || 0;
    if (n < 10) return ones[n] || 'صفر';
    if (n < 20) return teens[n - 10];
    if (n < 100) {
      var u = n % 10, t = Math.floor(n / 10);
      return (u ? ones[u] + ' و' : '') + tens[t];
    }
    return toAr(n);
  }
  function renderReciters() {
    var order = [], groups = {};
    RECITERS.forEach(function (r) {
      var k = r.sec || 'مرتل';
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(r);
    });
    var html = '';
    order.forEach(function (k) {
      html += '<div class="rec-sec"><span>' + esc(SEC_TITLE[k] || k) + '</span><span class="rec-sec-n">' + arWords(groups[k].length) + ' ' + countWord(groups[k].length) + '</span></div>';
      html += groups[k].map(function (r) {
        var sel = r.id === state.reciter;
        return '<div class="rec-row" role="radio" tabindex="0" aria-checked="' + sel + '" data-rid="' + r.id + '">' +
          '<span class="rr-nm">' + esc(r.name) +
            (r.ed ? '<span class="rt rr-ed">' + esc(r.ed) + '</span>' : '') +
          '</span>' +
          '<button class="rr-ph" type="button" data-surahs="' + r.id + '" aria-label="سور ' + esc(r.name) + ' وتنزيلها">' + ICON.phones + '</button>' +
          '<span class="rr-radio">' + (sel ? ICON.tick : '') + '</span>' +
          '<button class="rr-info" type="button" data-info="' + r.id + '" aria-label="معلومات ' + esc(r.name) + '">' + ICON.info + '</button>' +
          '</div>';
      }).join('');
    });
    reciterList.innerHTML = html;
  }
  function openRecInfo(rid) {
    var r = byId(rid);
    if (!r) return;
    riName.textContent = r.name;
    var rows = '';
    if (r.ed) rows += '<div class="ri-row"><span>الإصدار</span><b>' + esc(r.ed) + '</b></div>';
    rows += '<div class="ri-row"><span>تتبّع الآية</span><b>' + ((r.qdc || r.py) ? 'متاح' : 'غير متاح') + '</b></div>';
    rows += '<div class="ri-row"><span>المصدر</span><b><a href="https://mp3quran.net" target="_blank" rel="noopener noreferrer">mp3quran.net</a></b></div>';
    riBody.innerHTML = rows;
    openSheet(sheetRecInfo);
  }

  /* ---------- سور القارئ + التنزيل ---------- */
  function byId(id) { return RECITERS.filter(function (r) { return r.id === id; })[0] || null; }
  function dlSurahUrl(r, n) { return AUDIO + r.path + pad3(n) + '.mp3'; }
  function surahDlKey(rid, n) { return 'dl.' + rid + '.' + n + '.s'; }
  function juzOfSurah() {
    var out = [];
    for (var n = 1; n <= 114; n++) out[n] = juzOfAyah(n, 1);
    return out;
  }
  var RS = { rid: null, juzMap: null, busy: {} };
  function openRecSurahs(rid) {
    var r = byId(rid);
    if (!r) return;
    RS.rid = rid;
    RS.juzMap = RS.juzMap || juzOfSurah();
    rsName.textContent = r.name;
    rsIntro.textContent = 'سور القارئ مقسّمة على الأجزاء. اضغط زر التنزيل جنب السورة لحفظها والاستماع بدون إنترنت.';
    renderRecSurahs();
    closeSheets();
    recScreen.hidden = false;
    document.body.classList.add('rec-open');
  }
  function renderRecSurahs() {
    var rid = RS.rid, jm = RS.juzMap, lastJ = 0, html = '';
    for (var n = 1; n <= 114; n++) {
      var j = jm[n];
      if (j !== lastJ) { html += '<div class="rs-juz">الجزء ' + JUZ_WORDS[j - 1] + '</div>'; lastJ = j; }
      var m = surahMeta(n);
      var d = store.get(surahDlKey(rid, n), null);
      html += '<div class="rs-row" data-n="' + n + '">' +
        '<span class="rs-n">' + num(n) + '</span>' +
        '<span class="rs-t">' + esc(m.name) + '<span class="rs-meta"> · ' + ayahWord(m.ayahs) + ' · ' + esc(m.type) + '</span></span>' +
        '<button class="rs-dl' + (d ? ' done' : '') + '" type="button" data-rsdl="' + n + '" aria-label="' + (d ? 'امسح تنزيل ' : 'نزّل ') + esc(m.name) + '">' +
        (d ? ICON.tick : ICON.cloudDown) + '</button>' +
        '</div>';
    }
    rsBody.innerHTML = html;
  }
  function rsPaint(n, st, pct) {
    var btn = rsBody.querySelector('[data-rsdl="' + n + '"]');
    if (!btn) return;
    btn.classList.toggle('busy', st === 'busy');
    btn.classList.toggle('done', st === 'done');
    if (st === 'busy') btn.innerHTML = '<span class="rs-pc">' + (pct != null ? num(pct) + '٪' : '…') + '</span>';
    else btn.innerHTML = st === 'done' ? ICON.tick : ICON.cloudDown;
  }
  function rsDownload(n) {
    var rid = RS.rid, r = byId(rid);
    if (!r) return;
    var key = surahDlKey(rid, n), url = dlSurahUrl(r, n);
    if (store.get(key, null)) {
      openAudioCache().then(function (c) { return c.delete(url); }).catch(function () { }).then(function () {
        store.set(key, null);
        rsPaint(n, 'idle');
        toast('اتمسحت سورة ' + surahMeta(n).name);
      });
      return;
    }
    if (RS.busy[n]) return;
    RS.busy[n] = true;
    rsPaint(n, 'busy', 0);
    fetch(url).then(function (res) {
      if (!res.ok) throw new Error('http ' + res.status);
      var total = +(res.headers.get('content-length') || 0);
      if (!res.body || !res.body.getReader) {
        return res.blob().then(function (b) { return { blob: b, size: b.size }; });
      }
      var reader = res.body.getReader(), got = 0, chunks = [];
      var pump = function () {
        return reader.read().then(function (x) {
          if (x.done) return { chunks: chunks, size: got };
          chunks.push(x.value); got += x.value.length;
          rsPaint(n, 'busy', total ? Math.round(got / total * 100) : null);
          return pump();
        });
      };
      return pump();
    }).then(function (o) {
      var blob = o.blob || new Blob(o.chunks, { type: 'audio/mpeg' });
      return openAudioCache().then(function (c) {
        return c.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } }));
      }).then(function () { return blob.size; });
    }).then(function (size) {
      store.set(key, { at: Date.now(), bytes: size, mode: 'surah' });
      RS.busy[n] = false;
      rsPaint(n, 'done');
      toast('نزلت سورة ' + surahMeta(n).name + ' · ' + fmtMB(size));
    }).catch(function (e) {
      RS.busy[n] = false;
      rsPaint(n, 'idle');
      toast('تعذّر تنزيل السورة. جرّب تاني.');
    });
  }
  if (rsBody) rsBody.addEventListener('click', function (e) {
    var b = e.target.closest('[data-rsdl]');
    if (b) { rsDownload(+b.getAttribute('data-rsdl')); return; }
    var row = e.target.closest('.rs-row');
    if (row) {
      var n = +row.getAttribute('data-n');
      recScreen.hidden = true;
      document.body.classList.remove('rec-open');
      selectReciter(RS.rid);
      openSurah(n, {});
    }
  });
  if (rsBack) rsBack.addEventListener('click', function () {
    recScreen.hidden = true;
    document.body.classList.remove('rec-open');
    renderReciters();
    openSheet(sheetReciter);
  });

  function selectReciter(id) {
    state.playerArmed = true;
    if (recScreen) { recScreen.hidden = true; document.body.classList.remove('rec-open'); }
    if (id === state.reciter) { closeSheets(); return; }
    var wasPlaying = !audio.paused && !!audio.src;
    var t = audio.currentTime || 0;
    var cur = state.audioSurah || state.surah;
    state.reciter = id;
    store.set('reciter', id);
    if (reciter().noTrack && state.audioMode === 'ayah') setAudioMode('surah');
    TM = {};
    swapPending = null;
    state.hlAyah = 0;
    var oldPl = document.querySelectorAll('.ayah.playing');
    for (var pi = 0; pi < oldPl.length; pi++) oldPl[pi].classList.remove('playing');
    renderReciters();
    updatePlayerText();
    if (cur) {
      audio.pause();
      state.audioSurah = null;
      bindPlayerTo(cur);
      audio.addEventListener('loadedmetadata', function once() {
        audio.removeEventListener('loadedmetadata', once);
        try { audio.currentTime = t; } catch (e) { }
        if (wasPlaying) playAudio();
      });
    }
    closeSheets();
  }

  /* ---------- events ---------- */
  listEl.addEventListener('click', function (e) {
    var playBtn = e.target.closest('[data-play]');
    var row = e.target.closest('[data-n]');
    if (playBtn) {
      e.preventDefault();
      var pn = +playBtn.getAttribute('data-play');
      openSurah(pn, {});
      bindPlayerTo(pn);
      playAudio();
      return;
    }
    var g = e.target.closest('[data-goto]');
    if (g) {
      var gp = g.getAttribute('data-goto').split(':');
      gotoAyah(+gp[0], +gp[1]);
      return;
    }
    if (row) { if (row.tagName === 'A') e.preventDefault(); openSurah(+row.getAttribute('data-n'), {}); }
  });
  listEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var row = e.target.closest('[data-n]');
      if (row) { e.preventDefault(); openSurah(+row.getAttribute('data-n'), {}); }
    }
  });

  searchEl.addEventListener('input', function () { renderList(searchEl.value); searchAyahs(searchEl.value); });
  if (segSurah) segSurah.addEventListener('click', function () { setIdxMode('surah'); });
  if (segJuz) segJuz.addEventListener('click', function () { setIdxMode('juz'); });
  if (segRub) segRub.addEventListener('click', function () { setIdxMode('rub'); });
  if (segHizb) segHizb.addEventListener('click', function () { setIdxMode('hizb'); });
  if (arList) arList.addEventListener('click', function (e) {
    var row = e.target.closest('[data-goto]');
    if (!row) return;
    var p = row.getAttribute('data-goto').split(':');
    gotoAyah(+p[0], +p[1]);
  });

  var hsAyah = $('hs-ayah'), hsSurah = $('hs-surah'), swrap = document.querySelector('.searchwrap');
  function openHomeSearch(mode) {
    if (swrap) { swrap.hidden = false; swrap.classList.remove('tab-hide'); }
    searchEl.value = '';
    renderList('');
    if (ayahResults) ayahResults.hidden = true;
    try { searchEl.focus(); } catch (e) { }
    searchEl.setAttribute('placeholder', mode === 'ayah' ? 'ابحث في آيات المصحف…' : 'ابحث في السور والآيات أو برقم مثل 36:39');
    searchEl.setAttribute('data-mode', mode);
  }
  if (hsAyah) hsAyah.addEventListener('click', function () { openHomeSearch('ayah'); });
  if (hsSurah) hsSurah.addEventListener('click', function () { openHomeSearch('surah'); });

  contEl.addEventListener('click', function () {
    if (state.last) openSurah(state.last.n, { restore: true });
  });

  $('btn-back').addEventListener('click', function () {
    if (location.hash && location.hash !== '#/') { location.hash = '#/'; }
    else showIndex();
  });
  var closeBtns = document.querySelectorAll('[data-close]');
  for (var ci = 0; ci < closeBtns.length; ci++) {
    closeBtns[ci].addEventListener('click', function () {
      var bd = document.getElementById('backdrop');
      if (bd) bd.click();
    });
  }
  (function ayahTafsirJump() {
    var b = $('act-tafsir'), tf = $('ayah-tafsir');
    if (!b || !tf) return;
    b.addEventListener('click', function () {
      tf.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  })();

  /* ---------- كارت آية اليوم (spec 15) ---------- */
  (function readerKhatmahBtn() {
    var b = $('btn-kh');
    if (!b) return;
    b.addEventListener('click', function () {
      if (typeof setTab === 'function') { setTab('khatmah'); }
      showIndex();
      setTimeout(function () { var c = $('kh-card'); if (c) c.scrollIntoView({ block: 'start' }); }, 120);
    });
  })();

  (function inlineTfToggle() {
    var sw = $('inline-tf');
    if (!sw) return;
    function paint() { sw.setAttribute('aria-checked', inlineTfOn ? 'true' : 'false'); sw.classList.toggle('on', inlineTfOn); }
    paint();
    sw.addEventListener('click', function () {
      inlineTfOn = !inlineTfOn;
      store.set('inlineTf', inlineTfOn);
      paint();
      if (state.surah) buildInlineTf(state.surah);
      toast(inlineTfOn ? 'التفسير ظاهر تحت كل آية' : 'التفسير المتداخل اتقفل');
    });
  })();

  (function dayCard() {
    var card = $('daycard'), dateEl = $('dc-date'), showBtn = $('dc-show'),
        body = $('dc-body'), ayEl = $('dc-ayah'), openBtn = $('dc-open'), shareBtn = $('dc-share');
    if (!card) return;
    // a fixed rotation of well-known ayahs; the day index picks one, so it changes daily and never at random
    var DAYS = [[2,255],[3,190],[94,5],[65,3],[39,53],[13,28],[25,74],[3,139],[2,152],[51,56],
                [36,82],[55,13],[17,82],[24,35],[16,97],[2,286],[18,10],[29,69],[41,34],[57,4],
                [59,22],[67,2],[76,9],[89,27],[93,5],[103,3],[109,6],[112,1],[114,1],[1,6]];
    function dayIndex() {
      var d = new Date();
      var start = new Date(d.getFullYear(), 0, 0);
      var n = Math.floor((d - start) / 86400000) + d.getFullYear() * 0;
      return n % DAYS.length;
    }
    function fmtDates() {
      var d = new Date();
      var ar = 'ar-EG';
      var greg = '';
      var hij = '';
      try { greg = new Intl.DateTimeFormat(ar, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); } catch (e) { greg = d.toDateString(); }
      try {
        hij = new Intl.DateTimeFormat(ar + '-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
        if (!/هـ/.test(hij)) hij += ' هـ';
      } catch (e) { hij = ''; }
      dateEl.textContent = (hij ? hij + ' · ' : '') + greg;
    }
    var ref = DAYS[dayIndex()];
    var loaded = false;
    fmtDates();
    showBtn.addEventListener('click', function () {
      if (loaded) { body.hidden = false; showBtn.hidden = true; return; }
      showBtn.textContent = 'جارٍ التحميل…';
      loadAllText().then(function (T) {
        var arr = T[ref[0]] || [];
        ayEl.textContent = '﴿' + (arr[ref[1] - 1] || '') + '﴾';
        body.hidden = false; showBtn.hidden = true; loaded = true;
      }).catch(function () {
        showBtn.textContent = 'محتاج نت مرة واحدة';
      });
    });
    var tfBtn = $('dc-tf'), tfBox = $('dc-tfbox');
    if (tfBtn) tfBtn.addEventListener('click', function () {
      if (!tfBox.hidden) { tfBox.hidden = true; tfBtn.textContent = 'اعرض التفسير'; return; }
      tfBox.hidden = false; tfBox.textContent = '…';
      inlineTfText(tfByKey(tfSel), ref[0], ref[1], function (txt) {
        tfBox.textContent = txt || 'مفيش تفسير محمّل — محتاج نت مرة واحدة.';
        tfBtn.textContent = 'اقفل التفسير';
      });
    });
    if (openBtn) openBtn.addEventListener('click', function () { location.hash = '#/surah/' + ref[0]; setTimeout(function () { gotoAyah(ref[0], ref[1]); }, 400); });
    if (shareBtn) shareBtn.addEventListener('click', function () {
      var t = ayEl.textContent + '\n' + ayahRef(ref[0], ref[1]) + '\n' + surahUrl(ref[0]) + '?a=' + ref[1];
      if (navigator.share) navigator.share({ text: t }).catch(function () { copyText(t).then(function () { toast('مفيش مشاركة — اتنسخ'); }, function () { }); });
      else copyText(t).then(function () { toast('اتنسخ'); }, function () { });
    });
  })();

  (function fontFaceAndGap() {
    var ffBox = $('font-face'), gapBox = $('ayah-gap');
    function applyFF(v) {
      v = v || 'mushaf';
      document.documentElement.setAttribute('data-ff', v);
      if (ffBox) [].forEach.call(ffBox.querySelectorAll('[data-ff]'), function (b) {
        var on = b.getAttribute('data-ff') === v;
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    function applyGap(v) {
      v = String(v == null ? 0 : v);
      document.documentElement.setAttribute('data-gap', v);
      if (gapBox) [].forEach.call(gapBox.querySelectorAll('[data-gap]'), function (b) {
        var on = b.getAttribute('data-gap') === v;
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
    applyFF(store.get('ff', 'mushaf'));
    applyGap(store.get('gap', 0));
    if (ffBox) ffBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ff]'); if (!b) return;
      var v = b.getAttribute('data-ff'); applyFF(v); store.set('ff', v);
    });
    if (gapBox) gapBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-gap]'); if (!b) return;
      var v = +b.getAttribute('data-gap'); applyGap(v); store.set('gap', v);
    });
  })();

  (function ayahMore() {
    var btn = $('act-more'), box = $('ayah-more');
    if (!btn || !box) return;
    btn.addEventListener('click', function () {
      var open = box.hidden;
      box.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.classList.toggle('on', open);
    });
    document.addEventListener('click', function (e) {
      if (box.hidden) return;
      if (box.contains(e.target) || btn.contains(e.target)) return;
      box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.classList.remove('on');
    });
  })();

  $('btn-font').addEventListener('click', function () { loadPrayer(); openSheet(sheetSettings); syncFontControls(); offRender(); });
  var btnSearch = $('btn-search');
  if (btnSearch) btnSearch.addEventListener('click', function () {
    qSearch.value = '';
    renderQuickSearch('');
    openSheet(sheetSearch);
    setTimeout(function () { try { qSearch.focus(); } catch (e) { } }, 220);
  });
  function renderQuickSearch(q) {
    if (!qResults) return;
    if (qBox) qBox.hidden = false;
    if ((q || '').trim()) {
      searchAyahs(q, { results: qBox, count: qCount, list: qResults });
      return;
    }
    if (qCount) qCount.textContent = '';
    var v = norm(q);
    var hits = SURAHS.filter(function (m) {
      if (!v) return m.n <= 20;
      return norm(m.name).indexOf(v) >= 0 || String(m.n) === fromAr(v) || String(m.n) === v;
    }).slice(0, 30);
    qResults.innerHTML = hits.map(function (m) {
      return '<li><button class="q-row" type="button" data-qgo="' + m.n + '">' +
        '<span class="q-n">' + num(m.n) + '</span><span class="q-t">' + esc(m.name) + '</span></button></li>';
    }).join('') || '<li class="empty">لا نتيجة</li>';
  }
  if (qSearch) qSearch.addEventListener('input', function () { renderQuickSearch(qSearch.value); });
  if (qResults) qResults.addEventListener('click', function (e) {
    var g = e.target.closest('[data-goto]');
    if (g) {
      var gp = g.getAttribute('data-goto').split(':');
      var gn = +gp[0], ga = +gp[1];
      closeSheets();
      setTimeout(function () {
        if (state.surah && gn !== state.surah) { location.href = surahUrl(gn) + '?a=' + ga; return; }
        gotoAyah(gn, ga);
      }, 280);
      return;
    }
    var b = e.target.closest('[data-qgo]');
    if (!b) return;
    var n = +b.getAttribute('data-qgo');
    closeSheets();
    setTimeout(function () { openSurah(n, {}); }, 280);
  });
  if (offRow) offRow.addEventListener('click', function () { openSheet(sheetSettings); offRender(); });
  if (offFullBtn) offFullBtn.addEventListener('click', function () { offDownloadAll(); });
  if (offSurahBtn) offSurahBtn.addEventListener('click', function () {
    var cur = state.surah || STATIC_SURAH || 0;
    if (!cur) return;
    offScan().then(function (s) { if (s.list.indexOf(cur) !== -1) offDeleteOne(cur); else offDownloadOne(cur); });
  });
  if (offTfBtn) offTfBtn.addEventListener('click', offDownloadTafsirAll);
  if (offCancelBtn) offCancelBtn.addEventListener('click', function () { offCancel = true; });
  var marksExportBtn = $('marks-export'), marksImportBtn = $('marks-import-btn'), marksFileEl = $('marks-file');
  if (marksExportBtn) marksExportBtn.addEventListener('click', marksExport);
  if (marksImportBtn) marksImportBtn.addEventListener('click', function () { if (marksFileEl) marksFileEl.click(); });
  if (marksFileEl) marksFileEl.addEventListener('change', function () {
    if (marksFileEl.files && marksFileEl.files[0]) marksImport(marksFileEl.files[0]);
    marksFileEl.value = '';
  });
  /* ---------- نسخة احتياطية ---------- */
  function backupExport() {
    try {
      var data = {};
      for (var i = 0; i < LS.length; i++) {
        var k = LS.key ? LS.key(i) : null;
        if (k && k.indexOf('laq.') === 0) data[k] = LS.getItem(k);
      }
      var out = { app: 'laylat-al-qadr', kind: 'backup', version: 1, exportedAt: new Date().toISOString(), data: data };
      var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'laylat-al-qadr-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      toast('النسخة الاحتياطية اتصدّرت');
    } catch (e) { toast('مش قادر أعمل النسخة'); }
  }
  function backupImport(file) {
    if (!file) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var j = JSON.parse(String(fr.result));
        // legacy files: a bare marks array, or { marks: [...] } from the old export
        if (Array.isArray(j)) { j = { app: 'laylat-al-qadr', data: { 'laq.marks': JSON.stringify(j) } }; }
        else if (j && Array.isArray(j.marks) && !j.data) { j = { app: 'laylat-al-qadr', data: { 'laq.marks': JSON.stringify(j.marks) } }; }
        var d = j && j.data;
        if (!d || typeof d !== 'object' || j.app !== 'laylat-al-qadr') throw new Error('bad');
        /* whitelist: بنقبل المفاتيح اللي التطبيق بيعرفها بس، وبنرفض أي مفتاح غريب */
        var OK_KEYS = /^laq\.(reciter|fontSize|pageFont|rate|theme|last|positions|textPos|marks|favs|notes|khatmah|plan|wird|reminder|pageMode|page|remNotified|mkNames)$/;
        var OK_PREFIX = /^laq\.(wpos|dl|tm)\./;
        var ARR_KEYS = { 'laq.marks': 1, 'laq.favs': 1, 'laq.notes': 1 };
        var accept = {}, rejected = 0, bad = 0;
        Object.keys(d).forEach(function (k) {
          if (typeof d[k] !== 'string') { bad++; return; }
          if (!OK_KEYS.test(k) && !OK_PREFIX.test(k)) { rejected++; return; }
          if (ARR_KEYS[k]) {
            try { if (!Array.isArray(JSON.parse(d[k]))) { bad++; return; } } catch (e) { bad++; return; }
          }
          accept[k] = d[k];
        });
        var keys = Object.keys(accept);
        if (!keys.length) throw new Error('empty');
        var msg = 'هسترجع ' + toAr(keys.length) + ' إعداد من الملف';
        if (rejected) msg += ' · هتجاهل ' + toAr(rejected) + ' مفتاح مش معروف';
        if (bad) msg += ' · ' + toAr(bad) + ' قيمة تالفة';
        msg += '. الحالي هيتبدّل. نكمّل؟';
        if (!window.confirm(msg)) { toast('اتلغى الاستيراد'); return; }
        keys.forEach(function (k) { LS.setItem(k, accept[k]); });
        toast('النسخة رجعت — بفتح التطبيق من جديد');
        setTimeout(function () { location.reload(); }, 1000);
      } catch (e) { toast('الملف مش نسخة احتياطية صالحة'); }
    };
    fr.readAsText(file);
  }
  var bkExportBtn = $('bk-export'), bkImportBtn = $('bk-import-btn'), bkFileEl = $('bk-file');
  if (bkExportBtn) bkExportBtn.addEventListener('click', backupExport);
  if (bkImportBtn) bkImportBtn.addEventListener('click', function () { if (bkFileEl) bkFileEl.click(); });
  if (bkFileEl) bkFileEl.addEventListener('change', function () {
    if (bkFileEl.files && bkFileEl.files[0]) backupImport(bkFileEl.files[0]);
    bkFileEl.value = '';
  });

  if (offDelBtn) offDelBtn.addEventListener('click', offDeleteAll);
  var btnShare = $('btn-share');
  if (btnShare) btnShare.addEventListener('click', shareSurah);
  var remSw = $('rem-switch'), remGo = $('rem-go');
  if (remSw) remSw.addEventListener('click', function () {
    rem.on = !rem.on;
    if (rem.on) { loadPrayer(); askNotify(); }
    if (rem.on && !rem.hour) rem.hour = 6;
    store.set('reminder', rem);
    renderReminder();
    toast(rem.on ? 'التذكير اليومي اتفعّل — هيظهرلك جوه التطبيق' : 'التذكير اتقفل');
  });
  var remChips = document.querySelectorAll('[data-h]');
  for (var ri = 0; ri < remChips.length; ri++) {
    remChips[ri].addEventListener('click', function (e) {
      rem.hour = +e.currentTarget.getAttribute('data-h');
      store.set('reminder', rem);
      renderReminder();
    });
  }
  if (remGo) remGo.addEventListener('click', function () {
    remDone();
    var c = $('continue');
    if (c && !c.hidden) c.click(); else showIndex();
  });
  setInterval(renderReminder, 60000);
  var actImage = $('act-image');
  if (actImage) actImage.addEventListener('click', shareAyahImage);
  var noteAdd = $('ayah-note-add');
  if (noteAdd) noteAdd.addEventListener('click', editNote);
  var khSw = $('kh-switch');
  var khStart = $('kh-start'), plGo = $('pl-go'), khRead = $('kh-read'), khReset = $('kh-reset');
  if (khStart) khStart.addEventListener('click', function () {
    ensureRub().then(function () { renderPlanSheet(); openSheet(sheetPlan); });
  });
  var plChips = document.querySelectorAll('.pl-chip');
  for (var pc = 0; pc < plChips.length; pc++) {
    plChips[pc].addEventListener('click', function (e) {
      var c = e.currentTarget;
      if (c.getAttribute('data-per')) { PL.per = +c.getAttribute('data-per'); PL.days = 0; }
      else if (c.getAttribute('data-days')) {
        var d = c.getAttribute('data-days');
        PL.days = d === 'ramadan' ? 30 : +d;
        PL.per = 0;
      }
      renderPlanSheet();
    });
  }
  if (plGo) plGo.addEventListener('click', function () { if (PL.per || PL.days) startPlan(); });
  if (khRead) khRead.addEventListener('click', function () {
    var w = planWard(planDay());
    if (!w) return;
    gotoAyah(w.n, w.a);
    setTimeout(function () {
      var el = ayahEl(w.a, w.n);
      if (!el || el.getBoundingClientRect().top > window.innerHeight * 0.55) gotoAyah(w.n, w.a);
    }, 900);
  });
  if (khReset) khReset.addEventListener('click', function () {
    plan = null;
    store.set('plan', null);
    renderWird();
    renderKhatmah();
    var wid = $('wird');
    if (wid) wid.hidden = false;
    toast('الختمة اتصفّرت');
  });
  if (khSw) khSw.addEventListener('click', function () {
    khAuto = !khAuto;
    store.set('khAuto', khAuto);
    khSw.setAttribute('aria-checked', khAuto ? 'true' : 'false');
    renderKhatmah();
    toast(khAuto ? 'الختمة بتتحرك لوحدها مع القراءة' : 'الختمة يدوية — علّمها من كارت الختمة');
  });
  var khTimer = null;
  window.addEventListener('scroll', function () {
    if (!khAuto || !khatmah) return;
    if (khTimer) return;
    khTimer = setTimeout(function () { khTimer = null; khTrackScroll(); }, 1200);
  }, { passive: true });
  var focusMode = false;
  var focusHint = null;
  function setFocus(on) {
    focusMode = !!on;
    document.body.classList.toggle('focus-mode', focusMode);
    setTimeout(syncRdBar, 30);
    if (focusMode) {
      if (!focusHint) {
        focusHint = document.createElement('div');
        focusHint.className = 'focus-hint';
        focusHint.textContent = 'اضغط في أي مكان للخروج';
        document.body.appendChild(focusHint);
      }
      focusHint.hidden = false;
    } else if (focusHint) {
      focusHint.hidden = true;
    }
  }
  var btnFocus = $('btn-focus');
  if (btnFocus) btnFocus.addEventListener('click', function () { setFocus(!focusMode); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && focusMode) setFocus(false); });
  /* ---------- درج الفهرس ---------- */
  var drawer = $('drawer'), drScrim = $('dr-scrim'), drList = $('dr-list');
  var drMode = 'surah';
  function drEnsureData() {
    var jobs = [];
    if (!PAGES) jobs.push(loadPages());
    if (!window.__LAQ_JUZ__) jobs.push(loadScript(BASEURL + 'juz-data.js'));
    if (drMode === 'rub' && !window.__LAQ_RUB__) jobs.push(loadScript(BASEURL + 'rub-data.js'));
    if (drMode === 'rub' && !(window.__LAQ_TEXT__ && window.__LAQ_TEXT__[1])) jobs.push(loadAllText());
    return Promise.all(jobs).catch(function () { });
  }
  var JUZP = [1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
  var JUZ_WORDS = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر',
    'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون',
    'الحادي والعشرون', 'الثاني والعشرون', 'الثالث والعشرون', 'الرابع والعشرون', 'الخامس والعشرون', 'السادس والعشرون', 'السابع والعشرون', 'الثامن والعشرون', 'التاسع والعشرون', 'الثلاثون'];
  function drWords(t, n) {
    var w = String(t || '').replace(/[\u06DD\u06DE\u06E0-\u06E9\u0640]/g, '').split(/\s+/).filter(Boolean);
    return w.slice(0, n).join(' ');
  }
  function renderDrawer() {
    if (!drList) return;
    if (drMode === 'surah') {
      var out = '', cur = state.surah || 0;
      for (var jz = 1; jz <= 30; jz++) {
        var hasAny = SURAHS.some(function (x) { return juzOfAyah(x.n, 1) === jz; });
        if (hasAny) out += '<li class="dr-juz">الجزء ' + JUZ_WORDS[jz - 1] + '</li>';
        for (var i = 0; i < SURAHS.length; i++) {
          var m = SURAHS[i];
          if (juzOfAyah(m.n, 1) !== jz) continue;
          var pg = PAGES ? pageOfAyah(m.n, 1) : 0;
          out += '<li><div class="dr-item' + (m.n === cur ? ' cur' : '') + '" data-drgo="' + m.n + ':1" role="button" tabindex="0">' +
            '<span class="dr-body"><span class="dr-nm">' + esc(m.name) + '</span>' +
            '<span class="dr-mt">' + (pg ? 'الصفحة ' + num(pg) + ' - ' : '') + 'آياتها ' + num(m.ayahs) + ' - ' + esc(m.type) + '</span></span>' +
            '<span class="dr-num">' + num(m.n) + '</span>' +
            '</div></li>';
        }
      }
      drList.innerHTML = out;
      return;
    }
    if (drMode === 'rub') { renderRub(); return; }
    var D = window.__LAQ_JUZ__ || {};
    var arr = drMode === 'juz' ? (D.juz || []) : (D.hizb || []);
    var lbl = drMode === 'juz' ? 'الجزء ' : 'الحزب ';
    drList.innerHTML = arr.map(function (ref, i) {
      var m2 = surahMeta(ref[0]);
      var pg2 = PAGES ? pageOfAyah(ref[0], ref[1]) : 0;
      return '<li><div class="dr-item" data-drgo="' + ref[0] + ':' + ref[1] + '" role="button" tabindex="0">' +
        '<span class="dr-body"><span class="dr-nm">' + lbl + (drMode === 'juz' ? JUZ_WORDS[i] : toAr(i + 1)) + '</span>' +
        '<span class="dr-mt">' + (pg2 ? 'الصفحة ' + num(pg2) + ' - ' : '') + esc(m2.name) + ': ' + num(ref[1]) + '</span></span>' +
        '<span class="dr-num">' + num(i + 1) + '</span>' +
        '</div></li>';
    }).join('');
  }
  function renderRub() {
    var arr = window.__LAQ_RUB__ || [];
    var T = window.__LAQ_TEXT__ || null;
    var curN = state.surah || 0, curA = state.cur || 1;
    drList.innerHTML = arr.map(function (ref, i) {
      var n = ref[0], a = ref[1];
      var txt = '';
      if (T && T[n] && T[n][a - 1]) txt = drWords(T[n][a - 1], 7);
      var pg = PAGES ? pageOfAyah(n, a) : 0;
      var hizb = Math.floor(i / 4) + 1, q = (i % 4) + 1;
      var isCur = n === curN && a <= curA && (arr[i + 1] ? !(arr[i + 1][0] === curN && arr[i + 1][1] <= curA) : true);
      return '<li><div class="dr-item rub' + (isCur ? ' cur' : '') + '" data-drgo="' + n + ':' + a + '" role="button" tabindex="0">' +
        '<span class="dr-body"><span class="dr-q">' + (txt || esc(surahMeta(n).name) + ': ' + num(a)) + '</span>' +
        '<span class="dr-mt">' + esc(surahMeta(n).name) + ': ' + num(a) + (pg ? ' - الصفحة ' + num(pg) : '') + '</span></span>' +
        '<span class="dr-pie q' + q + '">' + num(hizb) + '</span>' +
        '</div></li>';
    }).join('');
  }
  var NAME_CACHE = {};
  function loadSurahName(n) {
    if (NAME_CACHE[n] !== undefined) return;
    NAME_CACHE[n] = null;
    var url = BASEURL + 'names/surah-' + ('00' + n).slice(-3) + '.svg';
    fetch(url).then(function (r) { return r.ok ? r.text() : null; }).then(function (svg) {
      if (!svg) return;
      var clean = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/<title>[\s\S]*?<\/title>/g, '');
      NAME_CACHE[n] = clean;
      var slots = document.querySelectorAll('.pg-banner-t[data-sn="' + n + '"], .sc-name[data-sn="' + n + '"]');
      for (var i = 0; i < slots.length; i++) paintName(slots[i], clean);
    }).catch(function () { });
  }
  function paintName(slot, svg) {
    slot.classList.add('has-svg');
    slot.innerHTML = svg;
    var el = slot.querySelector('svg');
    if (el) {
      var small = slot.classList.contains('sc-name');
      el.removeAttribute('width'); el.removeAttribute('height');
      el.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      el.style.height = small ? '23px' : '30px'; el.style.width = 'auto'; el.style.maxWidth = '100%'; el.style.display = 'block';
      el.style.fill = 'currentColor';
    }
  }
  function rubOfAyah(n, a) {
    var arr = window.__LAQ_RUB__ || [], best = 1;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][0] < n || (arr[i][0] === n && arr[i][1] <= a)) best = i + 1; else break;
    }
    return best;
  }
  function pillsHTML(n, ayah, p) {
    var rub = rubOfAyah(n, ayah), hizb = Math.ceil(rub / 4), q = ((rub - 1) % 4) + 1;
    var fl = '<svg class="pg-fl" viewBox="0 0 16 14" aria-hidden="true"><path d="M3 11c3.4 0 5-1.8 5-4S6.4 3 3 3" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><path d="M5.5 11c2 0 3-1 3-2.4S7.5 6 5.5 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round" opacity=".7"/></svg>';
    var flr = fl.replace('class="pg-fl"', 'class="pg-fl pg-fl-r"');
    return '<div class="pg-ft' + (p % 2 === 0 ? ' pg-ft-l' : '') + '">' +
      '<span class="pg-pill">' + fl + '<b class="pg-num">' + toAr(p) + '</b>' + flr + '</span>' +
      '<span class="pg-pill">' + fl + '<b class="pg-hz">الحزب ' + toAr(hizb) + ' · ' + toAr(q) + '/٤</b>' + flr + '</span>' +
      '</div>';
  }
  function surahBanner(n) {
    var nm = surahMeta(n).name, W = 344, H = 44, cx1 = 22, cx2 = W - 22;
    function medallion(cx) {
      var s = '<rect x="' + (cx - 11) + '" y="11" width="22" height="22" fill="none" stroke="currentColor" stroke-width="0.8"/>' +
              '<rect x="' + (cx - 8) + '" y="14" width="16" height="16" fill="none" stroke="currentColor" stroke-width="0.55"/>';
      for (var i = 0; i < 8; i++) {
        s += '<ellipse cx="' + cx + '" cy="16.4" rx="2.15" ry="4.1" transform="rotate(' + (i * 45) + ' ' + cx + ' 22)" ' +
             'fill="none" stroke="currentColor" stroke-width="0.7"/>';
      }
      s += '<circle cx="' + cx + '" cy="22" r="1.9" fill="none" stroke="currentColor" stroke-width="0.7"/>';
      return s + '<circle cx="' + cx + '" cy="22" r="0.9" fill="currentColor"/>';
    }
    function scroll(x, dir) {
      return '<path d="M' + x + ' 22 q' + (7 * dir) + ' -9 ' + (14 * dir) + ' 0 q' + (7 * dir) + ' 9 ' + (14 * dir) + ' 0" ' +
             'fill="none" stroke="currentColor" stroke-width="0.7" opacity=".8"/>' +
             '<circle cx="' + (x + 30 * dir) + '" cy="22" r="1.2" fill="currentColor" opacity=".8"/>';
    }
    return '<div class="pg-banner" role="img" aria-label="سورة ' + esc(nm) + '">' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<rect x="0.7" y="0.7" width="' + (W - 1.4) + '" height="' + (H - 1.4) + '" rx="3" fill="none" stroke="currentColor" stroke-width="1.1"/>' +
        '<rect x="4.5" y="4.5" width="' + (W - 9) + '" height="' + (H - 9) + '" rx="2" fill="none" stroke="currentColor" stroke-width="0.75" opacity=".7"/>' +
        medallion(cx1) + medallion(cx2) +
        scroll(40, 1) + scroll(W - 70, 1) +
        '<path d="M96 9 H248 L254 22 L248 35 H96 L90 22 Z" fill="currentColor" fill-opacity="0.07" stroke="currentColor" stroke-width="0.8"/>' +
        '<path d="M99 12.5 H245 L249.5 22 L245 31.5 H99 L94.5 22 Z" fill="none" stroke="currentColor" stroke-width="0.45" opacity=".55"/>' +
      '</svg>' +
      '<span class="pg-banner-t" data-sn="' + n + '">سُورَةُ ' + esc(nm) + '</span></div>';
  }
  function hizbOfAyah(n, a) {
    var D = window.__LAQ_JUZ__ || {}, arr = D.hizb || [], best = 1;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][0] < n || (arr[i][0] === n && arr[i][1] <= a)) best = i + 1; else break;
    }
    return best;
  }
  function juzOfAyah(n, a) {
    var D = window.__LAQ_JUZ__ || {};
    var arr = D.juz || [], best = 1;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][0] < n || (arr[i][0] === n && arr[i][1] <= a)) best = i + 1; else break;
    }
    return best;
  }
  function openDrawer() {
    if (!drawer) return;
    drScrim.hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    drEnsureData().then(renderDrawer);
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    drScrim.hidden = true;
  }
  var btnMenu = $('btn-menu');
  if (btnMenu) btnMenu.addEventListener('click', openDrawer);
  if (drScrim) drScrim.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var seg = e.target.closest('[data-drmode]');
      if (seg) {
        drMode = seg.getAttribute('data-drmode');
        var all = drawer.querySelectorAll('[data-drmode]');
        for (var k = 0; k < all.length; k++) {
          var on = all[k] === seg;
          all[k].classList.toggle('on', on);
          all[k].setAttribute('aria-selected', on ? 'true' : 'false');
        }
        drEnsureData().then(renderDrawer);
        return;
      }
      var row = e.target.closest('[data-drgo]');
      if (row) {
        var p = row.getAttribute('data-drgo').split(':');
        closeDrawer();
        gotoAyah(+p[0], +p[1]);
      }
    });
  }

  /* ---------- كبسولة المشغل في وضع الصفحات ---------- */
  var pcap = document.createElement('div');
  pcap.id = 'pcap'; pcap.className = 'pcap'; pcap.hidden = true;
  pcap.innerHTML = '<span class="pc-nm" id="pc-nm">القارئ</span>' +
    '<button class="pc-exp" id="pc-exp" type="button" aria-label="اختيار القارئ">' +
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg></button>' +
    '<button class="pc-play" id="pc-play" type="button" aria-label="تشغيل">' +
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.4-6.8c.6-.4.6-1.4 0-1.8L9.6 4.3C8.9 3.9 8 4.4 8 5.2z"/></svg></button>';
  document.body.appendChild(pcap);
  var pcapOpen = false;
  function syncPcap() {
    var show = pageMode && !pcapOpen;
    pcap.hidden = !show;
    if (!show) return;
    var nm = $('pc-nm');
    if (nm) nm.textContent = (reciter() && reciter().name) || 'القارئ';
    var pl = $('player');
    if (pl) pl.hidden = true;
    setTimeout(syncRdBar, 0);
    setTimeout(function () { syncRdBar(); if (pageMode) fitPage(); }, 120);
  }
  var pcPlay = $('pc-play'), pcExp = $('pc-exp');
  if (pcPlay) pcPlay.addEventListener('click', function () {
    var bp = $('btn-play');
    if (bp) bp.click();
  });
  if (pcap) pcap.addEventListener('click', function (e) {
    if (e.target.closest('#pc-play')) return;
    pcapOpen = true; pcap.hidden = true;
    var pl0 = $('player');
    if (pl0) pl0.hidden = false;
    state.playerCollapsed = false;
    setTimeout(function () { syncRdBar(); if (pageMode) fitPage(); }, 40);
  });
  if (pcExp) pcExp.addEventListener('click', function (e) {
    e.stopPropagation();
    pcapOpen = true; pcap.hidden = true;
    var plx = $('player');
    if (plx) plx.hidden = false;
    state.playerCollapsed = false;
    setTimeout(function () { syncRdBar(); if (pageMode) fitPage(); }, 40);
  });

  /* ---------- بار القراءة الرفيع ---------- */
  var rdbar = $('rdbar'), rdSlider = $('rd-slider'), rdPg = $('rd-pg'), rdGo = $('rd-go'), rdNote = $('rd-note');
  function goPage(v) {
    var n = Math.trunc(+fromAr(v));
    if (!(n >= 1 && n <= 604)) { toast('رقم الصفحة لازم يكون بين ١ و٦٠٤'); return; }
    if (!pageMode) togglePageMode();
    setTimeout(function () { renderPage(n); closeSheets(); }, 60);
  }
  if (rdPg) rdPg.addEventListener('click', function () {
    if (!onPage()) return;
    var inp = $('pj-input');
    if (inp) { inp.value = toAr(curPage || 1); }
    openSheet(sheetPage);
    setTimeout(function () { var i2 = $('pj-input'); if (i2) { i2.focus(); i2.select(); } }, 320);
  });
  var pjGo = $('pj-go'), pjFirst = $('pj-first'), pjLast = $('pj-last'), pjInput = $('pj-input');
  if (pjGo) pjGo.addEventListener('click', function () { goPage(pjInput && pjInput.value); });
  if (pjInput) pjInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); goPage(pjInput.value); } });
  if (pjFirst) pjFirst.addEventListener('click', function () { goPage(1); });
  if (pjLast) pjLast.addEventListener('click', function () { goPage(604); });
  var rdDragging = false, rdHold = 0, rdHoldUntil = 0;
  /* اللي بيترسم دلوقتي هو المرجع — مش الوضع المحفوظ */
  function onPage() { return document.body.classList.contains('pagemode'); }
  function rdMax() {
    if (onPage()) return 604;
    return state.surah ? surahMeta(state.surah).ayahs : 1;
  }
  function rdValue() {
    if (onPage()) return curPage || 1;
    if (!state.surah || !state.cur) return 1;
    return currentAyah();
  }
  function rdLabelText(v) {
    if (onPage()) {
      var n = 1;
      try { var st = pageAyahs(v)[0]; n = st.n; } catch (e) { n = 1; }
      return { top: surahMeta(n).name, bottom: 'الصفحة ' + num(v) };
    }
    return { top: state.surah ? surahMeta(state.surah).name : '', bottom: 'الآية ' + num(v) };
  }
  function syncRdBar() {
    if (!rdbar) return;
    var pl = $('player');
    var plShown = pl && !pl.hidden;
    var show = viewSurah && !viewSurah.hidden && !document.body.classList.contains('focus-mode');
    rdbar.hidden = !show;
    if (!show) { if (toastEl) toastEl.style.removeProperty('bottom'); return; }
    var base = (plShown ? Math.max(0, Math.round(window.innerHeight - pl.getBoundingClientRect().top)) : 0) + (pcap && !pcap.hidden ? pcap.offsetHeight : 0);
    var pb = base ? base + 6 : 0;
    rdbar.style.setProperty('bottom', pb + 'px');
    if (toastEl) toastEl.style.setProperty('bottom', (pb + rdbar.offsetHeight + 14) + 'px');
    var v = rdValue();
    if (!rdDragging && Date.now() < rdHoldUntil) v = rdHold;
    if (!rdDragging) {
      rdSlider.max = String(rdMax());
      rdSlider.value = String(Math.min(v, rdMax()));
    }
    rdPg.textContent = (onPage() ? 'صفحة ' : 'آية ') + num(v);
    var pbSync = $('btn-page');
    if (pbSync) pbSync.setAttribute('aria-pressed', onPage() ? 'true' : 'false');
  }
  function rdJump(v) {
    v = Math.max(1, Math.min(v, rdMax()));
    rdHold = v; rdHoldUntil = Date.now() + 900;
    if (rdPg) rdPg.textContent = (onPage() ? 'صفحة ' : 'آية ') + num(v);
    if (onPage()) { renderPage(v, {}); return; }
    if (!state.surah) return;
    gotoAyah(state.surah, v);
  }
  if (rdSlider) {
    rdSlider.addEventListener('input', function () {
      rdDragging = true;
      var v = +rdSlider.value;
      rdPg.textContent = (pageMode ? 'صفحة ' : 'آية ') + num(v);
      var lb = rdLabelText(v); toast(lb.top, lb.bottom);
    });
    rdSlider.addEventListener('change', function () {
      rdDragging = false;
      rdJump(+rdSlider.value);
      setTimeout(syncRdBar, 60);
    });
  }
  if (rdGo) rdGo.addEventListener('click', function () { rdJump(+rdSlider.value); });
  if (rdNote) rdNote.addEventListener('click', function () {
    if (!state.surah) return;
    var a = currentAyah();
    var k = noteKey(state.surah, a);
    var cur = notes[k] || '';
    var v = window.prompt('ملاحظتك على ' + ayahRef(state.surah, a) + ':', cur);
    if (v === null) return;
    v = String(v).trim().slice(0, 600);
    if (v) notes[k] = v; else delete notes[k];
    store.set('notes', notes);
    toast(v ? 'الملاحظة اتحفظت' : 'الملاحظة اتمسحت');
  });

  var btnPage = $('btn-page');
  if (btnPage) btnPage.addEventListener('click', togglePageMode);

  btnPlay.addEventListener('click', function () {
    state.playerArmed = true;
    var bn = state.audioSurah || state.surah;
    if (bn && !audio.src) bindPlayerTo(bn);
    togglePlay();
  });
  if (playerMin) playerMin.addEventListener('click', function () {
    state.playerCollapsed = true;
    playerEl.hidden = true;
    updateFab();
    toast('اتقفل شريط التشغيل — الصوت شغال');
  });
  if (fab) fab.addEventListener('click', function () {
    state.playerCollapsed = false;
    if (state.audioSurah) playerEl.hidden = false;
    updateFab();
  });
  if (modeBtn) modeBtn.addEventListener('click', function () { setAudioMode(ayahMode() ? 'surah' : 'ayah'); });
  if (dlBtn) dlBtn.addEventListener('click', downloadSurah);
  btnPrev.addEventListener('click', function () { changeSurah(-1); });
  btnNext.addEventListener('click', function () { changeSurah(1); });
  reciterBtn.addEventListener('click', function () { renderReciters(); openSheet(sheetReciter); });
  if (pCloseBtn) pCloseBtn.addEventListener('click', function () {
    state.playerCollapsed = true;
    playerEl.hidden = true;
    updateFab();
    if (typeof syncPcap === 'function') syncPcap();
    setTimeout(syncRdBar, 30);
  });
  if (pMoreBtn) pMoreBtn.addEventListener('click', function () {
    updateModeBtn(); updateDlBtn(); syncRepeatUI();
    if (sleepBtn) { sleepBtn.textContent = sleepLabel(); sleepBtn.classList.toggle('on', !!state.sleepAt); }
    openSheet(sheetMore);
  });
  reciterList.addEventListener('click', function (e) {
    var inf = e.target.closest('[data-info]');
    if (inf) { e.stopPropagation(); openRecInfo(inf.getAttribute('data-info')); return; }
    var srh = e.target.closest('[data-surahs]');
    if (srh) { e.stopPropagation(); openRecSurahs(srh.getAttribute('data-surahs')); return; }
    var b = e.target.closest('[data-rid]');
    if (b) selectReciter(b.getAttribute('data-rid'));
  });

  seekEl.addEventListener('input', function () {
    state.dragging = true;
    var d = audio.duration || state.duration || 0;
    var t = (seekEl.value / 1000) * d;
    seekEl.style.setProperty('--pct', (seekEl.value / 10).toFixed(2) + '%');
    tCur.textContent = fmt(t);
  });
  seekEl.addEventListener('change', function () {
    var d = audio.duration || state.duration || 0;
    try { audio.currentTime = (seekEl.value / 1000) * d; } catch (e) { }
    state.dragging = false;
    updateSeek();
  });

  fontRange.addEventListener('input', function () {
    if (document.body.classList.contains('pagemode')) {
      state.pageFont = Math.max(14, Math.min(24, +fontRange.value));
      store.set('pageFont', state.pageFont);
      if (fontVal) fontVal.textContent = toAr(state.pageFont);
      if (preview) preview.style.fontSize = state.pageFont + 'px';
      fitPage();
      return;
    }
    state.fontSize = +fontRange.value;
    store.set('fontSize', state.fontSize);
    applyFont();
  });
  themeSwitch.addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', state.theme);
    applyTheme();
  });
  backdrop.addEventListener('click', closeSheets);

  readerBody.addEventListener('click', function (e) {
    if (focusMode) { setFocus(false); return; }
    var a = e.target.closest('.ayah');
    if (!a) return;
    var sn = +a.getAttribute('data-s') || state.surah;
    if (!sn) return;
    openAyahSheet(sn, +a.getAttribute('data-n'));
  });
  sheetAyah.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) closeSheets();
  });
  actCopy.addEventListener('click', function () {
    if (!selected) return;
    copyText(ayahShareText(selected.n, selected.a)).then(function () { toast('اتنسخت الآية'); });
  });
  actShare.addEventListener('click', function () {
    if (!selected) return;
    var t = ayahShareText(selected.n, selected.a);
    if (navigator.share) {
      navigator.share({ text: t }).catch(function () { copyText(t).then(function () { toast('مفيش مشاركة — اتنسخت'); }, function () { }); });
    } else {
      copyText(t).then(function () { toast('مفيش مشاركة على الجهاز — اتنسخت'); }, function () { });
    }
  });
  if (actRepeat) actRepeat.addEventListener('click', function () {
    if (state.repeat.on) { stopRepeat(); return; }
    if (repPanel) {
      repPanel.hidden = false;
      openSheet(sheetMore);
      try { repPanel.scrollIntoView({ block: 'center' }); } catch (e) { }
      toast('اختار عدد المرات');
    }
  });
  if (repPanel) repPanel.addEventListener('click', function (e) {
    var c = e.target.closest('[data-rep]');
    if (c) { startRepeat(+c.getAttribute('data-rep'), 'ayah'); return; }
    var g = e.target.closest('[data-range]');
    if (g) { startRepeat(state.repeat.times || 3, g.getAttribute('data-range')); return; }
  });
  if (repStop) repStop.addEventListener('click', stopRepeat);
  var repRangeBtn = $('rep-range-btn'), repAyahBtn = $('rep-ayah-btn');
  var repFromBtn = $('rep-from'), repToBtn = $('rep-to'), rpPick = $('rp-pick');
  var rpSurah = $('rp-surah'), rpAyah = $('rp-ayah'), rpOk = $('rp-ok'), rpHd = $('rp-hd');
  var repFrom = null, repTo = null, rpTarget = 'from';
  function rpLabel() {
    if (repFromBtn) repFromBtn.textContent = repFrom ? ('من: ' + surahMeta(repFrom.n).name + ' ' + num(repFrom.a)) : 'من البداية';
    if (repToBtn) repToBtn.textContent = repTo ? ('إلى: ' + surahMeta(repTo.n).name + ' ' + num(repTo.a)) : 'لآخر السورة';
  }
  function rpFill() {
    if (!rpSurah || rpSurah.options.length) return;
    for (var i = 1; i <= 114; i++) {
      var o = document.createElement('option');
      o.value = String(i); o.textContent = surahMeta(i).name;
      rpSurah.appendChild(o);
    }
  }
  function rpOpen(which) {
    rpTarget = which;
    rpFill();
    var cur = which === 'from' ? repFrom : repTo;
    var base = cur || selected || { n: state.surah || 1, a: 1 };
    rpSurah.value = String(base.n);
    rpAyah.value = toAr(base.a);
    if (rpHd) rpHd.textContent = which === 'from' ? 'بداية النطاق' : 'نهاية النطاق';
    if (rpPick) rpPick.hidden = false;
  }
  if (repFromBtn) repFromBtn.addEventListener('click', function () { rpOpen('from'); });
  if (repToBtn) repToBtn.addEventListener('click', function () { rpOpen('to'); });
  if (rpOk) rpOk.addEventListener('click', function () {
    var n = +rpSurah.value, a = Math.trunc(+fromAr(rpAyah.value));
    if (!(n >= 1 && n <= 114)) { toast('اختار سورة'); return; }
    var max = surahMeta(n).ayahs;
    if (!(a >= 1 && a <= max)) { toast('الآية لازم تكون بين ١ و' + num(max)); return; }
    if (rpTarget === 'from') repFrom = { n: n, a: a }; else repTo = { n: n, a: a };
    rpLabel();
    if (rpPick) rpPick.hidden = true;
  });
  if (repRangeBtn) repRangeBtn.addEventListener('click', function () {
    var f = repFrom || (selected ? { n: selected.n, a: selected.a } : null);
    var t = repTo || (f ? { n: f.n, a: surahMeta(f.n).ayahs } : null);
    if (!f || !t) { toast('اختار النطاق الأول'); return; }
    if (f.n !== t.n) { toast('النطاق لازم يكون في سورة واحدة'); return; }
    if (selected && selected.n !== f.n) { toast('افتح آية من نفس السورة الأول'); return; }
    startRepeatRange(f.a, t.a, state.repeat.times || 0);
  });
  if (repAyahBtn) repAyahBtn.addEventListener('click', function () {
    if (!selected) return;
    startRepeatRange(selected.a, selected.a, state.repeat.times || 0);
  });
  if (tfChips) tfChips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tf]');
    if (!b) return;
    tfSel = b.getAttribute('data-tf');
    store.set('tafsir', tfSel);
    showTafsir();
  });
  if (sleepBtn) sleepBtn.addEventListener('click', function () {
    var cur = state.sleepAt ? Math.round((state.sleepAt - Date.now()) / 60000) : 0;
    var next = cur === 0 ? 15 : cur === 15 ? 30 : cur === 30 ? 60 : 0;
    setSleep(next);
  });
  if (wirdEl) wirdEl.addEventListener('click', function () {
    var w = getWird();
    w.goal = w.goal === 20 ? 50 : w.goal === 50 ? 100 : w.goal === 100 ? 10 : 20;
    store.set('wird', w);
    renderWird();
    toast('الهدف ' + toAr(w.goal) + ' آية');
  });
  var actShareH = $('act-share-h');
  if (actShareH) actShareH.addEventListener('click', function () {
    var s2 = $('act-share');
    if (s2) s2.click();
  });
  if (actStar) actStar.addEventListener('click', function () {
    if (!selected) return;
    toggleFav(selected.n, selected.a);
  });
  var actUntil = $('act-until');
  if (actUntil) actUntil.addEventListener('click', playUntil);
  var actPlay = $('act-play');
  if (actPlay) actPlay.addEventListener('click', function () {
    if (!selected) return;
    state.playerArmed = true;
    var n = selected.n, a = selected.a;
    if (!ayahMode()) {
      if (!hasAyahAudio()) {
        toast(reciter().noTrack
          ? 'القارئ المجود بيشغّل السورة كاملة — مش آية واحدة'
          : 'القارئ ده مالوش تلاوة آية بآية — اختار قارئ تاني');
        return;
      }
      setAudioMode('ayah');
    }
    state.repeat = { on: true, from: a, to: a, times: 1, left: 1 };
    if (state.audioSurah !== n) { state.audioSurah = null; bindPlayerTo(n); }
    state.audioAyah = a;
    audio.src = ayahUrl(n, a);
    audio.load();
    updatePlayerText();
    highlightAyah(a);
    playAudio();
    syncRepeatUI();
    closeSheets();
    toast('بتتلا ' + ayahRef(n, a));
  });
  if (favsList) favsList.addEventListener('click', function (e) {
    var del = e.target.closest('[data-favx]');
    if (del) {
      favs.splice(+del.getAttribute('data-favx'), 1);
      store.set('favs', favs);
      renderFavs();
      return;
    }
    var row = e.target.closest('[data-fav]');
    if (row) {
      var f = favs[+row.getAttribute('data-fav')];
      if (f) gotoAyah(f.n, f.a);
    }
  });
  actMark.addEventListener('click', function () {
    if (!selected) return;
    toggleMark(selected.n, selected.a);
  });
  var actMarkMore = $('act-mark-more');
  if (actMarkMore) actMarkMore.addEventListener('click', function () {
    if (!mkColorsEl) return;
    mkColorsEl.hidden = !mkColorsEl.hidden;
    if (!mkColorsEl.hidden) syncMarkBtn();
  });
  if (mkColorsEl) mkColorsEl.addEventListener('click', function (e) {
    var d = e.target.closest('[data-mkc]');
    if (!d || !selected) return;
    toggleMark(selected.n, selected.a, d.getAttribute('data-mkc'));
    mkColorsEl.hidden = true;
  });
  window.addEventListener('scroll', scheduleRails, { passive: true });
  window.addEventListener('resize', scheduleRails);
  window.addEventListener('resize', function () { if (pageMode) setTimeout(fitPage, 60); });
  marksList.addEventListener('click', function (e) {
    if (mkEditOn) {
      var cb = e.target.closest('[data-misel]');
      if (cb) {
        var ii = +cb.getAttribute('data-misel');
        mkSel[ii] = !mkSel[ii];
        renderMarks();
        return;
      }
      var dotEl = e.target.closest('[data-midot]');
      if (dotEl) {
        var di = +dotEl.getAttribute('data-midot');
        var dm = marks[di];
        if (dm) {
          var order = ['red', 'yellow', 'green', 'blue'];
          var cur = order.indexOf(dm.c || 'red');
          dm.c = order[(cur + 1) % order.length];
          store.set('marks', marks);
          renderMarks(); paintRails();
          toast('اتغير لون الفاصل');
        }
        return;
      }
      var nmEl = e.target.closest('[data-miname]');
      if (nmEl) {
        var ni = +nmEl.getAttribute('data-miname');
        var mm = marks[ni];
        if (!mm) return;
        nmEl.setAttribute('contenteditable', 'true');
        nmEl.focus();
        try {
          var rg = document.createRange(); rg.selectNodeContents(nmEl);
          var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rg);
        } catch (e) { }
        var done = function () {
          nmEl.removeAttribute('contenteditable');
          var t = (nmEl.textContent || '').trim().slice(0, 40);
          mm.nm = t || '';
          store.set('marks', marks);
          renderMarks();
        };
        nmEl.addEventListener('blur', done, { once: true });
        nmEl.addEventListener('keydown', function (ke) { if (ke.key === 'Enter') { ke.preventDefault(); nmEl.blur(); } }, { once: true });
        return;
      }
      return;
    }
    var row = e.target.closest('[data-mi]');
    if (row) {
      var m = marks[+row.getAttribute('data-mi')];
      if (m) gotoAyah(m.n, m.a);
    }
  });
  if (mkEdit) mkEdit.addEventListener('click', function () {
    mkEditOn = !mkEditOn;
    mkSel = {}; mkConfirmOn = false;
    mkEdit.setAttribute('aria-pressed', mkEditOn ? 'true' : 'false');
    mkEdit.textContent = mkEditOn ? 'تم' : 'تحرير';
    renderMarks();
  });
  if (mkAllBtn) mkAllBtn.addEventListener('click', function () {
    var all = mkSelCount() === marks.length;
    mkSel = {};
    if (!all) marks.forEach(function (m, i) { mkSel[i] = true; });
    renderMarks();
  });
  if (mkDelBtn) mkDelBtn.addEventListener('click', function () {
    var n = mkSelCount();
    if (!n || !mkConfirmEl) return;
    mkConfirmOn = true;
    $('mk-confirm-tx').textContent = n === 1 ? 'هتحذف فاصل واحد؟ مش هيرجع.' : 'هتحذف ' + toAr(n) + ' فواصل؟ مش هيرجعوا.';
    mkConfirmEl.hidden = false;
  });
  var mkConfirmYes = $('mk-confirm-yes'), mkConfirmNo = $('mk-confirm-no');
  if (mkConfirmYes) mkConfirmYes.addEventListener('click', function () {
    var n = mkSelCount();
    var keep = marks.filter(function (m, i) { return !mkSel[i]; });
    marks.length = 0;
    keep.forEach(function (m) { marks.push(m); });
    store.set('marks', marks);
    mkConfirmOn = false; mkSel = {};
    if (mkConfirmEl) mkConfirmEl.hidden = true;
    toast(n === 1 ? 'اتحذف فاصل واحد' : 'اتحذف ' + toAr(n) + ' فواصل');
    mkEditOn = false;
    if (mkEdit) { mkEdit.setAttribute('aria-pressed', 'false'); mkEdit.textContent = 'تحرير'; }
    renderMarks();
    paintRails();
  });
  if (mkConfirmNo) mkConfirmNo.addEventListener('click', function () {
    mkConfirmOn = false;
    if (mkConfirmEl) mkConfirmEl.hidden = true;
  });
  if (mkEcolors) mkEcolors.addEventListener('click', function (e) {
    var d = e.target.closest('[data-mec]');
    if (!d) return;
    var k = d.getAttribute('data-mec');
    if (!MK_COLORS[k] || !mkSelCount()) return;
    marks.forEach(function (m, i) { if (mkSel[i]) m.c = k; });
    store.set('marks', marks);
    renderMarks();
    paintRails();
    toast('لون الفواصل المحددة اتغيّر');
  });
  if (mkCard) mkCard.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mkf]');
    if (!b) return;
    var k = b.getAttribute('data-mkf'), best = null;
    marks.forEach(function (m) { if (markKey(m) === k && (!best || (m.at || 0) > (best.at || 0))) best = m; });
    if (!best) { toast('مفيش فاصل ' + ({ red: 'عنبري', yellow: 'طيني', green: 'زيتوني', blue: 'كحلي' }[k]) + ' لسه'); return; }
    gotoAyah(best.n, best.a);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheets(); });

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__laqPrompt = e;
    if (installBtn) installBtn.style.display = 'inline-flex';
  });
  if (installBtn) {
    installBtn.addEventListener('click', function () {
      var p = window.__laqPrompt;
      if (p) { p.prompt(); window.__laqPrompt = null; installBtn.style.display = 'none'; }
    });
  }
  window.addEventListener('online', function () { pErr.hidden = true; });

  /* ---------- laylat al-qadr mode ---------- */
  function renderQadr() {
    var data = window.__LAQ_QADR__ || [];
    qadrBody.innerHTML = data.map(function (sec) {
      return '<section class="q-sec">' +
        '<h2 class="q-h">' + esc(sec.title) + '</h2>' +
        sec.items.map(function (it, i) {
          return '<div class="q-item">' +
            '<p class="q-text">' + esc(it.text) + '</p>' +
            '<div class="q-foot"><span class="q-src">' + esc(it.src) + '</span>' +
            (it.copy ? '<button class="q-copy" type="button" data-copy="' + esc(it.text) + '">نسخ</button>' : '') +
            '</div></div>';
        }).join('') +
        '</section>';
    }).join('');
  }
  function showQadr() {
    viewIndex.hidden = true;
    viewSurah.hidden = true;
    viewQadr.hidden = false;
    if (location.hash !== '#/qadr') { try { location.hash = '#/qadr'; } catch (e) { } }
    document.title = 'ليلة القدر · فضلها وعلاماتها';
    window.scrollTo(0, 0);
  }
  if (qadrBtn) qadrBtn.addEventListener('click', showQadr);
  if (qadrBack) qadrBack.addEventListener('click', function () {
    if (location.hash && location.hash !== '#/') location.hash = '#/'; else showIndex();
  });
  qadrBody.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]');
    if (!b) return;
    copyText(b.getAttribute('data-copy')).then(function () { toast('اتنسخ الدعاء'); });
  });

  /* ---------- routing / init ---------- */
  /* رابط الآية (?a=) بيتقرأ قبل أي رسم — عشان يهبط على الآية من أول رسم وما يتأثرش بالموضع المحفوظ */
  var DEEP = (function () {
    var a = 0, quiet = false;
    try {
      var q = new URLSearchParams(location.search);
      a = +(q.get('a') || 0) || 0;
      quiet = q.get('r') === '1';
    } catch (e) { }
    return { a: a, quiet: quiet };
  })();
  function deepOpts(n) { return (DEEP.a && n === STATIC_SURAH) ? { goto: DEEP.a, deep: true } : {}; }
  function route() {
    if (!location.hash && STATIC_SURAH) { openSurah(STATIC_SURAH, deepOpts(STATIC_SURAH)); return; }
    if ((location.hash || '') === '#/qadr') { showQadr(); return; }
    var m = /^#\/surah\/(\d+)/.exec(location.hash || '');
    if (m) {
      var n = +m[1];
      if (state.surah === n && !viewSurah.hidden && readerBody.querySelector('.ayah')) return;
      openSurah(n, deepOpts(n));
    } else {
      showIndex();
    }
  }
  window.addEventListener('hashchange', route);

  applyTheme();
  applyFont();
  renderList('');
  try { renderContinue(); } catch (e) { }
  /* ---------- notes tab ---------- */
  function renderNotes() {
    var nl = $('notes-list'), ne = $('notes-empty'), nc = $('notes-count');
    if (!nl) return;
    var keys = Object.keys(notes).filter(function (k) { return notes[k]; });
    if (nc) nc.textContent = keys.length ? toAr(keys.length) + ' ملاحظة' : '';
    if (ne) ne.hidden = !!keys.length;
    nl.innerHTML = keys.map(function (k) {
      var p = k.split(':'), n = +p[0], a = +p[1];
      return '<li class="mark-row" data-note="' + k + '">' +
        '<span class="mk-dot-c note" aria-hidden="true">✎</span>' +
        '<span class="mt">' + esc(surahMeta(n).name + ': ' + num(a) + ' — ' + notes[k].slice(0, 60)) + '</span>' +
        '</li>';
    }).join('');
  }
  var notesList = $('notes-list');
  if (notesList) notesList.addEventListener('click', function (e) {
    var row = e.target.closest('[data-note]');
    if (!row) return;
    var p = row.getAttribute('data-note').split(':');
    gotoAyah(+p[0], +p[1]);
  });

  /* ---------- bottom tabs ---------- */
  var TAB_SEL = {
    surah: '.home-head, .home-search, .hstrip, .daycard, .cont-card, #rem-banner, #offline-row, .segbar, #surah-list, #no-results, #ayah-results, .index-foot',
    khatmah: '#kh-card, .row3',
    marks: '#marks',
    favs: '#favs',
    notes: '#notes'
  };
  var curTab = 'surah';
  function setTab(name) {
    if (!TAB_SEL[name]) name = 'surah';
    curTab = name;
    var all = document.querySelectorAll('#view-index .wrap > *:not(.tabbar)');
    for (var i = 0; i < all.length; i++) all[i].classList.add('tab-hide');
    var show = document.querySelectorAll(TAB_SEL[name]);
    for (var j = 0; j < show.length; j++) { show[j].classList.remove('tab-hide'); if (name !== 'surah') show[j].hidden = false; }
    var tbs = document.querySelectorAll('#tabbar .tb');
    for (var t = 0; t < tbs.length; t++) {
      var on = tbs[t].getAttribute('data-tab') === name;
      tbs[t].classList.toggle('on', on);
      tbs[t].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    if (name === 'khatmah') { var w0 = $('wird'); if (w0) w0.hidden = true; ensureRub().then(renderKhatmah); }
    if (name === 'surah' && !plan) { var w1 = $('wird'); if (w1) w1.hidden = false; }
    if (name === 'marks') renderMarks();
    if (name === 'favs') renderFavs();
    if (name === 'notes') renderNotes();
    if (name !== 'surah') window.scrollTo(0, 0);
  }
  var tabbar = $('tabbar');
  if (tabbar) {
    // the tab bar is fixed: keep the page's bottom padding equal to its measured height
    (function measureTabbar() {
      function apply() {
        var h = Math.round(tabbar.getBoundingClientRect().height);
        if (h) document.documentElement.style.setProperty('--tabbar-h', h + 'px');
      }
      apply();
      window.addEventListener('resize', apply);
      window.addEventListener('orientationchange', apply);
      if (window.ResizeObserver) { try { new ResizeObserver(apply).observe(tabbar); } catch (e) { } }
    })();
    tabbar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]');
      if (b) setTab(b.getAttribute('data-tab'));
    });
    document.body.classList.add('has-tabbar');
    setTab('surah');
    ensureRub().then(function () { renderKhatmah(); });
  }
  renderNotes();

  /* ---------- حواف الروابط: ?surah=N و ?page=P ---------- */
  (function urlEdges() {
    try {
      if (STATIC_SURAH) return;
      var q = new URLSearchParams(location.search);
      var sn = +(q.get('surah') || 0);
      var pg = +(q.get('page') || 0);
      if (sn >= 1 && sn <= 114) { openSurah(sn, {}); return; }
      if (pg >= 1 && pg <= 604) {
        /* رابط صفحة صريح بيفتح وضع صفحات المصحف على الصفحة دي */
        pageMode = true;
        store.set('pageMode', true);
        var pbEdge = $('btn-page');
        if (pbEdge) pbEdge.setAttribute('aria-pressed', 'true');
        loadPages().then(function () { renderPage(pg); }).catch(function () { });
      }
    } catch (e) { }
  })();

  /* ---------- استئناف آخر موضع عند فتح التطبيق ---------- */
  (function resumeLast() {
    try {
      if (document.documentElement.hasAttribute('data-surah')) return;
      if (sessionStorage.getItem('laq.resumed')) return;
      if (!/(^|[?&])resume=1(&|$)/.test(location.search)) return;
      if (location.hash && location.hash !== '#' && location.hash !== '#/') return;
      var L = store.get('last', null);
      if (!L || !L.n || !L.ayah) return;
      var m = surahMeta(L.n);
      if (!m || !(L.ayah >= 1 && L.ayah <= m.ayahs)) return;
      sessionStorage.setItem('laq.resumed', '1');
      location.replace(surahUrl(L.n) + '?a=' + L.ayah + '&r=1');
    } catch (e) { }
  })();

  renderMarks();
  paintMkNames();
  renderFavs();
  renderQadr();
  renderWird();
  syncRepeatUI();
  updateFab();
  if (sleepBtn) sleepBtn.textContent = sleepLabel();
  updateModeBtn();
  updateDlBtn();
  fetch(BASEURL + 'version.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (v) {
    var el = $('app-ver');
    if (el && v && v.version) el.textContent = 'الإصدار ' + toAr(v.version);
  }).catch(function () { });
  applyRate();
  updatePlayerText();
  route();
  setTimeout(offRender, 60);
  renderKhatmah();
  renderReminder();
  if (khSw) khSw.setAttribute('aria-checked', khAuto ? 'true' : 'false');
  /* وضع صفحات المصحف بيفتح الصفحة على صفحة سورة صريحة، أو لو المستخدم طلب الاستئناف بنفسه.
     فتح الموقع العادي (/) بيفتح الفهرس دايمًا. */
  var resumeWanted = /(^|[?&])resume=1(&|$)/.test(location.search);
  if (pageMode) {
    var pb0 = $('btn-page');
    if (pb0) pb0.setAttribute('aria-pressed', 'true');
    /* رابط سورة صريح بيكسب دايمًا: بنعرض السورة نفسها مش آخر صفحة محفوظة.
       الصفحة المحفوظة بترجع بس لو المستخدم طلب الاستئناف صريح. */
    if (resumeWanted) {
      loadPages().then(function () { renderPage(curPage); }).catch(function () { });
    }
  }

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(BASEURL + 'sw.js').catch(function () { });
    });
  }

  // Nothing heavy is prefetched: surah text, tafsir and the full search index load on demand only.
})();

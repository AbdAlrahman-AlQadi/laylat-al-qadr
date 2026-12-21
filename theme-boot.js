/* الثيم قبل أول رسم: بيقرأ التخزين ويحطّ data-theme على <html> قبل ما الصفحة ترسم */
(function () {
  try {
    var t = 'light';
    var raw = localStorage.getItem('laq.theme');
    if (raw) { var v = JSON.parse(raw); if (v === 'dark' || v === 'light') t = v; }
    document.documentElement.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#070b16' : '#f8f4ea');
  } catch (e) { }
})();

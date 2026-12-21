/* الثيم قبل أول رسم: بيقرأ التخزين ويحطّ data-theme + لون الخلفية على <html> قبل أي رسم */
(function () {
  var t = 'light';
  try {
    var raw = localStorage.getItem('laq.theme');
    if (raw) {
      var v = raw;
      try { v = JSON.parse(raw); } catch (e) { /* قيمة قديمة/تالفة مكتوبة كنص عادي */ }
      if (v === 'dark' || v === 'light') t = v;
    }
  } catch (e) { }
  var bg = t === 'dark' ? '#0b1426' : '#f8f4ea';
  try { document.documentElement.setAttribute('data-theme', t); } catch (e) { }
  try { document.documentElement.style.backgroundColor = bg; } catch (e) { }
  try { var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', bg); } catch (e) { }
})();

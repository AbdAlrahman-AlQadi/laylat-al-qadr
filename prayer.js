/* مواقيت المغرب — حساب شمسي محلي، بدون شبكة. بيتحمّل عند الحاجة بس. */
window.__LAQ_PRAYER__ = (function () {
  var CITIES = {
    'Africa/Cairo': [30.0444, 31.2357], 'Asia/Riyadh': [24.7136, 46.6753], 'Asia/Mecca': [21.4225, 39.8262],
    'Asia/Dubai': [25.2048, 55.2708], 'Asia/Amman': [31.9539, 35.9106], 'Africa/Casablanca': [33.5731, -7.5898],
    'Europe/London': [51.5074, -0.1278], 'America/New_York': [40.7128, -74.006]
  };
  function coordsFor(tz) {
    var p = CITIES[tz] || CITIES['Africa/Cairo'];
    return { lat: p[0], lon: p[1] };
  }
  function maghrib(date, lat, lon) {
    var RAD = Math.PI / 180;
    var lw = RAD * -lon, phi = RAD * lat;
    var d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
    var n = Math.round(d - 0.0009 - lw / (2 * Math.PI));
    var ds = 0.0009 + lw / (2 * Math.PI) + n;
    var M = RAD * (357.5291 + 0.98560028 * ds);
    var C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
    var L = M + C + RAD * 102.9372 + Math.PI;
    var dec = Math.asin(Math.sin(L) * Math.sin(RAD * 23.4397));
    var cosH = (Math.sin(-0.833 * RAD) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec));
    if (!(cosH > -1 && cosH < 1)) return null;
    var H = Math.acos(cosH);
    var a = 0.0009 + (H + lw) / (2 * Math.PI) + n;
    var J = 2451545 + a + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
    var t = new Date((J - 2440588 + 0.5) * 86400000);
    return isNaN(t.getTime()) ? null : t;
  }
  return { coordsFor: coordsFor, maghrib: maghrib };
})();

/* Runs before the app: a framed copy is never usable. */
if (top !== self) {
  document.documentElement.innerHTML = '<p style="font:16px/1.9 sans-serif;color:#ece7dc;background:#070b16;padding:32px;text-align:center;margin:0">الصفحة دي مش بتفتح جوه إطار.</p>';
  try { top.location = self.location; } catch (e) { }
}

// TEMP debug: screen measurements for the iOS standalone gap
(() => {
  const m = {};
  for (const u of ['100vh', '100dvh', '100lvh', '100svh', '100%']) { const d = document.createElement('div'); d.style.cssText = `position:fixed;top:0;height:${u};width:1px;visibility:hidden`; document.body.appendChild(d); m[u] = d.getBoundingClientRect().height; d.remove(); }
  const e = document.createElement('div'); e.style.cssText = 'position:fixed;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);visibility:hidden'; document.body.appendChild(e);
  const cs = getComputedStyle(e); m.safeT = cs.paddingTop; m.safeB = cs.paddingBottom; e.remove();
  m.inner = innerHeight; m.screen = screen.height; m.vv = visualViewport && visualViewport.height; m.html = document.documentElement.clientHeight; m.sa = navigator.standalone;
  const box = document.createElement('pre'); box.style.cssText = 'position:fixed;left:0;top:40%;z-index:99;background:#c00;color:#fff;font:12px monospace;padding:6px;margin:0;direction:ltr';
  box.textContent = JSON.stringify(m, null, 1); document.body.appendChild(box);
})();

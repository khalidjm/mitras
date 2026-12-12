// TEMP debug: screen measurements for the iOS standalone gap
setTimeout(() => {
  const a = document.getElementById('app').getBoundingClientRect();
  const m = { v: 'v9', inner: innerHeight, screen: screen.height, vv: visualViewport && visualViewport.height, html: document.documentElement.clientHeight, sa: navigator.standalone, appH: getComputedStyle(document.documentElement).getPropertyValue('--appH'), appTop: a.top, appBot: a.bottom, of: getComputedStyle(document.documentElement).overflow };
  const box = document.createElement('pre'); box.style.cssText = 'position:fixed;left:0;top:35%;z-index:99;background:#c00;color:#fff;font:12px monospace;padding:6px;margin:0;direction:ltr';
  box.textContent = JSON.stringify(m, null, 1); document.body.appendChild(box);
}, 1500);

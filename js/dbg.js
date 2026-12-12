// TEMP debug: viewport numbers + where touches land
(() => {
  const box = document.createElement('pre'); box.style.cssText = 'position:fixed;left:0;top:30%;z-index:99;background:#c00;color:#fff;font:12px monospace;padding:6px;margin:0;direction:ltr;pointer-events:none';
  const log = [];
  const show = () => { const cs = getComputedStyle(document.documentElement); box.textContent = JSON.stringify({ v: 'v13', inner: innerHeight, vv: visualViewport && visualViewport.height, screen: screen.height, appH: cs.getPropertyValue('--appH'), cut: cs.getPropertyValue('--cut'), tabsTop: Math.round(document.getElementById('tabs').getBoundingClientRect().top), sy: scrollY }, null, 1) + '\n' + log.join('\n'); };
  addEventListener('pointerdown', e => { log.push('y=' + Math.round(e.clientY) + ' ' + (e.target.id || e.target.className || e.target.tagName)); if (log.length > 6) log.shift(); show(); }, true);
  setTimeout(() => { document.body.appendChild(box); show(); }, 1500);
})();

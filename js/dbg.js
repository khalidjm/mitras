// TEMP debug: show any uncaught error on screen
(() => {
  const box = document.createElement('pre'); box.style.cssText = 'position:fixed;left:0;right:0;top:40%;z-index:99;background:#c00;color:#fff;font:11px monospace;padding:6px;margin:0;direction:ltr;white-space:pre-wrap;pointer-events:none;display:none';
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(box));
  const show = m => { box.style.display = 'block'; box.textContent = ('v17 ' + m + '\n' + box.textContent).slice(0, 1200); };
  addEventListener('error', e => show(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno + ':' + e.colno + '\n' + (e.error && e.error.stack || '')));
  addEventListener('unhandledrejection', e => show('rej ' + (e.reason && (e.reason.stack || e.reason))));
})();

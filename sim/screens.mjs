// Screen check: battlefield scale, cut or overlapping text, skill icon contrast, page errors. Usage: node sim/screens.mjs
// Uses the Playwright that ships with the teardown skill; set PLAYWRIGHT_FROM to another package.json to use a different copy.
import { createRequire } from 'module';
import fs from 'fs'; import os from 'os'; import path from 'path'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || os.homedir() + '/.claude/skills/teardown/package.json')('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let failed = 0;
const check = (ok, name) => { if (!ok) failed++; console.log(ok ? 'PASS' : 'FAIL', name); };
const b = await chromium.launch({ args: ['--use-angle=metal'] });

async function open(width, height, init) {
  const cx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const p = await cx.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.route('**/*', r => {
    const u = new URL(r.request().url()), f = path.join(ROOT, u.pathname === '/' ? 'index.html' : u.pathname);
    return u.host === 'game.test' && fs.existsSync(f) ? r.fulfill({ path: f }) : r.abort();
  });
  if (init) await p.addInitScript(init);
  await p.goto('http://game.test/'); await p.waitForTimeout(500);
  return { cx, p, errors };
}

for (const [w, h] of [[440, 956], [390, 844], [375, 667], [844, 390], [667, 375]]) {
  const { cx, p, errors } = await open(w, h), at = `${w}x${h}`;
  const fresh = await p.evaluate(() => TOP);
  await p.evaluate(() => dispatchEvent(new Event('resize')));
  check(fresh === await p.evaluate(() => TOP), `${at} layout is right from the first frame`);
  for (const mode of ['camp', 'city boss', 'endless', 'mega']) {
    const r = await p.evaluate(mode => {
      closeOv(); S.wall = 3; S.slots[0].l = 26; S.vets = 2; S.heat = 3; S.gems = 430; S.cash = 84e6;
      S.level = S.best = mode === 'city boss' ? 60 : 58;
      startLevel();
      if (mode === 'endless' || mode === 'mega') { B.killed = 0; startEvent(mode); if (mode === 'mega') B.megaDmg = S.ev.mega.max * .123; }
      hud(); camera();
      const box = sel => { const g = document.createRange(); g.selectNodeContents(document.querySelector(sel)); return g.getBoundingClientRect(); };
      const hit = (a, c) => a.left < c.right && c.left < a.right && a.top < c.bottom && c.top < a.bottom;
      const lv = document.querySelector('#lvN'), over = [];
      for (const t of ['#cityN', '#lvN', '#dps']) for (const c of ['#pills', '#ctl']) if (hit(box(t), document.querySelector(c).getBoundingClientRect())) over.push(t + ' on ' + c);
      return { Z, H: B.H, cut: lv.scrollWidth > lv.clientWidth, text: lv.textContent, over };
    }, mode);
    check(r.Z > 4, `${at} ${mode}: battlefield scale ${r.Z.toFixed(1)}`);
    check(!r.cut, `${at} ${mode}: whole line shown "${r.text}"`);
    check(!r.over.length, `${at} ${mode}: text clear of the buttons ${r.over.join(', ')}`);
  }
  check(!errors.length, `${at} no errors ${errors[0] || ''}`);
  await cx.close();
}

{ // white skill icon against its own button, measured on the pixels behind the icon
  const { cx, p } = await open(390, 844);
  const low = await p.evaluate(() => {
    const el = document.createElement('div'); el.className = 'sk'; document.body.append(el);
    const bg = getComputedStyle(el).backgroundImage.match(/rgba\([^)]*\)/g).map(c => +c.match(/([\d.]+)\)/)[1]); // the two shade strengths
    const lin = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
    return SKIDS.map(id => {
      const c = SK[id].c.match(/\w\w/g).map(x => parseInt(x, 16) * (1 - bg[0] - (bg[1] - bg[0]) * .24)); // top edge of the icon, its lightest spot
      return [id, 1.05 / (.2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]) + .05)];
    }).filter(([, k]) => k < 3).map(([id, k]) => id + ' ' + k.toFixed(1));
  });
  check(!low.length, 'skill icons have contrast 3 or more ' + low.join(', '));
  await cx.close();
}

{ // iOS 15 has no roundRect
  const { cx, p, errors } = await open(390, 844, () => { delete CanvasRenderingContext2D.prototype.roundRect; });
  check(!errors.length, 'draws without roundRect ' + (errors[0] || ''));
  await cx.close();
}
await b.close();
console.log(failed ? failed + ' failed' : 'all passed');
process.exit(failed ? 1 : 0);

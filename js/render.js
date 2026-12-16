// ===== Renderer: procedural pixel art on canvas. Reads S and B, never changes the rules. =====
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let W = 0, Hc = 0, DPR = 1, Z = 10, WX = 0, GY = 0, shake = 0;
const P = []; // particles, world coordinates
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  const r = cv.getBoundingClientRect();
  W = r.width; Hc = r.height;
  cv.width = Math.round(W * DPR); cv.height = Math.round(Hc * DPR);
}
addEventListener('resize', resize);

// Wall on the right, the horde comes from the left.
function camera() {
  GY = Hc * .86; WX = W * .8;
  Z = Math.min((GY - 30) / Math.max(9, B.H + 3.5), (WX - 4) / 18);
}
const sx = x => WX - x * Z, sy = y => GY - y * Z;
const wx = px => (WX - px) / Z; // screen x -> world x
function px(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h))); }
const hash = n => { n = Math.sin(n * 127.1) * 43758.5453; return n - Math.floor(n); };

function drawBack(ci, c) {
  const g = ctx.createLinearGradient(0, 0, 0, GY);
  g.addColorStop(0, ci.sky[0]); g.addColorStop(1, ci.sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, GY);
  for (let i = 0; i < 30; i++) px(hash(i + c) * W, hash(i * 3 + c) * GY * .45, 1.5, 1.5, `rgba(255,255,255,${.2 + hash(i * 7) * .5})`);
  ctx.fillStyle = '#fff4d8'; ctx.globalAlpha = .85;
  ctx.beginPath(); ctx.arc(W * .18, GY * .22, 14, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  // far skyline
  ctx.fillStyle = 'rgba(0,0,0,.22)';
  for (let x = 0, i = 0; x < W; i++) { const w = 18 + hash(i + c * 9) * 30, h = 14 + hash(i * 5 + c) * 40; ctx.fillRect(x, GY - h - 6, w, h + 6); x += w + 2; }
  const d = ci.deco;
  for (let i = 0; i < 7; i++) {
    const x = (i * 71 + 20) % (WX - 20), base = GY - 2;
    if (d === 'palm') { px(x, base - 46, 4, 46, '#1a140e99'); for (let a = -2; a <= 2; a++) px(x - 14 + a * 3, base - 50 + Math.abs(a) * 3, 16, 4, '#1a2a1699'); }
    else if (d === 'reed') { for (let a = 0; a < 5; a++) px(x + a * 4, base - 20 - (a * 7) % 12, 2, 24, '#1d2b1fbb'); }
    else if (d === 'rail') { px(x, base - 30, 30, 22, '#1c1a2299'); px(x + 4, base - 26, 6, 6, '#e8b05a66'); px(x + 16, base - 26, 6, 6, '#e8b05a44'); }
    else if (d === 'dune') { ctx.beginPath(); ctx.ellipse(x, base, 50, 16, 0, Math.PI, 0); ctx.fillStyle = '#5a3f2277'; ctx.fill(); }
    else if (d === 'tower') { const h = 60 + (i * 13) % 30; px(x, base - h, 18, h, '#11131b99'); px(x + 6, base - h + 10, 3, 3, '#ffd77a77'); }
    else if (d === 'pylon') { px(x + 6, base - 70, 3, 70, '#0e121899'); px(x, base - 62, 15, 2, '#0e121899'); px(x + 2, base - 54, 11, 2, '#0e121899'); }
    else if (d === 'bridge') { px(0, base - 34, WX, 4, '#14161e77'); px(x, base - 34, 4, 34, '#14161e99'); }
    else if (d === 'market') { px(x, base - 24, 34, 24, '#1e161499'); for (let a = 0; a < 4; a++) px(x - 2 + a * 9.5, base - 30, 9, 6, a % 2 ? '#c0603a77' : '#e0c09077'); }
    else if (d === 'crane') { px(x + 10, base - 80, 4, 80, '#0f1a2299'); px(x - 14, base - 80, 50, 4, '#0f1a2299'); px(x - 12, base - 76, 1, 24, '#0f1a2277'); px(x - 16, base - 52, 8, 6, '#0f1a2299'); }
    else if (d === 'derrick') { ctx.fillStyle = '#120c0899'; ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x + 9, base - 62); ctx.lineTo(x + 18, base); ctx.fill(); if (i % 2) px(x + 26, base - 40 - 6 * Math.sin(performance.now() / 120 + i), 5, 12, '#ff8a3a99'); if (i % 2) px(x + 27, base - 28, 3, 28, '#120c0899'); }
    else if (d === 'peak') { ctx.fillStyle = '#2a334899'; ctx.beginPath(); ctx.moveTo(x - 50, base); ctx.lineTo(x + 10, base - 70 - (i * 17) % 30); ctx.lineTo(x + 70, base); ctx.fill(); px(x + 4, base - 70 - (i * 17) % 30, 12, 6, '#e8eef899'); }
    else if (d === 'spiral') { if (i === 3) { for (let a = 0; a < 7; a++) { const w = 44 - a * 5; px(x - w / 2, base - 12 - a * 12, w, 12, a % 2 ? '#5a3a2299' : '#4a2e1a99'); } px(x - 3, base - 100, 6, 16, '#4a2e1a99'); } else px(x, base - 14, 26, 14, '#2a1a1066'); }
    else if (d === 'stadium') { if (i % 3 === 0) { px(x + 8, base - 90, 3, 90, '#0a0e1699'); px(x, base - 96, 20, 8, '#0a0e16aa'); for (let a = 0; a < 3; a++) px(x + 2 + a * 6, base - 94, 4, 4, '#fff6c0cc'); } else px(x - 10, base - 26, 60, 26, '#0a0e1688'); }
    else if (d === 'zig') { for (let a = 0; a < 4; a++) px(x - 24 + a * 8, base - 12 - a * 10, 48 - a * 16, 10, '#3a221277'); }
  }
  ctx.fillStyle = ci.gr; ctx.fillRect(0, GY, W, Hc - GY);
  for (let i = 0; i < 40; i++) px(hash(i * 11 + c) * W, GY + 3 + hash(i * 13) * (Hc - GY - 4), 3, 2, 'rgba(0,0,0,.18)');
  px(0, GY, W, 2, 'rgba(0,0,0,.35)');
}

function drawWall() {
  const H = B.H, x0 = sx(0), w = Math.max(14, 2.6 * Z), top = sy(H);
  px(x0, top, W - x0, GY - top, '#6b5a44');
  const bh = Math.max(4, Z * .5);
  for (let y = GY - bh, r = 0; y > top; y -= bh, r++)
    for (let x = x0 + (r % 2 ? 0 : bh); x < W; x += bh * 2) px(x, y, bh * 2 - 1, bh - 1, r % 3 ? '#7d6a50' : '#86725a');
  if (B.wallDmg > 0) { px(x0 - 2, top - 3, W - x0 + 2, 6, '#4a3a2a'); for (let i = 0; i < 5; i++) px(x0 + hash(i) * w, top + hash(i + 3) * 20, 3, 8, '#2a2018'); }
  px(x0 - 2, top - 4, W - x0 + 4, 5, '#a08866');
  for (let x = x0; x < W; x += 10) px(x, top - 9, 6, 5, '#a08866');
  px(x0 - 2, top, 2, GY - top, '#3a2f22');
  // wall weapons
  if (wwLv(S, 'stakes')) for (let y = GY - 4; y > GY - Math.min(GY - top, 3 * Z); y -= 7) { px(x0 - 9, y, 9, 2, '#b09070'); px(x0 - 11, y, 2, 2, '#ddd'); }
  if (wwLv(S, 'tar')) { px(x0 - 6, top - 14, 12, 9, '#2a2420'); px(x0 - 3, top - 5, 2, Math.min(30, GY - top - 4) * (.5 + .5 * Math.sin(performance.now() / 400)), '#1a1410'); }
  if (wwLv(S, 'catapult')) { px(x0 + w + 18, top - 16, 4, 12, '#8a6a4a'); px(x0 + w + 8, top - 18, 22, 3, '#6a4a2a'); }
  if (wwLv(S, 'bell')) { px(x0 + w + 32, top - 24, 2, 20, '#555'); px(x0 + w + 29, top - 26, 8, 7, '#e0b040'); }
}

function soldier(x, y, s, col, aim, gun, stun, big) {
  if (big) { px(x - 3 * s, y - 10 * s, 6 * s, 2 * s, '#8a1a1a'); } // commander's cape
  px(x - 2 * s, y - 9 * s, 4 * s, 6 * s, col);
  px(x - 2 * s, y - 9 * s, 4 * s, 1 * s, 'rgba(0,0,0,.25)');
  px(x - 1.5 * s, y - 12 * s, 3 * s, 3 * s, '#e0b98f');
  px(x - 2 * s, y - 13 * s, 4 * s, 1.5 * s, big ? '#b02020' : '#3b4a2c');
  px(x - 2 * s, y - 3 * s, 1.6 * s, 3 * s, '#2a2420'); px(x + .4 * s, y - 3 * s, 1.6 * s, 3 * s, '#2a2420');
  ctx.save(); ctx.translate(x - 1 * s, y - 8 * s); ctx.rotate(aim);
  ctx.fillStyle = '#222'; ctx.fillRect(-gun * s, -1 * s, gun * s, 1.6 * s); ctx.restore();
  if (stun) { ctx.fillStyle = '#ffe060'; ctx.font = `${8 * s}px sans-serif`; ctx.fillText('✦', x - 3 * s, y - 14 * s - 3 * Math.sin(performance.now() / 150)); }
}
const muzzle = {};
const GUN = { tip: 7, near: 6, pierce: 10, splash: 6, cone: 5, chain: 5, net: 6 };
const GUN_SND = { rocket: 8, mortar: 4, dushka: 9 }; // weapons whose length differs from their kind
function drawArmy() {
  const top = sy(B.H) - 4, s = Math.max(1, Math.min(2.2, Z / 9));
  const x0 = sx(0) + 4 * s;
  let col = 0;
  S.slots.forEach((sl, k) => {
    if (!sl) return;
    const ut = UT[sl.t], m = men(sl.l), mz = muzzle[k];
    for (let i = 0; i < m; i++) {
      const x = x0 + col * 6.5 * s, row = col % 2;
      soldier(x, top - row * 3 * s, s, ut.c, mz && mz.t < .12 ? mz.a : -.15, GUN_SND[ut.snd] || GUN[ut.kind], B.stun[k] > 0);
      if (mz && mz.t < .05 && i === 0) px(x - 1 * s + Math.cos(mz.a + Math.PI) * 8 * s - 2, top - row * 3 * s - 8 * s + Math.sin(mz.a + Math.PI) * 8 * s - 2, 4, 4, '#ffe9a0');
      col++;
    }
  });
  if (S.cmd) { const mz = muzzle[-2]; soldier(x0 + col * 6.5 * s + 4 * s, top, s * 1.25, '#5a6a4a', mz && mz.t < .12 ? mz.a : -.15, 8, false, true); }
}

const onWall = z => !z.dead && z.st === 1 && (z.wh || 0) > B.h * z.a + .05; // climbing the bare stones above the pile
function climber(z, now) { // drawn over the wall so it is never hidden: glow, height bar, warning mark
  const s = Math.max(1, Z / 9) * ZT[z.t].sz, x = sx(zx(B, z)), y = sy(zy(B, z)), p = .5 + .5 * Math.sin(now / 130);
  const bx = sx(0) + 6 + 8 * s, top = sy(B.H), base = sy(B.h), hy = sy(z.wh);
  px(bx, top, 5, base - top, 'rgba(0,0,0,.5)'); px(bx, hy, 5, base - hy, '#ff3a2a'); px(bx - 2, hy - 1, 9, 3, '#ffd0c0');
  ctx.fillStyle = `rgba(255,50,30,${.25 + .25 * p})`; ctx.beginPath(); ctx.arc(x, y - 7 * s, 9 * s, 0, 7); ctx.fill();
  zombie(z);
  ctx.fillStyle = '#ff3a2a'; ctx.font = `900 ${Math.round(16 + 5 * s)}px Tajawal`; ctx.textAlign = 'center';
  ctx.strokeStyle = '#000'; ctx.lineWidth = 3; ctx.strokeText('!', x - 6 * s, y - 13 * s - 3 * p); ctx.fillText('!', x - 6 * s, y - 13 * s - 3 * p); ctx.textAlign = 'start';
}
function zombie(z) {
  const zt = ZT[z.t], s = Math.max(1, Z / 9) * zt.sz;
  const x = sx(zx(B, z)), y = sy(zy(B, z)) + (z.st === 1 ? 2 * s * Math.sin(z.ph + z.j * 6) : 0);
  const fl = z.fl > 0;
  if (z.t === 'crow') {
    const flap = Math.sin(z.ph * 2) * 3 * s;
    px(x - 3 * s, y - 2 * s, 6 * s, 3 * s, fl ? '#fff' : '#1c1c24');
    px(x - 6 * s, y - 2 * s - flap, 4 * s, 1.5 * s, '#2a2a34'); px(x + 2 * s, y - 2 * s - flap, 4 * s, 1.5 * s, '#2a2a34');
    px(x - 4.5 * s, y - 2 * s, 1.5 * s, 1 * s, '#e0a020'); px(x - 2.5 * s, y - 1.8 * s, 1 * s, 1 * s, '#ff3020');
    return;
  }
  const step = Math.sin(z.ph) * 1.6 * s;
  const skin = fl ? '#ffffff' : { giant: '#7d9a52', heavy: '#6f8a5a', run: '#93a86a', armor: '#7a8a6a', kami: '#9aa86a', screamer: '#a0b070' }[z.t] || '#86a060';
  const cloth = { giant: '#5a2a2a', heavy: '#3d3a52', run: '#7a4a2a', jumper: '#2a4a5a', armor: '#50555e', gas: '#6a5a2a', screamer: '#5a2a4a', kami: '#3a3a2a' }[z.t] || ['#4a4f5c', '#5c4a3a', '#3a5248'][Math.floor(z.j * 3)];
  const legH = z.t === 'jumper' ? 4.5 : 3;
  px(x - 2 * s + step * .4, y - legH * s, 1.6 * s, legH * s, '#2a2420'); px(x + .4 * s - step * .4, y - legH * s, 1.6 * s, legH * s, '#2a2420');
  const by = y - legH * s;
  px(x - 2.4 * s, by - 6 * s, 4.8 * s, 6 * s, cloth);
  px(x - 2.4 * s, by - 6 * s, 1 * s, 6 * s, 'rgba(0,0,0,.25)');
  px(x - 1.7 * s, by - 9.5 * s, 3.5 * s, 3.5 * s, skin);
  px(x + .6 * s, by - 8.5 * s, 1 * s, 1 * s, z.t === 'giant' ? '#ff3020' : '#1a1a1a');
  if (onWall(z) || z.sm < .9) { const r = Math.sin(z.ph * 3) * 1.5 * s; px(x + 1.4 * s, by - 11 * s + r, 1.3 * s, 5 * s, skin); px(x - .2 * s, by - 10.5 * s - r, 1.3 * s, 4.5 * s, skin); } // hands up, gripping the stones
  else px(x + 1.6 * s, by - 5.5 * s, 3.4 * s, 1.3 * s, skin); // arms reach for the wall
  if (z.net > 0) { ctx.strokeStyle = 'rgba(220,200,150,.8)'; ctx.lineWidth = 1; for (let a = 0; a < 3; a++) { ctx.beginPath(); ctx.moveTo(x - 3 * s + a * 3 * s, by - 10 * s); ctx.lineTo(x - 3 * s + a * 3 * s, y); ctx.moveTo(x - 3.5 * s, by - 9 * s + a * 3.5 * s); ctx.lineTo(x + 3.5 * s, by - 9 * s + a * 3.5 * s); ctx.stroke(); } }
  if (z.t === 'armor') { px(x - 2 * s, by - 10.5 * s, 4 * s, 1.5 * s, '#9aa0a8'); px(x - 2.6 * s, by - 5.5 * s, 5.2 * s, 3 * s, '#8a9098'); }
  if (z.t === 'gas') { px(x - 4.5 * s, by - 6 * s, 2.4 * s, 4.5 * s, '#c03020'); px(x - 4 * s, by - 6.8 * s, 1.2 * s, 1 * s, '#888'); }
  if (z.t === 'kami') { px(x - 2.4 * s, by - 4.5 * s, 4.8 * s, 2 * s, '#6a5030'); if (Math.sin(performance.now() / 90) > 0) px(x - .5 * s, by - 4 * s, 1 * s, 1 * s, '#ff2020'); }
  if (z.t === 'screamer') { px(x + .4 * s, by - 7.3 * s, 1.4 * s, 1.2 * s, '#300'); ctx.strokeStyle = 'rgba(255,220,180,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x + 3 * s, by - 7 * s, 4 * s + (performance.now() / 60 % 6), -.8, .8); ctx.stroke(); }
  if (z.t === 'giant') { px(x - 2.4 * s, by - 6 * s, 4.8 * s, 1 * s, '#3a1a1a'); px(x - 1 * s, by - 10.2 * s, .8 * s, .8 * s, '#ccc'); px(x + .6 * s, by - 10.2 * s, .8 * s, .8 * s, '#ccc'); }
  if (z.t === 'giant' || z.t === 'heavy' || z.boss) {
    const w = Math.max(20, 6 * s);
    px(x - w / 2, by - 12 * s, w, 3, '#000a'); px(x - w / 2, by - 12 * s, w * Math.max(0, z.hp / z.mhp), 3, z.t === 'giant' ? '#ff5040' : '#f0b440');
  }
}

function drawPile() {
  if (B.h < .05) return;
  ctx.beginPath(); ctx.moveTo(sx(0), sy(0)); ctx.lineTo(sx(0), sy(B.h)); ctx.lineTo(sx(B.toe + .6), sy(0)); ctx.closePath();
  ctx.fillStyle = '#2d2a1f'; ctx.fill();
  for (let i = 0; i < B.h * 6; i++) { const a = hash(i), b = hash(i + 50); px(sx(a * B.toe * (1 - b)), sy(b * B.h * (1 - a * .9)) - 2, 4, 3, i % 3 ? '#4a5a3a' : '#3a3030'); }
}

function addParts(x, y, n, col, sp = 4) {
  for (let i = 0; i < n && P.length < 300; i++) P.push({ x, y: y + .8, vx: (Math.random() - .3) * sp, vy: Math.random() * sp, t: 0, life: .4 + Math.random() * .4, c: col });
}
function drawFx(dt) {
  const top = sy(B.H) - 10, x0 = sx(0) + 6;
  for (let i = B.tr.length - 1; i >= 0; i--) {
    const t = B.tr[i]; t.t += dt;
    if (t.t > .09) { B.tr.splice(i, 1); continue; }
    const ex = sx(t.x), ey = sy(t.y) - 6;
    const ox = t.kind === 'drone' ? sx(4) : x0, oy = t.kind === 'drone' ? sy(B.H + 5) : top;
    muzzle[t.k] = { t: 0, a: Math.atan2(ey - oy, ex - ox) + Math.PI };
    if (t.kind === 'splash') continue;
    if (t.kind === 'cone' && t.snd === 'cone') {
      const g = ctx.createLinearGradient(ox, oy, ex, ey); g.addColorStop(0, 'rgba(255,240,150,.9)'); g.addColorStop(1, 'rgba(255,80,20,.1)');
      ctx.strokeStyle = g; ctx.lineWidth = 7;
    } else {
      ctx.strokeStyle = t.kind === 'pierce' ? 'rgba(255,255,255,.85)' : t.kind === 'chain' ? 'rgba(120,230,250,.9)' : t.kind === 'net' ? 'rgba(220,200,150,.7)' : t.kind === 'cmd' ? 'rgba(255,120,120,.9)' : t.kind === 'drone' ? 'rgba(150,220,255,.85)' : 'rgba(255,224,138,.8)';
      ctx.lineWidth = t.kind === 'pierce' ? 2 : 1.3;
    }
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ex, ey); ctx.stroke();
  }
  for (const k in muzzle) muzzle[k].t += dt;
  for (const sh of B.shells) {
    const k = 1 - sh.t / sh.T, ox = sh.rock ? sx(-1.5) : x0, oy = sh.rock ? top - 10 : top;
    const x = ox + (sx(sh.x) - ox) * k, y = oy + (sy(sh.y) - oy) * k - Math.sin(k * Math.PI) * (sh.rocket ? 10 : 45);
    if (sh.rocket) { px(x - 3, y - 1, 6, 3, '#ddd'); addParts(wx(x), (GY - y) / Z, 1, '#999', .5); }
    else px(x - 2, y - 2, sh.rock ? 6 : 4, sh.rock ? 6 : 4, sh.rock ? '#7a6a5a' : '#2a2420');
  }
  for (let i = B.fx.length - 1; i >= 0; i--) {
    const f = B.fx[i];
    if (f.t === 0) {
      if (f.kill) { addParts(f.x, f.y, f.zt === 'giant' ? 30 : 6, f.zt === 'gas' ? '#ff9a30' : '#5a7a30'); if (f.cash) cashText.push({ x: f.x, y: f.y, v: f.cash, t: 0 }); }
      if (f.boom) addParts(f.x, f.y, 10, '#ffb040', 6);
    }
    f.t += dt;
    if (f.kill) { B.fx.splice(i, 1); continue; }
    if (f.boom) {
      if (f.t > .35) { B.fx.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,${150 + f.t * 300 | 0},60,${Math.max(0, .85 - f.t * 2.4)})`;
      ctx.beginPath(); ctx.arc(sx(f.x), sy(f.y) - 4, f.r * Z * (.4 + f.t * 2), 0, 7); ctx.fill();
    } else if (f.oil) {
      if (f.t > 1) { B.fx.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(240,150,30,${.8 - f.t * .8})`;
      ctx.fillRect(sx(0) - 6, top, 6 + 10, GY - top);
      ctx.beginPath(); ctx.moveTo(sx(0), sy(B.h + .5)); ctx.lineTo(sx(B.toe + 1), GY); ctx.lineTo(sx(0), GY); ctx.fill();
    } else if (f.plane) {
      if (f.t > 1.6) { B.fx.splice(i, 1); continue; }
      const x = sx(-2) - f.t * (W + 60), y = sy(B.H + 6);
      px(x, y, 26, 5, '#3a4a5a'); px(x + 10, y - 6, 6, 16, '#3a4a5a'); px(x + 22, y - 4, 4, 6, '#3a4a5a');
    } else if (f.bolt) {
      if (f.t > .3) { B.fx.splice(i, 1); continue; }
      ctx.strokeStyle = f.spark ? `rgba(120,230,250,${1 - f.t * 3})` : `rgba(200,230,255,${1 - f.t * 3})`; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x0, top - 20);
      for (const [x, y] of f.bolt) ctx.lineTo(sx(x) + (Math.random() - .5) * 8, sy(y) - 6);
      ctx.stroke();
    } else if (f.rock) {
      if (f.t > .5) { B.fx.splice(i, 1); continue; }
      const k = f.t / .5, x = sx(f.x) + (x0 - sx(f.x)) * k, y = sy(f.y) + (top - sy(f.y)) * k - Math.sin(k * Math.PI) * 40;
      px(x - 4, y - 4, 8, 8, '#6a5a4a');
    } else B.fx.splice(i, 1);
  }
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i]; p.t += dt;
    if (p.t > p.life) { P.splice(i, 1); continue; }
    p.vy -= 14 * dt; p.x += p.vx * dt; p.y = Math.max(0, p.y + p.vy * dt);
    px(sx(p.x), sy(p.y), 2.5, 2.5, p.c);
  }
  for (let i = cashText.length - 1; i >= 0; i--) {
    const f = cashText[i]; f.t += dt;
    if (f.t > .8) { cashText.splice(i, 1); continue; }
    ctx.globalAlpha = 1 - f.t / .8; ctx.fillStyle = '#ffd25a'; ctx.font = '800 11px Tajawal';
    ctx.fillText('+' + fmt(f.v), sx(f.x), sy(f.y) - 14 - f.t * 30); ctx.globalAlpha = 1;
  }
  if (cashText.length > 25) cashText.splice(0, cashText.length - 25);
}
const cashText = [];

function drawSkillsLayer(now) {
  if (B.fireT > 0) for (let x = 0; x < 3.5; x += .35) {
    const h = (6 + 6 * Math.sin(now / 70 + x * 9)) * Math.min(1, B.fireT);
    px(sx(x) - 3, GY - h - 3, 6, h, `rgba(255,${120 + (x * 40 | 0)},30,.85)`);
  }
  for (const m of B.mines) { px(sx(m.x) - 3, GY - 3, 6, 3, '#4a4a3a'); if (Math.sin(now / 200 + m.x) > .6) px(sx(m.x) - 1, GY - 5, 2, 2, '#ff3020'); }
  if (B.drone > 0) { const x = sx(4 + Math.sin(now / 700) * 2), y = sy(B.H + 5); px(x - 8, y, 16, 4, '#6a7480'); px(x - 12, y - 2, 6, 1.5, '#ccc'); px(x + 6, y - 2, 6, 1.5, '#ccc'); }
  if (B.focus) {
    const x = sx(B.focus.x), y = GY - 18;
    ctx.strokeStyle = 'rgba(255,70,50,.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.moveTo(x - 14, y); ctx.lineTo(x + 14, y); ctx.moveTo(x, y - 14); ctx.lineTo(x, y + 14); ctx.stroke();
  }
  if (B.drop) {
    const x = sx(B.drop.x), y = sy(B.drop.y);
    if (B.drop.y > 0) { ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.arc(x, y - 22, 12, Math.PI, 0); ctx.fill(); ctx.strokeStyle = '#ccc'; ctx.beginPath(); ctx.moveTo(x - 12, y - 22); ctx.lineTo(x, y - 6); ctx.lineTo(x + 12, y - 22); ctx.stroke(); }
    px(x - 7, y - 9, 14, 10, '#a07a3a'); px(x - 7, y - 5, 14, 2, '#6a4a1a');
    ctx.fillStyle = '#ffd25a'; ctx.font = '800 10px Tajawal'; ctx.fillText('اضغط', x - 12, y - 38 - 3 * Math.sin(now / 200));
  }
  if (B.slow > 0) { ctx.fillStyle = `rgba(210,170,100,${.25 * Math.min(1, B.slow)})`; ctx.fillRect(0, 0, W, GY + 10); }
  if (B.rage > 0) { ctx.strokeStyle = `rgba(255,60,40,${.4 + .2 * Math.sin(now / 80)})`; ctx.lineWidth = 6; ctx.strokeRect(0, 0, W, Hc); }
}

function render(dt) {
  camera();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (shake > 0) { ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 30); }
  const now = performance.now();
  drawBack(cityInfo(B.info.c), B.info.c);
  drawPile();
  const zs = B.Z.slice().sort((a, b) => (a.st - b.st) || (zx(B, b) - zx(B, a)));
  for (const z of zs) zombie(z);
  drawSkillsLayer(now);
  drawWall();
  for (const z of zs) if (onWall(z)) climber(z, now);
  drawArmy();
  drawFx(dt);
  if (B.h >= B.H - REACH - 1 && B.phase === 'play') { ctx.fillStyle = `rgba(255,40,30,${.12 + .1 * Math.sin(now / 120)})`; ctx.fillRect(0, 0, W, Hc); }
}

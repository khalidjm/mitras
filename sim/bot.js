// Greedy bot: best damage-per-coin upgrade; raise the wall when the pile gets high or after a loss.
function botBuy(S, B, panic) {
  for (let guard = 0; guard < 400; guard++) {
    if (S.offer) { pickOffer(S, S.offer.a); continue; }
    const k = nextSlot(S);
    if (k > 0 && S.cash >= slotCost(S, k) && slotCost(S, k) < S.cash * 0.9) { openSlot(S, k); continue; }
    let best = null, bv = 0;
    S.slots.forEach((s, i) => {
      if (!s) return;
      const c = unitCost(S, i), d0 = unitDps(S, i); s.l++; const g = unitDps(S, i) - d0; s.l--;
      if (g / c > bv) { bv = g / c; best = () => buyUnit(S, i); best.c = c; }
    });
    if (S.wall < WALL_MAX && (panic || (B && B.h > B.H * .55)) && S.cash >= wallCost(S)) { buyWall(S); if (B) B.H = wallH(S.wall); continue; }
    if (best && S.cash >= best.c) { best(); continue; }
    break;
  }
}
const S = newState(); let total = 0, losses = 0, cityT = 0, cityL = 0, panic = false;
const maxCity = +(typeof MAXC !== 'undefined' ? MAXC : 4);
const log = [];
while (locate(S.level).c <= maxCity && total < 3600 * 40) {
  const B = newBattle(S); botBuy(S, B, panic);
  let t = 0;
  while (B.phase === 'play') { step(S, B, .05); t += .05; if (Math.round(t * 20) % 10 === 0) botBuy(S, B, false); }
  total += t + 4; cityT += t + 4;
  const info = B.info;
  if (B.phase === 'won') { panic = false; const r = winLevel(S, B); if (r.city) { log.push(`city ${r.from} done: ${(cityT/60).toFixed(1)} min, losses ${cityL}, vets ${S.vets}, total ${(total/60).toFixed(0)} min`); cityT = 0; cityL = 0; } }
  else { losses++; cityL++; panic = true; if (cityL > 60) { log.push(`STUCK city ${info.c} lvl ${info.i}`); break; } loseLevel(S, B); }
  if (typeof VERB !== 'undefined') print(`${info.c}-${info.i} ${B.phase} t=${t.toFixed(0)} lives=${B.lives} N=${info.N} dps=${armyDps(S).toFixed(0)} wall=${S.wall}`);
}
log.forEach(l => print(l));

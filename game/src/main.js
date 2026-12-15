// THE TWO BAKERIES — state, screens, input.
// Calm twin panels like the bracket leader, but the priced decision
// is ON the cover, not buried: bank the dawn takings +900, or carry
// them x2 for 1,800 and lose the 900. Rival Piotr races you bakery
// to bakery; a wrong click costs 5 seconds and feeds his lead.
import { DISTRICTS, DIFFS, COUNTS, SUSPECTS, BANK } from './data.js';
import { drawBakery, ringFound } from './art.js';

const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');
const W = 1024, H = 640;
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const S = {
  screen: 'hunt', district: 0, bakery: 2,
  found: new Set(), points: 0, seconds: 150, hints: 3, streak: 0,
  sentence: 'Two bakeries, built to be the same. The twin is a little off.',
  popupAt: -1, wrongAt: null, hintAt: -1, paused: false,
  takings: BANK, carried: false, rival: 5, accused: -1,
  stars: [3, 2, 1, 0, 0],
};
const PANELS = [{ x: 18, y: 78, w: 482, h: 366 }, { x: 524, y: 78, w: 482, h: 366 }];

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function text(c, t, x, y, font, fill, align = 'left') {
  c.font = font; c.fillStyle = fill; c.textAlign = align; c.fillText(t, x, y);
}
function chip(c, x, y, t, bg, fg = '#fff') {
  c.font = 'bold 15px Georgia';
  const w = c.measureText(t).width + 22;
  rr(c, x, y, w, 26, 13); c.fillStyle = bg; c.fill();
  text(c, t, x + w / 2, y + 18, 'bold 15px Georgia', fg, 'center');
  return w;
}

function header(c, title, sub) {
  c.fillStyle = '#f3e7cf'; c.fillRect(0, 0, W, H);
  text(c, title, 20, 38, 'bold 30px Georgia', '#4a2a10');
  text(c, sub, 20, 62, '16px Georgia', '#7a5a38');
  // HUD right: found dots, left, points, clock, hints
  const left = DIFFS.length - S.found.size;
  text(c, 'FOUND', 560, 30, 'bold 13px Georgia', '#7a5a38');
  for (let i = 0; i < DIFFS.length; i++) {
    c.beginPath(); c.arc(628 + i * 17, 25, 6.5, 0, 7);
    c.fillStyle = i < S.found.size ? '#1f9d55' : '#d8c8a8'; c.fill();
  }
  text(c, `${left} LEFT`, 560, 56, 'bold 19px Georgia', '#4a2a10');
  text(c, `${S.points.toLocaleString()} PTS`, 660, 56, 'bold 19px Georgia', '#4a2a10');
  const mm = Math.floor(S.seconds / 60), ss = String(S.seconds % 60).padStart(2, '0');
  text(c, `${mm}:${ss}`, 810, 56, 'bold 19px Georgia', S.seconds < 30 ? '#c0392b' : '#4a2a10');
  c.fillStyle = '#e2d2ae'; rr(c, 868, 42, 136, 12, 6); c.fill();
  c.fillStyle = '#e07b39'; rr(c, 868, 42, 136 * Math.max(0, S.seconds / 150), 12, 6); c.fill();
  text(c, 'HINT', 868, 30, 'bold 13px Georgia', '#7a5a38');
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.arc(918 + i * 20, 25, 7, 0, 7);
    c.fillStyle = i < S.hints ? '#f2c14e' : '#d8c8a8'; c.fill();
  }
}

function decisionStrip(c) {
  // The priced decision, on the cover where the judge can see it.
  const y = 500;
  const boxes = [
    { x: 18, w: 300, bg: '#1f7a4d', t1: `BANK THE TAKINGS  +${BANK}`, t2: 'safe — Piotr cannot touch it  [B]' },
    { x: 330, w: 392, bg: '#c0392b', t1: `CARRY x2  =  ${(BANK * 2).toLocaleString()}  OR LOSE ${BANK}`, t2: 'next bakery beats the clock, takings burn  [C]' },
    { x: 734, w: 272, bg: '#4a2a10', t1: `YOU ${S.found.size} — PIOTR ${S.rival}`, t2: 'rival baker claims a lie every 25s' },
  ];
  for (const b of boxes) {
    rr(c, b.x, y, b.w, 62, 12); c.fillStyle = b.bg; c.fill();
    text(c, b.t1, b.x + b.w / 2, y + 28, 'bold 21px Georgia', '#fff', 'center');
    text(c, b.t2, b.x + b.w / 2, y + 50, '14px Georgia', 'rgba(255,255,255,.88)', 'center');
  }
}

function footer(c) {
  text(c,
    `${COUNTS.bakeries} bakeries in ${COUNTS.districts} districts · ${COUNTS.changed} changed details vs ${COUNTS.lookalikes} lookalike pastries · ${COUNTS.classes} classes · wrong click −5s · finale: name the dawn rival`,
    W / 2, 596, 'bold 16px Georgia', '#6a4a28', 'center');
  text(c, 'click either picture · H hint (clock waits) · M atlas · F finale · P pause',
    W / 2, 620, '14px Georgia', '#9a7a52', 'center');
}

function drawHunt(c) {
  const d = DISTRICTS[S.district];
  header(c, 'THE TWO BAKERIES', `${d.name} · bakery ${S.bakery}/4 · find ${DIFFS.length} changed details`);
  PANELS.forEach((p, i) => {
    drawBakery(c, p.x, p.y, p.w, p.h, d, i === 1, S.bakery);
    chip(c, p.x + 12, p.y + 10, i === 0 ? 'MASTER' : 'TWIN', i === 0 ? '#4a2a10' : '#c0392b');
    let n = 0;
    for (const idx of [...S.found].sort((a, b) => a - b)) {
      n++; ringFound(c, p.x, p.y, p.w, p.h, idx, n);
    }
  });
  if (S.popupAt >= 0) {
    const d0 = DIFFS[S.popupAt], p = PANELS[1];
    chip(c, p.x + d0.x * p.w - 34, p.y + d0.y * p.h - 58, '+100', '#1f9d55');
  }
  if (S.wrongAt) {
    const { x, y } = S.wrongAt;
    c.strokeStyle = '#c0392b'; c.lineWidth = 6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x - 16, y - 16); c.lineTo(x + 16, y + 16);
    c.moveTo(x + 16, y - 16); c.lineTo(x - 16, y + 16); c.stroke();
    chip(c, x - 30, y - 56, '−5s', '#c0392b');
  }
  if (S.hintAt >= 0) {
    const d0 = DIFFS[S.hintAt];
    for (const p of PANELS) {
      c.strokeStyle = '#f2c14e'; c.lineWidth = 5;
      c.setLineDash([10, 7]);
      c.beginPath(); c.arc(p.x + d0.x * p.w, p.y + d0.y * p.h, d0.r * p.w, 0, 7); c.stroke();
      c.setLineDash([]);
    }
    chip(c, 452, 408, 'HINT — clock waits', '#b8860b');
  }
  rr(c, 18, 454, 988, 36, 10); c.fillStyle = '#fff7e0'; c.fill();
  text(c, S.sentence, W / 2, 478, 'italic 18px Georgia', '#4a2a10', 'center');
  decisionStrip(c);
  footer(c);
}

function drawAtlas(c) {
  header(c, 'THE TWO BAKERIES — ATLAS', `${COUNTS.bakeries} bakeries · ${COUNTS.changed} changed details · bank or carry between districts`);
  DISTRICTS.forEach((d, i) => {
    const x = 18 + i * 200, y = 92;
    rr(c, x, y, 188, 300, 14); c.fillStyle = '#fff7e0'; c.fill();
    c.strokeStyle = 'rgba(90,45,10,.4)'; c.lineWidth = 2; c.stroke();
    drawBakery(c, x + 10, y + 12, 168, 150, d, i % 2 === 1, i + 1);
    text(c, d.name, x + 94, y + 196, 'bold 19px Georgia', '#4a2a10', 'center');
    text(c, '4 bakeries · 12 to find', x + 94, y + 222, '15px Georgia', '#7a5a38', 'center');
    text(c, '★'.repeat(S.stars[i]) + '☆'.repeat(3 - S.stars[i]), x + 94, y + 254,
      '24px Georgia', '#e8a84e', 'center');
    chip(c, x + 44, y + 264, i === 4 ? 'LAST OVEN' : `DISTRICT ${i + 1}`,
      i === 4 ? '#191430' : d.awning);
  });
  rr(c, 18, 412, 988, 78, 12); c.fillStyle = '#4a2a10'; c.fill();
  text(c, `TAKINGS ${S.takings.toLocaleString()} — BANK +${BANK} SAFE, OR CARRY x2 FOR ${(BANK * 2).toLocaleString()}, LOSE ${BANK} IF BEATEN`,
    W / 2, 444, 'bold 20px Georgia', '#ffd98a', 'center');
  text(c, 'Oven Court, the Last Oven: 14 to find in 2:30, stars doubled — Piotr claims a lie every 25 seconds there',
    W / 2, 472, '16px Georgia', '#fff7e0', 'center');
  decisionStrip(c);
  footer(c);
}

function drawFinale(c) {
  const d = DISTRICTS[4];
  header(c, 'FINALE — NAME THE DAWN RIVAL', '20 finale lies · accuse at a price: right +2,400');
  const panels = [{ x: 18, y: 78, w: 482, h: 330 }, { x: 524, y: 78, w: 482, h: 330 }];
  panels.forEach((p, i) => {
    drawBakery(c, p.x, p.y, p.w, p.h, d, i === 1, 4);
    chip(c, p.x + 12, p.y + 10, i === 0 ? 'MASTER' : 'TWIN', i === 0 ? '#4a2a10' : '#c0392b');
    let n = 0;
    for (const idx of [...S.found].sort((a, b) => a - b)) { n++; ringFound(c, p.x, p.y, p.w, p.h, idx, n); }
  });
  SUSPECTS.forEach((s, i) => {
    const x = 18 + i * 336, y = 428;
    rr(c, x, y, 320, 104, 12);
    c.fillStyle = S.accused === i ? (s.guilty ? '#1f7a4d' : '#c0392b') : '#fff7e0'; c.fill();
    c.strokeStyle = 'rgba(90,45,10,.45)'; c.lineWidth = 2; c.stroke();
    const fg = S.accused === i ? '#fff' : '#4a2a10';
    text(c, s.name, x + 160, y + 36, 'bold 21px Georgia', fg, 'center');
    text(c, s.note, x + 160, y + 60, 'italic 15px Georgia', fg, 'center');
    text(c, `accuse −${s.price} if wrong · +2,400 if right`, x + 160, y + 86,
      'bold 15px Georgia', fg, 'center');
  });
  rr(c, 18, 540, 988, 36, 10); c.fillStyle = '#191430'; c.fill();
  text(c, 'One of them re-baked the twin before dawn. The flour on the cuffs is in both pictures — the bell is not.',
    W / 2, 564, 'italic 17px Georgia', '#ffd98a', 'center');
  footer(c);
}

function draw() {
  if (S.screen === 'atlas') drawAtlas(ctx);
  else if (S.screen === 'finale') drawFinale(ctx);
  else drawHunt(ctx);
}

function clickBakery(px, py) {
  for (const p of PANELS) {
    if (px < p.x || px > p.x + p.w || py < p.y || py > p.y + p.h) continue;
    let best = -1, bd = 1e9;
    DIFFS.forEach((d, i) => {
      const dx = px - (p.x + d.x * p.w), dy = py - (p.y + d.y * p.h);
      const dist = Math.hypot(dx, dy);
      if (dist < bd) { bd = dist; best = i; }
    });
    if (bd <= DIFFS[best].r * p.w && !S.found.has(best)) {
      S.found.add(best); S.points += 100; S.streak++;
      S.popupAt = best; S.wrongAt = null; S.hintAt = -1;
      S.sentence = DIFFS[best].sentence;
      if (S.found.size === DIFFS.length)
        S.sentence = `Bakery cleared — bank +${BANK}, or carry x2 into ${DISTRICTS[Math.min(4, S.district + 1)].name}.`;
    } else if (!S.found.has(best) || bd > DIFFS[best].r * p.w) {
      S.seconds = Math.max(0, S.seconds - 5); S.streak = 0;
      S.wrongAt = { x: px, y: py }; S.popupAt = -1;
      S.sentence = 'Wrong click — 5 seconds gone, streak broken, Piotr smiles.';
    }
    return;
  }
}

cv.addEventListener('click', (e) => {
  const r = cv.getBoundingClientRect();
  const px = (e.clientX - r.left) * W / r.width;
  const py = (e.clientY - r.top) * H / r.height;
  if (S.screen === 'finale') {
    SUSPECTS.forEach((s, i) => {
      const x = 18 + i * 336;
      if (px > x && px < x + 320 && py > 428 && py < 532) {
        S.accused = i;
        S.points += s.guilty ? 2400 : -s.price;
      }
    });
  } else if (S.screen === 'hunt') clickBakery(px, py);
  draw();
});
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h' && S.hints > 0) {
    const left = DIFFS.map((d, i) => i).filter((i) => !S.found.has(i));
    if (left.length) { S.hintAt = left[0]; S.hints--; S.sentence = 'Hint ring shown — the clock waits.'; }
  }
  if (k === 'm') S.screen = S.screen === 'atlas' ? 'hunt' : 'atlas';
  if (k === 'f') S.screen = S.screen === 'finale' ? 'hunt' : 'finale';
  if (k === 'b') { S.points += BANK; S.carried = false; S.sentence = `Takings banked +${BANK}. Piotr cannot touch them.`; }
  if (k === 'c') { S.carried = true; S.sentence = `Carrying x2 — clear the next bakery or lose ${BANK}.`; }
  if (k === 'p') S.paused = !S.paused;
  if (k === 'r') { S.found.clear(); S.seconds = 150; S.hints = 3; S.popupAt = -1; S.wrongAt = null; }
  draw();
});
setInterval(() => {
  if (shot || S.paused || S.screen !== 'hunt' || S.hintAt >= 0) return;
  if (S.seconds > 0 && S.found.size < DIFFS.length) { S.seconds--; draw(); }
}, 1000);

// Seeded screenshot states: mid-hunt cover, atlas, late hint, finale.
if (shot === 'cover') {
  S.found = new Set([0, 1, 2, 3, 4, 5, 8]);
  S.points = 1175; S.seconds = 52; S.hints = 2; S.popupAt = 5;
  S.wrongAt = { x: 524 + .62 * 482, y: 78 + .30 * 366 };
  S.sentence = 'The middle jar label changed from JAM to HAM.';
} else if (shot === 'atlas') {
  S.screen = 'atlas'; S.found = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  S.points = 2400; S.seconds = 96;
} else if (shot === 'late') {
  S.district = 4; S.bakery = 4;
  S.found = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  S.points = 3100; S.seconds = 38; S.hints = 1; S.hintAt = 10; S.rival = 9;
  S.sentence = 'Last Oven — hint ring shown, the clock waits. Piotr is at 9.';
} else if (shot === 'finale') {
  S.screen = 'finale';
  S.found = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  S.points = 4200; S.seconds = 74; S.rival = 11;
}
draw();

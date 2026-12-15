// THE TWO BAKERIES — canvas art. One bakery interior, drawn twice;
// the twin flips exactly the 12 anchored details in data.js.
// Bright dawn palette, big readable objects, dense shelves of
// lookalike pastries so the hunt is fair at contact-sheet size.
import { DIFFS } from './data.js';

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill();
}
function loaf(c, x, y, s, tone, scores) {
  c.beginPath(); c.ellipse(x, y, 26 * s, 15 * s, 0, 0, 7);
  c.fillStyle = tone; c.fill();
  c.strokeStyle = 'rgba(122,59,18,.55)'; c.lineWidth = 2 * s;
  for (let i = 0; i < scores; i++) {
    c.beginPath();
    c.moveTo(x - 14 * s + i * 13 * s, y - 7 * s);
    c.lineTo(x - 6 * s + i * 13 * s, y + 5 * s); c.stroke();
  }
}
function croissant(c, x, y, s, tone) {
  c.strokeStyle = tone; c.lineWidth = 9 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, 15 * s, .4, 2.7); c.stroke();
  c.strokeStyle = 'rgba(122,59,18,.5)'; c.lineWidth = 2 * s;
  c.beginPath(); c.arc(x, y, 15 * s, 1.2, 1.9); c.stroke();
}
function jar(c, x, y, s, body, label) {
  rr(c, x - 15 * s, y - 24 * s, 30 * s, 48 * s, 6 * s);
  c.fillStyle = body; c.fill();
  rr(c, x - 16 * s, y - 30 * s, 32 * s, 9 * s, 3 * s);
  c.fillStyle = '#7a3b12'; c.fill();
  rr(c, x - 13 * s, y - 8 * s, 26 * s, 17 * s, 3 * s);
  c.fillStyle = '#fff7e0'; c.fill();
  c.fillStyle = '#5b2a12'; c.font = `bold ${11 * s}px Georgia`;
  c.textAlign = 'center'; c.fillText(label, x, y + 5 * s);
}
function person(c, x, y, s, skin, clothes, hatStripe) {
  // baker: apron body, head, tall hat (stripe = twin difference)
  rr(c, x - 24 * s, y - 6 * s, 48 * s, 74 * s, 14 * s);
  c.fillStyle = clothes; c.fill();
  rr(c, x - 17 * s, y + 6 * s, 34 * s, 56 * s, 8 * s);
  c.fillStyle = '#fffdf4'; c.fill();
  circ(c, x, y - 26 * s, 19 * s, skin);
  rr(c, x - 20 * s, y - 72 * s, 40 * s, 34 * s, 12 * s);
  c.fillStyle = '#ffffff'; c.fill();
  rr(c, x - 22 * s, y - 44 * s, 44 * s, 10 * s, 4 * s);
  c.fillStyle = '#f0e6d2'; c.fill();
  if (hatStripe) {
    rr(c, x - 20 * s, y - 62 * s, 40 * s, 8 * s, 3 * s);
    c.fillStyle = '#c0392b'; c.fill();
  }
  circ(c, x - 7 * s, y - 28 * s, 2.4 * s, '#333');
  circ(c, x + 7 * s, y - 28 * s, 2.4 * s, '#333');
  c.strokeStyle = '#a35b3a'; c.lineWidth = 2.4 * s;
  c.beginPath(); c.arc(x, y - 20 * s, 8 * s, .3, 2.8); c.stroke();
  // arms holding a tray of rolls
  c.strokeStyle = clothes; c.lineWidth = 11 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 22 * s, y + 14 * s); c.lineTo(x - 40 * s, y + 38 * s); c.stroke();
  c.beginPath(); c.moveTo(x + 22 * s, y + 14 * s); c.lineTo(x + 40 * s, y + 38 * s); c.stroke();
  rr(c, x - 48 * s, y + 38 * s, 96 * s, 8 * s, 4 * s);
  c.fillStyle = '#9a6a3a'; c.fill();
  for (let i = -1; i <= 1; i++) loaf(c, x + i * 30 * s, y + 32 * s, .62 * s, '#e8a84e', 2);
}
function cat(c, x, y, s, bell) {
  c.beginPath(); c.ellipse(x, y, 30 * s, 17 * s, 0, 0, 7);
  c.fillStyle = '#e07b39'; c.fill();
  circ(c, x + 30 * s, y - 12 * s, 15 * s, '#e07b39');
  for (const d of [-9, 9]) {
    c.beginPath();
    c.moveTo(x + (30 + d) * s, y - 24 * s);
    c.lineTo(x + (30 + d * 1.5) * s, y - 38 * s);
    c.lineTo(x + (30 + d * .2) * s, y - 26 * s);
    c.closePath(); c.fillStyle = '#e07b39'; c.fill();
  }
  c.strokeStyle = '#c45f22'; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 34 * s, y - 8 * s, 16 * s, 2.6, 5.4); c.stroke();
  c.strokeStyle = '#c0392b'; c.lineWidth = 5 * s;
  c.beginPath(); c.arc(x + 24 * s, y - 4 * s, 13 * s, .4, 2.6); c.stroke();
  if (bell) circ(c, x + 24 * s, y + 10 * s, 6 * s, '#f2c14e');
  circ(c, x + 35 * s, y - 14 * s, 2.2 * s, '#333');
  c.strokeStyle = 'rgba(120,50,10,.6)'; c.lineWidth = 3 * s;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(x - 14 * s + i * 14 * s, y - 14 * s);
    c.lineTo(x - 10 * s + i * 14 * s, y + 8 * s); c.stroke();
  }
}

// Draw one bakery into rect (x,y,w,h). twin=true flips the 12 details.
export function drawBakery(c, x, y, w, h, district, twin, seed = 1) {
  const u = w / 470; // design units: panel is 470x360-ish
  const X = (fx) => x + fx * w, Y = (fy) => y + fy * h;
  c.save();
  rr(c, x, y, w, h, 14); c.clip();
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, district.wall[0]); g.addColorStop(1, district.wall[1]);
  c.fillStyle = g; c.fillRect(x, y, w, h);
  // floor boards
  c.fillStyle = 'rgba(122,59,18,.28)'; c.fillRect(x, Y(.88), w, h * .12);
  c.strokeStyle = 'rgba(90,45,10,.35)'; c.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    c.beginPath(); c.moveTo(X(i / 8), Y(.88)); c.lineTo(X(i / 8 - .04), Y(1)); c.stroke();
  }
  // dawn window, left, with rooftops + sun
  rr(c, X(.03), Y(.16), w * .17, h * .34, 10 * u);
  c.fillStyle = '#ffe9b0'; c.fill();
  circ(c, X(.085), Y(.27), 20 * u, '#ffb84d');
  c.fillStyle = '#b5651d';
  c.beginPath();
  c.moveTo(X(.03), Y(.50)); c.lineTo(X(.08), Y(.40)); c.lineTo(X(.13), Y(.50));
  c.lineTo(X(.165), Y(.43)); c.lineTo(X(.20), Y(.50)); c.closePath(); c.fill();
  c.strokeStyle = '#7a3b12'; c.lineWidth = 4 * u;
  rr(c, X(.03), Y(.16), w * .17, h * .34, 10 * u); c.stroke();
  c.beginPath(); c.moveTo(X(.115), Y(.16)); c.lineTo(X(.115), Y(.50)); c.stroke();
  // window plant (diff 9): plain leaves vs flowered
  rr(c, X(.055), Y(.545), w * .09, h * .055, 4 * u);
  c.fillStyle = '#b5452c'; c.fill();
  for (let i = 0; i < 5; i++) {
    circ(c, X(.07 + i * .018), Y(.535 - (i % 2) * .02), 9 * u, '#3d8b4f');
  }
  if (twin) for (let i = 0; i < 4; i++) circ(c, X(.075 + i * .022), Y(.525), 5.5 * u, '#ff6b9d');
  // shelves of lookalike pastries, top-right rows
  for (let row = 0; row < 2; row++) {
    const sy = Y(.30 + row * .13);
    c.fillStyle = '#8a5a2b'; c.fillRect(X(.60), sy + 16 * u, w * .36, 6 * u);
    for (let i = 0; i < 5; i++) {
      const px = X(.635 + i * .07);
      if ((i + row + seed) % 2) croissant(c, px, sy, .8 * u, '#d98a3d');
      else loaf(c, px, sy, .66 * u, '#e8a84e', 2);
    }
  }
  // hanging lanterns
  for (const fx of [.30, .68]) {
    c.strokeStyle = '#7a3b12'; c.lineWidth = 2.5 * u;
    c.beginPath(); c.moveTo(X(fx), y); c.lineTo(X(fx), Y(.13)); c.stroke();
    circ(c, X(fx), Y(.165), 13 * u, '#ffd98a');
    circ(c, X(fx), Y(.165), 7 * u, '#fff3c4');
  }
  // sign (diff 0)
  rr(c, X(.30), Y(.035), w * .40, h * .105, 10 * u);
  c.fillStyle = '#fff7e0'; c.fill();
  c.strokeStyle = district.awning; c.lineWidth = 4 * u; c.stroke();
  c.fillStyle = '#5b2a12';
  c.font = `bold ${27 * u}px Georgia`; c.textAlign = 'center';
  const sign = district.name.toUpperCase();
  c.fillText(twin ? sign.slice(0, -1) + 'F' : sign, X(.50), Y(.108));
  // bunting (diff 7): one flag red -> teal
  c.strokeStyle = 'rgba(90,45,10,.6)'; c.lineWidth = 2.5 * u;
  c.beginPath(); c.moveTo(X(.24), Y(.155));
  c.quadraticCurveTo(X(.50), Y(.235), X(.76), Y(.155)); c.stroke();
  const flagCols = ['#c0392b', '#f2c14e', '#1f7a6d', '#c0392b', '#f2c14e', '#e07b39', '#c0392b'];
  for (let i = 0; i < 7; i++) {
    const fx = .27 + i * .075, fy = .175 + Math.sin(i / 6 * Math.PI) * .035;
    c.beginPath();
    c.moveTo(X(fx), Y(fy)); c.lineTo(X(fx + .055), Y(fy + .004));
    c.lineTo(X(fx + .027), Y(fy + .075)); c.closePath();
    c.fillStyle = (twin && i === 3) ? '#1f9aaa' : flagCols[i]; c.fill();
  }
  // brick oven (diff 1): flame lit vs dead
  rr(c, X(.055), Y(.20), w * .25, h * .30, 16 * u);
  c.fillStyle = '#a34a32'; c.fill();
  c.strokeStyle = 'rgba(90,30,15,.45)'; c.lineWidth = 2 * u;
  for (let r2 = 0; r2 < 4; r2++) {
    c.beginPath(); c.moveTo(X(.055), Y(.27 + r2 * .065));
    c.lineTo(X(.305), Y(.27 + r2 * .065)); c.stroke();
  }
  c.beginPath(); c.arc(X(.18), Y(.40), 42 * u, Math.PI, 0);
  c.lineTo(X(.18) + 42 * u, Y(.47)); c.lineTo(X(.18) - 42 * u, Y(.47));
  c.closePath(); c.fillStyle = '#2b1a12'; c.fill();
  if (!twin) {
    for (const [dx, s, col] of [[-18, 30, '#e4572e'], [0, 40, '#f28c28'], [18, 28, '#e4572e'], [0, 24, '#ffd23f']]) {
      c.beginPath();
      c.moveTo(X(.18) + (dx - 11) * u, Y(.465));
      c.quadraticCurveTo(X(.18) + dx * u, Y(.465) - s * u, X(.18) + (dx + 11) * u, Y(.465));
      c.closePath(); c.fillStyle = col; c.fill();
    }
  } else {
    c.fillStyle = '#5a4a42';
    c.beginPath(); c.ellipse(X(.18), Y(.46), 34 * u, 8 * u, 0, 0, 7); c.fill();
  }
  // clock (diff 6)
  circ(c, X(.88), Y(.24), 30 * u, '#fff7e0');
  c.strokeStyle = '#7a3b12'; c.lineWidth = 4 * u;
  c.beginPath(); c.arc(X(.88), Y(.24), 30 * u, 0, 7); c.stroke();
  const hr = twin ? 6.92 : 5.92;
  c.lineWidth = 4.5 * u; c.lineCap = 'round';
  c.beginPath(); c.moveTo(X(.88), Y(.24));
  c.lineTo(X(.88) + Math.sin(hr / 12 * 6.283) * 16 * u, Y(.24) - Math.cos(hr / 12 * 6.283) * 16 * u); c.stroke();
  c.beginPath(); c.moveTo(X(.88), Y(.24));
  c.lineTo(X(.88) + Math.sin(55 / 60 * 6.283) * 24 * u, Y(.24) - Math.cos(55 / 60 * 6.283) * 24 * u); c.stroke();
  // baker (diff 2)
  person(c, X(.50), Y(.42), 1.05 * u, '#f2c49b', district.awning, twin);
  // counter with jars (diff 5), scales (diff 4), loaves (diff 8)
  rr(c, X(.20), Y(.665), w * .60, h * .20, 10 * u);
  c.fillStyle = '#8a5a2b'; c.fill();
  rr(c, X(.20), Y(.665), w * .60, h * .045, 8 * u);
  c.fillStyle = '#a9743f'; c.fill();
  jar(c, X(.245), Y(.60), .95 * u, '#c0392b', 'JAM');
  jar(c, X(.305), Y(.60), .95 * u, '#e67e22', twin ? 'HAM' : 'JAM');
  jar(c, X(.365), Y(.60), .95 * u, '#8e44ad', 'FIG');
  // scales
  c.strokeStyle = '#5b4632'; c.lineWidth = 5 * u; c.lineCap = 'round';
  c.beginPath(); c.moveTo(X(.70), Y(.665)); c.lineTo(X(.70), Y(.50)); c.stroke();
  c.beginPath(); c.moveTo(X(.625), Y(.515)); c.lineTo(X(.775), Y(.515)); c.stroke();
  for (const fx of [.635, .765]) {
    c.lineWidth = 2.5 * u;
    c.beginPath(); c.moveTo(X(fx), Y(.515)); c.lineTo(X(fx - .025), Y(.575));
    c.moveTo(X(fx), Y(.515)); c.lineTo(X(fx + .025), Y(.575)); c.stroke();
    c.beginPath(); c.ellipse(X(fx), Y(.585), 26 * u, 8 * u, 0, 0, 7);
    c.fillStyle = '#c9a227'; c.fill();
  }
  loaf(c, X(.635), Y(.565), .55 * u, '#e8a84e', 2);
  circ(c, X(.70), Y(.545), 17 * u, '#fff7e0');
  c.strokeStyle = '#5b4632'; c.lineWidth = 3 * u;
  c.beginPath(); c.arc(X(.70), Y(.545), 17 * u, 0, 7); c.stroke();
  const needle = twin ? 5 : 2;
  c.strokeStyle = '#c0392b'; c.lineWidth = 3.5 * u;
  c.beginPath(); c.moveTo(X(.70), Y(.545));
  c.lineTo(X(.70) + Math.sin(needle / 6 * 3.14 - 1.57) * 13 * u,
           Y(.545) + Math.cos(needle / 6 * 3.14 - 1.57) * 13 * u); c.stroke();
  c.fillStyle = '#5b2a12'; c.font = `bold ${15 * u}px Georgia`; c.textAlign = 'center';
  c.fillText(String(needle), X(.70), Y(.60));
  // big loaves on counter (diff 8: score marks 3 -> 2)
  loaf(c, X(.38), Y(.80), 1.5 * u, '#d98a3d', twin ? 2 : 3);
  loaf(c, X(.50), Y(.82), 1.25 * u, '#e8a84e', 3);
  croissant(c, X(.60), Y(.80), 1.1 * u, '#c97b2d');
  croissant(c, X(.66), Y(.83), .95 * u, '#d98a3d');
  // price cards
  for (const [fx, t] of [[.30, '2'], [.46, '3'], [.62, '2']]) {
    rr(c, X(fx), Y(.885), 30 * u, 22 * u, 4 * u);
    c.fillStyle = '#fff7e0'; c.fill();
    c.fillStyle = '#5b2a12'; c.font = `bold ${16 * u}px Georgia`;
    c.fillText(t, X(fx) + 15 * u, Y(.885) + 17 * u);
  }
  // flour sack (diff 10)
  rr(c, X(.565), Y(.76), w * .115, h * .17, 14 * u);
  c.fillStyle = '#e8dcc0'; c.fill();
  c.strokeStyle = 'rgba(122,59,18,.5)'; c.lineWidth = 2.5 * u; c.stroke();
  c.fillStyle = '#7a3b12'; c.font = `bold ${24 * u}px Georgia`; c.textAlign = 'center';
  c.fillText(twin ? '05' : '50', X(.622), Y(.865));
  c.font = `bold ${11 * u}px Georgia`; c.fillText('FLOUR', X(.622), Y(.815));
  // kettle (diff 11) on side stove
  rr(c, X(.90), Y(.60), w * .085, h * .16, 8 * u);
  c.fillStyle = '#4a4a55'; c.fill();
  circ(c, X(.942), Y(.545), 22 * u, '#7a7a88');
  c.strokeStyle = '#55555f'; c.lineWidth = 6 * u; c.lineCap = 'round';
  c.beginPath(); c.arc(X(.942), Y(.52), 20 * u, 3.4, 6.0); c.stroke();
  c.beginPath(); c.moveTo(X(.918), Y(.55)); c.lineTo(X(.898), Y(.50)); c.stroke();
  if (!twin) {
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 4 * u;
    for (const dx of [-8, 4]) {
      c.beginPath();
      c.moveTo(X(.942) + dx * u, Y(.485));
      c.quadraticCurveTo(X(.942) + (dx - 7) * u, Y(.44), X(.942) + dx * u, Y(.40));
      c.stroke();
    }
  }
  // cat (diff 3) + customers / pigeons for density
  cat(c, X(.84), Y(.80), 1.0 * u, !twin);
  circ(c, X(.135), Y(.76), 15 * u, '#8a8a96'); // pigeon
  circ(c, X(.155), Y(.725), 9 * u, '#6a6a78');
  c.fillStyle = '#f2c14e';
  c.beginPath(); c.moveTo(X(.168), Y(.725)); c.lineTo(X(.182), Y(.732));
  c.lineTo(X(.168), Y(.738)); c.closePath(); c.fill();
  // chalk menu board
  rr(c, X(.035), Y(.64), w * .115, h * .20, 6 * u);
  c.fillStyle = '#2e4a3e'; c.fill();
  c.fillStyle = '#eafff2'; c.font = `${13 * u}px Georgia`; c.textAlign = 'left';
  ['SOUR 3', 'RYE 2', 'BUN 1', 'PIE 4'].forEach((t, i) =>
    c.fillText(t, X(.048), Y(.685 + i * .042)));
  c.restore();
  c.strokeStyle = 'rgba(90,45,10,.55)'; c.lineWidth = 3;
  rr(c, x, y, w, h, 14); c.stroke();
}

export function ringFound(c, x, y, w, h, i, n) {
  const d = DIFFS[i];
  const cx = x + d.x * w, cy = y + d.y * h, r = d.r * w * .62;
  c.strokeStyle = '#1f9d55'; c.lineWidth = 4;
  c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
  circ(c, cx + r * .72, cy - r * .72, 13, '#1f9d55');
  c.fillStyle = '#fff'; c.font = 'bold 15px Georgia'; c.textAlign = 'center';
  c.fillText(String(n), cx + r * .72, cy - r * .72 + 5);
}

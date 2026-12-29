/* Draws the Clean and Green logo files.  node scripts/logo.js letters.json */
const fs = require('fs'), path = require('path'), { house } = require('../js/houses.js'), lockup = require('./lockup.js'), T = JSON.parse(fs.readFileSync(process.argv[2])), dir = path.join(__dirname, '../img');
const SK = { color: { house: '#2f6b3c', hi: '#e0a21b', tree: '#5d9b52', trunk: '#17402c', name: '#17402c', sub: '#2f7d44', line: '#26303b', paper: '#fff' }, reversed: { house: '#fff', hi: '#ffd685', tree: '#9ccc7f', trunk: '#fff', name: '#fff', sub: '#b9e09c', line: '#ffd685', paper: '#123524' } };
const ROW = [['t', 24, 40], ['cornice', 25, 54], ['t', 27, 50], ['gable', 26, 68], ['turret', 29, 84], ['t', 30, 62], ['mansard', 27, 76]];
function tree(x, w, h, base, s) { const r = w / 2, c = x + r, y = base - h + r; return `<path d="M${c} ${base}V${y}" stroke="${s.trunk}" stroke-width="3.2" stroke-linecap="round"/><path d="M${c} ${base - h * .3}l${r * .55} ${-r * .55}" stroke="${s.trunk}" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="${c}" cy="${y + 2}" rx="${r}" ry="${r + 2}" fill="${s.tree}"/><path d="M${c} ${base - h * .28}V${y}" stroke="${s.trunk}" stroke-width="2.6" stroke-linecap="round"/>`; }
function mark(k, x0, base) {
  const s = SK[k]; let x = x0, o = '', p = [];
  ROW.forEach(([kind, w, h], i) => { if (kind === 't') { o += tree(x, w, h, base, s); p.push([x + w / 2, base - h - 12]); } else { const f = i === 4 ? s.hi : s.house; o += house(kind, x, w, h, base, { fill: f, stroke: f, sw: .6, win: s.paper, detail: s.paper, floor: 17 }); p.push([x + (kind === 'turret' ? w * .25 : w / 2), base - h - 13]); } x += w + 3; });
  o += `<path d="M${p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="${s.line}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>` + p.map(q => `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="4.1" fill="${s.paper}" stroke="${s.line}" stroke-width="2.8"/>`).join('');
  return { w: x - x0 - 3, svg: o };
}
const wrap = (w, h, i) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h}" role="img" aria-label="Columbia Heights Data, Clean and Green">${i}</svg>`;
for (const k in SK) { const s = SK[k], t = lockup(T, 'Clean and Green', { name: s.name, data: k === 'color' ? '#c4472c' : '#f0a83a', sub: s.sub }, 46), m = mark(k, t.w + 18, 108);
  fs.writeFileSync(`${dir}/logo-${k}.svg`, wrap(t.w + 18 + m.w + 4, 118, t.svg + m.svg));
  const m2 = mark(k, 4, 108); fs.writeFileSync(`${dir}/mark-${k}.svg`, wrap(m2.w + 8, 112, m2.svg)); }
const s = SK.reversed;
fs.writeFileSync(`${dir}/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#17402c"/>${house('gable', 7, 24, 42, 57, { fill: '#fff', stroke: '#fff', sw: .5, win: '#17402c', detail: '#fff', floor: 16 })}${tree(34, 23, 36, 57, s)}</svg>`);

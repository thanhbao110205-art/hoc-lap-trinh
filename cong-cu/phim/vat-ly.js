// Bộ hình cho các phim Vật lý: công thức viết đúng quy ước (chữ đứng, dấu nhân ".", dấu phẩy thập phân), biểu đồ, đồ vật.
import { PAL, C, T, S, m, P, K, chu, the, net, cham, shape, ink, rect, rrect, ellipse, spline, star, sang, clamp, lerp, seg, eo, eio, twos, TAU } from './khung.js';
export const vn = (x, n = 2) => x.toFixed(n).replace('.', ',').replace('-', '−');

// ---------- công thức: \frac{}{} \sqrt{} _{} ^{} \times \pi \lambda … ----------
const KY = { times: '×', pi: 'π', lambda: 'λ', Delta: 'Δ', gamma: 'γ', approx: '≈', sim: '∼', leq: '≤', cdot: '.' };
function tach(s) {
  let i = 0; const nhom = () => { i++; const r = day('}'); i++; return r; }, mot = () => s[i] === '{' ? nhom() : [{ c: s[i++] }];
  function day(het) { const a = [];
    while (i < s.length && s[i] !== het) {
      if (s[i] === '\\') { const t = /^[a-zA-Z]+/.exec(s.slice(i + 1))[0]; i += t.length + 1; if (s[i] === ' ') i++; if (t === 'frac') a.push({ f: [nhom(), nhom()] }); else if (t === 'sqrt') a.push({ r: nhom() }); else a.push({ c: KY[t] || t }); }
      else if (s[i] === '_') { i++; a.push({ d: mot() }); } else if (s[i] === '^') { i++; a.push({ u: mot() }); }
      else { const c = s[i++]; a.push({ c: c === '-' ? '−' : c }); }
    } return a; }
  return day();
}
const phong = px => `700 ${px}px So`;
const rong = (t, px) => { C.save(); C.font = phong(px); const w = C.measureText(t).width; C.restore(); return w; };
function do_(a, px) {                                                       // đo rồi trả về hàm vẽ: {w, len, xuong, ve}
  const o = []; let w = 0, len = px * .72, xuong = px * .2; const g = px * .1; let chuoi = '';
  const xa = () => { if (!chuoi) return; const t = chuoi, x = w; o.push(mau => { C.font = phong(px); C.fillStyle = mau; C.textAlign = 'left'; C.fillText(t, x, 0); }); w += rong(t, px); chuoi = ''; };
  for (let j = 0; j < a.length; j++) { const n = a[j];
    if (n.c != null) { chuoi += /[=×≈≤∼−+]/.test(n.c) && a[j - 1] ? ` ${n.c} ` : n.c === ' ' ? '\u2004' : n.c; continue; } xa();
    if (n.d || n.u) { const q = do_(n.d || n.u, px * .62), dy = n.d ? px * .22 : -px * .42, x = w + px * .02; o.push(mau => { C.save(); C.translate(x, dy); q.ve(mau); C.restore(); }); const kep = (n.d && a[j + 1]?.u) || (n.u && a[j + 1]?.d); const ww = q.w + px * .05; if (kep) { a[j + 1]._lui = ww; } w += kep ? 0 : Math.max(ww, n._lui || 0); if (n.d) xuong = Math.max(xuong, dy + q.xuong); else len = Math.max(len, -dy + q.len); }
    if (n.f) { const t = do_(n.f[0], px * .92), d = do_(n.f[1], px * .92), ww = Math.max(t.w, d.w) + px * .24, x = w + g, tr = -px * .27, up = tr - px * .16 - t.xuong, dn = tr + px * .14 + d.len;
      o.push(mau => { C.save(); C.translate(x + (ww - t.w) / 2, up); t.ve(mau); C.restore(); C.save(); C.translate(x + (ww - d.w) / 2, dn); d.ve(mau); C.restore(); C.fillStyle = mau; C.fillRect(x, tr - px * .035, ww, px * .07); }); w += ww + 2 * g; len = Math.max(len, -up + t.len); xuong = Math.max(xuong, dn + d.xuong); }
    if (n.r) { const q = do_(n.r, px), x = w + px * .05, h = q.len + px * .12, b = q.xuong, r = px * .5; o.push(mau => { C.save(); C.strokeStyle = mau; C.lineWidth = px * .065; C.lineJoin = 'round'; C.beginPath(); C.moveTo(x, -px * .2); C.lineTo(x + r * .28, -px * .3); C.lineTo(x + r * .58, b); C.lineTo(x + r, -h); C.lineTo(x + r + q.w + px * .1, -h); C.stroke(); C.translate(x + r + px * .05, 0); q.ve(mau); C.restore(); }); w += r + q.w + px * .22; len = Math.max(len, h + px * .06); xuong = Math.max(xuong, b); }
  } xa();
  return { w, len, xuong, ve: mau => o.forEach(f => f(mau)) };
}
export function ct(tex, x, y, px = 90, o = {}) {                            // y = tâm theo chiều cao
  if (o.k === 0) return; const q = do_(tach(tex), px), k = o.k ?? 1; C.save(); C.translate(x, y); C.scale(k, k); if (o.a != null) C.globalAlpha *= o.a;
  C.translate(o.canh === 'left' ? 0 : -q.w / 2, (q.len - q.xuong) / 2); q.ve(o.mau || PAL.ink); C.restore(); return q.w;
}
export function theCT(x, y, w, h, tex, px, o = {}) { const k = o.k ?? 1; if (k <= 0) return; the(x, y, w, h, '', { ...o, k }); if (k > .5) { let p = px; C.save(); for (let q = do_(tach(tex), p); (q.w > w - 70 || q.len + q.xuong > h - 44) && p > 40; q = do_(tach(tex), p)) p -= 2; C.restore(); ct(tex, x, y + (o.dy || 0), p, { k, mau: o.mau }); } }

// ---------- biểu đồ: một trục tung, lưới mờ, nhãn trực tiếp ----------
export function bieuDo(x, y, w, h, o) {                                      // (x,y) = góc dưới trái; o.X, o.Y = [min, max]
  const px = v => x + (v - o.X[0]) / (o.X[1] - o.X[0]) * w, py = v => y - (v - o.Y[0]) / (o.Y[1] - o.Y[0]) * h, k = o.k ?? 1; if (k <= 0) return { px, py };
  C.save(); C.globalAlpha *= clamp(k); shape(C, rrect(x - (o.le ?? 150), y - h - (o.tren ?? 110), w + (o.le ?? 150) + 60, h + (o.tren ?? 110) + (o.duoi ?? 135), 22), { fill: PAL.white, line: 5, seed: 401, grain: .12, breaks: .04 });
  for (const v of o.vy || []) { ink(C, [[x, py(v)], [x + w, py(v)]], 2.5, { color: PAL.paperDD, taper: false, wob: 0 }); chu(o.fy ? o.fy(v) : String(v), x - 18, py(v) + 16, 44, { canh: 'right', mau: PAL.inkSoft }); }
  for (const v of o.vx || []) { ink(C, [[px(v), y], [px(v), y + 12]], 4, { taper: false, wob: 0 }); chu(o.fx ? o.fx(v) : String(v), px(v), y + 56, 44, { mau: PAL.inkSoft }); }
  ink(C, [[x, y - h - 10], [x, y], [x + w + 10, y]], 5, { taper: false, wob: .05, seed: 402 });
  if (o.ty) chu(o.ty, x - (o.le ?? 150) + 34, y - h - (o.tren ?? 110) + 66, 48, { canh: 'left' }); if (o.tx) chu(o.tx, x + w, y + 112, 48, { canh: 'right' });
  C.restore(); return { px, py };
}
export const duong = (f, a, b, D, n = 90) => Array.from({ length: n + 1 }, (_, i) => { const v = lerp(a, b, i / n); return [D.px(v), D.py(f(v))]; });
export const ve = (pts, k, mau = PAL.coralD, w = 11) => { if (k > 0) ink(C, pts, w, { color: mau, upto: clamp(k), taper: false, wob: .04, seed: 410 }); };
export function moc(D, vx, vy, k, mau = PAL.coralD) { if (k > 0) cham(D.px(vx), D.py(vy), 19, mau, k); }

// ---------- đồ vật ----------
const o_ = (x, y, z, r, f) => { C.save(); C.translate(x, y); C.rotate(r); C.scale(z, z); f(); C.restore(); };
export const gach = (x, y, z = 1, r = 0) => o_(x, y, z, r, () => { shape(C, rrect(-62, -30, 124, 60, 8), { fill: PAL.coralD, line: 5, seed: 420, grain: .5 }); for (const i of [-1, 0, 1]) shape(C, ellipse(i * 34, 0, 10, 10, 14), { fill: PAL.brown, line: 3, seed: 421 }); });
export const giay = (x, y, z = 1, r = 0, g = 0) => o_(x, y, z, r, () => { shape(C, spline([[-80, -8 + g], [0, 10 - g], [80, -8 + g], [80, 6 + g], [0, 24 - g], [-80, 6 + g]], true, 6), { fill: PAL.white, line: 5, seed: 422, grain: .1 }); });
export const giayVo = (x, y, z = 1, r = 0) => o_(x, y, z, r, () => { shape(C, [[-34, -20], [-12, -38], [18, -34], [38, -10], [32, 22], [6, 38], [-24, 30], [-40, 6]], { fill: PAL.white, line: 5, seed: 423, grain: .1 }); ink(C, [[-22, -12], [2, 2], [-8, 24]], 4, { seed: 424 }); ink(C, [[2, 2], [22, -14]], 4, { seed: 425 }); });
export const bua = (x, y, z = 1, r = 0) => o_(x, y, z, r, () => { shape(C, rrect(-10, -30, 22, 150, 8), { fill: PAL.brownL, line: 5, seed: 426 }); shape(C, [[-62, -58], [40, -60], [66, -44], [40, -24], [-62, -22]], { fill: PAL.chromeD, line: 5, seed: 427 }); });
export const long = (x, y, z = 1, r = 0) => o_(x, y, z, r, () => { shape(C, spline([[0, -80], [28, -40], [26, 30], [4, 70], [-22, 34], [-24, -34]], true, 7), { fill: PAL.paperD, line: 4.5, seed: 428 }); ink(C, [[0, -76], [2, 104]], 5, { seed: 429 }); for (const i of [-30, 0, 30]) { ink(C, [[2, i + 10], [20, i - 8]], 3, { seed: 430 }); ink(C, [[0, i + 10], [-18, i - 8]], 3, { seed: 431 }); } });
export function luc(x, y, dx, dy, ten, mau = PAL.coralD, o = {}) { const k = o.k ?? 1; if (k <= 0) return; const L = Math.hypot(dx, dy); if (L < 4) return; net([[x, y], [x + dx, y + dy]], k, { mau, w: o.w || 15 }); if (ten && k > .9) ct(ten, x + dx + (o.ox ?? 0), y + dy + (o.oy ?? -46), o.px || 72, { mau }); }
export function saoTroi(n, seed = 7, col = PAL.white) { for (let i = 0; i < n; i++) { const a = Math.sin(i * 127.1 + seed) * 43758.5453, b = Math.sin(i * 311.7 + seed) * 24634.6345, u = a - Math.floor(a), v = b - Math.floor(b); C.save(); C.globalAlpha *= .5 + .5 * Math.sin(twos(T) * 3 + i); C.fillStyle = col; C.beginPath(); C.arc(u * 1920, v * 700, 2 + (i % 3) * 1.4, 0, TAU); C.fill(); C.restore(); } }
export function thuoc(x, y0, y1, ten, o = {}) { ink(C, [[x, y0], [x, y1]], 6, { taper: false, wob: 0 }); for (const y of [y0, y1]) ink(C, [[x - 20, y], [x + 20, y]], 6, { taper: false, wob: 0 }); chu(ten, x + (o.ox ?? 34), (y0 + y1) / 2 + 20, o.px || 60, { canh: o.canh || 'left', mau: o.mau }); }
export const nhanh = (s, x, y, o = {}) => { const px = o.px || 50; C.save(); C.font = `700 ${px}px Be`; const w = C.measureText(s).width + 56; C.restore(); the(x, y, w, px * 1.75, s, { px, k: o.k ?? 1, nen: o.nen || PAL.mustardL, mau: o.mau, vien: 4, r: px * .8 }); };
export { chu as _chu };

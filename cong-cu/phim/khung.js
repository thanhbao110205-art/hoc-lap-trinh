// Khung dựng phim: mốc giờ theo lời đọc, chuyển cảnh, phụ đề và bộ hình dùng chung cho mọi phim.
import { PAL, setClock, shape, plane, ink, rays, ellipse, rect, rrect, spline, star, sparkle, text, fit, measure, dashed, paperFinish, boomerang, atom,
  clamp, lerp, seg, ss, eo, eio, back, twos, TAU } from './engine/toon.js';
import * as NV from './nhanvat.js';
export { PAL, shape, ink, ellipse, rect, rrect, spline, star, sparkle, text, measure, dashed, clamp, lerp, seg, ss, eo, eio, twos, TAU };
export const W = 1920, H = 1080; const BEAT = .5;
export let C, T, S;                       // bút vẽ, giây hiện tại, cảnh hiện tại
let CANH = [], CAU = [], EVS = [], END = 0, GHI = null, TEN = '';
const hexMix = (a, b, k) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
export const sang = (c, k) => hexMix(c, '#FFFFFF', k);

// ---------- mốc giờ ----------
export const m = (i, f = 0) => S.cau[i].t + S.cau[i].dur * f;                                    // giây ứng với phần f của câu thứ i trong cảnh
const keu = (t, type, p = 0) => { if (GHI && type) GHI.push({ t: +t.toFixed(3), type, p }); };
export const P = (t0, tieng = 'pop', p = 0) => { keu(t0, tieng, p); return T < t0 ? 0 : back(seg(T, t0, t0 + .3), 1.7); };   // bật ra
export const K = (t0, d = .5, tieng = '') => { keu(t0, tieng); return eo(seg(T, t0, t0 + d)); };                             // chạy tới
export const noiLuc = () => { const v = CAU.find(v => T > v.t && T < v.t + v.dur); return v ? [.2, .9, .5, 1, .1, .7][Math.floor(T * 9) % 6] : 0; };

export function dungPhim(phim, dur, ve, veMo) {
  TEN = phim.ten; let t = 2.5; const txt = Object.fromEntries(phim.loi.map(l => [l[0], l[1]]));
  CANH = [{ k: 'mo', t0: 0, t1: t, cau: [], ve: veMo || moDau, chuong: -1 }];
  phim.canh.forEach((c, ci) => { let n = 0;
    for (const [so, f] of ve[ci]) {
      const s = { t0: t, cau: [], ve: f, chuong: ci }; let u = t + BEAT * 1.2;
      for (const id of c.loi.slice(n, n + so)) { const v = { id, t: u, dur: dur[id], text: txt[id] }; CAU.push(v); s.cau.push(v); u += dur[id] + .5; }
      n += so; t = Math.ceil((u + .35) / BEAT) * BEAT; s.t1 = t; CANH.push(s);
    }
    if (n !== c.loi.length) throw new Error(`${phim.ma}: cảnh ${ci} có ${c.loi.length} câu, hình tính ${n}`);
  });
  CANH[CANH.length - 1].t1 += 1.5; END = CANH[CANH.length - 1].t1;
}
export function ghiTieng(c) {             // vẽ một lượt để gom mốc tiếng động
  GHI = []; for (const s of CANH) veCanh(c, s.t1 - .001, s);
  const da = new Set(); EVS = GHI.filter(e => { const k = e.type + Math.round(e.t * 12); if (da.has(k)) return false; da.add(k); return true; }); GHI = null;
  CAU.forEach(v => EVS.push({ t: v.t, type: 'vo', id: v.id })); CANH.forEach((s, i) => { if (i) EVS.push({ t: s.t0, type: 'whoosh' }); });
  EVS.sort((a, b) => a.t - b.t); return EVS;
}
export const DUR = () => END;
export const chuong = () => CANH.filter((s, i) => i && s.chuong !== CANH[i - 1].chuong).map(s => s.t0);
export const mocCau = () => CAU.map(v => ({ t: +v.t.toFixed(2), chu: v.text }));
const mau = s => s.split(/(?<=[.:?!,]) /).reduce((a, x) => { const c = a[a.length - 1]; if (c && (c + ' ' + x).length <= 52) a[a.length - 1] = c + ' ' + x; else a.push(x); return a; }, []);
export const phuDe = () => CAU.flatMap((v, j) => { const ds = mau(v.text), n = ds.join('').length, sau = CAU[j + 1] ? CAU[j + 1].t - .05 : END, cuoi = Math.min(v.t + v.dur + .5, sau); let u = v.t; return ds.map((x, i) => { const t0 = u; u += v.dur * x.length / n; return { t0, t1: i === ds.length - 1 ? cuoi : u, text: x }; }); });
let PD = null;
function vePhuDe(c, t) {
  PD ||= phuDe(); const q = PD.find(q => t >= q.t0 && t < q.t1); if (!q) return;
  const a = Math.min(ss(seg(t, q.t0, q.t0 + .12)), 1 - ss(seg(t, q.t1 - .12, q.t1)));
  const f = fit(c, q.text, '600 {px}px Be', 56, 1740, 1, 44), w = measure(c, f.lines[0], f.font) + 90, h = 104;
  c.save(); c.globalAlpha = a; shape(c, rrect(W / 2 - w / 2, H - 32 - h, w, h, 16), { fill: PAL.ink, line: 0, seed: 901, grain: .1, off: [0, 0] });
  text(c, f.lines[0], W / 2, H - 32 - h / 2 + f.px * .34, { font: f.font, fill: PAL.white, align: 'center' }); c.restore();
}
function veCanh(c, t, s) { C = c; T = t; S = s; c.save(); s.ve(); c.restore(); }
export function vePhim(c, t) {
  setClock(t); let i = CANH.findIndex(s => t < s.t1); if (i < 0) i = CANH.length - 1; const s = CANH[i], u = t - s.t0, D = .42;
  if (i > 0 && u < D) {
    const k = eio(u / D); veCanh(c, CANH[i - 1].t1 - .001, CANH[i - 1]); const x = W * 1.25 * k;
    c.save(); c.beginPath(); c.moveTo(0, 0); c.lineTo(x, 0); c.lineTo(x - W * .25, H); c.lineTo(0, H); c.clip(); veCanh(c, t, s); c.restore();
  } else veCanh(c, t, s);
  vePhuDe(c, t); paperFinish(c, W, H, .8);
  if (t > END - .5) { c.save(); c.globalAlpha = ss(seg(t, END - .5, END - .05)); c.fillStyle = PAL.tealDD; c.fillRect(0, 0, W, H); c.restore(); }
}

// ---------- nền ----------
export function nen(col, o = {}) {
  const { cx = 960, cy = 480, san = 862, mau = PAL.kraftL } = o, u = T - S.t0;
  C.fillStyle = col; C.fillRect(-100, -100, 2200, 1400); rays(C, cx, cy, 26, 2300, sang(col, .3), { rot: u * .035, alpha: .65 });
  if (san) { plane(C, rect(-100, san, 2200, 500), mau, { grain: .3 }); ink(C, [[-60, san], [2020, san - 3]], 4, { breaks: .35, seed: 6 }); }
}
const DONG = { 'Đọc kế hoạch trước khi cho sửa': 'Đọc kế hoạch|trước khi|cho sửa', 'Nhánh: bản nháp an toàn': 'Nhánh:|bản nháp an toàn', 'Hàm là cái máy có tên': 'Hàm là|cái máy có tên', 'Dây chuyền map, filter, reduce': 'Dây chuyền|map, filter,|reduce', 'Hai AI làm song song': 'Hai AI|làm song song' };
function xepTen(ten) {                                                      // tên phim: tự chia dòng cho cân, vài tên chia tay cho khỏi gãy cụm từ
  if (DONG[ten]) { const lines = DONG[ten].split('|'); let px = 128; while (lines.some(l => measure(C, l, `${px}px Slab`) > 1040)) px -= 2; return { lines, px, font: `${px}px Slab` }; }
  let f = fit(C, ten, '{px}px Slab', 128, 1000, 3, 92); if (f.lines.length > 1) for (let r = 960; r > 400; r -= 40) { const g = fit(C, ten, '{px}px Slab', f.px, r, f.lines.length, f.px); if (g.lines.length !== f.lines.length || g.px !== f.px) break; f = g; }
  return f;
}
function moDau() {
  const [col, sm] = MAU_MO[TEN.length % MAU_MO.length]; nen(col, { cx: 1180, cy: 420 });
  shape(C, boomerang(1700, 150, 110, .5), { fill: sang(sm, .3), line: 0, seed: 12 }); atom(C, 130, 150, 78, { rot: T * .2, w: 4 });
  const k = back(seg(T, .12, .5), 1.2); keu(.15, 'giay');
  const f = xepTen(TEN), h = f.lines.length * f.px * 1.3 + 130;
  C.save(); C.translate(1240, 430); C.scale(k, k); C.rotate(-.012);
  shape(C, rrect(-590, -h / 2, 1180, h, 26), { fill: PAL.white, line: 6, seed: 140, grain: .15, breaks: .04, off: [10, 9] });
  shape(C, rect(-584, -h / 2 + 6, 1168, 26), { fill: sm, line: 0, seed: 141, grain: .25, off: [0, 0] });
  f.lines.forEach((l, i) => text(C, l, 0, -h / 2 + 84 + f.px * .95 + i * f.px * 1.3, { font: f.font, fill: PAL.ink, align: 'center' })); C.restore();
  cg({ x: 330, y: 905, s: 1.28, armF: [-.35 + .05 * Math.sin(twos(T) * 6), -.35], handF: 'point', look: [.8, -.2], face: 'vui' });
}
const MAU_MO = [[PAL.tealL, PAL.coralD], [PAL.blueL, PAL.tealD], [PAL.mustardL, PAL.plum], [PAL.pink, PAL.tealD], [PAL.avocadoL, PAL.coralD]];

// ---------- nhân vật ----------
const nhay = (d = 0) => ((T + d) % 2.9) < .12;
export const ks = o => NV.kySu(C, { s: 1.15, y: 900, blink: nhay(.7), ...o });
export const rb = o => NV.robot(C, { s: 1.15, y: 900, dir: -1, blink: nhay(1.4), ...o });
export const cg = o => NV.coGiao(C, { s: 1.2, y: 900, blink: nhay(), talk: noiLuc(), ...o });
export const mung = (b = 0) => ({ armF: [-.5, -1.25 + .12 * Math.sin(twos(T) * 8 + b)], armB: [Math.PI + .5, Math.PI + 1.3 - .12 * Math.sin(twos(T) * 8 + b)], face: 'vui' });   // giơ hai tay
export const chi = (a = -.3) => ({ armF: [a + .04 * Math.sin(twos(T) * 6), a], handF: 'point' });                                                                             // chỉ tay

// ---------- chữ, thẻ ----------
export const chu = (s, x, y, px = 60, o = {}) => { if (o.k === 0) return; C.save(); C.translate(x, y); if (o.k) C.scale(o.k, o.k); if (o.a != null) C.globalAlpha *= o.a; text(C, s, 0, 0, { font: o.slab ? `${px}px Slab` : `${o.dam ?? 700} ${px}px Be`, fill: o.mau || PAL.ink, align: o.canh || 'center', plate: o.bong }); C.restore(); };
// thẻ: (x,y) là tâm; dong = chữ, hoặc danh sách [chữ, cỡ, {slab, mau}]
export function the(x, y, w, h, dong, o = {}) {
  const k = o.k ?? 1; if (k <= 0) return; const ds = (Array.isArray(dong) ? dong : [dong]).map(d => Array.isArray(d) ? d : [d]);
  C.save(); C.translate(x, y); C.scale(k, k); C.rotate(o.rot || 0); if (o.a != null) C.globalAlpha *= o.a;
  shape(C, rrect(-w / 2, -h / 2, w, h, o.r ?? 22), { fill: o.nen || PAL.white, line: o.vien ?? 5.5, lineColor: o.mauVien || PAL.ink, seed: o.seed ?? Math.round(x + y), grain: .18, breaks: .05 });
  const px = ds.map(d => d[1] || o.px || 62), tong = px.reduce((a, b) => a + b * 1.22, 0); let yy = -tong / 2;
  ds.forEach((d, i) => { const st = d[2] || {}; let p = px[i]; const font = () => st.slab ? `${p}px Slab` : `700 ${p}px Be`; while (p > 40 && measure(C, d[0], font()) > w - 40) p -= 2;
    text(C, d[0], 0, yy + px[i] * .95, { font: font(), fill: st.mau || o.mau || PAL.ink, align: 'center' }); yy += px[i] * 1.22; });
  C.restore();
}
export function to(x, y, w, h, ten, mau = PAL.tealD, k = 1, rot = 0) {       // tờ giấy có tiêu đề; trả về lề trái và dòng đầu
  if (k <= 0) return; C.save(); C.translate(x, y); C.scale(k, k); C.rotate(rot);
  shape(C, rrect(-w / 2, -h / 2, w, h, 14), { fill: PAL.white, line: 5.5, seed: 150, grain: .15, breaks: .04, off: [9, 8] });
  shape(C, rect(-w / 2 + 6, -h / 2 + 6, w - 12, 122), { fill: mau, line: 0, seed: 150, grain: .25 });
  text(C, ten, 0, -h / 2 + 94, { font: '74px Slab', fill: PAL.white, align: 'center' }); C.restore();
}
export function bong(t0, lines, x, y, o = {}) {                               // bong bóng lời nói, (x,y) = tâm, tail = hướng tới miệng
  const k = P(t0, 'pop', o.p || 0); if (k <= 0) return; const px = o.px || 70, font = `700 ${px}px Be`;
  const w = Math.max(...lines.map(l => measure(C, l, font))) + 90, h = lines.length * px * 1.22 + 60, [tx, ty] = o.tail || [0, h];
  C.save(); C.translate(x + tx * .6, y + ty * .6); C.scale(k, k); C.translate(-tx * .6, -ty * .6);
  const d = Math.hypot(tx, ty) || 1, nx = -ty / d * 34, ny = tx / d * 34, f = o.nen || PAL.white;
  shape(C, [[nx, ny], [tx, ty], [-nx, -ny]], { fill: f, line: 9, seed: 100, breaks: 0 });
  shape(C, rrect(-w / 2, -h / 2, w, h, 40), { fill: f, line: 5, seed: 101, breaks: .05, grain: .12 });
  shape(C, [[nx * .8, ny * .8], [tx * .72, ty * .72], [-nx * .8, -ny * .8]], { fill: f, line: 0, seed: 101, grain: 0 });
  lines.forEach((l, i) => text(C, l, 0, -h / 2 + 30 + px * .98 + i * px * 1.22, { font, fill: o.mau || PAL.ink, align: 'center' })); C.restore();
}
export function dau(t0, str, x, y, col = PAL.coralD, rot = -.12, px = 110) {   // con dấu
  keu(t0, 'dau'); if (T < t0) return; const k = lerp(1.7, 1, eo(seg(T, t0, t0 + .12))), font = `${px}px Slab`, w = measure(C, str, font) + 80, h = px * 1.5;
  C.save(); C.globalAlpha *= seg(T, t0, t0 + .06); C.translate(x, y); C.rotate(rot); C.scale(k, k);
  shape(C, rrect(-w / 2, -h / 2, w, h, 18), { fill: col, line: 0, seed: 120, grain: .5 }); ink(C, rrect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 10), 5, { closed: true, color: PAL.white, seed: 121 });
  text(C, str, 0, px * .37, { font, fill: PAL.white, align: 'center' }); C.restore();
}
// ---------- dấu, nét ----------
export function xong(t0, x, y, r = 50) { const k = P(t0, 'chuong'); if (k <= 0) return; C.save(); C.translate(x, y); C.scale(k, k); shape(C, ellipse(0, 0, r, r, 40), { fill: PAL.tealD, line: 5, seed: 160, off: [0, 0] }); ink(C, [[-r * .45, 0], [-r * .12, r * .34], [r * .48, -r * .36]], r * .22, { color: PAL.white, seed: 130, taper: false }); C.restore(); }
export function hong(t0, x, y, r = 50) { const k = P(t0, 'dau'); if (k <= 0) return; C.save(); C.translate(x, y); C.scale(k, k); shape(C, ellipse(0, 0, r, r, 40), { fill: PAL.coralD, line: 5, seed: 161, off: [0, 0] }); for (const d of [-1, 1]) ink(C, [[-r * .38, -r * .38 * d], [r * .38, r * .38 * d]], r * .22, { color: PAL.white, taper: false, seed: 176 }); C.restore(); }
export const cham = (x, y, r, col, k = 1) => { if (k > 0) shape(C, ellipse(x, y, r * k, r * k, 30), { fill: col, line: 5, seed: Math.round(x), grain: .15, off: [0, 0] }); };
export function soTron(n, x, y, r = 46, col = PAL.ink) { shape(C, ellipse(x, y, r, r, 34), { fill: col, line: 0, seed: 142, grain: .1, off: [0, 0] }); text(C, String(n), x, y + r * .44, { font: `${Math.round(r * 1.2)}px Slab`, fill: PAL.white, align: 'center' }); }
const day = p => p.flatMap((a, i) => { if (!i) return [a]; const b = p[i - 1], n = Math.max(1, Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / 8)); return Array.from({ length: n }, (_, j) => [lerp(b[0], a[0], (j + 1) / n), lerp(b[1], a[1], (j + 1) / n)]); });
export function net(pts, k = 1, o = {}) {                                     // đường có mũi tên, k = phần đã vẽ
  if (k <= 0) return; const { mau = PAL.ink, w = 11, mui = true, dut = false } = o; const n = pts.length;
  const A = pts[n - 2], B = pts[n - 1], a = Math.atan2(B[1] - A[1], B[0] - A[0]), q = mui ? [...pts.slice(0, -1), [B[0] - Math.cos(a) * 26, B[1] - Math.sin(a) * 26]] : pts;
  if (dut) dashed(C, day(q), w, 30, 20, 0, mau, k); else ink(C, q, w, { color: mau, upto: k, taper: false, wob: .12, seed: 181 });
  if (mui && k > .97) { const z = w * 3.1; shape(C, [[0, 0], [-z, -z * .58], [-z, z * .58]].map(([x, y]) => [B[0] + x * Math.cos(a) - y * Math.sin(a), B[1] + x * Math.sin(a) + y * Math.cos(a)]), { fill: mau, line: 0, grain: 0, off: [0, 0] }); }
}
export const cong = (...p) => spline(p, false, 14);
// ---------- đồ vật ----------
export function may(x, y, w, h, ten, phu, o = {}) {                           // cái máy có phễu vào bên trái, ống ra bên phải
  const on = o.chay ? Math.sin(T * 40) * 2.5 : 0, f = o.nen || PAL.teal; C.save(); C.translate(x, y + on);
  if (o.ong !== false) { shape(C, [[-w / 2 - 78, -62], [-w / 2 + 8, -40], [-w / 2 + 8, 40], [-w / 2 - 78, 62]], { fill: PAL.chrome, line: 5, seed: 300 }); shape(C, rect(w / 2 - 8, -42, 72, 84), { fill: PAL.chrome, line: 5, seed: 301 }); }
  shape(C, rrect(-w / 2, -h / 2, w, h, 34), { fill: f, line: 6, seed: 302, breaks: .05, shade: [{ pts: [[w * .3, -h], [w, -h], [w, h], [w * .24, h]], color: PAL.tealD, alpha: o.nen ? 0 : .5 }] });
  const g = [], r = 34; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + (o.chay ? T * 3 : 0), q = i % 4 < 2 ? r : r * .74; g.push([w / 2 - 60 + Math.cos(a) * q, -h / 2 + 58 + Math.sin(a) * q]); }
  shape(C, g, { fill: PAL.mustard, line: 4, seed: 303 }); [PAL.coral, PAL.mustard, PAL.tealDD].forEach((q, i) => shape(C, ellipse(-w / 2 + 44 + i * 40, -h / 2 + 50, 13, 13, 16), { fill: o.chay && Math.floor(T * 6) % 3 === i ? PAL.white : q, line: 3, seed: 304 + i, grain: 0 }));
  const lh = phu ? 216 : 120; shape(C, rrect(-w / 2 + 28, -lh / 2 + 18, w - 56, lh, 16), { fill: PAL.white, line: 4.5, seed: 308 });
  chu(ten, 0, phu ? 2 : 42, o.px || 66); if (phu) chu(phu, 0, 98, o.px2 || 54, { mau: PAL.coralD }); C.restore();
}
export function manHinh(x, y, w, h, ten, ve, k = 1) {                          // màn hình phần mềm
  if (k <= 0) return; C.save(); C.translate(x, y); C.scale(k, k); shape(C, rrect(-w / 2, -h / 2, w, h, 26), { fill: PAL.white, line: 7, seed: 310, breaks: .03 });
  shape(C, rrect(-w / 2 + 6, -h / 2 + 6, w - 12, 96, 20), { fill: PAL.blueD, line: 0, seed: 310, grain: .2 }); if (ten) chu(ten, 0, -h / 2 + 78, 56, { mau: PAL.white }); ve?.(w, h); C.restore();
}
export function dienThoai(x, y, z, ve) {                                       // điện thoại 340 × 640
  C.save(); C.translate(x, y); C.scale(z, z); shape(C, rrect(-180, -340, 360, 680, 50), { fill: PAL.ink, line: 4, seed: 320 }); shape(C, rrect(-158, -300, 316, 590, 26), { fill: PAL.white, line: 0, seed: 321, off: [0, 0], grain: .1 }); ink(C, [[-34, -320], [34, -320]], 9, { color: PAL.inkSoft, taper: false }); ve?.(); C.restore();
}
export function khoLuu(x, y, w, h, ten, k = 1, col = PAL.mustard) {
  if (k <= 0) return; const r = w * .17; C.save(); C.translate(x, y); C.scale(k, k);
  shape(C, [...ellipse(0, h / 2 - r, w / 2, r, 30, 0, Math.PI), ...ellipse(0, -h / 2 + r, w / 2, r, 30, Math.PI, TAU)], { fill: col, line: 6, seed: 330 }); for (const d of [0, 1]) ink(C, ellipse(0, -h / 2 + r + (d ? h * .72 : 0) - (d ? 0 : 0), w / 2, r, 30, 0, Math.PI), 5, { seed: 331 + d }); shape(C, ellipse(0, -h / 2 + r, w / 2, r, 40), { fill: sang(col, .4), line: 5.5, seed: 333 });
  if (ten) chu(ten, 0, h * .16, 64); C.restore();
}
export function tepTin(x, y, z = 1, col = PAL.mustard, ten = '', k = 1) {
  if (k <= 0) return; C.save(); C.translate(x, y); C.scale(z * k, z * k); shape(C, [[-95, -120], [40, -120], [95, -66], [95, 120], [-95, 120]], { fill: col, line: 5.5, seed: 340 }); ink(C, [[40, -120], [40, -66], [95, -66]], 5, { seed: 341 });
  if (ten) chu(ten, 0, 38, ten.length > 3 ? 50 : 60, { mau: PAL.ink }); else for (let i = 0; i < 4; i++) ink(C, [[-60, -40 + i * 40], [i % 2 ? 30 : 60, -40 + i * 40]], 8, { seed: 342 + i }); C.restore();
}
export function mayChu(x, y, z = 1, ten = 'Máy chủ') { C.save(); C.translate(x, y); C.scale(z, z); for (let i = 0; i < 4; i++) { shape(C, rrect(-170, -270 + i * 118, 340, 106, 16), { fill: i % 2 ? PAL.blueD : PAL.blue, line: 5.5, seed: 350 + i }); for (let j = 0; j < 3; j++) shape(C, ellipse(-125 + j * 38, -217 + i * 118, 11, 11, 14), { fill: Math.floor(T * 5 + i * 2 + j) % 4 ? PAL.tealD : PAL.mustardL, line: 3, grain: 0, seed: 351 }); ink(C, [[20, -217 + i * 118], [130, -217 + i * 118]], 8, { seed: 352 }); } chu(ten, 0, 268, 64); C.restore(); }
export function tram(i, x, y, z = 1, o = {}) {                                 // quầy số i trong bốn trạm
  const TEN4 = ['Giao diện', 'Kiểm số', 'Hàm tính', 'Kết quả'], w = 400, h = 270; C.save(); C.translate(x, y); C.scale(z * (o.k ?? 1), z * (o.k ?? 1)); if (o.k === 0) { C.restore(); return; }
  shape(C, rrect(-w / 2 + 14, -h / 2, w - 28, h, 10), { fill: o.loi ? PAL.pink : o.on ? PAL.mustardL : PAL.white, line: 5.5, seed: 360 + i });
  for (let j = 0; j < 6; j++) { const a = -w / 2 + j * w / 6, b = a + w / 6; shape(C, [[a + 8, -h / 2 - 62], [b + 8 - (j > 2 ? 8 : 0), -h / 2 - 62], [b, -h / 2 + 8], [(a + b) / 2, -h / 2 + 26], [a, -h / 2 + 8]], { fill: j % 2 ? PAL.white : o.loi ? PAL.coralD : PAL.tealD, line: 4, seed: 370 + j }); }
  soTron(i + 1, 0, -18, 44, o.loi ? PAL.coralD : PAL.tealDD); chu(TEN4[i], 0, 98, 64); C.restore();
}
export function thanhDai(x, y, w, h, col, k) { if (k > 0) shape(C, rrect(x, y, Math.max(24, w * k), h, 12), { fill: col, line: 5, seed: Math.round(y) }); }
export function vanTay(x, y, z = 1, k = 1, col = PAL.tealD) { if (k <= 0) return; C.save(); C.translate(x, y); C.scale(z, z); for (let i = 0; i < 5; i++) { const r = 18 + i * 21; ink(C, ellipse(0, 0, r, r * 1.28, 40, Math.PI * (.86 - i * .02), Math.PI * (2.14 + i * .03) + (i % 2 ? .25 : 0)), 10, { color: col, seed: 380 + i, upto: k, taper: true, breaks: .15 }); ink(C, [[r * (i % 2 ? .93 : -.93), 12 + i * 4], [r * (i % 2 ? .8 : -.8), 60 + i * 13]], 10, { color: col, seed: 390 + i, upto: k }); } C.restore(); }

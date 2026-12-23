import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, thanhDai, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
import { vn, ct, theCT, bieuDo, duong, ve, moc, gach, giay, giayVo, bua, long, luc, saoTroi, thuoc, nhanh } from '../vat-ly.js';
// Mọi chuyển động rơi tính từ phương trình thật; trong cảnh thả vật, 1 giây phim = 1 giây ngoài đời.
const G = 9.81, vien = (h, vt) => t => Math.min(h, vt * vt / G * Math.log(Math.cosh(G * t / vt)));   // rơi có sức cản, vt = vận tốc giới hạn
const DAT = 838, H = 3, MM = 600 / H, y = s => DAT - 600 + s * MM;                                      // thả từ 3 m
const roiGach = t => Math.min(H, .5 * G * t * t), roiGiay = vien(H, .95), roiVo = vien(H, 6.5);
const gian = (x1, x2) => { shape(C, rect(x1, 158, x2 - x1, 24), { fill: PAL.brownL, line: 5, seed: 500 }); for (const x of [x1 + 30, x2 - 30]) ink(C, [[x, 182], [x, 862]], 9, { color: PAL.brown, taper: false, seed: 501 }); };
const nguoiVt = (x, yy, z, o = {}) => {                                                              // phi hành gia
  C.save(); C.translate(x, yy); C.scale(z, z); shape(C, rrect(-92, -400, 60, 180, 20), { fill: PAL.chromeD, line: 5, seed: 510 });
  for (const s of [-1, 1]) { shape(C, rrect(s * 38 - 32, -170, 64, 160, 24), { fill: PAL.white, line: 5, seed: 511 }); shape(C, rrect(s * 40 - 40, -34, 84, 36, 14), { fill: PAL.chromeD, line: 5, seed: 512 }); }
  const u = o.tha ? .5 : 0; for (const s of [-1, 1]) { const tay = [[s * 66, -350], [s * 128, -330], [s * 190, -372 - u * 10]]; ink(C, tay, 62, { taper: false, seed: 513 }); ink(C, tay, 50, { taper: false, color: PAL.white, seed: 513 }); cham(s * 196, -374 - u * 10, 28, PAL.chromeD); }
  shape(C, rrect(-80, -390, 160, 240, 46), { fill: PAL.white, line: 5.5, seed: 514 }); shape(C, rrect(-44, -300, 88, 60, 10), { fill: PAL.chrome, line: 4, seed: 515 }); cham(-20, -270, 9, PAL.coral); cham(12, -270, 9, PAL.teal);
  shape(C, ellipse(0, -466, 92, 92, 40), { fill: PAL.white, line: 5.5, seed: 516 }); shape(C, spline([[-58, -500], [0, -520], [58, -500], [62, -446], [0, -424], [-62, -446]], true, 7), { fill: PAL.mustardD, line: 5, seed: 517 }); ink(C, [[-34, -492], [-14, -498]], 9, { color: PAL.white, seed: 518 }); C.restore();
};
const matTrang = () => { C.fillStyle = '#1E2230'; C.fillRect(-50, -50, 2100, 1300); saoTroi(90); shape(C, ellipse(1610, 210, 104, 104, 44), { fill: PAL.blueD, line: 5, seed: 520 }); shape(C, spline([[1560, 150], [1620, 140], [1650, 200], [1600, 240], [1550, 210]], true, 7), { fill: PAL.avocado, line: 0, seed: 521 }); shape(C, spline([[1640, 240], [1690, 230], [1680, 280], [1640, 290]], true, 7), { fill: PAL.avocado, line: 0, seed: 522 });
  shape(C, [[-60, 820], [500, 800], [1200, 826], [2000, 806], [2000, 1300], [-60, 1300]], { fill: PAL.chromeD, line: 6, seed: 523, grain: .5 }); for (const [a, b, r] of [[210, 900, 80], [1500, 890, 100], [900, 960, 60]]) shape(C, ellipse(a, b, r, r * .3, 30), { fill: '#6E7874', line: 4, seed: 524 }); };
export const VE = [
  [[1, () => {
    nen(PAL.tealL); cg({ x: 270, look: [1, 0], ...(T > m(0, .72) ? { armF: [-.35, -1.2], handF: 'open' } : chi(-.3)) }); gian(700, 1560); const t0 = m(0, .3), t = Math.max(0, T - t0), g = roiGach(t), p = roiGiay(t), dg = p >= H; P(t0 + Math.sqrt(2 * H / G), 'dau');
    gach(900, y(g) - 8, 1.15); giay(1300 + (dg ? 0 : Math.sin(t * 4.4) * 90 * clamp(t * 1.5)), y(p) + 4, 1.1, dg ? 0 : Math.cos(t * 4.4) * .28 * clamp(t * 1.5), dg ? 0 : 10); chu('Viên gạch', 900, 128, 56); chu('Tờ giấy', 1300, 128, 56);
    thuoc(1640, y(0), DAT + 20, '3 m'); nhanh('Đúng tốc độ thật', 246, 84, { px: 42, k: P(t0 + .2, '') }); if (T > m(0, .5)) nhanh('Chạm đất trước', 900, 690, { k: P(m(0, .5), '') }); if (T > m(0, .82)) chu('?', 520, 330, 220, { slab: true, mau: PAL.coralD, k: P(m(0, .82), 'chuong') });
  }], [1, () => {
    nen(PAL.tealL); cg({ x: 270, look: [1, 0], ...chi(-.3) }); gian(700, 1560); const v = P(m(0, .3), 'giay'), t0 = m(0, .62), t = Math.max(0, T - t0); P(t0 + Math.sqrt(2 * H / G), 'dau'); P(t0 + .88, 'giay');
    gach(900, y(roiGach(t)) - 8, 1.15); if (v > .5) giayVo(1300, y(roiVo(t)) - 14, 1.15, t * 3 * (roiVo(t) < H)); else giay(1300, y(0) + 4, 1.1); chu('Viên gạch', 900, 128, 56); chu(v > .5 ? 'Giấy vo tròn' : 'Tờ giấy', 1300, 128, 56); thuoc(1640, y(0), DAT + 20, '3 m');
    if (T > t0 + 1) { nhanh('Gần như cùng lúc', 1100, 620, { k: P(t0 + 1, 'chuong'), nen: sang(PAL.teal, .5), px: 60 }); }
  }], [1, () => {
    nen(PAL.blueL, { san: 0 }); const n = twos(T) * 3; the(960, 150, 1180, 130, 'Cùng một tờ giấy, cùng 5 gam', { k: P(m(0, 0)), px: 72 });
    for (const [x, w, k0, ten, so] of [[520, 7, .3, 'Để phẳng: cản mạnh', 1], [1400, 2, .5, 'Vo tròn: cản yếu', 0]]) { const k = K(m(0, k0), .5); for (let i = 0; i < w; i++) { const xx = x + (i - (w - 1) / 2) * 74, d = Math.sin(n + i) * 10; net([[xx, 800 + d], [xx, 800 - (so ? 250 : 210) + d]], k, { mau: PAL.blueD, w: 13 }); } if (so) giay(x, 480, 3, .04 * Math.sin(n)); else giayVo(x, 480, 2.4, .1 * Math.sin(n)); chu(ten, x, 330, 66); }
    chu('Mũi tên: lực cản của không khí', 960, 895, 48, { mau: PAL.inkSoft });
  }]],
  [[2, () => {
    matTrang(); const t0 = m(1, .02), t = Math.max(0, T - t0), h = 1.6, s = Math.min(h, .5 * 1.62 * t * t), Y = 500, yy = Y + s / h * 330; nguoiVt(760, 846, 1, { tha: t > 0 }); P(t0 + Math.sqrt(2 * h / 1.62), 'dau');
    bua(540 + 20, yy - 20, 1, t > 0 ? 0 : 0); long(958, yy - 20, .9); the(1450, 470, 660, 190, [['Apollo 15, năm 1971', 62], ['David Scott', 54, { mau: PAL.tealDD }]], { k: P(m(0, .08)) }); nhanh('Búa 1,32 kg', 300, 640, { k: P(m(0, .74)), px: 50 }); nhanh('Lông chim', 1180, 690, { k: P(m(0, .87), 'pop', 1), px: 50 });
    if (T > t0 + 1.55) dau(t0 + 1.55, 'Cùng một lúc', 1490, 760, PAL.tealD, -.05, 92);
  }]],
  [[2, () => {
    nen(PAL.mustardL); const b = T > m(1, 0); cg({ x: 230, look: [1, 0], ...(b ? {} : chi(-.55)) });
    if (!b) { theCT(1130, 200, 860, 190, 'g=9,81 (m/s^2)', 104, { k: P(m(0, .5)) }); [['Trái Đất', 9.81, PAL.tealD], ['Sao Hỏa', 3.71, PAL.coral], ['Mặt Trăng', 1.62, PAL.chromeD]].forEach(([s, g, c], i) => { const yy = 380 + i * 142, k = K(m(0, .66 + i * .08), .5, 'pop'); if (k > 0) chu(s, 830, yy + 58, 60, { canh: 'right' }); thanhDai(860, yy, 760, 84, c, k * g / 9.81); if (k > .9) chu(vn(g), 860 + 760 * g / 9.81 + 26, yy + 60, 58, { canh: 'left' }); }); }
    else { theCT(1130, 190, 860, 180, 'v=g.t', 116, { k: P(m(1, 0), '') }); [1, 2, 3].forEach((t, i) => { const yy = 390 + i * 150, k = P(m(1, .3 + i * .2), 'tich', i); if (k <= 0) return; the(1130, yy, 1280, 128, '', { k, seed: 530 + i }); if (k > .9) { chu(`Sau ${t} giây`, 540, yy + 22, 62, { canh: 'left' }); thanhDai(900, yy - 30, 420, 60, PAL.coral, t / 3); chu(vn(G * t) + ' m/s', 1735, yy + 22, 62, { canh: 'right' }); } }); }
  }], [1, () => {
    nen(PAL.blueL, { san: 0 }); const D = bieuDo(960, 740, 800, 520, { X: [0, 3], Y: [0, 45], vx: [0, 1, 2, 3], vy: [0, 15, 30, 45], ty: 'Quãng đường (m)', tx: 'Thời gian (s)', le: 160 }), k = K(m(0, .1), 2.4), f = t => .5 * G * t * t; ve(duong(f, 0, 3, D), k);
    [1, 2, 3].forEach((t, i) => { const q = P(m(0, .35 + i * .15), 'tich', i); moc(D, t, f(t), q); if (q > .9) chu(vn(f(t), 1), D.px(t) - 26, D.py(f(t)) - 26, 56, { canh: 'right' }); });
    theCT(400, 190, 620, 220, 's=\\frac{1}{2}.g.t^2', 100, { k: P(m(0, .05)) }); const tt = Math.min(3, k * 3); [0, 1, 2, 3].forEach(t => { if (tt >= t) cham(400, 360 + f(t) / 45 * 470, 26, t ? PAL.coralL : PAL.mustard); }); [1, 2, 3].forEach(t => { if (tt >= t) chu(`${t} s`, 455, 360 + f(t) / 45 * 470 + 20, 54, { canh: 'left' }); }); ink(C, [[400, 340], [400, 880]], 4, { color: PAL.inkSoft, taper: false, breaks: .4 });
  }]],
  [[1, () => {
    nen(PAL.tealL); const t0 = m(0, .12), t = Math.max(0, T - t0), h = 20, y0 = 200, s = Math.min(h, .5 * G * t * t), yy = y0 + s / h * 640; for (let i = 0; i < 6; i++) { shape(C, rect(150, 222 + i * 107, 400, 107), { fill: i % 2 ? PAL.kraft : PAL.kraftL, line: 5, seed: 540 + i }); for (const x of [190, 320, 450]) shape(C, rect(x, 246 + i * 107, 62, 56), { fill: PAL.blueD, line: 4, seed: 546 + i }); }
    shape(C, rect(130, 200, 520, 24), { fill: PAL.brownL, line: 5, seed: 552 }); gach(620, yy - (s < h ? 0 : 6), .9, s < h ? t * 2 : 0); P(t0 + 2.02, 'dau'); thuoc(720, 200, 858, '20 m');
    theCT(1400, 300, 900, 230, 't=\\sqrt{\\frac{2.h}{g}}=\\sqrt{\\frac{2\\times 20}{9,81}}=2,02 (s)', 82, { k: P(m(0, .42)) }); theCT(1400, 540, 900, 150, 'v=g.t=19,8 (m/s)', 82, { k: P(m(0, .62)) }); if (T > m(0, .8)) the(1400, 740, 620, 170, '71 km/h', { k: P(m(0, .8), 'chuong'), nen: PAL.coralD, mau: PAL.white, px: 116 });
  }], [1, () => {
    nen(PAL.avocadoL); const t0 = m(0, .3), t = T - t0, va = .4, cao = 268, yy = t < 0 ? -200 : t < va ? lerp(-60, cao, (t / va) ** 2) : cao - 420 * (t - va) + 980 * (t - va) ** 2, xx = t < va ? 700 : 700 - (t - va) * 300; cg({ x: 220, look: [.8, 0], face: 'vui' }); ks({ x: 690, s: 1.2, face: T > m(0, .45) ? 'vui' : 'thuong', armF: [-.4, -1.35], handF: 'open' }); if (t > 0 && yy < 880) shape(C, [[-22, -12], [0, -22], [22, -8], [16, 16], [-14, 18]].map(([a, b]) => [xx + a, yy + b]), { fill: PAL.chromeD, line: 5, seed: 553 }); P(t0 + va, 'dau');
    if (t > va && t < va + .5) sparkle(C, 700, cao + 20, 70 * (1 - (t - va) * 1.4), PAL.white); the(1400, 330, 860, 200, 'Đội mũ bảo hộ', { k: P(m(0, .42), 'chuong'), nen: PAL.mustard, px: 104, rot: -.02 }); the(1400, 590, 860, 200, 'Tránh vùng vật rơi', { k: P(m(0, .7), 'chuong', 1), nen: PAL.coralD, mau: PAL.white, px: 92, rot: .015 });
  }]],
];

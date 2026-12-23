import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const B = [['1 thanh', '254,5', 0], ['2 thanh', '508,9', 0], ['3 thanh', '763,4', 1]];
export const VE = [
  [[4, () => {
    nen(PAL.blueL, { san: 0 }); const t = [m(1, .38), m(2, 0), m(3, 0)];
    shape(C, rect(130, 200, 520, 640), { fill: PAL.chrome, line: 7, seed: 110, grain: .6 }); ink(C, rrect(176, 246, 428, 548, 40), 12, { closed: true, color: PAL.tealD, seed: 111 }); chu('Mặt cắt dầm', 390, 150, 70, { slab: true }); [220, 560].forEach(x => cham(x, 290, 24, PAL.chromeD));
    t.forEach((q, i) => { if (T < q) return; const k = eo(seg(T, q, q + .35)); P(q + .28, 'dau'); cham(232 + i * 158, lerp(120, 738, k), 46, PAL.coralD); });
    the(1280, 170, 1100, 160, 'Cần 750 mm², mỗi thanh Ø18', { k: P(m(0, .15)), nen: PAL.mustard, px: 74 });
    const n = t.filter(q => T > q).length, dt = [0, 254.5, 508.9, 763.4], v = n ? lerp(dt[n - 1], dt[n], eo(seg(T, t[n - 1] + .2, t[n - 1] + .8))) : 0; shape(C, rrect(760, 300, 1040, 90, 20), { fill: PAL.white, line: 5, seed: 112 }); if (v > 0) thanhDai(760, 300, 1040, 90, n === 3 ? PAL.tealD : PAL.coralL, v / 850); const xm = 760 + 1040 * 750 / 850; ink(C, [[xm, 280], [xm, 412]], 12, { color: PAL.ink, seed: 113, taper: false }); chu('750', xm, 464, 56);
    B.forEach(([a, b, ok], i) => { const k = P(t[i] + .55, ok ? 'chuong' : 'pop', i), y = 556 + i * 132; if (k <= 0) return; the(1280, y, 1040, 114, '', { k, nen: ok ? sang(PAL.teal, .6) : PAL.white, seed: 114 + i }); if (k > .9) { chu(a, 800, y + 23, 66, { canh: 'left' }); chu(b, 1330, y + 23, 66, { canh: 'right' }); chu(ok ? 'đủ, dừng' : 'còn thiếu', 1760, y + 23, 66, { canh: 'right', mau: ok ? PAL.tealDD : PAL.coralD }); } });
  }]],
  [[1, () => {
    nen(PAL.tealL); const a = P(m(0, .55)), b = P(m(0, .78), 'pop', 2); the(560, 330, 700, 200, 'Thêm một thanh', { k: a, nen: PAL.mustard, px: 84 }); net([[930, 330], [1050, 330]], K(m(0, .7), .3)); the(1430, 330, 700, 200, 'Đủ 750 chưa?', { k: b, px: 84 });
    if (a > .5) chu('1. Việc lặp lại', 560, 180, 74, { slab: true, mau: PAL.tealDD }); if (b > .5) { chu('2. Điều kiện dừng', 1430, 180, 74, { slab: true, mau: PAL.coralD }); net(cong([1300, 450], [1230, 560], [960, 600], [700, 560], [600, 450]), K(m(0, .85), .6, 'but'), { mau: PAL.coralD }); chu('chưa đủ thì làm lại', 950, 700, 70, { mau: PAL.coralD, a: seg(T, m(0, .95), m(0, 1)) }); }
    if (a <= 0) cg({ x: 960, face: 'vui', armF: [-.5, -1.2], handF: 'point' });
  }], [1, () => {
    nen(PAL.pink); const g = Math.min(6, .6 + (T - S.t0) * 1.1) * (T - S.t0); C.save(); C.translate(960, 400); C.rotate(g); for (const d of [0, Math.PI]) { C.save(); C.rotate(d); net(ellipse(0, 0, 330, 330, 40, .25, 2.75), 1, { mau: PAL.coralD, w: 26 }); C.restore(); } C.restore();
    rb({ x: 960, y: 760, s: 1.05, dir: 1, face: 'lo', tilt: .12 * Math.sin(twos(T) * 7), den: Math.floor(T * 6) % 2 ? PAL.mustard : PAL.coral, armF: [-.5, -1.3], armB: [Math.PI + .5, Math.PI + 1.3] }); for (let i = 0; i < 8; i++) { const k = P(m(0, .2 + i * .09), 'tich', i % 5); if (k > 0) cham([170, 330, 230, 420, 1500, 1690, 1580, 1760][i], [240, 390, 590, 760, 230, 400, 610, 770][i], 50 * k, PAL.coralD); } dau(m(0, .82), 'Không dừng', 960, 800, PAL.coralD, -.05, 96);
  }]],
];

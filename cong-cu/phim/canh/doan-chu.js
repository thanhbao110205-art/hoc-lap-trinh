import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const UNG = [['thép', 900, PAL.tealD], ['sợi', 190, PAL.chromeD], ['liệu', 90, PAL.chromeD]];
export const VE = [
  [[1, () => {
    nen(PAL.tealL); const S1 = [PAL.coralD, PAL.mustard, PAL.blueD, PAL.plum, PAL.avocado, PAL.tealD];
    for (let r = 0; r < 3; r++) { ink(C, [[60, 330 + r * 230], [820, 330 + r * 230]], 16, { color: PAL.brown, seed: 120 + r, taper: false }); for (let i = 0; i < 13; i++) { const h = 130 + ((i * 37 + r * 53) % 50); shape(C, rect(80 + i * 56, 322 + r * 230 - h, 48, h), { fill: S1[(i * 5 + r * 2) % 6], line: 4.5, seed: 130 + i + r * 13 }); } }
    chu('văn bản đã học', 440, 100, 66, { k: P(m(0, .75)) }); rb({ x: 1480, y: 905, s: 1.25, dir: 1, face: 'thuong', look: [-1 + (T % 1.6) * .8, .1], talk: 0, armF: [.7, .2], armB: [Math.PI - .7, Math.PI - .2], den: Math.floor(T * 3) % 2 ? PAL.mustard : PAL.coral });
    bong(m(0, .36), ['Chữ tiếp theo là…'], 1330, 130, { px: 80, tail: [90, 130] });
  }], [1, () => {
    nen(PAL.mustardL); const c = m(0, .82), x = T > c; the(960, 160, 1400, 190, '', { nen: PAL.white, seed: 121 }); chu('Sàn bê tông cốt', 310, 194, 104, { canh: 'left', slab: true }); if (x) { chu('thép', 1290, 194, 104, { canh: 'left', slab: true, mau: PAL.tealD, k: 1 }); P(c, 'chuong'); } else if (Math.floor(T * 3) % 2) ink(C, [[1290, 206], [1520, 206]], 12, { color: PAL.coralD, taper: false, seed: 122 });
    UNG.forEach(([s, w, mau], i) => { const y = 340 + i * 160, k = K(m(0, .36 + i * .08), .5, 'pop'); if (k <= 0) return; chu(s, 370, y + 78, 88, { canh: 'right' }); thanhDai(410, y, w, 112, mau, k); }); if (x) xong(c + .1, 1400, 396, 56);
    if (T > m(0, .5)) chu('khả năng (minh họa)', 1090, 740, 60, { mau: PAL.inkSoft }); rb({ x: 1690, y: 900, s: .82, face: x ? 'vui' : 'thuong', look: [.9, -.6] });
  }]],
  [[2, () => {
    const b = m(1, .3); nen(T > m(1) ? PAL.avocadoL : PAL.pink); rb({ x: 1700, s: .88, face: T > m(0, .85) ? 'lo' : 'vui', look: [.8, -.2], ...(T < m(1) ? { armF: [-.1, -.2] } : {}) }); the(830, 220, 1220, 190, [['3Ø18 có As = 736 mm²', 90]], { k: P(m(0, .4)), nen: PAL.white }); chu('nghe rất hợp lý', 830, 390, 72, { a: T < m(1) ? seg(T, m(0, .62), m(0, .68)) : 0 }); hong(m(0, .86), 1430, 140, 62);
    if (T > m(1)) { the(930, 500, 1020, 170, [['Tính lại: 763,4 mm²', 86]], { k: P(b), nen: sang(PAL.teal, .6) }); xong(b + .5, 1440, 420, 56); the(740, 760, 600, 140, 'Tính bằng code', { k: P(m(1, .55)), nen: PAL.mustard, px: 74 }); the(1265, 760, 420, 140, 'So giải tay', { k: P(m(1, .85), 'pop', 2), nen: PAL.mustard, px: 74 }); ks({ x: 190, s: .85, face: 'vui', look: [1, 0], armF: [-.4, -1.3] }); }
    else dau(m(0, .9), 'Sai', 330, 660, PAL.coralD, -.12, 170);
  }]],
];

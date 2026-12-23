import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const vao = (i, s, y, k) => the(270, y, 340, 150, [[s, 86, { slab: true }]], { k, seed: 260 + i }), ra = (i, s, y, k) => the(1650, y, 340, 150, [[s, 86, { slab: true }]], { k, nen: PAL.mustard, seed: 264 + i });
const Y = i => 245 + i * 205;
export const VE = [
  [[2, () => {
    nen(PAL.tealL, { san: 0 }); chu('map: đổi từng món', 960, 115, 90, { slab: true, k: P(m(1, 0)) }); [10, 20, 30].forEach((n, i) => { vao(i, n + ' m²', Y(i), P(m(0, .12 + i * .1), 'pop', i)); const q = m(1, .5 + i * .1); net([[460, Y(i)], [620, Y(i)]], K(q - .5, .3)); net([[1300, Y(i)], [1455, Y(i)]], K(q, .3)); ra(i, n * 2 + ' kg', Y(i), P(q + .25, 'tich', i * 2)); });
    if (T > m(1, -.1)) may(960, 450, 640, 580, 'map', '× 2 kg/m²', { chay: T > m(1, .2) && T < m(1, .8), px: 110, px2: 80, ong: false }); else chu('? kg', 1300, 520, 200, { slab: true, mau: PAL.coralD, k: P(m(0, .6)) }); the(960, 825, 620, 120, 'Vào 3, ra 3', { k: P(m(1, .82), 'chuong'), px: 76, nen: PAL.white });
  }]],
  [[1, () => {
    nen(PAL.pink, { san: 0 }); chu('filter: cái sàng', 960, 115, 90, { slab: true }); [20, 40, 60].forEach((n, i) => { vao(i, n + ' kg', Y(i), P(S.t0 + .3 + i * .1, 'pop', i)); const q = m(0, .5 + i * .1); net([[460, Y(i)], [620, Y(i)]], K(q - .5, .3)); if (n > 30) { net([[1300, Y(i)], [1455, Y(i)]], K(q, .3)); ra(i, n + ' kg', Y(i), P(q + .25, 'tich', i * 2)); } else hong(q, 1390, Y(i), 58); });
    may(960, 450, 640, 580, 'filter', 'giữ > 30 kg', { chay: T > m(0, .3) && T < m(0, .75), px: 104, px2: 76, ong: false }); the(960, 825, 620, 120, 'Vào 3, ra 2', { k: P(m(0, .86), 'chuong'), px: 76, nen: PAL.white });
  }]],
  [[1, () => {
    nen(PAL.mustardL, { san: 0 }); chu('reduce: gom thành một', 960, 115, 90, { slab: true }); [40, 60].forEach((n, i) => { const y = 320 + i * 260; vao(i, n + ' kg', y, P(S.t0 + .3 + i * .1, 'pop', i)); net([[460, y], [620, y]], K(m(0, .25), .3)); }); const q = m(0, .72); net([[1300, 450], [1420, 450]], K(q, .3)); the(1660, 450, 420, 220, [['100 kg', 118, { slab: true }]], { k: P(q + .25, 'chuong'), nen: PAL.tealD, mau: PAL.white });
    may(960, 450, 640, 520, 'reduce', '40 + 60', { chay: T > m(0, .2) && T < q, px: 104, px2: 84, ong: false }); the(960, 825, 620, 120, 'Vào 2, ra 1', { k: P(m(0, .9)), px: 76, nen: PAL.white });
  }], [1, () => {
    nen(PAL.blueL); [['map', 'đổi'], ['filter', 'sàng'], ['reduce', 'gom']].forEach(([a, b], i) => { const x = 330 + i * 500; if (P(m(0, .02 + i * .1), 'pop', i) > 0) may(x, 260, 380, 330, a, b, { px: 80, px2: 62, ong: false, chay: true, nen: [PAL.teal, PAL.coralL, PAL.mustardL][i] }); if (i < 2) net([[x + 195, 260], [x + 300, 260]], K(m(0, .15 + i * .1), .3)); }); net([[1525, 260], [1620, 260]], K(m(0, .4), .3)); the(1760, 260, 260, 190, [['100', 96, { slab: true }], ['kg', 60]], { k: P(m(0, .48)), nen: PAL.tealD, mau: PAL.white });
    cg({ x: 420, s: .8, y: 905, face: 'vui', look: [.7, -.2], ...chi(-.1) }); rb({ x: 1500, s: .76, y: 905, ...(T > m(0, .6) ? mung() : { face: 'vui' }) }); the(975, 720, 560, 230, [['Xong bảng', 78], ['thống kê', 78]], { k: P(m(0, .7), 'chuong'), nen: PAL.white });
  }]],
];

import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const Y = 640, YN = 300;
const chinh = (k = 1) => { ink(C, [[110, Y], [1810, Y]], 20, { color: PAL.tealD, upto: k, taper: false, wob: .08, seed: 50 }); [230, 460].forEach(x => cham(x, Y, 32, PAL.teal, k > .3 ? 1 : 0)); if (k > .5) chu('Bản chính', 110, 770, 78, { canh: 'left', slab: true, mau: PAL.tealDD }); };
const NH = cong([460, Y], [600, 590], [680, 380], [840, YN], [960, YN]).concat([[1480, YN]]);
const nhanh = (k, n, kc = 1) => { ink(C, NH, 20, { color: PAL.coralD, upto: k, taper: false, wob: .08, seed: 51 }); [900, 1130, 1360].slice(0, n).forEach((x, i) => cham(x, YN, 32, PAL.coralL, kc)); };
export const VE = [
  [[2, () => {
    nen(PAL.tealL, { san: 0 }); chinh(K(S.t0 + .3, .9, 'but')); the(1330, 780, 960, 132, 'Không ai sửa thẳng vào đây', { k: P(m(0, .6), 'dau'), nen: PAL.coralD, mau: PAL.white, px: 63 });
    const a = m(1, .08); if (T > a) { nhanh(K(a, 1.1, 'but'), 0); chu('Nhánh: bản sao để thử', 1130, 200, 78, { slab: true, mau: PAL.coralD, k: P(m(1, .35)) }); [900, 1130, 1360].forEach((x, i) => cham(x, YN, 32, PAL.coralL, P(m(1, .66 + i * .1), 'tich', i))); rb({ x: 1690, y: 500, s: .62, look: [.8, 0], face: 'vui', armF: [-.1, -.1 + .15 * Math.sin(twos(T) * 8)] }); }
  }]],
  [[1, () => {
    nen(PAL.pink, { san: 0 }); chinh(); const h = m(0, .12), b = m(0, .72), k = eio(seg(T, b, b + .9)); if (T > b) P(b, 'giay');
    C.save(); C.globalAlpha *= 1 - k; C.translate(0, k * 260); C.rotate(k * .05); nhanh(1, 3); hong(h, 1500, YN, 70); chu('Hỏng', 1500, 200, 88, { slab: true, mau: PAL.coralD, k: P(h) }); C.restore();
    if (k > .7) chu('Bỏ nhánh', 1130, 330, 110, { slab: true, mau: PAL.coralD, k: P(b + .8) }); rb({ x: 1730, y: 560, s: .6, face: T > b + .5 ? 'thuong' : 'buon', look: [.8, .2] });
  }], [1, () => {
    nen(PAL.avocadoL, { san: 0 }); chinh(); xong(m(0, .25), 1700, Y, 74); the(1330, 790, 700, 134, 'Vẫn chạy như cũ', { k: P(m(0, .35)), nen: PAL.white, px: 76 }); [500, 900, 1300].forEach((x, i) => ks({ x, y: Y - 14, s: .78, dir: i === 2 ? -1 : 1, ...(T > m(0, .5) ? mung(i) : { face: 'vui' }) }));
  }]],
  [[2, () => {
    nen(PAL.blueL, { san: 0 }); chinh(); nhanh(1, 3); const g = m(0, .5); ink(C, cong([1360, YN], [1500, YN + 10], [1560, Y - 60], [1650, Y]), 20, { color: PAL.coralD, upto: K(g, .9, 'but'), taper: false, wob: .08, seed: 52 }); rb({ x: 1770, y: 330, s: .5, face: 'vui', look: [.6, .5] });
    xong(g + .9, 1650, Y, 72); chu('Đã gộp', 1690, 790, 80, { slab: true, mau: PAL.tealDD, k: P(g + 1) });
    const n = m(1, .15), an = T > n + .25 && T < n + .5 ? .93 : 1; the(1240, 800, 440, 160, 'Gộp', { k: P(n - .25) * an, nen: PAL.coralD, mau: PAL.white, px: 100 }); if (T > n + .3) P(n + .3, 'khoa');
    ks({ x: 860, y: 905, s: .82, face: 'vui', look: [.8, 0], ...(T > n - .2 ? { armF: [-.05, -.05 + (an < 1 ? .15 : 0)], handF: 'point' } : {}) }); dau(m(1, .72), 'Nghiệm thu', 1235, 480, PAL.tealD, -.06, 82);
  }]],
];

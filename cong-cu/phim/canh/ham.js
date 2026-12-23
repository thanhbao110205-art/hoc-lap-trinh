import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const BA = [['16', '201,06'], ['18', '254,47'], ['20', '314,16']];
export const VE = [
  [[3, () => {
    nen(PAL.mustardL); const v = m(1, .06), k = eio(seg(T, v, v + 1)), chay = T > v + .9 && T < m(2, .1), r = m(2, .1), kr = eo(seg(T, r, r + .6));
    if (kr > 0) { the(lerp(1200, 1610, kr), 470, 460, 170, [['201,06 mm²', 80, { slab: true }]], { nen: PAL.white, k: Math.min(1, .4 + kr) }); P(r, 'chuong'); }
    if (k < .98 && T > m(0, .55)) the(lerp(250, 560, k), 470, 250, 160, [['16', 100, { slab: true }]], { k: P(m(0, .6)), nen: PAL.white }); if (T > v) P(v, 'giay');
    may(960, 450, 640, 460, 'Diện tích', T > m(1, .42) ? 'π × d² ÷ 4' : '', { chay, px: 86, px2: 76 }); if (chay) P(v + .95, 'but');
    if (T < m(1)) { chu('số vào', 250, 340, 66, { k: P(m(0, .6), '') }); chu('kết quả ra', 1610, 480, 66, { k: P(m(0, .82)) }); } else if (kr > .5) chu('kết quả', 1610, 350, 66); else chu('đường kính', 250, 340, 66, { a: 1 - k });
    chu(T < m(1) ? 'Hàm = cái máy có tên' : 'Bỏ vào một số, lấy ra một số', 960, 142, 92, { slab: true });
  }]],
  [[1, () => {
    nen(PAL.blueL, { san: 0 }); chu('Viết một lần, dùng mãi', 960, 128, 98, { slab: true, k: P(m(0, .3)) });
    BA.forEach(([a, b], i) => { const y = 300 + i * 220, t = m(0, .55 + i * .14); the(270, y, 330, 160, [['Ø' + a, 92, { slab: true }]], { k: P(t - .25, 'pop', i), seed: 100 + i }); net([[460, y], [600, y]], K(t, .25)); net([[1300, y], [1440, y]], K(t + .3, .25)); the(1640, y, 380, 160, [[b, 88, { slab: true }]], { k: P(t + .5, 'tich', i * 2), nen: PAL.mustard, seed: 104 + i }); });
    may(950, 520, 620, 640, 'Diện tích', 'π × d² ÷ 4', { chay: T > m(0, .5), px: 86, px2: 76, ong: false });
  }], [1, () => {
    const s = m(0, .62), ok = T > s; nen(ok ? PAL.avocadoL : PAL.pink); may(1000, 440, 700, 480, 'Diện tích', ok ? 'π × d² ÷ 4' : 'π × d² ÷ 2', { px: 92, px2: 84, nen: ok ? PAL.teal : PAL.coralL }); if (ok) xong(s, 1330, 230, 70); else hong(m(0, .1), 1330, 230, 70);
    ks({ x: 330, face: ok ? 'vui' : 'lo', look: [1, 0], ...(ok ? mung() : { armF: [-.1, -.35 + (T > m(0, .4) ? .2 * Math.sin(twos(T) * 10) : 0)], handF: 'point' }) }); the(1560, 800, 640, 210, [['Sửa một chỗ,', 68], ['mọi nơi đều đúng', 68]], { k: P(s + .3), nen: PAL.mustard });
  }]],
];

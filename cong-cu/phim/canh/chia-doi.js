import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const X = i => 150 + (i - 1) * 108;
export const VE = [
  [[4, () => {
    nen(PAL.blueL, { san: 0 }); const t8 = m(1, .22), b8 = m(1, .72), t12 = m(2, .42), b12 = m(2, .85), t10 = m(3, .05), t11 = m(3, .32); const mo = { 8: t8, 12: t12, 10: t10, 11: t11 };
    chu('Tìm phương án số 11', 960, 150, 104, { slab: true, k: P(m(0, .5)) });
    for (let i = 1; i <= 16; i++) { const boT = i <= 8 ? b8 : i >= 12 ? b12 : i < 11 ? t10 + .5 : 1e9, k = eio(seg(T, boT + (i % 8) * .03, boT + .6 + (i % 8) * .03)), on = mo[i] && T > mo[i], kk = P(m(0, .02) + i * .05, i % 3 ? '' : 'tich', i % 5); if (kk <= 0) continue; C.save(); C.globalAlpha *= 1 - k * .82; C.translate(X(i), 430 + k * 70); C.rotate(k * (i % 2 ? .08 : -.08)); the(0, 0, 98, 170, [[String(i), 66, { slab: true }]], { k: kk, nen: i === 11 && on ? PAL.tealD : on ? PAL.mustard : PAL.white, mau: i === 11 && on ? PAL.white : PAL.ink, seed: 140 + i, r: 14 }); C.restore(); }
    if (T > b8) P(b8, 'giay'); if (T > b12) P(b12, 'giay'); [[t8, 8], [t12, 12], [t10, 10], [t11, 11]].forEach(([q, i], j, A) => { const het = A[j + 1] ? A[j + 1][0] : 1e9, k = P(q, 'pop', j); if (k > 0 && T < het) net([[X(i), 690], [X(i), 545]], 1, { mau: PAL.coralD, w: 18 }); });
    chu('nhẹ', X(1), 320, 62, { a: T < b8 ? 1 : 0 }); chu('nặng', X(16), 320, 62, { a: T < b12 ? 1 : 0 });
    const n = [t8, t12, t10, t11].filter(q => T > q).length; if (n) the(960, 800, 640, 160, [['Đã mở ' + n + ' ô', 96, { slab: true }]], { nen: n === 4 ? PAL.tealD : PAL.white, mau: n === 4 ? PAL.white : PAL.ink, seed: 160 }); if (T > b8 && n < 4) chu('mỗi lần bỏ một nửa', 960, 262, 66); if (n === 4) xong(t11 + .2, X(11), 290, 60);
  }]],
  [[2, () => {
    nen(PAL.mustardL); const a = m(0, .42), b = m(1, 0); chu('Dò từng cái', 120, 190, 84, { canh: 'left', slab: true }); thanhDai(120, 236, 1290, 120, PAL.coralD, eio(seg(T, a, m(0, .95)))); if (T > a) P(a, 'giay'); chu('1000 lần', 760, 322, 88, { mau: PAL.white, slab: true, k: P(m(0, .85), 'dau') });
    if (T > b) { chu('Chia đôi', 120, 510, 84, { canh: 'left', slab: true }); thanhDai(120, 556, 26, 120, PAL.tealD, K(m(1, .2), .2, 'pop')); chu('khoảng 10 lần', 190, 642, 88, { canh: 'left', slab: true, mau: PAL.tealDD, k: T > m(1, .3) ? 1 : 0 }); if (T > m(1, .5)) xong(m(1, .5), 960, 612, 60); }
    cg({ x: 1650, dir: -1, face: 'vui', look: [.7, 0], ...(T > m(1, .5) ? { armF: [-.4, -1.2] } : chi(-.3)) });
  }]],
];

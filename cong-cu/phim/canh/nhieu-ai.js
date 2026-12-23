import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const viec = (i, x, y, k, nenM, w = 300) => the(x, y, w, 132, 'Việc ' + (i + 1), { k, nen: nenM, px: 68, seed: 90 + i });
export const VE = [
  [[2, () => {
    nen(PAL.blueL, { san: 0 }); const b = m(1, 0), n = eo(seg(T, m(0, .1), m(0, .9))) * 4;
    rb({ x: 190, y: 385, s: .62, dir: 1, look: [.8, 0], armF: [.3, -.1 + .2 * Math.sin(twos(T) * 9)] }); for (let i = 0; i < 4; i++) viec(i, 520 + i * 325, 270, P(m(0, .22 + i * .15), 'pop', i), PAL.white); chu('4 quãng', 1840, 130, 84, { slab: true, canh: 'right', mau: PAL.coralD, a: seg(T, m(0, .85), m(0, .95)) }); 
    if (T > b) { ink(C, [[80, 440], [1840, 436]], 5, { seed: 91, breaks: .2 }); P(b, 'giay'); [0, 1].forEach(r => { const y = 580 + r * 215; rb({ x: 190, y: y + 85, s: .39, dir: 1, look: [.8, 0], face: 'vui', armF: [.3, -.1 + .2 * Math.sin(twos(T) * 9 + r)] }); [0, 1].forEach(j => viec(r + j * 2, 520 + j * 325, y, P(m(1, .12 + j * .2), 'pop', j), PAL.mustard)); }); chu('2 quãng', 1050, 715, 92, { slab: true, canh: 'left', mau: PAL.tealDD, k: P(m(1, .48), 'chuong') }); }
    ks({ x: 1730, y: 905, s: .78, dir: -1, look: [.6, 0], face: 'vui', armF: [-.3, -.6] });
  }]],
  [[2, () => {
    nen(PAL.pink); const x = m(1, .55), h = T > x, k = K(m(0, .45), .5, 'giay'), rung = h ? Math.sin(T * 60) * 6 * Math.exp(-(T - x) * 3) : 0;
    rb({ x: 370, dir: 1, face: h ? 'buon' : 'thuong', look: [1, .1], armF: [.15, -.25] }); rb({ x: 1550, face: h ? 'buon' : 'thuong', look: [1, .1], armF: [.15, -.25], den: PAL.mustard });
    tepTin(960 + rung, 430, 2.1 * k, h ? PAL.pinkD : PAL.mustard); chu('Cùng một tệp', 960, 780, 78, { slab: true, k: P(m(0, .6)) }); if (k > .9) { net([[640, 450], [735, 450]], K(m(0, .7), .3)); net([[1280, 450], [1185, 450]], K(m(0, .7), .3)); }
    bong(m(1, .1), ['Giữ bản này!'], 410, 130, { px: 64, tail: [-20, 110] }); bong(m(1, .28), ['Không, bản này!'], 1500, 130, { px: 64, tail: [20, 110], p: 2 }); if (h) dau(x, 'Xung đột', 960, 430, PAL.coralD, -.12, 130);
  }]],
  [[2, () => {
    nen(PAL.kraftL, { mau: PAL.kraft }); const hai = (y, a, b, i, c) => { the(560, y, 660, 190, a, { k: P(m(i, i ? .42 : .38), 'pop'), nen: c, px: 76 }); net([[910, y], [1050, y]], K(m(i, i ? .6 : .55), .35, 'giay')); the(1400, y, 660, 190, b, { k: P(m(i, i ? .7 : .72), 'pop', 2), nen: PAL.white, px: 76 }); soTron(1, 230, y - 95, 44, PAL.tealDD); if (T > m(i, .72)) soTron(2, 1070, y - 95, 44, PAL.tealDD); };
    chu('Việc trước, việc sau', 960, 130, 96, { slab: true }); if (T > m(0, .3)) hai(330, 'Đổ cột', 'Ván khuôn dầm', 0, PAL.mustard); if (T > m(1, .3)) hai(650, 'Viết hàm tính', 'Làm bảng kết quả', 1, PAL.blueL);
  }]],
  [[2, () => {
    nen(PAL.tealL); ['Chia việc', 'Xếp thứ tự', 'Gộp lại'].forEach((s, i) => { const k = P(m(0, .45 + i * .19), 'tich', i * 2); the(370 + i * 590, 190, 540, 190, s, { k, nen: [PAL.mustard, PAL.white, PAL.coralL][i], px: 86, seed: 95 + i }); if (k > .9) soTron(i + 1, 370 + i * 590, 92, 46, PAL.tealDD); });
    ks({ x: 960, s: .94, face: 'vui', ...(T > m(1) ? mung() : { armF: [-.35, -.9], armB: [Math.PI + .35, Math.PI + .9] }) }); [[430, 1], [1490, -1], [680, 1], [1240, -1]].forEach(([x, d], i) => { const k = i < 2 ? 1 : P(m(1, .1 + i * .06)); if (k > 0) rb({ x, dir: d, s: (i < 2 ? .92 : .72) * k, y: i < 2 ? 900 : 880, face: 'vui', look: [.8, -.2], ...(T > m(1, .5) ? mung(i) : {}) }); });
  }]],
];

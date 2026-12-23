import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const M = [['Thứ hai', 'thêm ô nhập', PAL.blueL], ['Thứ ba', 'thêm bảng', PAL.avocadoL], ['Thứ tư', 'đổi công thức', PAL.mustardL]], X = i => 380 + i * 580;
const anh = (i, k, loi) => { if (k <= 0) return; const [a, b, f] = M[i]; C.save(); C.translate(X(i), 370); C.scale(k, k); C.rotate([-.03, .02, -.015][i]); shape(C, rrect(-225, -250, 450, 500, 10), { fill: PAL.white, line: 5.5, seed: 210 + i, off: [8, 8] }); shape(C, rect(-190, -215, 380, 270), { fill: loi ? PAL.pink : f, line: 4.5, seed: 214 + i });
  [0, 1, 2].slice(0, i + 1).forEach(j => shape(C, rrect(-150, -185 + j * 76, 300 - j * 50, 54, 10), { fill: [PAL.white, PAL.teal, PAL.coral][j], line: 4, seed: 218 + j })); chu(a, 0, 134, 78, { slab: true }); chu(b, 0, 206, 55); C.restore(); };
const truc = k => { ink(C, [[90, 760], [1830, 757]], 18, { color: PAL.tealD, upto: k, taper: false, wob: .08, seed: 220 }); };
export const VE = [
  [[2, () => {
    nen(PAL.tealL, { san: 0 }); truc(K(S.t0 + .3, .9, 'but')); [m(0, .1), m(0, .45), m(1, .02)].forEach((q, i) => { anh(i, P(q, 'khoa'), i === 2 && T > m(1, .85)); cham(X(i), 760, 40, i === 2 && T > m(1, .85) ? PAL.coralD : PAL.mustard, P(q + .1, '')); const l = 1 - seg(T, q, q + .35); if (T > q && l > 0) { C.save(); C.globalAlpha *= l * .7; C.fillStyle = '#fff'; C.fillRect(0, 0, 1920, 1080); C.restore(); } });
    chu('mỗi mốc: một ảnh chụp cả dự án', 960, 890, 70, { a: T < m(1) ? seg(T, m(0, .55), m(0, .6)) : 0 }); hong(m(1, .86), 1740, 150, 72); if (T > m(1, .86)) chu('hỏng', X(2), 890, 84, { slab: true, mau: PAL.coralD });
  }]],
  [[1, () => {
    nen(PAL.avocadoL, { san: 0 }); truc(1); [0, 1, 2].forEach(i => { C.save(); if (i === 2 && T > m(0, .3)) C.globalAlpha *= .45; anh(i, 1, i === 2); C.restore(); cham(X(i), 760, 40, i === 2 ? PAL.coralD : PAL.mustard); }); if (T < m(0, .3)) hong(S.t0, 1740, 150, 72);
    net(cong([X(2), 815], [X(2) - 120, 900], [X(1) + 160, 910], [X(1) + 10, 825]), K(m(0, .3), .7, 'giay'), { mau: PAL.tealDD, w: 16 }); xong(m(0, .55), X(1) + 200, 140, 76); chu('chạy như cũ', 470, 900, 80, { slab: true, mau: PAL.tealDD, k: P(m(0, .7)) });
  }], [1, () => {
    nen(PAL.mustardL); const h = m(0, .5); to(1080, 420, 1300, 640, 'So hai mốc', PAL.tealD, K(S.t0 + .15, .4, 'giay')); 
    [['Thứ ba', 'M = q × L² ÷ 8', sang(PAL.teal, .6), .15], ['Thứ tư', 'M = q × L² ÷ 10', PAL.pink, .28]].forEach(([a, b, f, q], i) => { const y = 350 + i * 170, k = P(m(0, q), 'pop', i); if (k > 0) { the(1080, y, 1180, 140, '', { k, nen: f, seed: 230 + i }); if (k > .9) { chu(a, 530, y + 26, 72, { canh: 'left' }); chu(b, 1630, y + 26, 78, { canh: 'right' }); } } });
    if (T > h) { P(h, 'but'); ink(C, ellipse(1585, 520, 110, 72, 44, -1.4, 5.1), 12, { color: PAL.coralD, upto: K(h, .5), seed: 233, taper: false }); } chu('dòng gây lỗi', 1300, 690, 76, { mau: PAL.coralD, slab: true, k: P(m(0, .62), '') }); the(1080, 815, 900, 124, 'Ai sửa, ngày nào: có ghi', { k: P(m(0, .82), 'chuong'), nen: PAL.white, px: 68 }); cg({ x: 230, s: 1.1, look: [1, 0], face: 'vui', ...chi(-.3) });
  }]],
];

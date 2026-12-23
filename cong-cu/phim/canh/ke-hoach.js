import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const V3 = ['Viết hàm thống kê', 'Đổi màu giao diện', 'Chạy bộ kiểm'];
const HOI = ['Có việc nào mình không nhờ?', 'Có đụng vào tệp lạ?', 'Có bước kiểm lại?'];
export const VE = [
  [[2, () => {
    nen(PAL.blueL); const g = m(1, .42), d = m(1, .9);
    rb({ x: 260, dir: 1, look: [.8, 0], face: T > g && T < d ? 'lo' : T > d ? 'vui' : 'thuong', armF: [.1, -.15] });
    to(985, 450, 900, 760, 'Kế hoạch', PAL.tealD, K(m(0, .45), .4, 'giay'));
    V3.forEach((s, i) => { const k = P(m(0, .58 + i * .13), 'pop', i), y = 330 + i * 150; if (k > 0) { soTron(i + 1, 620, y, 44, PAL.tealDD); chu(s, 695, y + 24, 72, { canh: 'left', mau: i === 1 && T > g + .4 ? PAL.inkSoft : PAL.ink }); } });
    if (T > g) { P(g, 'but'); ink(C, [[590, 494], [900, 476], [1370, 488]], 16, { color: PAL.coralD, upto: K(g, .5), seed: 31, taper: false }); }
    cg({ x: 1690, dir: -1, look: [.8, 0], ...(T > m(1) ? chi(-.2) : {}) }); dau(d, 'Đã duyệt', 1130, 760, PAL.tealD, -.07, 100);
  }]],
  [[5, () => {
    nen(PAL.avocadoL); cg({ x: 255, look: [.8, -.1], face: 'vui', ...chi(-.35) });
    HOI.forEach((s, i) => { const k = P(m(i + 1, 0), 'pop', i), y = 150 + i * 196, on = T > m(i + 1) && T < m(i + 1, 1) + .3; if (k > 0) { the(1205, y, 1290, 164, '', { k, nen: on ? PAL.mustard : PAL.white, seed: 40 + i }); if (k > .9) { soTron(i + 1, 650, y, 54, PAL.tealDD); chu(s, 740, y + 25, 71, { canh: 'left' }); } } });
    chu('Không cần biết viết code', 1190, 420, 84, { slab: true, a: T < m(1) ? Math.min(1, P(m(0, .1), '')) : 0 });
    the(1190, 760, 1000, 150, 'Chưa rõ thì hỏi lại', { k: P(m(4, .25), 'chuong'), nen: PAL.coralD, mau: PAL.white, px: 84 });
  }]],
  [[2, () => {
    nen(PAL.kraftL, { mau: PAL.kraft }); const a = m(0, .45), b = m(1, 0), kb = eio(seg(T, b + .2, m(1, .95)));
    if (T > a) { chu('Sửa một dòng kế hoạch', 120, 190, 78, { canh: 'left', slab: true }); thanhDai(120, 236, 64, 110, PAL.tealD, K(a + .2, .4, 'pop')); chu('1 phút', 220, 316, 76, { canh: 'left' }); }
    if (T > b) { P(b, 'giay'); chu('Sửa code đã viết sai hướng', 120, 500, 78, { canh: 'left', slab: true }); thanhDai(120, 546, 1180, 110, PAL.coralD, kb); if (kb > .8) chu('cả buổi', 700, 626, 80, { mau: PAL.white, k: P(b + 1.6, 'dau') }); }
    ks({ x: 1610, s: 1.25, dir: -1, look: [.7, 0], face: T > b + .5 ? 'buon' : 'vui', ...(T > b + .5 ? { armF: [-.2, -2.2], tilt: .08 } : chi(-.3)) });
  }]],
];

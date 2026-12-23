import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const hop = (x, ten, so, mau, k, lap) => { if (k <= 0) return; the(x, 330, 720, 430, '', { k, nen: mau, seed: 60 + lap }); if (k > .8) { chu(ten, x, 216, 70); chu(so, x, 390, 168, { slab: true }); chu('kg thép Ø8', x, 490, 60, { mau: PAL.inkSoft }); } };
const THU = [['Số đã giải tay', 'L = 2,4 → 4,68'], ['Số tròn, dễ nhẩm', 'L = 4 → 13'], ['Số vô lý', 'L = −3 → báo lỗi']];
export const VE = [
  [[1, () => {
    nen(PAL.mustardL); rb({ x: 1480, face: 'vui', look: [.8, 0], ...(T < m(0, .5) ? mung() : {}) }); bong(m(0, .1), ['Đã xong!'], 1080, 230, { px: 96, tail: [230, 130] });
    cg({ x: 450, look: [1, 0], face: 'thuong', ...(T > m(0, .45) ? { armF: [-.15, -1.15], handF: 'open' } : {}) }); the(960, 740, 560, 150, 'Hãy so số', { k: P(m(0, .72), 'chuong'), nen: PAL.coralD, mau: PAL.white, px: 92 });
  }], [3, () => {
    const l = m(0, .85), s2 = m(2, .12), ok = T > s2, x2 = 1400; nen(ok ? PAL.avocadoL : PAL.blueL);
    hop(520, 'Bạn tính tay', '82,6', PAL.mustardL, P(m(0, .05)), 0); hop(x2, 'Trợ lý làm', ok ? '82,6' : '73,2', ok ? sang(PAL.teal, .6) : T > l ? PAL.pink : PAL.white, ok ? P(s2) : P(m(0, .45), 'pop', 1), 1);
    if (T > l && !ok) the(960, 330, 250, 220, [['Lệch', 58], ['9,4', 84, { slab: true }]], { k: P(l, 'dau'), nen: PAL.coralD, mau: PAL.white }); if (ok) xong(m(2, .3), 960, 330, 92);
    const a = m(1, .15); if (T > a && !ok) { the(700, 740, 880, 200, [['Lấy nhầm: Ø8a200', 66], ['Đúng phải là: Ø8a150', 66, { mau: PAL.tealDD }]], { k: P(a, 'giay') }); dau(m(1, .68), 'Trả lại', 1440, 735, PAL.coralD, -.08, 104); }
    if (ok) dau(m(2, .72), 'Đạt', 960, 740, PAL.tealD, -.06, 150);
  }]],
  [[4, () => {
    nen(PAL.tealL); cg({ x: 240, look: [.8, 0], ...chi(-.3) }); chu('Ba phép thử', 1225, 130, 104, { slab: true });
    THU.forEach(([a, b], i) => { const k = P(m(i + 1, 0), 'pop', i), y = 270 + i * 196; if (k > 0) { the(1225, y, 1270, 168, '', { k, nen: i === 2 ? PAL.pink : PAL.white, seed: 70 + i }); if (k > .9) { soTron(i + 1, 665, y, 50, PAL.tealDD); chu(a, 740, y + 24, 68, { canh: 'left' }); chu(b, 1825, y + 24, 64, { canh: 'right', mau: i === 2 ? PAL.coralD : PAL.tealDD }); } } });
    if (T > m(3, .8)) dau(m(3, .82), 'Chưa đạt', 1225, 815, PAL.coralD, -.05, 92);
  }]],
  [[2, () => {
    nen(PAL.kraftL, { mau: PAL.kraft }); const v = T > m(1, .45); ks({ x: 225, look: [1, 0], face: v ? 'vui' : 'thuong', ...chi(-.15) }); rb({ x: 1660, face: v ? 'vui' : 'thuong', look: [1, 0], ...(v ? mung() : {}) });
    [['Số vào: Ø8a150', PAL.white, .62], ['Số ra: 73,2 kg', PAL.pink, .74], ['Số đúng: 82,6 kg', sang(PAL.teal, .6), .87]].forEach(([s, f, q], i) => the(960, 190 + i * 200, 740, 160, s, { k: P(m(0, q), 'pop', i), nen: f, px: 82, seed: 80 + i })); 
    if (v) { P(m(1, .45), 'chuong'); chu('Tìm ra lỗi rất nhanh', 960, 800, 86, { slab: true, mau: PAL.tealDD, k: P(m(1, .45), '') }); }
  }]],
];

import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const hang = (y, vao, ra, a, b, col, chay) => { the(330, y, 440, 170, [[vao, 92, { slab: true }]], { k: P(a), nen: PAL.white, seed: 240 + y }); net([[565, y], [660, y]], K(a + .3, .3, 'giay')); net([[1260, y], [1360, y]], K(b, .3)); the(1610, y, 470, 170, [[ra, 84]], { k: P(b + .25, 'pop', 2), nen: col, seed: 242 + y }); };
export const VE = [
  [[1, () => {
    nen(PAL.tealL); const x = m(0, .42), v = m(0, .7); cg({ x: 330, look: [1, 0], ...chi(-.3) }); khoLuu(1330, 500, 640, 640, '', K(S.t0 + .1, .4, 'pop'), PAL.blue); chu('Kho của trang web', 1330, 130, 80, { slab: true }); 
    if (T < v) { the(1330, 560, 520, 170, [['mật khẩu', 88]], { k: P(m(0, .15)), nen: PAL.white }); hong(x, 1590, 465, 62); } else { shape(C, ellipse(1330, 560, 180, 180, 50), { fill: PAL.white, line: 6, seed: 243 }); P(v, 'chuong'); vanTay(1330, 550, 1.15, K(v, .8)); }
  }], [2, () => {
    const n = T > m(1); nen(n ? PAL.pink : PAL.blueL); const k2 = m(0, .55); hang(250, 'sangan', 'cac0d870…', m(0, .05), m(0, .32), sang(PAL.teal, .6)); if (T > k2) hang(600, 'sangam', 'f1fe52fb…', k2, m(0, .78), PAL.coralL);
    may(960, 425, 540, 580, 'Máy băm', '', { chay: T > m(0, .1) && !n, px: 90, ong: false }); if (T > k2 + .4 && !n) chu('đổi một chữ, dãy ra khác hẳn', 960, 820, 76, { k: P(m(0, .86), '') });
    if (n) { net(cong([1610, 720], [1400, 830], [520, 830], [330, 715]), K(m(1, .4), .9, 'but'), { mau: PAL.coralD, dut: true, w: 14 }); hong(m(1, .68), 960, 818, 74); }
  }]],
  [[1, () => {
    nen(PAL.avocadoL); const o = m(0, .82); the(500, 380, 680, 440, '', { k: P(m(0, .2)), nen: PAL.white, seed: 250 }); the(1420, 380, 680, 440, '', { k: P(m(0, .5), 'pop', 1), nen: PAL.white, seed: 251 }); if (T > m(0, .28)) { chu('Bạn vừa gõ', 500, 250, 76, { slab: true }); vanTay(500, 400, .8, K(m(0, .3), .6)); chu('cac0d870…', 500, 570, 66); } if (T > m(0, .58)) { chu('Trong kho', 1420, 250, 76, { slab: true }); vanTay(1420, 400, .8, K(m(0, .6), .6)); chu('cac0d870…', 1420, 570, 66); }
    xong(o, 960, 380, 100); the(960, 755, 900, 160, 'Giống nhau: cho vào', { k: P(o + .25, 'pop', 3), nen: PAL.tealD, mau: PAL.white, px: 86 });
  }], [1, () => {
    nen(PAL.plum, { mau: PAL.kraftD }); khoLuu(1380, 500, 660, 660, '', 1, PAL.blue); chu('Kho dữ liệu', 1380, 130, 84, { slab: true, mau: PAL.white }); ['cac0d870…', '9b71d224…', '5e884898…'].forEach((s, i) => { the(1380, 400 + i * 130, 470, 108, s, { k: P(m(0, .35 + i * .12), 'pop', i), nen: PAL.white, px: 66, seed: 253 + i }); });
    ks({ x: 440, s: 1.2, look: [1, 0], face: T > m(0, .6) ? 'lo' : 'vui', armF: [-.1, -.2] }); C.save(); C.translate(440, 900); C.scale(1.2, 1.2); shape(C, rrect(-62, -506, 136, 46, 18), { fill: PAL.ink, line: 0, seed: 256, off: [0, 0] }); for (const x of [-6, 42]) shape(C, ellipse(x, -482, 12, 11, 16), { fill: PAL.white, line: 0, seed: 257, off: [0, 0], grain: 0 }); for (const x of [-3, 45]) shape(C, ellipse(x, -482, 5.5, 5.5, 12), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0 }); C.restore();
    bong(m(0, .62), ['Toàn dãy lạ!'], 790, 190, { px: 70, tail: [-180, 130] });
  }]],
];

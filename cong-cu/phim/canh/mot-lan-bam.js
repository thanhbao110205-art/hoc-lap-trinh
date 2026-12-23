import { PAL, C, T, S, m, P, K, nen, ks, rb, cg, mung, chi, chu, the, to, bong, dau, xong, hong, cham, soTron, net, cong, may, manHinh, dienThoai, khoLuu, tepTin, mayChu, tram, thanhDai, vanTay, shape, ink, rect, rrect, ellipse, spline, star, sparkle, clamp, lerp, seg, eo, eio, twos, TAU, sang, noiLuc } from '../khung.js';
const o = (nhan, so, y, k) => { if (k <= 0) return; the(0, y, 640, 104, '', { k, nen: PAL.paper, seed: 7 }); chu(nhan, -290, y + 21, 58, { canh: 'left' }); chu(so, 290, y + 21, 58, { canh: 'right', mau: PAL.tealDD }); };
const X4 = [270, 730, 1190, 1650];
export const VE = [
  [[2, () => {
    nen(PAL.blueL); const bam = m(0, .82), kq = m(1, .22);
    manHinh(1230, 440, 800, 720, 'Tính moment sàn', () => { o('Nhịp L', '2,4 m', -168, P(m(0, .22))); o('Tải q', '6,5 kN/m²', -42, P(m(0, .42)));
      const n = T > bam && T < bam + .25 ? .94 : 1; the(0, 98, 640, 116, 'Tính', { k: P(m(0, .6)) * n, nen: PAL.coralD, mau: PAL.white, px: 68 }); the(0, 256, 640, 128, [['M = 4,68 kNm', 74, { slab: true }]], { k: P(kq, 'chuong'), nen: PAL.mustardL }); }, K(S.t0 + .1, .4, 'giay'));
    ks({ x: 430, face: T > m(1, .5) ? 'lo' : 'vui', look: [1, -.2], ...(T < kq ? { armF: [-.15, -.3 + (T > bam - .3 && T < bam + .2 ? .18 : 0)], handF: 'point' } : { armF: [-.2, -2.1] }) });
    if (T > bam) P(bam, 'khoa'); bong(m(1, .5), ['Phía sau', 'có gì?'], 180, 210, { px: 60, tail: [130, 90] });
  }]],
  [[5, () => {
    nen(PAL.mustardL, { san: 0 }); const mo = [1, 2, 3, 4].map(i => m(i, 0)), dang = T < mo[0] ? -1 : mo.filter(t => T > t).length - 1;
    chu('Số đi qua bốn trạm', 960, 118, 84, { slab: true });
    shape(C, rrect(60, 640, 1800, 62, 30), { fill: PAL.inkSoft, line: 5, seed: 20 }); for (let i = 0; i < 24; i++) { const x = 90 + ((i * 76 + T * 60) % 1740); ink(C, [[x, 652], [x + 22, 690]], 7, { color: PAL.chromeD, seed: 21 }); }
    X4.forEach((x, i) => { tram(i, x, 370, 1, { k: P(m(0, .15 + i * .18), 'pop', i), on: i === dang }); shape(C, ellipse(x, 740, 30, 30, 24), { fill: PAL.chrome, line: 5, seed: 22 }); });
    let x = lerp(-140, X4[0], eio(seg(T, mo[0] - .5, mo[0] + .5))); for (let i = 1; i < 4; i++) x = lerp(x, X4[i], eio(seg(T, mo[i] - .35, mo[i] + .6)));
    const xg = T > m(3, .62); if (T > mo[0] - .5) the(x, 582, xg ? 210 : 170, 110, [[xg ? '4,68' : '2,4', 70, { slab: true }]], { nen: xg ? PAL.mustard : PAL.white, seed: 8 });
    const q = m(2, .3), k = P(q, 'dau'); if (k > 0) { the(730, 845, 430, 108, 'L = −3: chặn', { k, nen: PAL.pink, px: 62 }); hong(q + .15, 470, 845, 40); } the(1190, 845, 380, 108, 'q × L² ÷ 8', { k: P(m(3, .45)), nen: PAL.white, px: 66 }); xong(m(4, .75), 1650, 838, 54);
  }]],
  [[2, () => {
    nen(PAL.tealL); const tat = m(0, .1), luu = m(0, .62), n = T > tat && T < luu - .1;
    manHinh(350, 470, 560, 460, 'Phần mềm', () => { if (n) { shape(C, rrect(-266, -124, 532, 340, 14), { fill: PAL.ink, line: 0, seed: 9 }); chu('tắt máy', 0, 66, 62, { mau: PAL.chromeD }); } else chu('4,68', 0, 96, 150, { slab: true, mau: PAL.tealDD }); }); P(tat, 'khoa');
    bong(m(0, .36), ['Còn không?'], 370, 146, { px: 72, tail: [0, 96], nen: PAL.mustardL });
    net([[650, 470], [760, 470]], K(luu, .4)); khoLuu(930, 470, 300, 380, 'Chỗ lưu', P(luu + .2));
    net(cong([1095, 420], [1160, 300], [1250, 270]), K(m(1, .1), .4)); net(cong([1095, 520], [1160, 650], [1230, 680]), K(m(1, .5), .4));
    const a = P(m(1, .2)), b = P(m(1, .6)); if (a > 0) { tepTin(1350, 260, .9, PAL.white, '', a); chu('Tệp trên máy', 1470, 280, 57, { canh: 'left', k: Math.min(a, 1) }); } if (b > 0) { mayChu(1350, 700, .62 * b, ''); chu('Kho trên mạng', 1470, 690, 57, { canh: 'left', k: Math.min(b, 1) }); }
  }]],
  [[2, () => {
    nen(PAL.pink, { cy: 700 }); const h = m(0, .72), sua = m(1, .42), ok = T > sua + .5;
    X4.forEach((x, i) => tram(i, 960 + (x - 960) * .9, 225, .8, { loi: i === 2 && T > h && !ok, on: i === 2 && ok })); if (!ok) hong(h, 1290, 80, 46); else xong(sua + .5, 1290, 80, 46);
    ks({ x: 330, s: .84, face: ok ? 'vui' : 'thuong', look: [.8, -.6], ...(T > h ? chi(-.75) : {}) }); rb({ x: 1640, s: .84, face: ok ? 'vui' : 'thuong', look: [.8, -.6], ...(T > sua ? { armF: [-.6, -.9 + .25 * Math.sin(twos(T) * 12) * (ok ? 0 : 1)], handF: 'grip' } : {}) });
    bong(m(1, .02), ['Hàm tính', 'ra số sai'], 830, 600, { px: 70, tail: [-330, 50] });
  }]],
];

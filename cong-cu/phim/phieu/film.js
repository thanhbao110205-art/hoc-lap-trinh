// Phim "Phiếu giao việc năm dòng". Mốc giờ dựng từ độ dài từng câu đọc, làm tròn theo nhịp nhạc 120 BPM.
import { PAL, setClock, shape, plane, ink, rays, ellipse, rect, rrect, spline, star, sparkle, text, fit, measure, arrow, dashed, paperFinish, boomerang, atom,
  clamp, lerp, seg, ss, eo, eio, back, twos, TAU, move } from './engine/toon.js';
import { kySu, robot } from './nhanvat.js';
const W = 1920, H = 1080, BEAT = .5;
const mix = (a, b, k) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const tint = (c, k) => mix(c, '#FFFFFF', k);
const DONG = ['Mục tiêu', 'Phạm vi', 'Không đụng', 'Nghiệm thu', 'Dừng hỏi'];
const NEN = [PAL.mustardL, PAL.blueL, PAL.pink, PAL.avocadoL, PAL.kraftL];
let S = [], V = [], EVS = [], END = 0;
const ev = (t, type, o = {}) => EVS.push({ t: +t.toFixed(3), type, ...o });
const pop = (t, t0, d = .3) => t < t0 ? 0 : back(seg(t, t0, t0 + d), 1.7);
const line = id => V.find(v => v.id === id);

export function setup(loi, dur) {
  const txt = Object.fromEntries(loi.map(l => [l[0], l[1]]));
  // [cảnh, nhịp mở đầu trước câu đọc, các câu, nhịp nghỉ sau]
  const plan = [['mo', 2, ['v1'], 1], ['doan', 1, ['v2'], 1], ['sai', 1, ['v3'], 1], ['phieu', 1, ['v4'], 2],
    ['b0', 1, ['v5'], 2], ['b1', 1, ['v6'], 2], ['b2', 1, ['v7'], 2], ['b3', 1, ['v8'], 3], ['b4', 1, ['v9'], 2], ['lai', 1, ['v10'], 3], ['ket', 1, ['v11'], 5]];
  let t = 0;
  for (const [k, a, ids, z] of plan) {
    const s = { k, t0: t }; let u = t + a * BEAT;
    for (const id of ids) { V.push({ id, t: u, dur: dur[id], text: txt[id] }); u += dur[id] + .42; }
    t = Math.ceil((u + z * BEAT - .3) / BEAT) * BEAT; s.t1 = t; S.push(s);
  }
  END = t; V.forEach(v => ev(v.t, 'vo', { id: v.id }));
  S.forEach((s, i) => { if (i) ev(s.t0, s.k[0] === 'b' ? 'iris' : 'whoosh'); });
  buildEv();
}
export const DUR = () => END, events = () => EVS;
// Phụ đề: câu dài thì cắt theo dấu câu thành từng mẩu một dòng, chia giờ theo số chữ
const mau = s => s.split(/(?<=[.:?!,]) /).reduce((a, x) => { const c = a[a.length - 1]; if (c && (c + ' ' + x).length <= 52) a[a.length - 1] = c + ' ' + x; else a.push(x); return a; }, []);
export const cues = () => V.flatMap(v => { const m = mau(v.text), n = m.join('').length, cuoi = Math.min(v.t + v.dur + .5, nextOf(v)); let u = v.t; return m.map((x, i) => { const t0 = u; u += v.dur * x.length / n; return { t0, t1: i === m.length - 1 ? cuoi : u, text: x }; }); });
const nextOf = v => { const n = V[V.indexOf(v) + 1]; return n ? n.t - .05 : END; };
const sc = k => S.find(s => s.k === k);

// ---------- phần dùng chung ----------
const cam = (c, x, y, z) => { c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-x, -y); };
const nen = (c, col) => { c.fillStyle = col; c.fillRect(-3000, -3000, 8000, 8000); };
function san(c, col, y) { plane(c, rect(-600, y, 3200, 900), col, { grain: .3 }); ink(c, [[-100, y], [2020, y - 3]], 4, { breaks: .35, seed: 6 }); }
function phuDe(c, t) {
  const q = cues().find(q => t >= q.t0 && t < q.t1); if (!q) return;
  const a = Math.min(ss(seg(t, q.t0, q.t0 + .15)), 1 - ss(seg(t, q.t1 - .15, q.t1)));
  const f = fit(c, q.text, '600 {px}px Be', 54, 1640, 1, 46), w = measure(c, f.lines[0], f.font) + 90, h = 100, x = W / 2 - w / 2, y = H - 36 - h;
  c.save(); c.globalAlpha = a; shape(c, rrect(x, y, w, h, 16), { fill: PAL.ink, line: 0, seed: 901, grain: .1, off: [0, 0] });
  text(c, f.lines[0], W / 2, y + h / 2 + f.px * .34, { font: f.font, fill: PAL.white, align: 'center' }); c.restore();
}
function bong(c, t, t0, lines, x, y, o = {}) { // bong bóng lời nói, (x,y) = tâm
  const k = pop(t, t0); if (k <= 0) return; const px = o.px || 72, font = `700 ${px}px Be`;
  const w = Math.max(...lines.map(l => measure(c, l, font))) + 90, h = lines.length * px * 1.22 + 60, [tx, ty] = o.tail || [0, h];
  c.save(); c.translate(x + tx * .6, y + ty * .6); c.scale(k, k); c.rotate(o.rot || 0); c.translate(-tx * .6, -ty * .6);
  const d = Math.hypot(tx, ty) || 1, nx = -ty / d * 34, ny = tx / d * 34;
  shape(c, [[nx, ny], [tx, ty], [-nx, -ny]], { fill: o.fill || PAL.white, line: 9, seed: 100, breaks: 0 });
  shape(c, rrect(-w / 2, -h / 2, w, h, 40), { fill: o.fill || PAL.white, line: 5, seed: 101, breaks: .05, grain: .12 });
  shape(c, [[nx * .8, ny * .8], [tx * .72, ty * .72], [-nx * .8, -ny * .8]], { fill: o.fill || PAL.white, line: 0, seed: 101, grain: 0 });
  lines.forEach((l, i) => text(c, l, 0, -h / 2 + 30 + px * .98 + i * px * 1.22, { font, fill: o.color || PAL.ink, align: 'center' }));
  c.restore();
}
function bangThep(c, x, y, z, rows, o = {}) { // tờ bảng thép, (x,y) = tâm
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(z, z); const w = 520, h = 420;
  shape(c, rrect(-w / 2, -h / 2, w, h, 10), { fill: PAL.white, line: 5, seed: 110, grain: .15, breaks: .05 });
  shape(c, rect(-w / 2 + 5, -h / 2 + 5, w - 10, 100), { fill: PAL.tealD, line: 0, seed: 110, grain: .2 });
  text(c, 'Bảng thép sàn', 0, -h / 2 + 76, { font: '700 56px Be', fill: PAL.white, align: 'center' });
  rows.forEach((r, i) => { const yy = -h / 2 + 200 + i * 104; ink(c, [[-w / 2 + 30, yy + 34], [w / 2 - 30, yy + 34]], 3, { color: PAL.paperDD, seed: 112 + i, taper: false });
    text(c, r[0], -w / 2 + 44, yy + 12, { font: '700 58px Be' }); text(c, r[1], w / 2 - 44, yy + 12, { font: '700 58px Be', align: 'right', fill: r[2] || PAL.ink }); });
  c.restore();
}
function dau(c, t, t0, str, x, y, col, rot = -.14, px = 120) { // con dấu
  if (t < t0) return; const k = lerp(1.7, 1, eo(seg(t, t0, t0 + .12))); const font = `${px}px Slab`, w = measure(c, str, font) + 90, h = px * 1.45;
  c.save(); c.globalAlpha *= seg(t, t0, t0 + .06); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shape(c, rrect(-w / 2, -h / 2, w, h, 18), { fill: col, line: 0, seed: 120, grain: .5 }); ink(c, rrect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 10), 5, { closed: true, color: PAL.white, seed: 121 });
  text(c, str, 0, px * .37, { font, fill: PAL.white, align: 'center' }); c.restore();
}
function tich(c, x, y, r, k, col = PAL.tealD) { if (k <= 0) return; ink(c, [[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .8]], r * .42, { color: col, upto: clamp(k), seed: 130, taper: false }); }
// tờ phiếu: xong = số dòng đã xong, dong = dòng đang nói
const PX = 90, PY = 56, PW = 760, PH = 830, RY = i => PY + 246 + i * 126;
function phieu(c, t, xong, dong = -1, t0 = 0) {
  shape(c, rrect(PX, PY, PW, PH, 14), { fill: PAL.white, line: 5.5, seed: 140, grain: .15, breaks: .04, off: [9, 8] });
  shape(c, rect(PX + 6, PY + 6, PW - 12, 136), { fill: PAL.coralD, line: 0, seed: 140, grain: .25 });
  text(c, 'Phiếu giao việc', PX + PW / 2, PY + 104, { font: '78px Slab', fill: PAL.white, align: 'center' });
  DONG.forEach((d, i) => {
    const y = RY(i), on = i === dong, k = on ? eo(seg(t, t0 + .1, t0 + .45)) : 0;
    if (on) shape(c, rrect(PX + 24, y - 56, (PW - 48) * k, 112, 16), { fill: PAL.mustard, line: 0, seed: 141, grain: .3 });
    shape(c, ellipse(PX + 88, y, 42, 42, 36), { fill: i < xong ? PAL.tealD : on ? PAL.ink : PAL.paperD, line: on || i < xong ? 0 : 4, seed: 142 + i, grain: .1, off: [0, 0] });
    text(c, String(i + 1), PX + 88, y + 20, { font: '54px Slab', fill: i < xong || on ? PAL.white : PAL.inkSoft, align: 'center' });
    text(c, d, PX + 162, y + 24, { font: '700 68px Be', fill: PAL.ink });
    if (i < xong) tich(c, PX + PW - 82, y, 28, 1);
    if (i < 4 && !on && i + 1 !== dong) ink(c, [[PX + 40, y + 63], [PX + PW - 40, y + 63]], 3, { color: PAL.paperDD, seed: 150 + i });
  });
}

// ---------- các cảnh ----------
const talkAt = (t, id) => { const v = line(id); return t > v.t && t < v.t + v.dur ? [.2, .9, .5, 1, .1, .7][Math.floor(t * 9) % 6] : 0; };
const nhay = t => (t % 2.7) < .12;
const VE = {
  mo(c, t, s) {
    const u = t - s.t0; nen(c, PAL.blueL); c.save(); cam(c, 960, 540, lerp(1, 1.05, ss(u / (s.t1 - s.t0))));
    rays(c, 960, 860, 22, 1700, tint(PAL.blueL, .3), { rot: u * .03, alpha: .6 }); san(c, PAL.kraftL, 850);
    shape(c, boomerang(1660, 180, 120, .5), { fill: PAL.mustardL, line: 0, seed: 12 }); atom(c, 230, 190, 84, { rot: u * .2, w: 4 });
    const g = twos(t), noi = talkAt(t, 'v1');
    kySu(c, { x: 480, y: 890, s: 1.22, face: 'vui', talk: noi, blink: nhay(t), look: [.6, 0], armF: [.5 + .05 * Math.sin(g * 9) * (noi ? 1 : 0), -.35], handF: 'open' });
    robot(c, { x: 1430, y: 890, s: 1.22, dir: -1, blink: nhay(t + 1), look: [.6, 0], face: 'thuong', tilt: .03 * Math.sin(g * 3) });
    bong(c, t, line('v1').t + .5, ['Làm giúp mình', 'bảng thép'], 932, 200, { px: 72, tail: [-250, 175] }); c.restore();
  },
  doan(c, t, s) {
    const u = t - s.t0; nen(c, PAL.pink); c.save(); cam(c, 960, 540, lerp(1.0, 1.06, ss(u / (s.t1 - s.t0))));
    rays(c, 960, 560, 26, 1700, tint(PAL.pink, .28), { rot: -u * .05, alpha: .7 });
    const v = line('v2'), q = [v.t + v.dur * .38, v.t + v.dur * .57, v.t + v.dur * .78], n = q.filter(x => t > x).length;
    robot(c, { x: 960, y: 1130, s: 1.75, face: 'lo', blink: nhay(t), look: [[0, 0], [-1, -.4], [1, -.4], [0, -1]][n], tilt: [0, -.07, .07, 0][n], armF: [-.5, -1.35], armB: [Math.PI + .5, Math.PI + 1.35], den: Math.floor(t * 4) % 2 ? PAL.mustard : PAL.coral });
    bong(c, t, q[0], ['Thép nào?'], 370, 270, { px: 88, tail: [270, 150], rot: -.05 });
    bong(c, t, q[1], ['Sửa ở đâu?'], 1530, 270, { px: 88, tail: [-270, 150], rot: .05 });
    bong(c, t, q[2], ['Thế nào là đúng?'], 1420, 655, { px: 78, tail: [-240, -130], fill: PAL.mustardL, rot: -.02 }); c.restore();
  },
  sai(c, t, s) {
    const u = t - s.t0; nen(c, PAL.kraftL); c.save(); cam(c, 960, 540, lerp(1, 1.04, ss(u / (s.t1 - s.t0)))); san(c, PAL.kraft, 850);
    const v = line('v3'), hit = v.t + v.dur * .62;
    kySu(c, { x: 400, y: 890, s: 1.22, face: t > hit ? 'buon' : 'lo', blink: t > hit && t < hit + .25, look: [1, 0], tilt: t > hit ? .1 : 0, armF: t > hit ? [-.2, -2.2] : [1.0, .6], handF: 'open' });
    robot(c, { x: 1560, y: 890, s: 1.22, dir: -1, face: t > hit ? 'buon' : 'thuong', look: [1, .3], blink: nhay(t), armF: [.55, .1], tilt: t > hit ? .08 : 0 });
    const k = eo(seg(t, s.t0 + .15, s.t0 + .55));
    bangThep(c, lerp(1330, 960, k), lerp(620, 420, k), lerp(.5, 1.25, k), [['Ø8', '?', PAL.coralD], ['Ø10', '0 kg', PAL.coralD]], { rot: lerp(.2, -.03, k) });
    dau(c, t, hit, 'Sai', 960, 470, PAL.coralD, -.16, 170); c.restore();
  },
  phieu(c, t, s) {
    const u = t - s.t0; nen(c, PAL.tealL); rays(c, 470, 470, 26, 2200, tint(PAL.tealL, .3), { rot: u * .05, alpha: .7 });
    const k = back(seg(u, .15, .6), 1.2); san2(c); c.save(); c.translate(0, (1 - k) * -1000); phieu(c, t, 0); c.restore();
    const v = line('v4');
    kySu(c, { x: 1300, y: 900, s: 1.3, dir: -1, face: 'vui', talk: talkAt(t, 'v4'), blink: nhay(t), look: [.8, 0], armF: [-.25, -.35 + .06 * Math.sin(twos(t) * 8)], handF: 'point' });
    const st = pop(t, v.t + v.dur * .84); if (st > 0) { c.save(); c.translate(1650, 270); c.scale(st, st); c.rotate(.08); star(c, 0, 0, 200, { n: 16, inner: .84, fill: PAL.coralD }); text(c, '5', 0, 40, { font: '190px Slab', fill: PAL.white, align: 'center' }); text(c, 'dòng', 0, 104, { font: '700 58px Be', fill: PAL.white, align: 'center' }); c.restore(); }
  },
  lai(c, t, s) {
    const u = t - s.t0; nen(c, PAL.blueL); rays(c, 960, 480, 26, 2000, tint(PAL.blueL, .3), { rot: u * .05, alpha: .7 }); san(c, PAL.kraftL, 850);
    const v = line('v10'), k = eo(seg(t, v.t + .5, v.t + 1.0)), hit = v.t + v.dur + .1, ok = t > hit;
    kySu(c, { x: 330, y: 890, s: 1.18, face: ok ? 'vui' : 'thuong', blink: nhay(t), look: [1, 0], armF: ok ? [-.5, -1.25] : [.4, -.2], armB: ok ? [Math.PI + .5, Math.PI + 1.3] : null });
    robot(c, { x: 1600, y: 890, s: 1.18, dir: -1, face: ok ? 'vui' : 'thuong', blink: nhay(t + 1), look: [1, 0], armF: ok ? [-.45, -1.2] : [.5, 0], armB: ok ? [Math.PI + .5, Math.PI + 1.25] : null, tilt: ok ? .05 * Math.sin(twos(t) * 9) : 0 });
    bangThep(c, lerp(1360, 960, k), lerp(640, 350, k), lerp(.4, 1.22, k), [['Ø8', '82,6 kg', PAL.tealD], ['Ø10', '55,5 kg']], { rot: lerp(.2, .015, k) });
    const p = pop(t, v.t + v.dur * .5); if (p > 0) { c.save(); c.translate(960, 730); c.scale(p, p); shape(c, rrect(-300, -52, 600, 104, 20), { fill: PAL.mustard, line: 5, seed: 160 }); text(c, 'Tính tay: 82,6 kg', 0, 21, { font: '700 60px Be', align: 'center' }); c.restore(); }
    dau(c, t, hit, 'Đạt', 1170, 590, PAL.tealD, -.08, 100);
    if (ok) for (let i = 0; i < 6; i++) sparkle(c, 960 + Math.cos(i * 1.05 + .3) * 520, 360 + Math.sin(i * 1.05 + .3) * 280, 46 * Math.abs(Math.sin(twos(t) * 4 + i)), { fill: PAL.white });
  },
  ket(c, t, s) {
    const u = t - s.t0; nen(c, PAL.tealL); rays(c, 470, 470, 26, 2200, tint(PAL.tealL, .3), { rot: u * .05, alpha: .7 }); san2(c, u);
    phieu(c, t, clamp(Math.floor((u - .4) / .25) + 1, 0, 5)); const v = line('v11');
    robot(c, { x: 1650, y: 900, s: .95, dir: -1, face: 'vui', look: [1, 0], armF: [-.5, -1.2 + .2 * Math.sin(twos(t) * 8)], tilt: .04 * Math.sin(twos(t) * 6) });
    kySu(c, { x: 1210, y: 900, s: .95, face: 'vui', blink: nhay(t), look: [.5, 0], talk: talkAt(t, 'v11'), armF: [.2, -.6] });
    const a = pop(t, v.t + .3), b = pop(t, v.t + v.dur * .5);
    if (a > 0) { c.save(); c.translate(1390, 130); c.scale(a, a); huy(c, -440, 0, true); text(c, 'Viết phiếu: 5 phút', -370, 28, { font: '82px Slab', fill: PAL.tealDD, plate: PAL.white }); c.restore(); }
    if (b > 0) { c.save(); c.translate(1390, 262); c.scale(b, b); huy(c, -440, 0, false); text(c, 'Sửa đi sửa lại: cả buổi', -370, 24, { font: '700 66px Be', fill: PAL.ink }); c.restore(); }
  },
};
function huy(c, x, y, ok) { shape(c, ellipse(x, y, 44, 44, 36), { fill: ok ? PAL.tealD : PAL.coralD, line: 0, seed: 175, off: [0, 0] }); if (ok) tich(c, x, y, 22, 1, PAL.white); else for (const d of [-1, 1]) ink(c, [[x - 18, y - 18 * d], [x + 18, y + 18 * d]], 10, { color: PAL.white, taper: false, seed: 176 }); }
function san2(c) { plane(c, rect(-100, 862, 2200, 500), PAL.kraftL, { grain: .3 }); ink(c, [[-60, 862], [2020, 859]], 4, { breaks: .35, seed: 6 }); }
// năm dòng: phiếu bên trái, hình minh họa trong khung tròn bên phải, chữ ví dụ bên dưới
const CX = 1390, CY = 372, R = 300;
const VIDU = ['Bảng thống kê thép sàn', 'Chỉ sửa tệp thống kê', 'Các hàm tính đang có', 'Thép Ø8 ra 82,6 kg', 'Muốn đổi công thức'];
const HINH = [
  (c, t, a) => { // bia + mũi tên
    [[210, PAL.coralD], [152, PAL.white], [96, PAL.coralD], [42, PAL.mustard]].forEach(([r, f], i) => shape(c, ellipse(40, 0, r, r, 60), { fill: f, line: 5, seed: 200 + i }));
    const k = eo(seg(t, a + .5, a + .8)); if (k > 0) { const x = lerp(-420, 36, k), sh = k >= 1 ? Math.sin((t - a) * 50) * 5 * Math.exp(-(t - a - .8) * 6) : 0;
      ink(c, [[x - 250, -60 * k + sh - 20 * (1 - k)], [x, 0]], 13, { seed: 206, taper: false }); for (const d of [0, 26, 52]) { ink(c, [[x - 250 + d, -60 + d * .25 + sh], [x - 285 + d, -100 + sh]], 9, { color: PAL.tealD, seed: 207 }); ink(c, [[x - 250 + d, -60 + d * .25 + sh], [x - 292 + d, -44 + sh]], 9, { color: PAL.tealD, seed: 208 }); } } },
  (c, t, a) => { // một tệp trong hàng rào
    const tep = (x, y, f, z) => { c.save(); c.translate(x, y); c.scale(z, z); shape(c, [[-70, -95], [30, -95], [70, -55], [70, 95], [-70, 95]], { fill: f, line: 5, seed: 210 + x }); for (let i = 0; i < 4; i++) ink(c, [[-42, -30 + i * 32], [i % 2 ? 22 : 42, -30 + i * 32]], 7, { seed: 212 + i }); c.restore(); };
    tep(-205, -40, PAL.paperDD, .8); tep(205, -40, PAL.paperDD, .8); tep(0, 0, PAL.mustard, 1.15);
    dashed(c, [...rrect(-125, -150, 250, 300, 30), [-125 + 220, -150]], 11, 32, 20, 0, PAL.coralD, eio(seg(t, a + .4, a + 1.3)));
    const p = Math.sin(twos(t) * 9) * 10; if (t > a + 1.2) { c.save(); c.translate(78 + p, 40 - p); c.rotate(.75); shape(c, rect(-17, -150, 34, 130), { fill: PAL.coral, line: 5, seed: 217 }); shape(c, [[-17, -20], [17, -20], [0, 18]], { fill: PAL.skin, line: 5, seed: 218 }); c.restore(); } },
  (c, t, a) => { // hộp có khóa
    shape(c, rrect(-190, -70, 380, 250, 18), { fill: PAL.blue, line: 6, seed: 220, shade: [{ pts: [[90, -80], [200, -80], [200, 190], [70, 190]], color: PAL.blueD }] });
    text(c, 'ƒ(x)', -92, 78, { font: '700 74px Be', fill: PAL.white, align: 'center' });
    const k = eo(seg(t, a + .45, a + .7)); ink(c, ellipse(90, -10 - 46 * (1 - k), 48, 62, 30, Math.PI, TAU), 20, { taper: false, seed: 222, wob: .05 });
    shape(c, rrect(20, -14, 140, 120, 18), { fill: PAL.mustard, line: 6, seed: 223 }); shape(c, ellipse(90, 34, 15, 15, 16), { fill: PAL.ink, line: 0, off: [0, 0] }); ink(c, [[90, 38], [90, 72]], 11, { taper: false, seed: 224 });
    const r = seg(t, a + .8, a + 1.1); if (r > 0) { c.save(); c.translate(-90, -165); c.rotate(-.1); c.scale(back(r, 1.6), back(r, 1.6)); shape(c, rrect(-150, -48, 300, 96, 16), { fill: PAL.coralD, line: 5, seed: 226 }); text(c, 'Giữ nguyên', 0, 18, { font: '700 50px Be', fill: PAL.white, align: 'center' }); c.restore(); } },
  (c, t, a) => { // hai con số ghép lại
    const v = line('v8'), k1 = pop(t, a + .4), k2 = eo(seg(t, v.t + v.dur * .72, v.t + v.dur * .95));
    const the = (y, nhan, f, k) => { if (k <= 0) return; c.save(); c.translate(0, y); c.scale(Math.min(k, 1.1), Math.min(k, 1.1)); shape(c, rrect(-235, -84, 470, 168, 20), { fill: f, line: 5.5, seed: 230 + y }); text(c, nhan, 0, -28, { font: '700 46px Be', align: 'center' }); text(c, '82,6 kg', 0, 58, { font: '80px Slab', align: 'center' }); c.restore(); };
    the(-112, 'Tính tay', PAL.mustard, k1); if (k2 > 0) { c.save(); c.translate((1 - k2) * 520, 0); the(84, 'Trợ lý làm', PAL.white, 1); c.restore(); }
    const e = pop(t, v.t + v.dur + .15); if (e > 0) { c.save(); c.translate(0, 228); c.scale(e, e); shape(c, ellipse(0, 0, 50, 50, 40), { fill: PAL.tealD, line: 5, seed: 236 }); tich(c, 0, 0, 30, 1, PAL.white); c.restore(); } },
  (c, t, a) => { // robot giơ biển hỏi
    const w = Math.sin(twos(t) * 5) * .05;
    robot(c, { x: -70, y: 400, s: 1.02, face: 'thuong', blink: nhay(t), look: [.6, -.5], armF: [-.55, -1.5 + w], handF: 'grip', hold: h => { const k = pop(t, a + .45); h.rotate(w); ink(h, [[0, 30], [0, -90 * k]], 13, { taper: false, seed: 240 }); h.translate(0, -150); h.scale(k, k); shape(h, ellipse(0, 0, 92, 92, 50), { fill: PAL.coralD, line: 6, seed: 241 }); text(h, '?', 0, 50, { font: '140px Slab', fill: PAL.white, align: 'center' }); } }); },
];
function buoc(c, t, s, i) {
  nen(c, NEN[i]); rays(c, CX, CY, 24, 1900, tint(NEN[i], .35), { rot: (t - s.t0) * .04, alpha: .6 }); phieu(c, t, i, i, s.t0);
  const k = back(seg(t, s.t0 + .12, s.t0 + .45), 1.3); if (k <= 0) return;
  shape(c, ellipse(CX, CY, (R + 18) * k, (R + 18) * k, 80), { fill: PAL.ink, line: 0, seed: 190, grain: .1 });
  c.save(); c.beginPath(); c.arc(CX, CY, R * k, 0, TAU); c.clip(); c.fillStyle = PAL.paper; c.fillRect(CX - R, CY - R, 2 * R, 2 * R); c.translate(CX, CY); const z = k * lerp(1, 1.05, seg(t, s.t0, s.t1)); c.scale(z, z); HINH[i](c, t, s.t0); c.restore();
  const p = pop(t, s.t0 + .75); if (p > 0) { const f = fit(c, VIDU[i], '700 {px}px Be', 70, 860, 1, 54), w = measure(c, f.lines[0], f.font) + 90; c.save(); c.translate(CX, 792); c.scale(p, p); shape(c, rrect(-w / 2, -64, w, 128, 22), { fill: PAL.white, line: 5, seed: 191 }); text(c, f.lines[0], 0, 25, { font: f.font, align: 'center' }); c.restore(); }
}
function buildEv() {
  let s = sc('mo'); ev(line('v1').t + .5, 'pop');
  let v = line('v2'); [.38, .57, .78].forEach((x, i) => ev(v.t + v.dur * x, 'pop', { p: i }));
  v = line('v3'); ev(sc('sai').t0 + .15, 'giay'); ev(v.t + v.dur * .62, 'dau');
  v = line('v4'); ev(sc('phieu').t0 + .15, 'giay'); ev(v.t + v.dur * .84, 'pop', { p: 3 });
  for (let i = 0; i < 5; i++) { const a = sc('b' + i).t0; ev(a + .75, 'pop', { p: i }); if (i === 0) ev(a + .78, 'dau'); if (i === 1) ev(a + .4, 'but'); if (i === 2) ev(a + .66, 'khoa'); }
  v = line('v8'); ev(sc('b3').t0 + .4, 'pop'); ev(v.t + v.dur * .72, 'giay'); ev(v.t + v.dur + .15, 'chuong');
  v = line('v10'); ev(v.t + .5, 'giay'); ev(v.t + v.dur * .5, 'pop'); ev(v.t + v.dur + .1, 'dau'); ev(v.t + v.dur + .2, 'chuong');
  s = sc('ket'); for (let i = 0; i < 5; i++) ev(s.t0 + .4 + i * .25, 'tich', { p: i }); v = line('v11'); ev(v.t + .3, 'pop'); ev(v.t + v.dur * .5, 'pop', { p: 1 }); ev(v.t + v.dur + .4, 'chuong');
  EVS.sort((a, b) => a.t - b.t);
}
const ve = (c, t, s) => s.k in VE ? VE[s.k](c, t, s) : buoc(c, t, s, +s.k[1]);
export function renderFilm(c, t) {
  setClock(t); const i = Math.max(0, S.findIndex(s => t < s.t1)), s = t >= END ? S[S.length - 1] : S[i], u = t - s.t0, D = .42;
  if (i > 0 && u < D) {
    const p = S[i - 1], k = eio(u / D); c.save(); ve(c, p.t1 - .001, p); c.restore();
    c.save(); c.beginPath();
    if (s.k[0] === 'b') { const n = +s.k[1]; c.arc(PX + 88, RY(n), 2000 * k + 1, 0, TAU); } else { const x = W * 1.25 * k; c.moveTo(0, 0); c.lineTo(x, 0); c.lineTo(x - W * .25, H); c.lineTo(0, H); }
    c.clip(); ve(c, t, s); c.restore();
  } else { c.save(); ve(c, t, s); c.restore(); }
  phuDe(c, t); paperFinish(c, W, H, .8);
  if (t > END - .5) { c.save(); c.globalAlpha = ss(seg(t, END - .5, END - .05)); c.fillStyle = PAL.tealDD; c.fillRect(0, 0, W, H); c.restore(); }
}

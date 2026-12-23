// Hai nhân vật của phim: kỹ sư đội mũ vàng và trợ lý robot. Thân đứng yên, chỉ tay, mắt, miệng cử động.
import { PAL, shape, ink, ellipse, spline, rrect, rect, TAU } from './engine/toon.js';
import { drawHand } from './engine/chars.js';
export const NAVY = '#3B4766';
function arm(ctx, sh, a1, a2, l1, l2, w, col, hand, side, skin, seed, hk = 1) {
  const el = [sh[0] + Math.cos(a1) * l1, sh[1] + Math.sin(a1) * l1], ha = [el[0] + Math.cos(a2) * l2, el[1] + Math.sin(a2) * l2];
  const P = spline([sh, [(sh[0] + el[0]) / 2, (sh[1] + el[1]) / 2], el, [(el[0] + ha[0]) / 2, (el[1] + ha[1]) / 2], ha], false, 6);
  ink(ctx, P, w + 9, { seed, taper: false, wob: 0.06 }); ink(ctx, P, w, { seed: seed + 1, taper: false, wob: 0.04, color: col });
  drawHand(ctx, ha[0], ha[1], a2, hand, side, hk, skin);
  return ha;
}
function shadow(ctx, rx) { ctx.save(); ctx.globalAlpha *= 0.16; ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(8, 2, rx, 13, 0, 0, TAU); ctx.fill(); ctx.restore(); }
// mắt + miệng dùng chung
function eyes(ctx, x, y, gap, r, o) {
  const [lx, ly] = o.look || [0, 0];
  for (const s of [-1, 1]) {
    const ex = x + s * gap + lx * 6, ey = y + ly * 6;
    if (o.blink || o.face === 'vui') ink(ctx, o.blink ? [[ex - r, ey], [ex + r, ey]] : ellipse(ex, ey + r * .5, r * 1.1, r * 1.1, 12, -Math.PI, 0), r * .55, { taper: false, seed: 5 });
    else shape(ctx, ellipse(ex, ey, r * .72, r, 16), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] });
  }
}
function mouth(ctx, x, y, w, face, talk) {
  if (talk) shape(ctx, ellipse(x, y, w * .5, w * (.16 + .3 * talk), 18), { fill: PAL.coralD, line: 4, grain: 0, off: [0, 0] });
  else if (face === 'vui') ink(ctx, ellipse(x, y - w * .25, w * .6, w * .42, 14, .25, Math.PI - .25), 6, { seed: 8 });
  else if (face === 'lo') ink(ctx, spline([[x - w * .5, y + 4], [x - w * .2, y - 7], [x + w * .15, y + 5], [x + w * .5, y - 5]], false, 5), 6, { seed: 8 });
  else if (face === 'buon') ink(ctx, ellipse(x, y + w * .35, w * .5, w * .36, 14, Math.PI + .3, TAU - .3), 6, { seed: 8 });
  else ink(ctx, [[x - w * .35, y], [x + w * .35, y - 2]], 6, { seed: 8 });
}
export function kySu(ctx, o) {
  const s = o.s ?? 1, face = o.face || 'thuong';
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.dir ?? 1), s); shadow(ctx, 110);
  const B = o.armB || [1.9, 1.7], F = o.armF || [1.2, 1.45];
  arm(ctx, [-62, -372], ...B, 96, 90, 27, PAL.white, o.handB || 'open', 1, PAL.skin, 20, 1.12);
  for (const [i, L] of [[[-58, -210], [-3, -210], [-14, -18], [-46, -18]], [[3, -210], [58, -210], [46, -18], [14, -18]]].entries()) {
    shape(ctx, L, { fill: NAVY, line: 4, seed: 30 + i, breaks: .1 });
    const fx = i ? 32 : -30; shape(ctx, spline([[fx - 22, -26], [fx + 12, -28], [fx + 38, -10], [fx + 34, 0], [fx - 22, 0]], true, 5), { fill: PAL.brown, line: 4, seed: 33 + i });
  }
  shape(ctx, rrect(-19, -424, 38, 50, 8), { fill: PAL.skin, line: 4, seed: 36 });
  const T = spline([[-66, -396], [0, -404], [66, -396], [74, -300], [66, -196], [-66, -196], [-74, -300]], true, 6);
  shape(ctx, T, { fill: PAL.coral, line: 4.5, seed: 37, breaks: .08, shade: [{ pts: [[36, -420], [90, -420], [90, -180], [30, -180]], color: PAL.coralD, alpha: .45 }] });
  shape(ctx, [[-20, -402], [20, -402], [0, -340]], { fill: PAL.white, line: 3, seed: 38 });
  for (const x of [-44, 44]) ink(ctx, [[x * .8, -398], [x, -300], [x, -200]], 15, { color: PAL.mustardL, taper: false, wob: .05, seed: 39 });
  ink(ctx, [[-70, -262], [70, -262]], 17, { color: PAL.mustardL, taper: false, wob: .05, seed: 40 });
  ink(ctx, [[0, -338], [0, -200]], 3.5, { seed: 41, breaks: .2 });
  // đầu
  ctx.save(); ctx.translate(0, -414); ctx.rotate(o.tilt || 0);
  shape(ctx, ellipse(-60, -62, 13, 18, 16), { fill: PAL.skinD, line: 4, seed: 42 });
  shape(ctx, spline([[-56, -104], [56, -104], [62, -50], [40, -4], [0, 8], [-40, -4], [-60, -50]], true, 7), { fill: PAL.skin, line: 4.5, seed: 43, breaks: .08 });
  eyes(ctx, 12, -68, 24, 9, o);
  const bw = face === 'lo' || face === 'buon' ? 7 : 0;
  ink(ctx, [[-26, -90 + bw * .2], [-4, -90 - bw]], 5, { seed: 44 }); ink(ctx, [[26, -90 - bw], [50, -90 + bw * .2]], 5, { seed: 45 });
  ink(ctx, spline([[16, -62], [30, -46], [15, -42]], false, 5), 4.5, { seed: 46 });
  mouth(ctx, 14, -22, 40, face, o.talk);
  shape(ctx, [...ellipse(0, -100, 76, 74, 30, Math.PI, TAU)], { fill: PAL.mustard, line: 4.5, seed: 47, breaks: .06, shade: [{ pts: [[24, -190], [90, -190], [90, -90], [36, -90]], color: PAL.mustardD, alpha: .5 }] });
  shape(ctx, rrect(-13, -186, 26, 88, 10), { fill: PAL.mustardL, line: 4, seed: 48 });
  shape(ctx, spline([[-82, -106], [40, -110], [104, -100], [104, -90], [-82, -92]], true, 5), { fill: PAL.mustard, line: 4.5, seed: 49 });
  ctx.restore();
  const h = arm(ctx, [62, -372], ...F, 96, 90, 27, PAL.white, o.handF || 'open', -1, PAL.skin, 50, 1.12);
  if (o.hold) { ctx.translate(h[0], h[1]); o.hold(ctx); }
  ctx.restore();
}
export function robot(ctx, o) {
  const s = o.s ?? 1;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.dir ?? 1), s); shadow(ctx, 120);
  for (const x of [-58, 58]) { shape(ctx, ellipse(x, -30, 32, 32, 30), { fill: PAL.inkSoft, line: 4.5, seed: 60 + x }); shape(ctx, ellipse(x, -30, 12, 12, 16), { fill: PAL.chrome, line: 3, seed: 62 + x }); }
  shape(ctx, rrect(-92, -74, 184, 34, 14), { fill: PAL.chrome, line: 4.5, seed: 64 });
  arm(ctx, [-100, -230], ...(o.armB || [2.0, 1.75]), 82, 78, 17, PAL.chrome, o.handB || 'open', 1, PAL.white, 66, 1.12);
  shape(ctx, spline([[-96, -282], [0, -292], [96, -282], [106, -180], [92, -74], [-92, -74], [-106, -180]], true, 6), { fill: PAL.teal, line: 5, seed: 68, breaks: .08, shade: [{ pts: [[48, -300], [120, -300], [120, -60], [40, -60]], color: PAL.tealD, alpha: .6 }] });
  shape(ctx, rrect(-54, -238, 108, 74, 12), { fill: PAL.paper, line: 4, seed: 69 });
  for (let i = 0; i < 3; i++) shape(ctx, ellipse(-30 + i * 30, -202, 9, 9, 14), { fill: [PAL.coral, PAL.mustard, PAL.tealD][i], line: 3, seed: 70 + i, grain: 0 });
  ink(ctx, [[-40, -118], [40, -118]], 5, { color: PAL.tealDD, seed: 73 });
  shape(ctx, rect(-20, -318, 40, 34), { fill: PAL.chrome, line: 4, seed: 74 });
  ctx.save(); ctx.translate(0, -312); ctx.rotate(o.tilt || 0);
  ink(ctx, [[0, -176], [0, -222]], 6, { seed: 75, taper: false }); shape(ctx, ellipse(0, -234, 16, 16, 20), { fill: o.den || PAL.coral, line: 4, seed: 76, grain: 0 });
  for (const x of [-1, 1]) shape(ctx, rrect(x > 0 ? 116 : -138, -118, 22, 58, 8), { fill: PAL.coral, line: 4, seed: 77 + x });
  shape(ctx, rrect(-118, -178, 236, 176, 38), { fill: PAL.teal, line: 5, seed: 79, breaks: .08, shade: [{ pts: [[70, -190], [130, -190], [130, 10], [58, 10]], color: PAL.tealD, alpha: .6 }] });
  shape(ctx, rrect(-90, -152, 180, 124, 26), { fill: PAL.white, line: 4, seed: 80, grain: .15 });
  eyes(ctx, 0, -100, 40, 14, o); mouth(ctx, 0, -56, 46, o.face || 'thuong', o.talk);
  ctx.restore();
  const h = arm(ctx, [100, -230], ...(o.armF || [1.14, 1.4]), 82, 78, 17, PAL.chrome, o.handF || 'open', -1, PAL.white, 84, 1.12);
  if (o.hold) { ctx.translate(h[0], h[1]); o.hold(ctx); }
  ctx.restore();
}
// Cô giảng viên: nhân vật dẫn chuyện, hợp với giọng đọc nữ.
export function coGiao(ctx, o) {
  const s = o.s ?? 1, face = o.face || 'thuong', AO = PAL.plum;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * (o.dir ?? 1), s); shadow(ctx, 95);
  const B = o.armB || [1.85, 1.65], F = o.armF || [1.2, 1.45];
  arm(ctx, [-54, -370], ...B, 92, 84, 25, AO, o.handB || 'open', 1, PAL.skin, 20, 1.02);
  for (const x of [-24, 24]) { ink(ctx, [[x, -130], [x, -26]], 27, { taper: false, wob: .04, seed: 21 }); ink(ctx, [[x, -130], [x, -26]], 19, { taper: false, wob: .04, seed: 22, color: PAL.skin }); shape(ctx, spline([[x - 18, -28], [x + 10, -30], [x + 38, -8], [x + 32, 0], [x - 18, 0]], true, 5), { fill: PAL.ink, line: 3, seed: 23 }); }
  shape(ctx, spline([[-54, -226], [54, -226], [64, -170], [58, -98], [-58, -98], [-64, -170]], true, 6), { fill: PAL.tealDD, line: 4.5, seed: 24, breaks: .08 });
  // tóc phía sau
  shape(ctx, spline([[-70, -500], [-40, -566], [16, -578], [66, -548], [84, -486], [84, -420], [70, -378], [30, -372], [-52, -374], [-82, -396], [-84, -450]], true, 7), { fill: PAL.hair, line: 4.5, seed: 25 });
  shape(ctx, rrect(-17, -424, 34, 52, 8), { fill: PAL.skin, line: 4, seed: 26 });
  shape(ctx, spline([[-58, -394], [0, -402], [58, -394], [64, -320], [50, -262], [60, -200], [-60, -200], [-50, -262], [-64, -320]], true, 6), { fill: AO, line: 4.5, seed: 27, breaks: .08, shade: [{ pts: [[30, -420], [90, -420], [90, -180], [26, -180]], color: PAL.ink, alpha: .14 }] });
  shape(ctx, [[-22, -401], [22, -401], [0, -296]], { fill: PAL.white, line: 3.5, seed: 28 });
  ink(ctx, [[-26, -400], [-30, -350], [0, -290]], 5, { seed: 29 }); ink(ctx, [[26, -400], [30, -350], [0, -290]], 5, { seed: 30 });
  for (const y of [-268, -236]) shape(ctx, ellipse(6, y, 6, 6, 12), { fill: PAL.mustard, line: 2.5, seed: 31, grain: 0, off: [0, 0] });
  ctx.save(); ctx.translate(0, -414); ctx.rotate(o.tilt || 0);
  shape(ctx, spline([[-54, -104], [54, -104], [60, -52], [40, -6], [6, 10], [-36, -4], [-58, -50]], true, 7), { fill: PAL.skin, line: 4.5, seed: 32, breaks: .08 });
  eyes(ctx, 14, -62, 24, 8.5, o);
  for (const x of [-10, 38]) ink(ctx, ellipse(x + (o.look?.[0] || 0) * 2, -62, 20, 19, 26), 4, { closed: true, seed: 33 }); ink(ctx, [[10, -64], [18, -64]], 4, { seed: 34, taper: false });
  const bw = face === 'lo' || face === 'buon' ? 6 : 0;
  ink(ctx, [[-24, -90 + bw * .2], [-2, -91 - bw]], 5, { seed: 35 }); ink(ctx, [[28, -91 - bw], [52, -90 + bw * .2]], 5, { seed: 36 });
  ink(ctx, spline([[15, -50], [25, -38], [14, -34]], false, 5), 4, { seed: 37 });
  if (o.talk) mouth(ctx, 14, -17, 36, face, o.talk); else { ctx.save(); mouth(ctx, 14, -17, 38, face === 'thuong' ? 'vui' : face, 0); ctx.restore(); }
  // tóc mái rẽ ngôi
  shape(ctx, spline([[-68, -58], [-72, -112], [-44, -156], [8, -166], [54, -146], [74, -102], [70, -62], [58, -96], [26, -122], [-6, -128], [-34, -108], [-56, -84]], true, 7), { fill: PAL.hair, line: 4, seed: 38 });
  ink(ctx, spline([[-30, -140], [4, -152], [40, -136]], false, 6), 4, { color: PAL.brownL, seed: 39 });
  shape(ctx, ellipse(-52, -30, 7, 7, 12), { fill: PAL.mustard, line: 2.5, seed: 40, grain: 0, off: [0, 0] });
  ctx.restore();
  const h = arm(ctx, [54, -370], ...F, 92, 84, 25, AO, o.handF || 'open', -1, PAL.skin, 50, 1.02);
  if (o.hold) { ctx.translate(h[0], h[1]); o.hold(ctx); }
  ctx.restore();
}

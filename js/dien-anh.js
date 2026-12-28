/* =========================================================
   dien-anh.js — Trang Điện ảnh: chuyển bài, câu hỏi, máy quay ảo và trò xếp cảnh.
   Biểu đồ: hàm veBieuDo dùng chung (chép từ vat-ly.js). Mỗi mô phỏng là một khối { … }, công thức tính ghi ở đầu khối.
   Nguồn ghi ở cuối mỗi bài trong dien-anh.html.
   ========================================================= */
{
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)];
  const ic = (t) => `<svg class="ic" aria-hidden="true"><use href="#i-${t}"/></svg>`;
  const vn = (x, n = 2) => x.toLocaleString('vi-VN', { minimumFractionDigits: n, maximumFractionDigits: n });
  const kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const doc = (k, m) => { try { return JSON.parse(localStorage.getItem(k)) ?? m; } catch (e) { return m; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- 2. Vui một chút khi làm đúng ----------
  const mung = (tu) => {
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) { /* bỏ qua */ }
    if (itDong || !tu) return;
    const r = tu.getBoundingClientRect(), lop = document.createElement('div'); lop.className = 'phao-giay'; lop.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 26; i++) {
      const m = document.createElement('i'), g = Math.random() * 6.28, x = 70 + Math.random() * 90;
      m.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + 24}px;background:${['#2f9e7a', '#e0892b', '#7c5cff', '#ffd38a', '#d94f3d', '#2b86d9'][i % 6]};--dx:${Math.cos(g) * x | 0}px;--dy:${(Math.sin(g) * x * .7 - 60) | 0}px;--q:${Math.random() * 720 - 360 | 0}deg`;
      lop.append(m);
    }
    document.body.append(lop); setTimeout(() => lop.remove(), 1400);
  };
  // Thử thách: đạt một lần là giữ
  const thuThach = (mp, ma) => {
    const p = $('.thu-thach', mp), daCo = doc('hlt-dien-thach', []);
    const xong = (vui) => { p.classList.add('dat'); $('.kq', p).textContent = ' ' + p.dataset.dat; if (vui) mung(p); };
    if (daCo.includes(ma)) xong(false);
    return (dat) => { if (!dat || p.classList.contains('dat')) return; xong(true); const d = doc('hlt-dien-thach', []); if (!d.includes(ma)) ghi('hlt-dien-thach', [...d, ma]); };
  };

  // ---------- 3. Biểu đồ dùng chung ----------
  /* o = { x:[đầu, cuối, bước vạch, tên trục], y:[…], tx, ty: số lẻ, day:[{ten, mau, f, nhanTai}], moc:{x, y}|null,
           chong: true nếu là miền chồng (100 %), dai: hàm vẽ thêm, bang: các giá trị x trong bảng } */
  const mauBD = (k) => `var(--dl${k})`;
  const veBieuDo = (fig, o) => {
    const cho = $('.ve', fig), W = Math.max(280, cho.clientWidth || 640), H = W < 480 ? 250 : 290;
    const L = o.trai || 46, R = 14, T = 26, B = 44, [x0, x1, bx, tenX] = o.x, [y0, y1, by, tenY] = o.y;
    const X = (v) => L + (v - x0) / (x1 - x0) * (W - L - R), Y = (v) => H - B - (v - y0) / (y1 - y0) * (H - T - B);
    let s = `<text x="4" y="14">${tenY}</text>`;
    for (let v = y0; v <= y1 + 1e-9; v += by) s += `<path class="luoi" d="M${L} ${Y(v)}H${W - R}"/><text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end">${vn(v, o.ly ?? 0)}</text>`;
    const thua = Math.ceil(((x1 - x0) / bx) / (W < 420 ? 5 : 9));
    for (let v = x0, k = 0; v <= x1 + 1e-9; v += bx, k++) if (k % thua === 0) s += `<text x="${X(v)}" y="${H - B + 19}" text-anchor="middle">${vn(v, o.lx ?? 0)}</text>`;
    s += `<text x="${(L + W - R) / 2}" y="${H - 5}" text-anchor="middle">${tenX}</text><path class="truc" d="M${L} ${Y(y0)}H${W - R}"/>`;
    if (o.dai) s += o.dai(X, Y);
    const n = 120, xs = Array.from({ length: n + 1 }, (_, i) => x0 + (x1 - x0) * i / n);
    if (o.chong) {
      let day0 = xs.map(() => 0);
      for (const d of o.day) {
        const tren = xs.map((x, i) => day0[i] + d.f(x));
        s += `<path d="M${xs.map((x, i) => `${X(x).toFixed(1)} ${Y(tren[i]).toFixed(1)}`).join('L')}L${xs.map((x, i) => `${X(x).toFixed(1)} ${Y(day0[i]).toFixed(1)}`).reverse().join('L')}Z" fill="${mauBD(d.mau)}" stroke="var(--mat)" stroke-width="2"/>`;
        day0 = tren;
      }
    } else for (const d of o.day) {
      let p = '', but = false;
      for (const x of xs) { const y = d.f(x); if (y == null || y > y1 + 1e-9 || y < y0 - 1e-9) { if (but && y > y1) p += `L${X(x).toFixed(1)} ${T}`; but = false; continue; } p += `${but ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)}`; but = true; }
      s += `<path d="${p}" fill="none" stroke="${mauBD(d.mau)}" stroke-width="${d.nhat ? 1.6 : 2.6}" ${d.nhat ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
      if (d.nhan) { const [nx, ny, neo] = d.nhan; s += `<text class="nhan" x="${X(nx)}" y="${Y(ny)}" text-anchor="${neo || 'start'}">${d.ten}</text>`; }
    }
    if (o.moc) s += `<path class="soi" d="M${X(o.moc.x)} ${T}V${Y(y0)}"/>` + (o.moc.y == null ? '' : `<circle cx="${X(o.moc.x)}" cy="${Math.max(T, Y(o.moc.y))}" r="6" fill="${mauBD(o.moc.mau || 1)}" stroke="var(--mat)" stroke-width="2"/>`);
    s += '<path class="soi chi" d=""/>';
    let cg = $('.cg', fig); if (!cg) { cg = document.createElement('div'); cg.className = 'cg'; cho.before(cg); }
    cg.innerHTML = o.day.length > 1 ? o.day.map(d => `<span><i style="background:${mauBD(d.mau)}"></i>${d.ten}</span>`).join('') : '';
    cho.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.ten}">${s}</svg><div class="bd-hop" hidden></div>`;
    const hop = $('.bd-hop', cho), chi = $('.chi', cho);
    const dong = (x) => o.day.map(d => { const y = d.f(x); return y == null ? '' : `<i style="background:${mauBD(d.mau)}"></i>${d.ten}: <b>${vn(y, o.ty ?? 1)}</b>${o.dv || ''}`; }).filter(Boolean).join('<br>');
    const xem = (ev) => {
      const r = cho.getBoundingClientRect(), px = (ev.clientX - r.left) * W / r.width, x = kep(x0 + (px - L) / (W - L - R) * (x1 - x0), x0, x1);
      hop.hidden = false; hop.innerHTML = `${o.tenX || tenX}: <b>${vn(x, o.tx ?? 1)}</b><br>${dong(x)}`;
      chi.setAttribute('d', `M${X(x)} ${T}V${Y(y0)}`);
      const trai = X(x) + 12; hop.style.left = (trai + hop.offsetWidth > W ? Math.max(0, X(x) - hop.offsetWidth - 12) : trai) + 'px';
    };
    cho.onpointermove = cho.onpointerdown = xem; cho.onpointerleave = () => { hop.hidden = true; chi.setAttribute('d', ''); };
    const bang = $('.bang', fig);
    bang.innerHTML = `<table><thead><tr><th>${o.tenX || tenX}</th>${o.day.map(d => `<th>${d.ten}</th>`).join('')}</tr></thead><tbody>${o.bang.map(x => `<tr><td>${vn(x, o.tx ?? 1)}</td>${o.day.map(d => { const y = d.f(x); return `<td>${y == null ? '' : vn(y, o.ty ?? 1)}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  };
  const HINH = {};                                     // mã bài → hàm vẽ lại khi mở bài hoặc đổi cỡ màn hình

  // Khung chung cho mọi mô phỏng: nối thanh trượt, nút chọn với hàm vẽ
  const noiNut = (mp, ve) => {
    for (const i of $$('input[type=range]', mp)) i.addEventListener('input', ve);
    for (const h of $$('.kp-chon', mp)) h.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of $$('button', h)) x.setAttribute('aria-pressed', x === b); ve();
    });
  };
  const chon = (mp, ten) => $(`.kp-chon[data-ten=${ten}] [aria-pressed=true]`, mp).dataset.gt;
  const so = (mp, ds) => { for (const [k, v] of Object.entries(ds)) $(`[data-so=${k}]`, mp).textContent = v; };
  // Chạy hình theo thời gian: f(giây) trả về true khi xong
  const chay = (mp, f, xong) => {
    const ma = mp.lanChay = (mp.lanChay || 0) + 1; let dau = null;
    const k = (t) => { if (mp.lanChay !== ma || !mp.offsetParent) return; dau ??= t; if (f((t - dau) / 1000)) xong?.(); else requestAnimationFrame(k); };
    requestAnimationFrame(k);
  };

  const ty = (x) => vn(x, 0) + ' tỷ';
  const tien = (trieu) => trieu >= 1000 ? vn(trieu / 1000, trieu % 1000 ? 2 : 0) + ' tỷ' : vn(trieu, 0) + ' triệu';
  const tron = (x) => { const m = 10 ** Math.floor(Math.log10(Math.max(1, x))); return Math.ceil(x / m) * m; };

  const dang = (mp, ma, ve) => { noiNut(mp, ve); (HINH[ma] ||= []).push(ve); };
  const ra = (mp, ds) => { for (const [k, v] of Object.entries(ds)) $(`[data-ra=${k}]`, mp).textContent = v; };
  const gia = (mp, k) => +$(`[name=${k}]`, mp).value;

  // ---------- Bài 1. Máy quay ảo: cỡ cảnh, góc máy, tỷ lệ khung ----------
  /* Cả cảnh vẽ trên một tấm lớn 640 × 400. Máy quay "cắt" một khung chữ nhật trên tấm đó bằng viewBox:
     cỡ cảnh càng gần thì khung càng nhỏ, chỉ quanh mặt anh Tôn.
     Góc máy đổi đường chân trời (chính là độ cao của máy) và dáng người:
     máy thấp thì chân trời hạ xuống, người vươn cao hơn; máy cao thì ngược lại. */
  const CO = [
    { ten: 'Toàn cảnh', thay: 'Cả công trường, anh Tôn chỉ là một chấm nhỏ', cam: 'Biết mình đang ở đâu. Nhân vật nhỏ giữa bối cảnh' },
    { ten: 'Toàn', thay: 'Cả người anh Tôn, từ mũ tới chân', cam: 'Thấy dáng đứng, cử chỉ và khoảng không quanh nhân vật' },
    { ten: 'Trung cảnh', thay: 'Từ thắt lưng trở lên', cam: 'Gần như đang đứng nói chuyện với anh Tôn' },
    { ten: 'Cận cảnh', thay: 'Khuôn mặt anh Tôn', cam: 'Đọc được cảm xúc, thấy gần gũi' },
    { ten: 'Đặc tả', thay: 'Chỉ còn đôi mắt', cam: 'Rất căng, rất mạnh. Dành cho khoảnh khắc quan trọng' },
  ];
  // khung quanh anh Tôn, tính theo tọa độ của người (chân ở 0, đỉnh mũ ở −150): [tâm dọc, chiều cao]
  const KHUNG = [null, [-76, 172], [-112, 86], [-131, 46], [-131, 18]];
  const GOC = {
    cao: { ten: 'Góc cao', cam: 'Máy nhìn xuống làm anh trông nhỏ, yếu thế', ct: 140, chan: 330, sy: 0.84, nghieng: -1 },
    ngang: { ten: 'Ngang tầm mắt', cam: 'Bình thường, như đứng đối diện anh', ct: 262, chan: 360, sy: 1, nghieng: 0 },
    thap: { ten: 'Góc thấp', cam: 'Máy nhìn lên làm anh cao lớn, vững chãi', ct: 352, chan: 388, sy: 1.12, nghieng: 1 },
  };
  const TL = { 169: 16 / 9, 916: 9 / 16, 239: 2.39 };
  let VE_ID = 0;
  // Đặc tả đôi mắt anh Tôn, vẽ nét theo đúng nhân vật: tóc đen lởm chởm dưới vành mũ trắng, mắt nâu đậm có ánh sáng
  const MAT1 = (x, lat) => `<g transform="translate(${x} 104)${lat ? ' scale(-1 1)' : ''}"><path d="M-34 -36q30 -12 62 2" stroke="#1b1410" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M-36 4q34 -34 70 -4q-34 22 -70 4z" fill="#fff"/><circle cx="0" cy="0" r="17" fill="#5a3824"/><circle cx="0" cy="0" r="9" fill="#1b1410"/><circle cx="-6" cy="-7" r="5" fill="#fff"/><circle cx="6" cy="6" r="2.2" fill="#fff" opacity=".8"/>
    <path d="M-38 4q36 -38 74 -6" stroke="#1b1410" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30 12q30 12 60 -4" stroke="#7a4a32" stroke-width="2" fill="none"/></g>`;
  const MAT_GAN = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><rect width="320" height="180" fill="#f6d3b4"/><rect y="150" width="320" height="30" fill="#efc39f"/>
    <path d="M0 0H320V40Q290 70 262 46Q250 72 226 50Q214 76 192 52Q178 74 160 54Q142 76 128 52Q108 74 94 48Q74 72 58 46Q30 70 0 40Z" fill="#1d1a1f"/>
    <path d="M0 0H320V20H0Z" fill="#f4f4f2"/><path d="M0 20H320" stroke="#1b1410" stroke-width="4"/>
    ${MAT1(108)}${MAT1(212, true)}<path d="M160 122q-6 26 2 34" stroke="#c98d6c" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const veCanh = (c, g, tl) => {
    const G = GOC[g], r = TL[tl], ct = G.ct, n = G.nghieng;
    // Khung cắt
    let cx = 320, cy = 200, h = 400;
    if (KHUNG[c]) { cy = G.chan + KHUNG[c][0] * G.sy; h = KHUNG[c][1] * G.sy; }
    let w = h * r; if (w > 640) { w = 640; h = 640 / r; }
    if (!KHUNG[c]) cy = Math.max(h / 2, Math.min(400, G.chan + 24) - h / 2);   // toàn cảnh: giữ chân anh Tôn trong khung
    // Nhà đang xây: máy thấp thì đỉnh nhà chụm lại, máy cao thì chân nhà chụm lại
    const day = ct + 16, cao = 230 * (g === 'thap' ? 1.15 : g === 'cao' ? 0.65 : 1), dinh = day - cao, co = 18 * n;
    let nha = `<path d="M${36 + co} ${dinh}H${204 - co}L${206} ${day}H${34}Z" fill="#ebe3d6" stroke="#3a2b20" stroke-width="2.4" stroke-linejoin="round"/>`;
    for (let k = 1; k < 6; k++) { const y = day - cao * k / 6, l = 34 + (co + 2) * k / 6, rr = 206 - (co + 2) * k / 6; nha += `<path d="M${l} ${y}H${rr}" stroke="#7a6a58" stroke-width="2"/>`; }
    for (const x of [76, 120, 164]) nha += `<path d="M${x} ${day}L${x + (120 - x) * co / 90} ${dinh}" stroke="#7a6a58" stroke-width="2"/>`;
    for (const x of [48, 70, 92, 150, 172, 194]) nha += `<path d="M${x + co * (120 - x) / 90} ${dinh}v-16" stroke="#b3402e" stroke-width="2" stroke-linecap="round"/>`;
    // Cần trục
    const cd = ct + 12, ch = 200 * (g === 'thap' ? 1.15 : g === 'cao' ? 0.6 : 1), ctop = cd - ch;
    const cau = `<g stroke="#e0892b" stroke-width="3" fill="none" stroke-linejoin="round"><path d="M520 ${cd}L${526 + 4 * n} ${ctop}M540 ${cd}L${534 - 4 * n} ${ctop}"/>
      <path d="M${430} ${ctop}H${630}M${530} ${ctop}L${530} ${ctop - 22}L${440} ${ctop}M${530} ${ctop - 22}L${620} ${ctop}"/><path d="M${470} ${ctop}v46" stroke-width="2"/></g>
      <rect x="${462}" y="${ctop + 46}" width="16" height="10" fill="#7a6a58"/>`;
    // Mặt đất và vạch kẻ chạy về điểm tụ trên đường chân trời
    let dat = `<rect x="0" y="${ct}" width="640" height="${400 - ct + 40}" fill="#dcc7a1"/>`;
    for (const x of [-400, -120, 160, 480, 760, 1040]) dat += `<path d="M320 ${ct}L${x} 440" stroke="#c9ab7c" stroke-width="2"/>`;
    // Anh Tôn: chân tại (320, chan), giãn dọc theo góc máy
    // Anh Tôn (ảnh nét manga cao 150): chân tại (320, chan), giãn dọc theo góc máy
    const TW = 150 * 0.3076062639821029;
    const nguoi = `<g transform="translate(320 ${G.chan}) scale(1 ${G.sy})"><ellipse cx="0" cy="0" rx="${g === 'cao' ? 40 : 30}" ry="${g === 'cao' ? 8 : 5}" fill="#1b1410" opacity=".2"/>` +
      `<image href="anh/nv/ton-dung.webp" x="${-TW / 2}" y="-150" width="${TW}" height="150" preserveAspectRatio="none"/></g>`;
    if (c === 4) return MAT_GAN;                                    // đặc tả: vẽ riêng đôi mắt cho nét, không phóng ảnh
    const id = 'vc' + (++VE_ID);
    const xa = [[150, 34], [186, 58], [226, 40], [262, 72], [300, 46], [338, 64], [380, 38], [612, 52]].map(([x, h]) => `<rect x="${x}" y="${ct - h}" width="34" height="${h}" fill="#b6cedd"/><path d="M${x + 8} ${ct - h + 10}h6M${x + 20} ${ct - h + 10}h6M${x + 8} ${ct - h + 22}h6" stroke="#a3bccd" stroke-width="4"/>`).join('');
    const coc = (x, y) => `<g transform="translate(${x} ${y})" stroke="#3a2b20" stroke-width="2" stroke-linejoin="round"><path d="M-12 0L0 -34L12 0Z" fill="#ff7a2f"/><path d="M-7 -14H7" stroke="#fff" stroke-width="4"/><path d="M-16 0H16" stroke-width="3"/></g>`;
    const tien = coc(236, G.chan + 18) + coc(418, G.chan + 26) + `<g stroke="#3a2b20" stroke-width="2"><path d="M470 ${G.chan + 30}l70 -8M470 ${G.chan + 36}l70 -8M470 ${G.chan + 42}l70 -8" stroke="#7a6a58" stroke-width="4"/></g>`;
    const troi = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc6ea"/><stop offset="1" stop-color="#dff0f9"/></linearGradient></defs><rect x="0" y="0" width="640" height="${ct + 2}" fill="url(#${id})"/><circle cx="560" cy="${Math.max(40, ct - 190)}" r="26" fill="#ffd38a"/>
      <path d="M60 60q20-14 40 0q16-10 30 4H60z" fill="#fff" opacity=".9"/><path d="M300 34q20-14 40 0q16-10 30 4H300z" fill="#fff" opacity=".9"/>`;
    return `<svg viewBox="${(cx - w / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid slice">${troi}${xa}${dat}${nha}${cau}${tien}${nguoi}</svg>`;
  };
  {
    const mp = $('#mp-1'), dat = thuThach(mp, 1), khung = $('.khung-may', mp);
    const ve = () => {
      const c = gia(mp, 'c'), g = chon(mp, 'goc'), tl = chon(mp, 'tl');
      khung.dataset.tl = tl; $('.km-hinh', khung).innerHTML = veCanh(c, g, tl);
      ra(mp, { c: CO[c].ten });
      so(mp, { ten: `${CO[c].ten} · ${GOC[g].ten}`, thay: CO[c].thay, cam: c === 0 ? CO[c].cam : `${CO[c].cam}. ${GOC[g].cam}` });
      dat(g === 'thap' && (c === 1 || c === 2));
    };
    dang(mp, 'bai-1', ve);
  }

  // ---------- Bài 1. Xếp bốn cảnh mở đầu ----------
  // Đáp án: toàn cảnh (0) → toàn (1) → trung (2) → cận (3). Thẻ hiện ra theo thứ tự xáo trộn cố định.
  {
    const mp = $('#mp-1b'), dat = thuThach(mp, 2), xep = $('.xep', mp), kq = $('.xep-kq', mp);
    const THE = [
      { c: 2, chu: 'Anh Tôn đứng trước giàn giáo, thấy từ thắt lưng' },
      { c: 0, chu: 'Cả công trường lúc sáng sớm' },
      { c: 3, chu: 'Gương mặt anh Tôn ngước nhìn lên' },
      { c: 1, chu: 'Anh Tôn bước vào, thấy cả người' },
    ];
    let thuTu = [];
    const veThe = () => {
      xep.innerHTML = THE.map((t, i) => { const k = thuTu.indexOf(i); return `<button type="button" data-i="${i}" aria-pressed="${k >= 0}">
        <span class="xep-hinh" aria-hidden="true">${veCanh(t.c, 'ngang', '169')}</span><span class="xep-chu">${t.chu}</span>${k >= 0 ? `<b class="xep-so">${k + 1}</b>` : ''}</button>`; }).join('');
    };
    xep.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const i = +b.dataset.i; if (thuTu.includes(i)) return;
      thuTu.push(i); veThe();
      if (thuTu.length < 4) { kq.textContent = `Đã chọn ${thuTu.length}/4 cảnh.`; return; }
      const dung = thuTu.every((k, n) => THE[k].c === n);
      kq.textContent = dung ? 'Đúng thứ tự: xa nhất trước, gần nhất sau.' : 'Chưa đúng. Gợi ý: cảnh đầu cho biết đang ở đâu, cảnh cuối gần nhân vật nhất. Bấm Xếp lại để thử lần nữa.';
      dat(dung);
    });
    $('.xep-lai', mp).addEventListener('click', () => { thuTu = []; kq.textContent = ''; veThe(); });
    veThe();
  }


  // ---------- Hình dùng chung: anh Tôn (chân tại x, y; s = 1 thì cao khoảng 136) ----------
  // o.nhin: −1 nhìn trái, 1 nhìn phải; o.mat: vui, binh, so, buon; o.mu, o.ao: màu mũ, màu áo; o.tay: xuoi, vay
  const MAT = {
    vui: '<path d="M-8 -80q8 6 16 0" fill="none" stroke-width="2"/>',
    binh: '<path d="M-7 -79h14" fill="none" stroke-width="2"/>',
    so: '<ellipse cx="0" cy="-78" rx="4.5" ry="6" fill="#3a2b20"/>',
    buon: '<path d="M-8 -76q8 -6 16 0" fill="none" stroke-width="2"/>',
  };
  const thoCu = (x, y, s = 1, o = {}) => {
    const n = o.nhin || 0, mat = o.mat || 'vui', tay = o.tay === 'vay' ? 'M-36 -70L-54 -40M36 -70L52 -98' : 'M-36 -70L-50 -36M36 -70L50 -36';
    const may = o.mat === 'so' ? 'M-19 -109q6-5 12 -1M7 -110q6-4 12 1' : 'M-19 -105q6-4 12 0M7 -105q6-4 12 0';
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#3a2b20" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="3" rx="32" ry="5" fill="#0002" stroke="none"/>
      <path d="M-12 -10V0M12 -10V0${tay}" fill="none"/>
      <ellipse cx="0" cy="-62" rx="36" ry="58" fill="${o.da || '#ffd38a'}"/>
      <path d="M-35 -44q35 18 70 0v22q-35 16-70 0z" fill="${o.ao || '#ff9f43'}"/>
      <path d="M-31 -112q31-40 62 0z" fill="${o.mu || '#ffd23f'}"/><path d="M-38 -112h76" stroke-width="3"/>
      <ellipse cx="-12" cy="-94" rx="6" ry="7" fill="#fff"/><ellipse cx="12" cy="-94" rx="6" ry="7" fill="#fff"/>
      <circle cx="${-12 + n * 2.4}" cy="-93" r="3.2" fill="#3a2b20" stroke="none"/><circle cx="${12 + n * 2.4}" cy="-93" r="3.2" fill="#3a2b20" stroke="none"/>
      <path d="${may}" fill="none" stroke-width="2"/>${MAT[mat]}</g>`;
  };
  // Anh Tôn nhìn từ sau lưng
  // ---------- Nhân vật nét manga (ảnh nền trong suốt trong anh/nv/): anh Tôn kỹ sư, cô Mi đạo diễn ----------
  /* nv(k, x, y, cao, o): chân giữa tại (x, y), cao = chiều cao người đứng thẳng.
     o.lat lật ngang; o.toi vẽ thành bóng tối (người quay lưng gần máy, hoặc đứng ngược sáng). */
  const NV_K = {"ton-dung":[275,894],"ton-like":[309,898],"ton-nghi":[251,900],"ton-chi":[313,900],"ton-chay":[615,845],"ton-hoang":[305,894],"ton-quay":[330,900],"ton-buon":[273,894],"ton-sau":[285,893],"mi-dung":[237,895],"mi-loa":[314,900],"mi-bang":[241,900],"mi-vay":[291,896],"mi-dt":[299,900],"mi-reo":[317,905],"mi-quy":[376,677],"mi-la":[252,900],"mi-buon":[223,884],"mi-sau":[234,892]};
  const NV_HS = { 'mi-quy': .752, 'ton-chay': .939 };
  let NV_ID = 0;
  const nv = (k, x, y, cao, o = {}) => {
    const [w, h] = NV_K[k], c = cao * (NV_HS[k] || 1), ww = w * c / h;
    let loc = '', dl = '';
    if (o.toi) { const id = 'nvt' + (++NV_ID); dl = `<filter id="${id}"><feColorMatrix type="matrix" values="0 0 0 0 .16 0 0 0 0 .13 0 0 0 0 .12 0 0 0 1 0"/></filter>`; loc = ` filter="url(#${id})"`; }
    return `<g transform="translate(${x} ${y})${o.lat ? ' scale(-1 1)' : ''}">${dl}${o.bong === false ? '' : `<ellipse cx="0" cy="0" rx="${(ww * .42).toFixed(1)}" ry="${(c * .025 + 2).toFixed(1)}" fill="#1b1410" opacity=".18"/>`}` +
      `<image href="anh/nv/${k}.webp" x="${(-ww / 2).toFixed(1)}" y="${(-c).toFixed(1)}" width="${ww.toFixed(1)}" height="${c.toFixed(1)}" preserveAspectRatio="none"${loc}/></g>`;
  };
  /* nvSang: nhân vật kèm bóng và viền sáng chỉ phủ lên người (mặt nạ lấy từ chính ảnh, nên bóng đi theo dáng).
     o.huong: 'trai' (đèn bên trái, bóng phủ bên phải), 'tren', 'duoi'; o.toi: độ tối phía khuất 0…1; o.mo: tối đều cả người; o.vien: viền sáng 0…1. */
  const nvSang = (k, x, y, cao, o = {}) => {
    const [w, h] = NV_K[k], c = cao * (NV_HS[k] || 1), ww = w * c / h, id = 'ns' + (++NV_ID), x0 = x - ww / 2, y0 = y - c;
    const anh = (loc) => `<image href="anh/nv/${k}.webp" x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${ww.toFixed(1)}" height="${c.toFixed(1)}" preserveAspectRatio="none"${loc}${o.lat ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ''}/>`;
    const huong = o.huong === 'tren' ? 'x1="0" y1="0" x2="0" y2="1"' : o.huong === 'duoi' ? 'x1="0" y1="1" x2="0" y2="0"' : 'x1="0" y1="0" x2="1" y2="0"';
    const vung = `x="${x0.toFixed(1)}" y="${y0.toFixed(1)}" width="${ww.toFixed(1)}" height="${c.toFixed(1)}"`;
    return `<defs><filter id="${id}t"><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>
      <mask id="${id}m" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000">${anh(` filter="url(#${id}t)"`)}</mask>
      <linearGradient id="${id}g" ${huong}><stop offset="${o.giua || .38}" stop-color="#000" stop-opacity="0"/><stop offset="${(o.giua || .38) + .24}" stop-color="#000" stop-opacity="${(o.toi || 0).toFixed(2)}"/></linearGradient>
      <linearGradient id="${id}v" ${huong}><stop offset="0" stop-color="#fff6c8" stop-opacity="${(o.vien || 0).toFixed(2)}"/><stop offset=".12" stop-color="#fff6c8" stop-opacity="0"/></linearGradient></defs>
      ${o.bong === false ? '' : `<ellipse cx="${x}" cy="${y}" rx="${(ww * .4).toFixed(1)}" ry="${(c * .022 + 2).toFixed(1)}" fill="#1b1410" opacity=".18"/>`}${anh('')}
      <g mask="url(#${id}m)"><rect ${vung} fill="url(#${id}g)"/>${o.mo ? `<rect ${vung} fill="#000" opacity="${o.mo.toFixed(2)}"/>` : ''}${o.vien ? `<rect ${vung} fill="url(#${id}v)"/>` : ''}</g>`;
  };
  // tho, thoSau, coMi giữ tên cũ để các truyện, hình và mô phỏng gọi như trước. s = 1 cao khoảng 136.
  const tho = (x, y, s = 1, o = {}) => {
    if (o.mu || o.ao) return coMi(x, y, s, o);                      // người thứ hai trong cảnh: cô Mi
    const k = o.dang ? 'ton-' + o.dang : o.mat === 'so' ? 'ton-hoang' : o.mat === 'buon' ? 'ton-buon' : o.mat === 'binh' ? 'ton-nghi' : o.tay === 'vay' ? 'ton-like' : 'ton-dung';
    return nv(k, x, y, 150 * s, { lat: (o.nhin || 0) < 0, toi: o.toi });
  };
  const thoSau = (x, y, s = 1, o = {}) => nv(o.mu || o.ao ? 'mi-sau' : 'ton-sau', x, y, (o.mu || o.ao ? 142 : 150) * s, { bong: false });
  const thoSauCu = (x, y, s = 1, o = {}) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#3a2b20" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="3" rx="32" ry="5" fill="#0002" stroke="none"/><path d="M-12 -10V0M12 -10V0M-36 -70L-50 -36M36 -70L50 -36" fill="none"/>
      <ellipse cx="0" cy="-62" rx="36" ry="58" fill="${o.da || '#ffd38a'}"/>
      <path d="M-35 -44q35 18 70 0v22q-35 16-70 0z" fill="${o.ao || '#ff9f43'}"/><path d="M-35 -32q35 14 70 0" stroke="#fff6df" stroke-width="3" fill="none"/>
      <path d="M-31 -112q31-40 62 0z" fill="${o.mu || '#ffd23f'}"/><path d="M-38 -112h76" stroke-width="3"/><path d="M-22 -104q22 8 44 0" fill="none" stroke-width="2"/></g>`;
  const khungSvg = (vb, than, nhan) => `<svg viewBox="${vb}" role="img" aria-label="${nhan}" preserveAspectRatio="xMidYMid meet">${than}</svg>`;

  // ---------- Truyện tranh đầu mỗi bài ----------
  /* Ba nhân vật tự vẽ của trang: anh Tôn (kỹ sư, mũ bảo hộ trắng), cô Mi (đạo diễn, mũ nồi tím), vẽ nét manga trong anh/nv/, mèo Pi (quay phim).
     truyen(k, [khung…]) xếp 2 hoặc 3 khung truyện trong hình 360 × 220, nền chấm bi như truyện tranh in.
     Mỗi khung là chuỗi SVG vẽ trong tọa độ riêng của khung (0…W, 0…H). */
  const coMi = (x, y, s = 1, o = {}) => {
    const k = o.dang ? 'mi-' + o.dang : o.cam === 'loa' ? 'mi-loa' : o.cam === 'bang' ? 'mi-bang' : o.cam === 'dt' ? 'mi-dt' : o.mat === 'la' ? 'mi-reo' : o.mat === 'so' ? 'mi-la' : o.mat === 'buon' ? 'mi-buon' : o.mat === 'vui' ? 'mi-vay' : 'mi-dung';
    return nv(k, x, y, 142 * s, { lat: (o.nhin || 0) < 0, toi: o.toi });
  };
  const coMiCu = (x, y, s = 1, o = {}) => {
    const n = o.nhin || 0, cam = o.cam || '';
    const mieng = { vui: '<path d="M-7 -78q7 6 14 0" fill="none" stroke-width="2"/>', so: '<ellipse cx="0" cy="-77" rx="4" ry="5.5" fill="#3a2b20"/>', la: '<path d="M-8 -80q8 10 16 0z" fill="#b3402e"/>' }[o.mat || 'vui'];
    const do_ = {
      loa: '<path d="M30 -70l26 -14v30z" fill="#ffd23f"/><path d="M24 -72h8v8h-8z" fill="#3a2b20"/>',
      bang: '<g transform="translate(40 -64) rotate(-12)"><rect x="-14" y="-8" width="28" height="20" fill="#3a2b20"/><path d="M-14 -8l28 -8v6l-28 8z" fill="#fffaf3"/><path d="M-8 -10l4 6M2 -13l4 6" stroke="#3a2b20" stroke-width="2"/></g>',
      but: '<path d="M30 -64l22 -22" stroke="#e0892b" stroke-width="5"/>',
    }[cam] || '';
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#3a2b20" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="3" rx="28" ry="5" fill="#0002" stroke="none"/><path d="M-11 -8V0M11 -8V0M-32 -62L-46 -34M32 -64L44 -70" fill="none"/>
      <path d="M-34 -46q34 -26 68 0l6 40q-40 12 -80 0z" fill="#c9b8ff"/>
      <ellipse cx="0" cy="-86" rx="30" ry="34" fill="#ffe0cc"/>
      <path d="M-30 -86q-4 -34 30 -36q34 2 30 36q-6 -20 -30 -22q-24 2 -30 22z" fill="#3a2b20"/>
      <ellipse cx="4" cy="-120" rx="30" ry="9" fill="#7c5cff" transform="rotate(-8 4 -120)"/><circle cx="6" cy="-131" r="4" fill="#7c5cff"/>
      <ellipse cx="-10" cy="-88" rx="5" ry="6" fill="#fff"/><ellipse cx="10" cy="-88" rx="5" ry="6" fill="#fff"/>
      <circle cx="${-10 + n * 2}" cy="-87" r="2.8" fill="#3a2b20" stroke="none"/><circle cx="${10 + n * 2}" cy="-87" r="2.8" fill="#3a2b20" stroke="none"/>
      <circle cx="-19" cy="-78" r="3.5" fill="#ffb3a6" stroke="none" opacity=".8"/><circle cx="19" cy="-78" r="3.5" fill="#ffb3a6" stroke="none" opacity=".8"/>${mieng}${do_}</g>`;
  };
  const meo = (x, y, s = 1, o = {}) => {
    const so_ = o.mat === 'so', may = o.may !== false;
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#3a2b20" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="3" rx="24" ry="4" fill="#0002" stroke="none"/><path d="M20 -14q26 -6 18 -34" fill="none" stroke-width="5" stroke="#e8964a"/><path d="M20 -14q26 -6 18 -34" fill="none" stroke-width="1.5"/>
      <ellipse cx="0" cy="-22" rx="22" ry="22" fill="#ffb36b"/>
      ${so_ ? '<path d="M-26 -40l-8 -6M26 -40l8 -6M-24 -20l-10 0M24 -20l10 0" fill="none"/>' : ''}
      <path d="M-22 -62l4 -20l12 12zM22 -62l-4 -20l-12 12z" fill="#ffb36b"/>
      <ellipse cx="0" cy="-56" rx="24" ry="20" fill="#ffb36b"/>
      ${so_ ? '<circle cx="-9" cy="-58" r="6.5" fill="#fff"/><circle cx="9" cy="-58" r="6.5" fill="#fff"/><circle cx="-9" cy="-58" r="2" fill="#3a2b20"/><circle cx="9" cy="-58" r="2" fill="#3a2b20"/>'
        : '<path d="M-13 -58q4 -4 8 0M5 -58q4 -4 8 0" fill="none" stroke-width="2"/>'}
      <path d="M-3 -50l3 3 3 -3z" fill="#d94f3d" stroke-width="1.5"/><path d="M-6 -44q6 4 12 0" fill="none" stroke-width="1.8"/>
      <path d="M-14 -48h-14M-14 -45l-13 4M14 -48h14M14 -45l13 4" stroke-width="1.2"/>
      ${may ? '<rect x="-34" y="-36" width="26" height="18" rx="4" fill="#3a2b20"/><circle cx="-38" cy="-27" r="6" fill="#7a6a58"/><path d="M-30 -36l4 -8h10l4 8" fill="#3a2b20"/>' : ''}</g>`;
  };
  // Bong bóng lời: dòng chữ đậm 11,5; đuôi chỉ về (dx, dy) tính từ góc dưới trái của bóng
  let BW = 999;                                   // bề ngang khung đang vẽ, để bong bóng và chữ hiệu ứng không tràn ra ngoài
  const bong = (x, y, dong, duoi) => {
    const w = Math.max(...dong.map(d => d.length)) * 7.6 + 16, h = dong.length * 14 + 10;
    const x0 = x; x = Math.max(4, Math.min(x, BW - w - 4)); if (duoi) duoi = [duoi[0] + x0 - x, duoi[1]];
    const [tx, ty] = duoi || [w / 2, h + 12];
    const goc = Math.min(Math.max(tx, 10), w - 18);
    return `<g transform="translate(${x} ${y})"><path d="M${goc} ${h - 1}L${tx} ${ty}L${goc + 12} ${h - 1}" fill="#fff" stroke="#1b1410" stroke-width="2.2" stroke-linejoin="round"/>
      <rect width="${w}" height="${h}" rx="9" fill="#fff" stroke="#1b1410" stroke-width="2.2"/><path d="M${goc + 1.5} ${h - 1.2}H${goc + 10.5}" stroke="#fff" stroke-width="3"/>
      ${dong.map((d, i) => `<text x="${w / 2}" y="${17 + i * 14}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#1b1410">${d}</text>`).join('')}</g>`;
  };
  // Chữ hiệu ứng kiểu truyện tranh trên nền hình sao nổ
  const hu = (x, y, chu, co = 18, mau = '#ffd23f', q = -8) => {
    const r1 = chu.length * co * 0.42 + 10, r2 = r1 * 0.7, n = 12;
    x = Math.max(Math.min(r1, BW / 2), Math.min(x, BW - Math.min(r1, BW / 2)));
    const sao = Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.62).toFixed(1)}`; }).join(' ');
    return `<g transform="translate(${x} ${y}) rotate(${q})"><polygon points="${sao}" fill="${mau}" stroke="#1b1410" stroke-width="2.2" stroke-linejoin="round"/>
      <text y="${co * 0.36}" text-anchor="middle" font-family="Inter Tight,Inter,sans-serif" font-size="${co}" font-weight="800" fill="#d94f3d" stroke="#1b1410" stroke-width="0.8" paint-order="stroke">${chu}</text></g>`;
  };
  const truyen = (k, khung) => {
    const n = khung.length, gap = 6, W = (348 - gap * (n - 1)) / n, H = 208;
    let s = `<defs><pattern id="cham-${k}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.2" fill="#1b141018"/></pattern>`;
    s += khung.map((_, i) => `<clipPath id="kt-${k}-${i}"><rect width="${W}" height="${H}"/></clipPath>`).join('') + '</defs>';
    s += khung.map((p, i) => `<g transform="translate(${6 + i * (W + gap)} 6)"><g clip-path="url(#kt-${k}-${i})"><rect width="${W}" height="${H}" fill="${p.nen || '#fdf3df'}"/>
      <rect width="${W}" height="${H}" fill="url(#cham-${k})"/>${(BW = W, p.ve(W, H))}</g>
      ${p.chu ? `<rect x="-1" y="-1" width="${p.chu.length * 6.2 + 14}" height="19" fill="#ffd23f" stroke="#1b1410" stroke-width="2"/><text x="6" y="12.5" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#1b1410">${p.chu}</text>` : ''}
      <rect width="${W}" height="${H}" rx="3" fill="none" stroke="#1b1410" stroke-width="3"/></g>`).join('');
    return s;
  };
  const NOT = (x, y) => `<g transform="translate(${x} ${y})" fill="#7c5cff" stroke="#1b1410" stroke-width="1.4"><ellipse cx="0" cy="0" rx="6" ry="4.5" transform="rotate(-20)"/><path d="M5 -1V-22l8 5" fill="none" stroke="#7c5cff" stroke-width="2.4"/></g>`;
  const DAT = (W, H, y = 172, mau = '#dcc7a1') => `<rect y="${y}" width="${W}" height="${H - y}" fill="${mau}"/>`;
  const TROI = (W, y = 172) => `<rect width="${W}" height="${y}" fill="#a9d6f0"/><rect y="${y * .55}" width="${W}" height="${y * .45}" fill="#cde9f7"/>` +
    [[0, 34], [18, 52], [40, 28], [58, 60], [84, 40], [104, 48], [128, 30], [150, 56]].filter(([x]) => x < W).map(([x, h]) => `<rect x="${x}" y="${y - h}" width="20" height="${h}" fill="#b9cfdd"/>`).join('') +
    `<path d="M${W * .2} ${y * .3}q10 -8 20 0q8 -5 15 2H${W * .2}z" fill="#fff" opacity=".85"/>`;
  const TRANH = {
    1: ['Truyện tranh ba khung: cô Mi quay anh Tôn ngang tầm mắt thấy bình thường, rồi quỳ hạ máy xuống quay ngước lên, anh Tôn hiện ra cao lớn và oai',
      [{ chu: 'Ngang tầm mắt', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + coMi(W * .3, 194, .82, { cam: 'dt' }) + tho(W * .76, 196, .82) + bong(4, 24, ['Ngang mắt:', 'thấy thường'], [24, 58]) },
       { chu: 'Hạ máy xuống', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + coMi(W * .32, 200, .9, { dang: 'quy', nhin: -1 }) + tho(W * .8, 196, .82, { tay: 'vay' }) + bong(4, 24, ['Hạ máy,', 'quay ngước!'], [26, 66]) },
       { chu: 'Góc thấp', nen: '#9fd0ef', ve: (W, H) => `<rect y="${H * .55}" width="${W}" height="${H * .45}" fill="#bfe2f5"/><path d="M-4 ${H}L10 70H36L50 ${H}Z" fill="#e8dcc9" stroke="#8a7a68" stroke-width="2"/>` +
          tho(W * .6, H + 6, 1.3, { tay: 'vay' }) + hu(W * .22, 124, 'OAI!', 14) }]],
    2: ['Truyện tranh ba khung: anh Tôn đứng sát mép khung kêu chật, cô Mi chỉ khoảng thở, anh Tôn đứng ở đường chia ba nhìn ra khoảng trống',
      [{ chu: 'Sát mép', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W - 10, 196, .72, { nhin: 1, mat: 'buon' }) + bong(6, 30, ['Chật quá,', 'đụng mép!'], [70, 70]) },
       { chu: 'Khoảng thở', ve: (W, H) => TROI(W) + DAT(W, H) + coMi(W * .4, 196, .58, { cam: 'loa', nhin: 1 }) + bong(8, 26, ['Chừa chỗ', 'trước mặt!'], [40, 62]) },
       { chu: 'Đường chia ba', ve: (W, H) => TROI(W) + DAT(W, H) + `<g stroke="#fff" stroke-width="1.8" stroke-dasharray="5 4"><path d="M${W / 3} 0V${H}M${W * 2 / 3} 0V${H}M0 ${H / 3}H${W}M0 ${H * 2 / 3}H${W}"/></g>` + tho(W / 3, 196, .72, { nhin: 1 }) + hu(W * .6, 44, 'THOÁNG!', 12) }]],
    3: ['Truyện tranh ba khung: mèo Pi đứng yên nên anh Tôn chạy ra khỏi hình, mèo ngồi xe ray chạy theo, cuối cùng giữ được anh Tôn giữa khung',
      [{ chu: 'Máy đứng yên', ve: (W, H) => TROI(W) + DAT(W, H) + meo(W * .3, 196, .62) + tho(W + 2, 196, .7, { dang: 'chay' }) + bong(8, 26, ['Ơ, mất', 'hình rồi!'], [36, 90]) },
       { chu: 'Chạy theo', ve: (W, H) => TROI(W) + DAT(W, H) + `<path d="M0 190H${W}M0 182H${W}" stroke="#7a6a58" stroke-width="3"/><rect x="${W * .1}" y="160" width="52" height="18" rx="4" fill="#7a6a58" stroke="#1b1410" stroke-width="2"/>` + meo(W * .28, 162, .5) + tho(W * .74, 196, .62, { dang: 'chay' }) + hu(W * .5, 40, 'VÙN!', 17) },
       { chu: 'Giữ trong khung', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W / 2, 200, .8, { dang: 'chay' }) + bong(8, 22, ['Đi đâu', 'cũng theo!'], [60, 62]) }]],
    4: ['Truyện tranh ba khung: đèn từ trên làm anh Tôn tươi tỉnh, đèn rọi ngang làm nửa mặt tối bí ẩn, đèn rọi từ dưới cằm làm mèo Pi sợ dựng lông',
      [{ chu: 'Sáng đều', nen: '#fff6d6', ve: (W, H) => tho(W / 2, 200, .8) + bong(10, 24, ['Tươi tỉnh', 'ghê chưa!'], [50, 46]) },
       { chu: 'Rọi ngang', nen: '#3a2f29', ve: (W, H) => `<path d="M0 70L${W / 2 - 6} 100V190L0 150z" fill="#fff6c8" opacity=".2"/>` + nvSang('ton-nghi', W / 2, 200, 120, { huong: 'trai', toi: .8, vien: .5 }) + bong(8, 22, ['Bí ẩn...'], [40, 46]) },
       { chu: 'Rọi từ dưới', nen: '#241c18', ve: (W, H) => tho(W * .55, 200, .8, { mat: 'so' }) + `<path d="M${W * .55 - 26} 200L${W * .55} 110L${W * .55 + 26} 200z" fill="#fff6c8" opacity=".22"/>` + meo(W * .2, 204, .5, { mat: 'so', may: false }) + hu(W * .5, 34, 'ÁÁÁ!', 17, '#ff9c8c') }]],
    5: ['Truyện tranh ba khung: cùng một cảnh anh Tôn được tô màu xanh lạnh, vàng hoài niệm và cam rực rỡ, mèo Pi bình luận từng màu',
      [['Màu lạnh', '#9fc6e8', '#6f8fb3', 'buon', ['Lạnh run...']], ['Màu ký ức', '#f0d9a6', '#c9a26a', 'vui', ['Nhớ hồi', 'xưa quá!']], ['Màu rực', '#ffb38a', '#e07a4f', 'vui', ['Nóng quá', 'trời!']]].map(([chu, a, b, mat, loi]) => ({
        chu, nen: a, ve: (W, H) => DAT(W, H, 156, b) + tho(W * .58, 192, .66, { mat }) + meo(W * .2, 198, .42, { may: false }) + bong(10, 26, loi, [30, loi.length * 14 + 60]) }))],
    6: ['Truyện tranh ba khung: mặt anh Tôn bình thường, rồi một tô phở bốc khói, rồi lại đúng gương mặt ấy, cô Mi bảo anh đang đói còn mèo Pi thắc mắc mặt y chang mà',
      [{ chu: 'Cảnh 1', nen: '#cfe6f2', ve: (W, H) => tho(W / 2, 300, 1.55, { mat: 'binh' }) },
       { chu: 'Cảnh 2', nen: '#fff3e0', ve: (W, H) => `<g transform="translate(${W / 2} 120)" stroke="#1b1410" stroke-width="2.6"><ellipse rx="44" ry="14" fill="#fffaf3"/><path d="M-44 0q44 46 88 0" fill="#fffaf3"/><path d="M-26 -6h52" stroke="#e8c27a" stroke-width="5"/><path d="M-16 -22q-8 -12 0 -24M0 -24q-8 -12 0 -24M16 -22q-8 -12 0 -24" fill="none" stroke="#c9a27c" stroke-width="2.4"/></g>` + hu(W / 2, 186, 'THƠM!', 15) },
       { chu: 'Cảnh 3', nen: '#cfe6f2', ve: (W, H) => tho(W / 2, 300, 1.55, { mat: 'binh' }) + meo(W * .72, 96, .3, { mat: 'so', may: false }) + bong(4, 20, ['Mặt y chang', 'mà đói?'], [W * .72 - 14, 56]) }]],
    7: ['Truyện tranh ba khung: anh Tôn bên trái nói chuyện với cô Mi bên phải, máy vượt sang phía bên kia làm hai người đổi chỗ trên màn hình, cô Mi cầm loa nhắc đừng vượt trục đỏ',
      [{ chu: 'Cảnh 1', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W * .28, 196, .52, { nhin: 1 }) + tho(W * .74, 196, .52, { nhin: -1, mu: '#8fd3ff', ao: '#7fd1a8' }) + bong(16, 24, ['Tôn trái,', 'Mi phải'], [W * .28 - 12, 84]) },
       { chu: 'Vượt trục', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W * .28, 196, .52, { nhin: 1, mu: '#8fd3ff', ao: '#7fd1a8' }) + tho(W * .74, 196, .52, { nhin: -1, mat: 'so' }) + meo(W * .5, 206, .34, { mat: 'so', may: false }) + bong(8, 24, ['Ủa, ai', 'đứng đâu?'], [W * .5 - 14, 136]) },
       { chu: 'Trục 180 độ', ve: (W, H) => TROI(W) + DAT(W, H) + `<path d="M0 120H${W}" stroke="#d94f3d" stroke-width="3" stroke-dasharray="8 5"/>` + coMi(W / 2, 200, .56, { cam: 'loa', mat: 'la' }) + hu(W / 2, 40, 'ĐỨNG LẠI!', 12, '#ffb3a6', 0) }]],
    8: ['Truyện tranh ba khung: anh Tôn đi trong công trường với nhạc vui, rồi cùng cảnh ấy với tiếng tim đập trong bóng tối, mèo Pi bịt tai sợ hãi',
      [{ chu: 'Nhạc vui', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W / 2, 196, .66, { tay: 'vay' }) + NOT(16, 150) + NOT(W - 26, 48) + NOT(W - 40, 96) + bong(10, 26, ['La la la'], [40, 52]) },
       { chu: 'Nhạc căng', nen: '#2b2420', ve: (W, H) => `<path d="M0 0L${W * .35} 80H${W * .65}L${W} 0M0 ${H}L${W * .35} 150H${W * .65}L${W} ${H}" stroke="#5e4835" stroke-width="2.4" fill="none"/>` + tho(W / 2, 176, .5, { mat: 'so', nhin: -1 }) + hu(W / 2, 40, 'THÌNH THỊCH', 11, '#ff9c8c', 0) },
       { chu: 'Cùng một cảnh', ve: (W, H) => TROI(W) + DAT(W, H) + meo(W / 2, 200, .7, { mat: 'so', may: false }) + bong(10, 26, ['Tắt nhạc', 'đi mà!!'], [60, 120]) }]],
    9: ['Truyện tranh ba khung: giọt nước rơi vút qua khung hình, máy quay 120 hình mỗi giây, rồi phát lại thấy giọt nước rơi chầm chậm, mèo Pi tròn mắt',
      [{ chu: '24 hình/giây', nen: '#cfe6f2', ve: (W, H) => `<path d="M${W / 2} 40v110" stroke="#2b86d9" stroke-width="5" opacity=".35"/><path d="M${W / 2} 140q-12 16 0 26q12 -10 0 -26z" fill="#2b86d9" stroke="#1b1410" stroke-width="2"/>` + hu(W * .62, 54, 'VÚT!', 18) },
       { chu: 'Quay 120 hình', ve: (W, H) => `<rect x="10" y="30" width="${W - 20}" height="150" rx="6" fill="#3a2b20"/>` + [0, 1, 2, 3].map(i => `<rect x="18" y="${38 + i * 35}" width="${W - 36}" height="28" rx="3" fill="#cfe6f2"/><path d="M${W / 2} ${42 + i * 35 + i * 2}q-6 8 0 14q6 -6 0 -14z" fill="#2b86d9"/>`).join('') + meo(W * .8, 206, .34) },
       { chu: 'Phát chậm', nen: '#cfe6f2', ve: (W, H) => `<path d="M${W / 2} 70q-16 22 0 36q16 -14 0 -36z" fill="#2b86d9" stroke="#1b1410" stroke-width="2"/>` + meo(W / 2, 204, .66, { mat: 'so', may: false }) + bong(10, 18, ['Chậmmm', 'quá trời...'], [W / 2 - 32, 128]) }]],
    10: ['Truyện tranh ba khung: cô Mi vẽ bảng phân cảnh sáu ô, mèo Pi quay theo từng ô, anh Tôn vui vì không sót cảnh nào',
      [{ chu: 'Vẽ trước', ve: (W, H) => `<rect x="10" y="40" width="${W - 20}" height="96" rx="4" fill="#fffaf3" stroke="#1b1410" stroke-width="2"/>` + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${16 + (i % 3) * ((W - 32) / 3)}" y="${46 + Math.floor(i / 3) * 44}" width="${(W - 32) / 3 - 4}" height="38" fill="#cfe6f2" stroke="#1b1410" stroke-width="1.4"/>`).join('') + coMi(W * .55, 208, .44, { cam: 'but' }) },
       { chu: 'Quay theo ô', ve: (W, H) => TROI(W) + DAT(W, H) + meo(W * .35, 196, .64) + `<rect x="${W * .6}" y="70" width="40" height="30" fill="#fffaf3" stroke="#1b1410" stroke-width="2"/><text x="${W * .6 + 20}" y="90" text-anchor="middle" font-size="12" font-weight="800" fill="#1b1410">Ô 3</text>` + bong(8, 22, ['Ô số 3', 'xong!'], [40, 60]) },
       { chu: 'Đủ cảnh', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W / 2, 196, .72, { tay: 'vay' }) + hu(W * .5, 40, 'KHÔNG SÓT!', 12) }]],
    11: ['Truyện tranh ba khung: điện thoại quay ngang thấy anh Tôn nhỏ xíu, quay dọc thì nút thích che mất mặt, cuối cùng chữ đặt giữa vùng an toàn vừa khít',
      [{ chu: 'Quay ngang', ve: (W, H) => `<rect x="6" y="66" width="${W - 12}" height="66" rx="8" fill="#1b1410"/><rect x="12" y="72" width="${W - 24}" height="54" rx="4" fill="#bfe0f2"/>` + tho(W / 2, 122, .36) + meo(W * .8, 206, .34, { mat: 'so', may: false }) + bong(6, 150, ['Nhỏ xíu à'], [W * .8 - 12, 30]) },
       { chu: 'Quay dọc', ve: (W, H) => `<rect x="${W / 2 - 46}" y="20" width="92" height="180" rx="10" fill="#1b1410"/><rect x="${W / 2 - 40}" y="26" width="80" height="168" rx="5" fill="#bfe0f2"/>` + tho(W / 2, 192, .9) + `<g stroke="#1b1410" stroke-width="2" stroke-linejoin="round"><path transform="translate(${W / 2 + 4} 80)" d="M0 12C-16 2 -17 -12 -8 -13C-4 -13 -1 -10 0 -7C1 -10 4 -13 8 -13C17 -12 16 2 0 12Z" fill="#ff4d6d"/><path transform="translate(${W / 2 + 4} 110)" d="M-12 -9H12V6H-2L-8 12V6H-12Z" fill="#fffaf3"/><path transform="translate(${W / 2 + 4} 110)" d="M-6 -1.5h12" stroke-width="1.6"/></g>` + hu(W / 2 - 22, 38, 'ỐI!', 14) },
       { chu: 'Vùng an toàn', ve: (W, H) => `<rect x="${W / 2 - 40}" y="62" width="80" height="142" rx="10" fill="#1b1410"/><rect x="${W / 2 - 35}" y="67" width="70" height="132" rx="5" fill="#bfe0f2"/>` + tho(W / 2 - 4, 168, .5) + `<rect x="${W / 2 - 28}" y="172" width="48" height="16" rx="3" fill="#ffd23f" stroke="#1b1410" stroke-width="1.6"/><text x="${W / 2 - 4}" y="184" text-anchor="middle" font-size="12" font-weight="800" fill="#1b1410">CHỮ</text>` + bong(4, 24, ['Vừa khít!'], [50, 60]) }]],
    12: ['Truyện tranh ba khung: anh Tôn mua vé 100 nghìn, rạp giữ khoảng 55 nghìn, thuế và phát hành lấy thêm một phần, cô Mi chỉ còn khoảng 38 nghìn',
      [{ chu: 'Mua vé', ve: (W, H) => TROI(W) + DAT(W, H) + tho(W * .5, 196, .66) + `<rect x="${W * .5 + 12}" y="138" width="30" height="18" rx="3" fill="#ffd23f" stroke="#1b1410" stroke-width="2" transform="rotate(-14 ${W * .5 + 27} 147)"/>` + bong(10, 24, ['Một vé', '100 nghìn!'], [60, 64]) },
       { chu: 'Rạp giữ', nen: '#fff6d6', ve: (W, H) => `<rect x="14" y="80" width="${W - 28}" height="40" rx="6" fill="#ffd38a" stroke="#1b1410" stroke-width="2"/><text x="${W / 2}" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#1b1410">Rạp ~55</text><rect x="14" y="128" width="${W - 28}" height="18" rx="4" fill="#ffb3a6" stroke="#1b1410" stroke-width="2"/><text x="${W / 2}" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#1b1410">Thuế, phí ~7</text>` + hu(W / 2, 46, 'CHIA!', 15) },
       { chu: 'Về túi đoàn phim', ve: (W, H) => TROI(W) + DAT(W, H) + coMi(W / 2, 200, .62, { mat: 'so' }) + bong(4, 18, ['Còn 38', 'nghìn thôi?'], [70, 70]) }]],
    13: ['Truyện tranh ba khung: cô Mi xếp một vòng máy ảnh quanh anh Tôn đang nhảy, cả dàn chụp nối nhau, xem lại thấy anh Tôn như đứng khựng giữa không trung',
      [{ chu: 'Giữ dáng!', ve: (W, H) => TROI(W) + DAT(W, H) + [0, 1, 2, 3, 4].map(i => { const g = Math.PI * (1 - i / 4), x = W / 2 + 46 * Math.cos(g), y = 150 - 70 * Math.sin(g); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-8" y="-5" width="13" height="10" rx="2" fill="#1b1410"/><path d="M5 -3l5 -2v10l-5 -2z" fill="#1b1410"/></g>`; }).join('') + tho(W / 2, 188, .5, { dang: 'chay' }) + bong(4, 18, ['Giữ dáng', 'nhé!'], [40, 56]) },
       { chu: 'Chụp liền', nen: '#fff6d6', ve: (W, H) => coMi(W * .42, 200, .62, { cam: 'dt' }) + hu(W * .66, 54, 'TÁCH!', 15) + `<circle cx="${W * .22}" cy="40" r="10" fill="#fff3b0" stroke="#1b1410" stroke-width="1.6"/><circle cx="${W * .86}" cy="110" r="8" fill="#fff3b0" stroke="#1b1410" stroke-width="1.6"/>` },
       { chu: 'Xem lại', ve: (W, H) => TROI(W) + DAT(W, H) + `<rect x="8" y="16" width="${W * .5}" height="62" rx="5" fill="#1b1410"/><rect x="12" y="20" width="${W * .5 - 8}" height="54" rx="3" fill="#bfe0f2"/>` + tho(8 + W * .25, 70, .3, { dang: 'chay' }) + tho(W * .72, 198, .5, { mat: 'so' }) + bong(W * .56, 14, ['Mình', 'bay à?'], [W * .7, 104]) }]],
  };
  for (const [k, [nhan, khung]] of Object.entries(TRANH)) { const o = $(`#bai-${k} .tranh-ve`); if (o) o.innerHTML = khungSvg('0 0 360 220', truyen(k, khung), nhan); }

  // ---------- Bài 2. Bố cục: lưới chia ba và khoảng thở ----------
  /* Khung 640 × 360. x: chỗ đứng của anh Tôn (phần trăm bề ngang), c: đường chân trời (phần trăm từ trên xuống).
     Hai đường dọc của lưới ở 33,3 % và 66,7 %; hai đường ngang ở 33,3 % và 66,7 %.
     Khoảng thở: phía trước mặt nhân vật (theo hướng nhìn) nên rộng hơn phía sau lưng. */
  {
    const mp = $('#mp-2'), dat = thuThach(mp, 3), hinh = $('.ve-bo-cuc', mp);
    const ve = () => {
      const x = gia(mp, 'x'), c = gia(mp, 'c'), nhin = chon(mp, 'nhin') === 'phai' ? 1 : -1;
      const X = x / 100 * 640, C = c / 100 * 360, chan = Math.min(350, C + 130);
      const gan = (v) => Math.min(Math.abs(v - 100 / 3), Math.abs(v - 200 / 3));
      const truoc = nhin > 0 ? 100 - x : x, sau = 100 - truoc;
      hinh.innerHTML = khungSvg('0 0 640 360', `<rect width="640" height="${C}" fill="#cfe6f2"/><rect y="${C}" width="640" height="${360 - C}" fill="#dcc7a1"/>
        <circle cx="560" cy="${Math.max(30, C - 120)}" r="24" fill="#ffd38a"/>${tho(X, chan, 1.25, { nhin })}
        <g stroke="#fff" stroke-width="2.5" stroke-dasharray="8 6" opacity=".9"><path d="M213.3 0V360M426.7 0V360M0 120H640M0 240H640"/></g>
        ${[213.3, 426.7].flatMap(a => [120, 240].map(b => `<circle cx="${a}" cy="${b}" r="7" fill="#fff" opacity=".9"/>`)).join('')}`, 'Khung hình có lưới chia ba và anh Tôn');
      ra(mp, { x: x + ' %', c: c + ' %' });
      const vt = gan(x) <= 4 ? 'Đứng trên đường chia ba, mắt khán giả tìm tới ngay' : Math.abs(x - 50) <= 4 ? 'Đứng chính giữa: trang trọng, cân đối, hơi tĩnh' : 'Lệch khỏi các đường chia, khung hơi chông chênh';
      const tho_ = truoc >= sau + 15 ? 'Đủ khoảng thở trước mặt, cảm giác thoáng' : truoc + 15 <= sau ? 'Mặt sát mép khung, cảm giác bị dồn, bức bối' : 'Hai bên gần bằng nhau';
      const ct = gan(c) <= 4 ? 'Chân trời nằm trên đường chia ba' : Math.abs(c - 50) <= 4 ? 'Chân trời cắt đôi khung' : 'Chân trời lệch khỏi các đường chia';
      so(mp, { vt, tho: tho_, ct });
      dat(gan(x) <= 4 && truoc >= sau + 15 && Math.abs(c - 200 / 3) <= 4);
    };
    dang(mp, 'bai-2', ve);
  }

  // ---------- Bài 3. Máy quay chuyển động ----------
  /* Cả cảnh rộng 1600 × 400. Máy cắt một khung 16:9 và chạy trong 3,5 giây:
     lia máy: khung trượt ngang qua công trường; đẩy máy: khung thu nhỏ dần về mặt anh Tôn;
     theo: anh Tôn đi, khung đi cùng; cầm tay: như theo nhưng rung nhẹ. */
  {
    const mp = $('#mp-3'), dat = thuThach(mp, 4), hinh = $('.ve-may', mp);
    const NEN = (() => {
      let s = '<rect width="1600" height="270" fill="#cfe6f2"/><rect y="270" width="1600" height="130" fill="#dcc7a1"/>';
      for (let i = 0; i < 5; i++) { const x = 60 + i * 320, h = 120 + (i % 3) * 40; s += `<rect x="${x}" y="${270 - h}" width="150" height="${h}" fill="#ebe3d6" stroke="#3a2b20" stroke-width="2.4"/>`; for (let k = 1; k < 4; k++) s += `<path d="M${x} ${270 - h * k / 4}h150" stroke="#7a6a58" stroke-width="2"/>`; }
      s += '<g stroke="#e0892b" stroke-width="3" fill="none"><path d="M1240 270V40M1256 270V40M1140 40H1440M1248 40V18L1150 40M1248 18L1430 40"/></g><circle cx="1500" cy="70" r="26" fill="#ffd38a"/>';
      for (let x = 0; x < 1600; x += 80) s += `<path d="M${x} 330h40" stroke="#c9ab7c" stroke-width="3"/>`;
      return s;
    })();
    const KIEU = {
      dung: { ten: 'Máy đứng yên', cam: 'Bình tĩnh, khách quan, như đang quan sát', khung: (t) => [560, 120, 480], tho: (t) => 800 },
      lia: { ten: 'Lia máy', cam: 'Dẫn mắt khán giả đi khắp không gian rộng', khung: (t) => [80 + t * 1040, 80, 480], tho: (t) => 800 },
      day: { ten: 'Đẩy máy vào', cam: 'Dồn sự chú ý, như nhân vật vừa nhận ra điều gì', khung: (t) => { const w = 480 - t * 400; return [800 - w / 2, 270 - 175 + (1 - t) * 0 - w * 0.28 + 40 * (1 - t), w]; }, tho: (t) => 800 },
      theo: { ten: 'Máy chạy theo', cam: 'Đi cùng nhân vật, khán giả thấy mình ở bên anh', khung: (t) => [300 + t * 800 - 240, 120, 480], tho: (t) => 300 + t * 800 },
      tay: { ten: 'Quay cầm tay', cam: 'Rung, gấp gáp, như đang có chuyện thật', khung: (t) => [300 + t * 800 - 240 + Math.sin(t * 47) * 10, 120 + Math.cos(t * 39) * 8, 480], tho: (t) => 300 + t * 800 },
    };
    let hen = 0;
    const ve = (t = 1) => {
      const k = KIEU[chon(mp, 'kieu')], [x, y, w] = k.khung(t), X = k.tho(t), buoc = Math.sin(t * 40) * 3;
      hinh.innerHTML = khungSvg(`${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${(w * 9 / 16).toFixed(1)}`, NEN + tho(X, 372 + (X === 800 ? 0 : buoc), 1.25, { nhin: X === 800 ? 0 : 1, mat: chon(mp, 'kieu') === 'day' ? 'so' : 'vui' }), k.ten);
      so(mp, { ten: k.ten, cam: k.cam });
    };
    const chay = () => {
      cancelAnimationFrame(hen); if (itDong) { ve(1); return; }
      const t0 = performance.now();
      const buoc = (now) => { const t = Math.min(1, (now - t0) / 3500); ve(t); if (t < 1) hen = requestAnimationFrame(buoc); };
      hen = requestAnimationFrame(buoc);
    };
    $('.nut-chay', mp).addEventListener('click', chay);
    // Ghép ba tình huống với cách quay
    const DAP = { s1: 'lia', s2: 'day', s3: 'tay' };
    const kiem = () => { const dung = Object.entries(DAP).filter(([k, v]) => $(`.kp-chon[data-ten=${k}] [aria-pressed=true]`, mp)?.dataset.gt === v).length; so(mp, { ghep: `${dung}/3 tình huống đúng` }); dat(dung === 3); };
    noiNut(mp, () => { ve(0); kiem(); }); (HINH['bai-3'] ||= []).push(() => { ve(0); kiem(); });
  }

  // ---------- Bài 4. Ánh sáng ba điểm ----------
  /* Ba đèn: đèn chính (k), đèn phụ (f) làm dịu bóng tối, đèn sau (v) rọi từ sau tạo viền sáng.
     Tỷ lệ sáng tối = (k + f) / f: bên sáng nhận cả hai đèn, bên tối chỉ nhận đèn phụ.
     Dưới 2:1 là sáng đều; 2 đến 4 là tự nhiên; trên 4 là tương phản mạnh, kiểu phim trinh thám. */
  {
    const mp = $('#mp-4'), dat = thuThach(mp, 5), hinh = $('.ve-den', mp);
    const ve = () => {
      const k = gia(mp, 'k'), f = gia(mp, 'f'), v = gia(mp, 'v'), vt = chon(mp, 'vt');
      const tl = (k + f) / Math.max(1, f), toi = Math.min(.88, Math.max(0, 1 - f / Math.max(1, k + f)) * .95), mo = Math.max(0, (60 - (k + f) / 2) / 100);
      const huong = vt === 'trai' ? 'x1="0" y1="0.5" x2="1" y2="0.5"' : vt === 'tren' ? 'x1="0.5" y1="0" x2="0.5" y2="1"' : 'x1="0.5" y1="1" x2="0.5" y2="0"';
      const nen = vt === 'duoi' ? '#1d1714' : `rgb(${40 + f * 1.2 | 0},${36 + f * 1.1 | 0},${34 + f | 0})`;
      hinh.innerHTML = khungSvg('0 0 320 240', `<rect width="320" height="240" fill="${nen}"/>` +
        nvSang(vt === 'duoi' ? 'ton-hoang' : 'ton-nghi', 168, 470, 440, { huong: vt, toi: Math.min(.9, toi * 1.15), mo, vien: v / 100 * .9, bong: false }) +
        (vt === 'duoi' ? '<path d="M120 240L160 170L200 240z" fill="#fff6c8" opacity=".12"/>' : ''), 'Cận mặt anh Tôn dưới ba đèn');
      ra(mp, { k: k + ' %', f: f + ' %', v: v + ' %' });
      const cam = vt === 'duoi' ? 'Rợn, ma quái: mặt người hiếm khi được rọi từ dưới lên' : tl < 2 ? 'Sáng đều, vui tươi, kiểu phim hài và quảng cáo' : tl <= 4 ? 'Tự nhiên, có chiều sâu' : 'Tương phản mạnh, bí ẩn, kiểu phim trinh thám';
      so(mp, { tl: `${vn(tl, 1)} : 1`, cam: cam + (v >= 50 ? '. Viền sáng tách nhân vật khỏi nền' : '') });
      dat(vt === 'trai' && tl >= 8 && v >= 50);
    };
    dang(mp, 'bai-4', ve);
  }

  // ---------- Bài 5. Màu phim ----------
  /* Ma trận màu 4 × 5 của SVG (feColorMatrix). Nhiệt độ t: tăng đỏ, giảm xanh dương khi ấm.
     Độ bão hòa s: trộn giữa ảnh xám (độ sáng theo 0,21 R + 0,72 G + 0,07 B) và ảnh gốc. */
  {
    const mp = $('#mp-5'), dat = thuThach(mp, 6), hinh = $('.ve-mau', mp);
    const MAU_SAN = { tu: [0, 100], lanh: [-70, 55], hoai: [50, 70], ruc: [45, 140] };
    $('.kp-chon[data-ten=mau]', mp).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const [t, s] = MAU_SAN[b.dataset.gt];
      $('[name=t]', mp).value = t; $('[name=s]', mp).value = s;
    });
    const ve = () => {
      const t = gia(mp, 't') / 100, s = gia(mp, 's') / 100;
      const L = [0.21, 0.72, 0.07], S = [0, 1, 2].map(i => [0, 1, 2].map(j => L[j] * (1 - s) + (i === j ? s : 0)));
      const T = [1 + 0.28 * t, 1 + 0.06 * t, 1 - 0.32 * t];
      const m = [0, 1, 2].map(i => `${S[i].map(x => (x * T[i]).toFixed(3)).join(' ')} 0 ${(i === 0 && t > 0 ? 0.03 * t : 0).toFixed(3)}`).join(' ') + ' 0 0 0 1 0';
      const canh = veCanh(2, 'ngang', '169').replace(/^<svg ([^>]*)>/, '<svg $1><defs><filter id="loc-5" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="' + m + '"/></filter></defs><g filter="url(#loc-5)">').replace(/<\/svg>$/, '</g></svg>');
      hinh.innerHTML = canh;
      ra(mp, { t: t < -0.15 ? 'Lạnh' : t > 0.15 ? 'Ấm' : 'Trung tính', s: s < 0.15 ? 'Đen trắng' : s < 0.8 ? 'Nhạt' : s > 1.15 ? 'Rực' : 'Vừa' });
      const cam = s < 0.15 ? 'Đen trắng: cổ điển, nghiêm, như một tấm ảnh cũ' : t <= -0.3 && s < 0.9 ? 'Lạnh lẽo, cô độc, rờn rợn' : t >= 0.3 && s < 0.8 ? 'Hoài niệm, như một ký ức cũ' : t >= 0.3 && s > 1.15 ? 'Rực rỡ, nóng, tràn năng lượng' : t <= -0.3 ? 'Mát, tỉnh táo, hơi xa cách' : 'Tự nhiên như mắt thường thấy';
      so(mp, { cam });
      dat(t >= 0.4 && s >= 0.15 && s <= 0.6);
    };
    dang(mp, 'bai-5', ve);
  }


  // ---------- Bài 6. Hiệu ứng Kuleshov ----------
  /* Ba cảnh nối nhau: mặt anh Tôn (không đổi), một cảnh xen giữa bạn chọn, rồi lại đúng gương mặt ấy.
     Gương mặt không hề thay đổi, nhưng khán giả "đọc" ra cảm xúc khác nhau tùy cảnh xen giữa. */
  {
    const mp = $('#mp-6'), dat = thuThach(mp, 7), hinh = $('.ve-kule', mp), dai = $('.dai-phim', mp);
    const MAT_ = khungSvg('0 0 320 180', `<rect width="320" height="180" fill="#cfe6f2"/>${tho(160, 330, 2.1, { mat: 'binh' })}`, 'Gương mặt anh Tôn, không biểu cảm');
    const XEN = {
      pho: ['Tô phở bốc khói', 'Đói bụng, thèm ăn', `<rect width="320" height="180" fill="#fff3e0"/><g transform="translate(160 104)" stroke="#3a2b20" stroke-width="3"><ellipse rx="80" ry="22" fill="#fffaf3"/><path d="M-80 0q80 80 160 0" fill="#fffaf3"/><path d="M-50 -10h100" stroke="#e8c27a" stroke-width="7"/><path d="M-30 -30q-10 -16 0 -32M0 -34q-10 -16 0 -32M30 -30q-10 -16 0 -32" fill="none" stroke="#c9a27c"/></g>`],
      be: ['Em bé cười', 'Trìu mến, dịu dàng', `<rect width="320" height="180" fill="#ffe9ef"/><g stroke="#3a2b20" stroke-width="3"><circle cx="160" cy="92" r="56" fill="#ffe0cc"/><path d="M130 70q-6 -30 30 -30" fill="none"/><circle cx="140" cy="88" r="5" fill="#3a2b20"/><circle cx="180" cy="88" r="5" fill="#3a2b20"/><path d="M138 110q22 22 44 0" fill="#d94f3d"/></g><circle cx="122" cy="104" r="7" fill="#ffb3a6"/><circle cx="198" cy="104" r="7" fill="#ffb3a6"/>`],
      tuong: ['Bức tường nứt toác', 'Lo sợ, bất an', `<rect width="320" height="180" fill="#d8d0c4"/>${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${c * 60 - (r % 2) * 30}" y="${r * 38}" width="58" height="36" fill="#c47a5a" stroke="#8a4a32" stroke-width="2"/>`).join('')).join('')}<path d="M170 0L150 40L185 70L140 110L175 140L150 180" fill="none" stroke="#1b1410" stroke-width="6" stroke-linejoin="round"/>`],
    };
    let hen = 0;
    const ve = () => {
      const x = XEN[chon(mp, 'xen')];
      dai.innerHTML = [MAT_, khungSvg('0 0 320 180', x[2], x[0]), MAT_].map((s, i) => `<span class="dai-o"><b>Cảnh ${i + 1}</b>${s}</span>`).join('');
      hinh.innerHTML = MAT_;
      so(mp, { doc: x[1] });
      dat(chon(mp, 'xen') === 'tuong');
    };
    $('.nut-chay', mp).addEventListener('click', () => {
      clearTimeout(hen); const x = XEN[chon(mp, 'xen')], buoc = [MAT_, khungSvg('0 0 320 180', x[2], x[0]), MAT_];
      const hien = (i) => { hinh.innerHTML = buoc[i]; hinh.dataset.canh = 'Cảnh ' + (i + 1); if (i < 2) hen = setTimeout(() => hien(i + 1), itDong ? 0 : 1400); };
      hien(0);
    });
    dang(mp, 'bai-6', ve);
  }

  // ---------- Bài 7. Quy tắc 180 độ ----------
  /* Nhìn từ trên xuống: anh Tôn ở (−1, 0), cô Mi ở (1, 0), trục nối hai người là trục hoành.
     Máy đặt trên vòng tròn bán kính 2,4 ở góc θ. Cảnh 1 đặt máy ở θ = 270° (phía dưới trục).
     Vị trí trên màn hình: chiếu theo hướng máy nhìn vào giữa, x = (P − máy)·phải / (P − máy)·hướng nhìn. */
  {
    const mp = $('#mp-7'), dat = thuThach(mp, 8), soDo = $('.ve-truc', mp), canh = $('.ve-truc-canh', mp);
    const A = [-1, 0], B = [1, 0];
    const anh = (th) => {
      const r = th * Math.PI / 180, m = [2.4 * Math.cos(r), 2.4 * Math.sin(r)], d = [-m[0] / 2.4, -m[1] / 2.4], p = [d[1], -d[0]];
      const chieu = (P) => { const v = [P[0] - m[0], P[1] - m[1]], sau = v[0] * d[0] + v[1] * d[1]; return { x: (v[0] * p[0] + v[1] * p[1]) / sau, sau }; };
      return { m, a: chieu(A), b: chieu(B) };
    };
    const ve = () => {
      const th = gia(mp, 'th'), { m, a, b } = anh(th), cung = Math.sin(th * Math.PI / 180) < -0.05, tren = Math.abs(Math.sin(th * Math.PI / 180)) <= 0.05;
      const S = 60, X = (v) => 160 + v * S, Y = (v) => 150 - v * S;
      soDo.innerHTML = khungSvg('0 0 320 300', `<rect width="320" height="300" fill="#fdf3df"/><path d="M${X(0)} ${Y(0)}L${X(0)} ${Y(-2.4)}" stroke="#7a6a58" stroke-width="2" stroke-dasharray="3 4"/>
        <rect x="0" y="${Y(0)}" width="320" height="${300 - Y(0)}" fill="#b9e6c9" opacity=".35"/>
        <path d="M0 ${Y(0)}H320" stroke="#d94f3d" stroke-width="3" stroke-dasharray="9 6"/><text x="8" y="${Y(0) - 8}" style="fill:#b3402e;font-size:13px;font-weight:700;font-family:Inter,sans-serif">Trục</text>
        <text x="312" y="${Y(0) + 40}" text-anchor="end" style="fill:#2f7a55;font-size:13px;font-weight:700;font-family:Inter,sans-serif">Phía được đặt máy</text>
        <g stroke="#3a2b20" stroke-width="2.4"><circle cx="${X(-1)}" cy="${Y(0)}" r="18" fill="#ffd23f"/><circle cx="${X(1)}" cy="${Y(0)}" r="18" fill="#c9b8ff"/></g>
        <text x="${X(-1)}" y="${Y(0) + 5}" text-anchor="middle" style="fill:#3a2b20;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Tôn</text><text x="${X(1)}" y="${Y(0) + 5}" text-anchor="middle" style="fill:#3a2b20;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Mi</text>
        <g transform="translate(${X(m[0])} ${Y(m[1])}) rotate(${-th + 180})"><rect x="-14" y="-10" width="24" height="20" rx="4" fill="#3a2b20"/><path d="M10 -6l10 -6v24l-10 -6z" fill="#3a2b20"/></g>
        <g transform="translate(${X(0)} ${Y(-2.4)})" opacity=".45"><rect x="-12" y="-9" width="20" height="18" rx="4" fill="#3a2b20"/></g><text x="${X(0) - 18}" y="${Y(-2.4) - 2}" text-anchor="end" style="fill:#5e4835;font-size:12px;font-family:Inter,sans-serif">máy cảnh 1</text>`, 'Sơ đồ nhìn từ trên xuống: trục nối hai người và vị trí máy');
      const sauTon = (m[0] + 1) / Math.hypot(m[0] + 1, m[1]) < -0.35, sauHai = (1 - m[0]) / Math.hypot(1 - m[0], m[1]) < -0.35;   // máy đứng sau lưng người nào thì thấy lưng người đó
      const ds = [['Tôn', a, { nhin: 1 }, sauTon], ['Mi', b, { nhin: -1, mu: '#8fd3ff', ao: '#7fd1a8' }, sauHai]].filter(([, q]) => q.sau > 0.2).sort((u, v) => v[1].sau - u[1].sau);
      canh.innerHTML = khungSvg('0 0 320 180', `<rect width="320" height="120" fill="#cfe6f2"/><rect y="120" width="320" height="60" fill="#dcc7a1"/>` +
        ds.map(([t, q, o, lung]) => { const s = Math.min(1.6, 2.6 / q.sau) * .7; return (lung ? thoSau : tho)(160 + q.x * 200, 120 + 70 * s, s, { ...o, nhin: (q.x < 0 ? 1 : -1) }) + `<text x="${160 + q.x * 200}" y="${Math.max(16, 120 + 70 * s - 150 * s)}" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${t}</text>`; }).join(''), 'Cảnh 2 nhìn từ máy');
      const tonTrai = a.x < b.x;
      so(mp, { vt: tren ? 'Máy đứng ngay trên trục' : cung ? 'Cùng phía với cảnh 1' : 'Đã vượt sang phía bên kia', tt: tonTrai ? 'Tôn bên trái, Mi bên phải, như cảnh 1' : 'Tôn và Mi đổi chỗ trên màn hình: khán giả rối' });
      dat(th >= 185 && th <= 225);
    };
    dang(mp, 'bai-7', ve);
  }

  // ---------- Bài 8. Âm thanh ----------
  /* Âm thanh tạo bằng Web Audio, không cần tệp: bước chân là tiếng ồn ngắn, nhạc vui là ba nốt trưởng,
     nhạc căng là hai nốt trầm lệch nhau 3 Hz nên nghe "rền", tiếng tim là hai nhịp trầm mỗi 0,8 giây. */
  {
    const mp = $('#mp-8'), dat = thuThach(mp, 9), hinh = $('.ve-am', mp);
    let ac = null, dung = [], hen = 0;
    const tat = () => { for (const n of dung) try { n.stop(); } catch (e) { /* bỏ qua */ } dung = []; cancelAnimationFrame(hen); };
    const bat = () => $$('.lop-am input', mp).filter(i => i.checked).map(i => i.value);
    const LOP = [['chan', 'Bước chân', '#c98a4b', (x) => (x % 30 < 4 ? 9 : 1)], ['vui', 'Nhạc vui', '#e0a800', (x) => 4 + 4 * Math.abs(Math.sin(x / 6))],
      ['cang', 'Nhạc căng', '#d94f3d', (x) => 6 + 2 * Math.sin(x / 2)], ['tim', 'Tim đập', '#e05a7a', (x) => (x % 24 < 3 || (x - 6) % 24 < 3 ? 9 : 0.5)]];
    const ve = (t = 0) => {
      const ds = bat(), toi = ds.includes('cang') || ds.includes('tim'), x = 40 + (t % 1) * 240;
      let ray = '';
      LOP.forEach(([k, ten, m, f], i) => {
        const y = 142 + i * 22, bat_ = ds.includes(k); let d = '';
        for (let u = 0; u <= 228; u += 2) { const a = bat_ ? f(u + t * 120) : 0.6; d += `M${84 + u} ${y - a}V${y + a}`; }
        ray += `<rect x="82" y="${y - 10}" width="232" height="20" rx="4" fill="${bat_ ? m : '#9a8b7c'}" opacity="${bat_ ? .16 : .12}"/><path d="${d}" stroke="${bat_ ? m : '#9a8b7c'}" stroke-width="1.6"/>
          <text x="6" y="${y + 4.5}" style="fill:${bat_ ? '#1b1410' : '#8a7a6a'};font-size:13px;font-weight:700;font-family:Inter,sans-serif">${ten}</text>`;
      });
      hinh.innerHTML = khungSvg('0 0 320 232', `<rect width="320" height="232" fill="#fffaf3"/><rect width="320" height="124" fill="${toi ? '#2b2420' : '#cfe6f2'}"/><rect y="94" width="320" height="30" fill="${toi ? '#3a2f29' : '#dcc7a1'}"/>
        ${toi ? '<path d="M0 0L110 40H210L320 0M0 124L110 94H210L320 124" stroke="#5e4835" stroke-width="2.4" fill="none"/>' : ''}${tho(x, 116, .52, { nhin: 1, mat: toi ? 'so' : 'vui' })}
        ${ray}<path d="M${84 + (t % 1) * 228} 128V230" stroke="#1b1410" stroke-width="2"/>`, 'Anh Tôn đi trong công trình và bốn rãnh tiếng bên dưới');
      const cam = !ds.length ? 'Im lặng hoàn toàn: lạ lùng, như phim câm' : ds.includes('cang') && ds.includes('vui') ? 'Hai nhạc giành nhau: khán giả bối rối, không biết nên cảm thấy gì'
        : ds.includes('cang') || ds.includes('tim') ? (ds.includes('chan') ? 'Rợn người: tiếng bước chân giữa nhạc căng làm ta chờ có chuyện' : 'Căng thẳng, hồi hộp') : ds.includes('vui') ? 'Vui vẻ, nhẹ nhàng, như phim gia đình' : 'Như đang ở ngoài đời thật';
      so(mp, { cam });
      dat(ds.includes('chan') && ds.includes('cang') && ds.includes('tim') && !ds.includes('vui'));
    };
    const phat = () => {
      tat(); const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { ve(1); return; }
      ac ||= new AC(); const t0 = ac.currentTime + 0.05, ds = bat(), dai = 6;
      const g = ac.createGain(); g.gain.value = 0.25; g.connect(ac.destination);
      const not = (f, a, b, loai = 'sine', am = 0.3) => { const o = ac.createOscillator(), v = ac.createGain(); o.type = loai; o.frequency.value = f; v.gain.setValueAtTime(0, a); v.gain.linearRampToValueAtTime(am, a + 0.02); v.gain.exponentialRampToValueAtTime(0.001, b); o.connect(v).connect(g); o.start(a); o.stop(b + 0.05); dung.push(o); };
      if (ds.includes('chan')) { const n = ac.createBuffer(1, ac.sampleRate * 0.08, ac.sampleRate), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; for (let k = 0; k < dai / 0.5; k++) { const s = ac.createBufferSource(); s.buffer = n; s.connect(g); s.start(t0 + k * 0.5); dung.push(s); } }
      if (ds.includes('vui')) [523.3, 659.3, 784, 659.3].forEach((f, i) => { for (let k = 0; k < dai / 1.6; k++) not(f, t0 + k * 1.6 + i * 0.4, t0 + k * 1.6 + i * 0.4 + 0.35, 'triangle', 0.25); });
      if (ds.includes('cang')) { not(55, t0, t0 + dai, 'sawtooth', 0.12); not(58, t0, t0 + dai, 'sawtooth', 0.12); }
      if (ds.includes('tim')) for (let k = 0; k < dai / 0.8; k++) { not(60, t0 + k * 0.8, t0 + k * 0.8 + 0.15, 'sine', 0.9); not(55, t0 + k * 0.8 + 0.22, t0 + k * 0.8 + 0.36, 'sine', 0.7); }
      const bd = performance.now(); const b = (now) => { const t = (now - bd) / 1000 / dai; ve(t); if (t < 1) hen = requestAnimationFrame(b); }; hen = requestAnimationFrame(b);
    };
    $('.nut-chay', mp).addEventListener('click', phat);
    $('.nut-dung', mp).addEventListener('click', () => { tat(); ve(0); });
    for (const i of $$('.lop-am input', mp)) i.addEventListener('change', () => ve(0));
    (HINH['bai-8'] ||= []).push(() => ve(0));
    addEventListener('hashchange', tat);
  }

  // ---------- Bài 9. Tốc độ khung hình ----------
  /* Quay q hình mỗi giây, phát p hình mỗi giây: phim chậm lại q/p lần.
     Màn trập 180 độ: mỗi hình phơi sáng 1/(2q) giây, nên vật chạy nhanh để lại vệt mờ dài v/(2q). */
  {
    const mp = $('#mp-9'), dat = thuThach(mp, 10), hinh = $('.ve-hinh', mp);
    let hen = 0;
    const ve = (tt = 0.35) => {
      const q = +chon(mp, 'q'), p = +chon(mp, 'p'), cham = q / p;
      // Giọt nước rơi từ độ cao 1,8 m (rơi tự do): thời gian thật t = tt × 0,6 giây
      const tThat = Math.floor(tt * 0.6 * q) / q, y = 0.5 * 9.81 * tThat ** 2, v = 9.81 * tThat, mo = v / (2 * q);
      const Y = 20 + y / 1.8 * 140, dai_ = Math.max(10, mo / 1.8 * 140 + 10);
      const n = Math.floor(tt * 0.6 * q), buoc = Math.max(1, Math.ceil(n / 40));
      let vet = '';
      for (let k = 0; k < n; k += buoc) { const yk = 20 + 0.5 * 9.81 * (k / q) ** 2 / 1.8 * 140; vet += `<circle cx="160" cy="${yk.toFixed(1)}" r="4" fill="#2b86d9" opacity=".3"/>`; }
      hinh.innerHTML = khungSvg('0 0 320 180', `<rect width="320" height="180" fill="#cfe6f2"/><rect y="162" width="320" height="18" fill="#7a9ab8"/>
        <path d="M44 20V160" stroke="#3a2b20" stroke-width="2"/>${[0, 0.9, 1.8].map(m => `<path d="M38 ${20 + m / 1.8 * 140}h12" stroke="#3a2b20" stroke-width="2"/><text x="56" y="${(m < 1.8 ? 24 : 152) + (m < 1.8 ? m / 1.8 * 140 : 0)}" style="fill:#1b1410;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${vn(m, 1)} m</text>`).join('')}
        ${vet}<path d="M150 ${Math.min(162, Y) - dai_ + 8}q-12 ${dai_} 10 ${dai_} q22 0 10 ${-dai_}z" fill="#2b86d9" opacity=".9"/>
        <rect x="196" y="10" width="116" height="44" rx="6" fill="#fffaf3" opacity=".92"/><text x="204" y="28" style="fill:#1b1410;font-size:13px;font-weight:700;font-family:Inter,sans-serif">Hình số ${n + 1}</text>
        <text x="204" y="46" style="fill:#5e4835;font-size:12px;font-weight:600;font-family:Inter,sans-serif">sau ${vn(tThat, 2)} giây</text>`, 'Giọt nước rơi, các chấm mờ là chỗ giọt nước ở mỗi hình đã chụp');
      ra(mp, {});
      so(mp, { cham: cham === 1 ? 'Tốc độ thật' : `Chậm ${vn(cham, cham % 1 ? 1 : 0)} lần`, man: `1/${2 * q} giây mỗi hình`,
        cam: q <= 12 ? 'Giật cục như phim hoạt hình rẻ tiền' : q === 24 ? 'Chất phim điện ảnh, có vệt mờ tự nhiên' : q <= 60 && cham === 1 ? 'Rất mượt, kiểu truyền hình, thể thao' : 'Quay chậm: thấy rõ từng chi tiết' });
      dat(q === 120 && p === 30);
    };
    $('.nut-chay', mp).addEventListener('click', () => {
      cancelAnimationFrame(hen); const q = +chon(mp, 'q'), p = +chon(mp, 'p'), dai = 0.6 * q / p * 1000, bd = performance.now();
      const b = (now) => { const t = Math.min(1, (now - bd) / dai); ve(t); if (t < 1) hen = requestAnimationFrame(b); };
      hen = requestAnimationFrame(b);
    });
    dang(mp, 'bai-9', () => ve(0.35));
  }

  // ---------- Bài 10. Kịch bản phân cảnh ----------
  /* Sáu ô, mỗi ô chọn cỡ cảnh và số giây. Kiểm: tổng 55 đến 65 giây, mở bằng toàn cảnh,
     có ít nhất một cận cảnh hoặc đặc tả, không có hai ô liền nhau cùng cỡ (dễ thành cảnh "nhảy"). */
  {
    const mp = $('#mp-10'), dat = thuThach(mp, 11), luoi = $('.pc-luoi', mp), thoi = $('.pc-thoi', mp);
    const MAC = [[0, 8], [1, 10], [2, 10], [3, 8], [2, 12], [4, 6]];
    luoi.innerHTML = MAC.map(([c, g], i) => `<div class="pc-o"><span class="pc-hinh"></span><b>Ô ${i + 1}</b>
      <label>Cỡ<select data-o="${i}" name="c${i}">${CO.map((x, k) => `<option value="${k}"${k === c ? ' selected' : ''}>${x.ten}</option>`).join('')}</select></label>
      <label>Giây<select data-o="${i}" name="g${i}">${[3, 4, 5, 6, 8, 10, 12, 15].map(v => `<option${v === g ? ' selected' : ''}>${v}</option>`).join('')}</select></label></div>`).join('');
    const ve = () => {
      const ds = MAC.map((_, i) => [+$(`[name=c${i}]`, mp).value, +$(`[name=g${i}]`, mp).value]);
      $$('.pc-hinh', mp).forEach((h, i) => { h.innerHTML = veCanh(ds[i][0], 'ngang', '169'); });
      const tong = ds.reduce((s, [, g]) => s + g, 0);
      thoi.innerHTML = ds.map(([c, g], i) => `<span style="flex:${g};--m:var(--dl${(c % 4) + 1})" title="Ô ${i + 1}: ${CO[c].ten}, ${g} giây">${i + 1}</span>`).join('');
      const loi = [];
      if (tong < 55 || tong > 65) loi.push(`Tổng ${tong} giây, cần khoảng 60`);
      if (ds[0][0] !== 0) loi.push('Ô 1 chưa phải toàn cảnh');
      if (!ds.some(([c]) => c >= 3)) loi.push('Chưa có cận cảnh hay đặc tả');
      const trung = ds.findIndex(([c], i) => i && c === ds[i - 1][0]); if (trung > 0) loi.push(`Ô ${trung} và ô ${trung + 1} cùng cỡ cảnh, dễ thành cảnh nhảy`);
      so(mp, { tong: tong + ' giây', tb: vn(tong / 6, 1) + ' giây mỗi cảnh', loi: loi.length ? loi.join('. ') : 'Ổn cả: mở rộng, có cận, cỡ cảnh đổi đều' });
      dat(!loi.length);
    };
    for (const s of $$('select', mp)) s.addEventListener('change', ve);
    (HINH['bai-10'] ||= []).push(ve);
  }

  // ---------- Bài 11. Ngang hay dọc, chữ đặt ở đâu ----------
  /* Khung dọc 9:16 của các ứng dụng video ngắn có nút bấm ở cạnh phải và tên, chú thích ở dưới cùng.
     Vùng an toàn (gần đúng): bỏ 12 % trên cùng, 22 % dưới cùng và cột 16 % bên phải. Cả dải chữ không được chạm mặt anh Tôn. */
  {
    const mp = $('#mp-11'), dat = thuThach(mp, 12), hinh = $('.ve-doc', mp);
    const ve = () => {
      const tl = chon(mp, 'tl'), y = gia(mp, 'y'), ngang = tl === '169', W = ngang ? 320 : 180, H = ngang ? 180 : 320;
      const mat0 = ngang ? 22 : 30, mat1 = ngang ? 56 : 53, nua = 11 / H * 100;   // vùng từ mũ tới cằm anh Tôn và nửa bề cao dòng chữ, phần trăm chiều cao
      const che = y + nua >= mat0 && y - nua <= mat1, ui = !ngang && (y - nua < 12 || y + nua > 78);
      const nguoi = ngang ? tho(160, 178, 1.05) : tho(90, 250, 1.1);
      hinh.innerHTML = khungSvg(`0 0 ${W} ${H}`, `<rect width="${W}" height="${H}" fill="#cfe6f2"/><rect y="${H * .72}" width="${W}" height="${H * .28}" fill="#dcc7a1"/>${nguoi}
        ${ngang ? '' : `<rect y="${H * .78}" width="${W}" height="${H * .22}" fill="#d94f3d" opacity=".18"/><rect width="${W}" height="${H * .12}" fill="#d94f3d" opacity=".18"/>
          ${[0.46, 0.56, 0.66].map(f => `<circle cx="${W - 16}" cy="${H * f}" r="10" fill="#fffaf3" stroke="#3a2b20" stroke-width="2"/>`).join('')}<rect x="10" y="${H * .86}" width="${W * .55}" height="8" rx="4" fill="#fffaf3"/><rect x="10" y="${H * .91}" width="${W * .4}" height="8" rx="4" fill="#fffaf3"/>`}
        <rect x="${W * .08}" y="${H * y / 100 - 11}" width="${W * (ngang ? .5 : .7)}" height="22" rx="5" fill="#ffd23f" stroke="#1b1410" stroke-width="2"/><text x="${W * (ngang ? .33 : .43)}" y="${H * y / 100 + 5}" text-anchor="middle" style="fill:#1b1410;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Dòng chữ</text>`, 'Khung hình và vị trí dòng chữ');
      hinh.dataset.tl = tl; ra(mp, { y: y + ' %' });
      so(mp, { kq: ui ? 'Chữ bị nút bấm hoặc tên tài khoản che' : che ? 'Chữ đè lên mặt nhân vật' : 'Chữ rõ, không che gì', ghi: ngang ? 'Khung ngang: hợp máy tính, tivi, phim dài' : 'Khung dọc: hợp video ngắn trên điện thoại' });
      dat(!ngang && !ui && !che);
    };
    dang(mp, 'bai-11', ve);
  }

  // ---------- Bài 12. Tiền vé đi đâu ----------
  /* Theo cách ước tính một nhà sản xuất kể với báo Tiền Phong (22/09/2025): rạp giữ khoảng 50 đến 65 % tiền vé,
     phần còn lại bị trừ thuế giá trị gia tăng 10 % và phí phát hành 5 %. Nhà sản xuất nhận: G × (1 − r) × 0,85.
     Hòa vốn khi phần nhận bằng chi phí sản xuất và quảng bá. Số tiền theo tỷ đồng. */
  {
    const mp = $('#mp-12'), dat = thuThach(mp, 13);
    const ve = () => {
      const G = gia(mp, 'g'), r = gia(mp, 'r') / 100, K = gia(mp, 'k'), nhan = G * (1 - r) * 0.85, hv = K / ((1 - r) * 0.85);
      ra(mp, { g: vn(G, 0) + ' tỷ', r: Math.round(r * 100) + ' %', k: vn(K, 0) + ' tỷ' });
      so(mp, { rap: vn(G * r, 1) + ' tỷ', nhan: vn(nhan, 1) + ' tỷ', lai: (nhan >= K ? '+' : '') + vn(nhan - K, 1) + ' tỷ', hv: vn(hv, 0) + ' tỷ (gấp ' + vn(hv / K, 1) + ' lần kinh phí)' });
      veBieuDo($('.bd', mp), { ten: 'Lãi lỗ của nhà sản xuất theo doanh thu phòng vé', x: [0, 400, 50, 'Doanh thu phòng vé (tỷ đồng)'], y: [-100, 150, 50, 'Tỷ đồng'], tx: 0, ty: 1, trai: 48, dv: ' tỷ',
        dai: (X, Y) => `<path d="M${X(0)} ${Y(0)}H${X(400)}" stroke="var(--dl2)" stroke-width="2" stroke-dasharray="6 5"/>`,
        day: [{ ten: 'Lãi lỗ', mau: 1, f: (g) => g * (1 - r) * 0.85 - K }], moc: { x: Math.min(400, hv), y: 0, mau: 3 }, bang: [0, 50, 100, 150, 200, 250, 300, 400] });
      dat(K === 30 && Math.round(r * 100) === 55 && Math.abs(G - hv) <= 3);
    };
    dang(mp, 'bai-12', ve);
  }

  // ---------- Bài 13. Dàn máy né đạn ----------
  /* Mỗi máy ảnh cho đúng một hình. Cảnh phát dài t giây ở f hình mỗi giây cần t × f hình.
     Thiếu bao nhiêu thì máy tính phải nội suy (vẽ thêm hình xen giữa); thừa thì phát nhanh hơn hoặc bỏ bớt. */
  {
    const mp = $('#mp-13'), dat = thuThach(mp, 14), hinh = $('.ve-hinh', mp);
    let hen = 0;
    const ve = (tien = 1) => {
      const n = gia(mp, 'n'), t = gia(mp, 't'), f = +chon(mp, 'f'), can = t * f, them = Math.max(0, can - n);
      const cx = 160, cy = 150, R = 118, chup = Math.round(n * tien);
      let s = `<rect width="320" height="200" fill="#fffaf3"/><path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="#e2d3bf" stroke-width="8" stroke-linecap="round"/>`;
      for (let i = 0; i < n; i++) {
        const g = Math.PI * (1 - (n === 1 ? .5 : i / (n - 1))), x = cx + R * Math.cos(g), y = cy - R * Math.sin(g), da = i < chup;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 60 ? 2.4 : 4}" fill="${da ? '#ffb000' : '#5e4835'}"/>`;
        if (da && i === chup - 1 && tien < 1) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="12" fill="#fff3b0" opacity=".8"/>`;
      }
      s += nv('ton-chay', cx, cy + 4, 92, { bong: false });
      // dải phim: mỗi ô một hình; ô cam là ảnh thật, ô viền nét đứt là hình máy tính vẽ thêm
      const o = Math.min(can, 60), w = 300 / o, m = Math.min(n, can);
      const laThat = (j) => j === 0 || Math.floor(j * m / can) !== Math.floor((j - 1) * m / can);
      let dai = '';
      for (let k = 0; k < o; k++) {
        const that = laThat(Math.floor(k * can / o));
        dai += `<rect x="${(10 + k * w + .6).toFixed(1)}" y="172" width="${Math.max(1, w - 1.2).toFixed(1)}" height="20" rx="2" fill="${that ? '#e0835a' : '#fff'}" stroke="${that ? '#e0835a' : '#7c5cff'}" stroke-width="1.2"${that ? '' : ' stroke-dasharray="3 2"'}/>`;
      }
      hinh.innerHTML = khungSvg('0 0 320 200', s + dai + `<rect x="10" y="6" width="12" height="10" rx="2" fill="#e0835a"/><text x="26" y="15" style="fill:#1b1410;font-size:12px;font-weight:700;font-family:Inter,sans-serif">ảnh thật</text><rect x="92" y="6" width="12" height="10" rx="2" fill="#fff" stroke="#7c5cff" stroke-dasharray="3 2"/><text x="108" y="15" style="fill:#1b1410;font-size:12px;font-weight:700;font-family:Inter,sans-serif">máy tính vẽ thêm</text>`, `Dàn ${n} máy ảnh quanh anh Tôn. Dải phim ${can} hình, trong đó ${Math.min(n, can)} ảnh thật và ${them} hình máy tính vẽ thêm`);
      ra(mp, { n: n + ' máy', t: t + ' giây' });
      so(mp, { can: can + ' hình', that: Math.min(n, can) + ' ảnh' + (n > can ? ` (thừa ${n - can})` : ''), ve: them ? them + ' hình' : 'Không cần' });
      dat(t === 3 && f === 24 && n === 72);
    };
    $('.nut-chay', mp).addEventListener('click', () => {
      cancelAnimationFrame(hen); const bd = performance.now(), dai = 1200;
      const b = (now) => { const k = Math.min(1, (now - bd) / dai); ve(k); if (k < 1) hen = requestAnimationFrame(b); };
      hen = requestAnimationFrame(b);
    });
    dang(mp, 'bai-13', () => ve(1));
  }


  // ---------- Hình giảng giải trong từng bài ----------
  /* Mỗi chỗ <div class="hv" data-h="…"> trong bài được vẽ bằng một hàm trong HV.
     Mọi hình rộng 360, nền kem riêng nên đọc rõ ở cả ba màu giao diện. Chữ tối thiểu cỡ 13. */
  const NEN = '#fffaf3', MUC = '#1b1410', PHU = '#5e4835', XANH = '#2f8a5b', DO = '#c63d2f';
  const hvSvg = (h, than, nhan) => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${nhan}"><rect width="360" height="${h}" fill="${NEN}"/>${than}</svg>`;
  const ch = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.c || 14}" font-weight="${o.w || 700}" fill="${o.m || MUC}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${t}</text>`;
  const chNhieu = (x, y, dong, o = {}) => dong.map((t, i) => ch(x, y + i * (o.d || 18), t, o)).join('');
  const long = (x, y, w, h, svg) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
  const vien = (x, y, w, h, m = MUC, d = 2.4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${m}" stroke-width="${d}"/>`;
  // Cảnh nhỏ: trời và đất, nội dung vẽ trong tọa độ 320 × 180
  // Bối cảnh có chiều sâu trong tọa độ 320 × 180: trời chuyển màu theo giờ, phố xa mờ, đất có đường tụ,
  // tùy chọn nhà đang xây ở hậu cảnh, cọc tiêu ở tiền cảnh, mưa. o.gio: sang, trua, chieu, dem, mua.
  let SO_ID = 0;
  const GIO = {
    sang: { t: ['#ffcf9a', '#ffeccf'], d: ['#e9cfa4', '#cfae80'], pho: '#e8c3a0', mt: [64, 0.62] },
    trua: { t: ['#8fc6ea', '#d9eef9'], d: ['#e3cfa8', '#cdb184'], pho: '#b9d0de', mt: [250, 0.12] },
    chieu: { t: ['#f08a5d', '#ffd59a'], d: ['#dcae78', '#b98a5a'], pho: '#d99b83', mt: [262, 0.6] },
    dem: { t: ['#121a33', '#33507e'], d: ['#3d3b45', '#2a2930'], pho: '#24304d', mt: [256, 0.16] },
    mua: { t: ['#7d8b99', '#b7c2cc'], d: ['#a29886', '#857b6b'], pho: '#9aa6b2', mt: null },
  };
  const nen320 = (o = {}) => {
    const G = GIO[o.gio || 'trua'], ct = o.ct ?? 124, id = 'n' + (++SO_ID);
    let s = `<defs><linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G.t[0]}"/><stop offset="1" stop-color="${G.t[1]}"/></linearGradient>
      <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G.d[0]}"/><stop offset="1" stop-color="${G.d[1]}"/></linearGradient></defs>
      <rect width="320" height="${ct + 1}" fill="url(#${id}t)"/>`;
    if (G.mt) { const [mx, my] = G.mt, r = o.gio === 'dem' ? 9 : 14; s += `<circle cx="${mx}" cy="${ct * my + 10}" r="${r + 8}" fill="#fff6d0" opacity="${o.gio === 'dem' ? .15 : .35}"/><circle cx="${mx}" cy="${ct * my + 10}" r="${r}" fill="${o.gio === 'dem' ? '#f4f1dc' : '#fff2b8'}"/>`; }
    if (o.gio !== 'dem' && o.gio !== 'mua') s += `<path d="M34 ${ct * .28}q12 -9 24 0q10 -6 18 3H34z" fill="#fff" opacity=".8"/><path d="M180 ${ct * .18}q14 -10 28 0q12 -7 22 3H180z" fill="#fff" opacity=".7"/>`;
    // phố xa: các khối nhà mờ dần theo khoảng cách
    const pho = [[0, 26], [22, 40], [50, 30], [74, 52], [104, 34], [132, 46], [166, 28], [190, 56], [222, 36], [252, 44], [284, 30], [302, 50]];
    s += pho.map(([x, h], i) => `<rect x="${x}" y="${ct - h}" width="${20 + (i % 3) * 4}" height="${h}" fill="${G.pho}" opacity=".75"/>`).join('');
    if (o.gio === 'dem') s += pho.map(([x, h], i) => `<rect x="${x + 6}" y="${ct - h + 8}" width="3" height="4" fill="#ffd97a"/><rect x="${x + 12}" y="${ct - h + 18}" width="3" height="4" fill="#ffd97a" opacity="${i % 2 ? 1 : .4}"/>`).join('');
    // cần trục xa
    if (o.cau !== false) s += `<g stroke="${o.gio === 'dem' ? '#55618a' : '#d58a3a'}" stroke-width="2" fill="none" opacity=".75"><path d="M${o.cauX ?? 270} ${ct}V${ct - 86}M${(o.cauX ?? 270) - 50} ${ct - 86}H${(o.cauX ?? 270) + 34}M${(o.cauX ?? 270) - 34} ${ct - 86}v20"/></g>`;
    // nhà đang xây ở hậu cảnh
    if (o.nha) { const x0 = o.nha === 'trai' ? 8 : 212, m = o.gio === 'dem' ? '#5b5d6b' : '#ece3d4', l = o.gio === 'dem' ? '#3c3e4a' : '#8a7a68';
      s += `<rect x="${x0}" y="${ct - 78}" width="100" height="78" fill="${m}" stroke="${l}" stroke-width="2"/>` + [1, 2, 3].map(k => `<path d="M${x0} ${ct - k * 20}h100" stroke="${l}" stroke-width="1.6"/>`).join('') +
        [1, 2, 3].map(k => `<path d="M${x0 + k * 25} ${ct}V${ct - 78}" stroke="${l}" stroke-width="1.6"/>`).join('') + [10, 30, 70, 90].map(k => `<path d="M${x0 + k} ${ct - 78}v-10" stroke="#b3402e" stroke-width="1.8"/>`).join(''); }
    s += `<rect y="${ct}" width="320" height="${180 - ct}" fill="url(#${id}d)"/>` + [-200, 40, 280, 520].map(x => `<path d="M160 ${ct}L${x} 190" stroke="#0000001a" stroke-width="1.5"/>`).join('');
    if (o.vat) s += `<g stroke="#1b1410" stroke-width="1.6"><path d="M14 176l9 -26l9 26z" fill="#ff7a2f"/><path d="M17 166h12" stroke="#fff" stroke-width="3"/><path d="M290 178l10 -30l10 30z" fill="#ff7a2f"/><path d="M293 166h14" stroke="#fff" stroke-width="3"/></g>`;
    if (o.gio === 'mua') s += `<g stroke="#ffffff" stroke-width="1.4" opacity=".7">${Array.from({ length: 34 }, (_, i) => `<path d="M${(i * 37) % 330} ${(i * 53) % 170}l-5 12"/>`).join('')}</g><ellipse cx="90" cy="168" rx="30" ry="4" fill="#ffffff" opacity=".35"/>`;
    return s;
  };
  // Bóng đổ của người đứng ở (x, y): dài và lệch khỏi phía mặt trời
  const bongDo = (x, y, o = {}) => { const G = GIO[o.gio || 'trua']; if (!G.mt) return ''; const lech = (x - G.mt[0]) / 320 * (o.gio === 'trua' ? .3 : 1.6) * 90 * (o.s || 1);
    return `<path d="M${x - 14 * (o.s || 1)} ${y}L${x + lech - 6} ${y + 6}L${x + lech + 6} ${y + 2}L${x + 14 * (o.s || 1)} ${y}Z" fill="#1b1410" opacity="${o.gio === 'dem' ? .2 : .3}"/>`; };
  const canh = (x, y, w, h, than, o = {}) => long(x, y, w, h, `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">${nen320(o)}${than}</svg>`) + vien(x, y, w, h);
  const dau = (x, y, dung) => dung
    ? `<g transform="translate(${x} ${y})"><circle r="13" fill="${XANH}" stroke="#fff" stroke-width="2.5"/><path d="M-6 0l4 5l8 -9" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></g>`
    : `<g transform="translate(${x} ${y})"><circle r="13" fill="${DO}" stroke="#fff" stroke-width="2.5"/><path d="M-5 -5l10 10M5 -5l-10 10" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></g>`;
  const mui = (x1, y1, x2, y2, m = MUC, d = 2.6, net = '') => {
    const g = Math.atan2(y2 - y1, x2 - x1), a = 10, b = 0.45;
    const p = (k) => `${(x2 - a * Math.cos(g + k * b)).toFixed(1)} ${(y2 - a * Math.sin(g + k * b)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${m}" stroke-width="${d}" stroke-linecap="round"${net ? ` stroke-dasharray="${net}"` : ''}/><path d="M${x2} ${y2}L${p(1)}L${p(-1)}Z" fill="${m}"/>`;
  };
  const cong = (cx, cy, r, a1, a2, m = MUC) => {      // cung tròn có mũi tên ở cuối, góc tính bằng độ
    const P = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
    const [x1, y1] = P(a1), [x2, y2] = P(a2), [x0, y0] = P(a2 - Math.sign(a2 - a1) * 8);
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} ${a2 > a1 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${m}" stroke-width="2.6" stroke-linecap="round"/>` + mui(x0, y0, x2, y2, m);
  };
  // Máy quay nhìn từ trên hoặc từ bên: thân và ống kính hướng theo góc g (độ, 0 là sang phải)
  const mayQ = (x, y, g = 0, s = 1, m = '#3a2b20') => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><rect x="-16" y="-11" width="24" height="22" rx="4" fill="${m}"/><path d="M8 -6l12 -7v26l-12 -7z" fill="${m}"/><circle cx="-6" cy="-15" r="5" fill="${m}"/></g>`;
  const den = (x, y, g = 0, s = 1, sang = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M8 0L150 -46L150 46Z" fill="#ffd23f" opacity="${0.18 * sang}"/><path d="M-12 -12h14l10 -6v36l-10 -6h-14z" fill="#3a2b20"/><path d="M12 -16v32" stroke="#ffd23f" stroke-width="4"/></g>`;
  // Một khung nhìn từ máy: trích từ máy quay ảo của bài 1
  const khungMay = (x, y, w, h, c, g = 'ngang', tl = '169') => long(x, y, w, h, veCanh(c, g, tl)) + vien(x, y, w, h);

  const HV = {
    // ===== Bài 1 =====
    'b1-co': () => {
      const ten = ['Cho biết ở đâu', 'Thấy dáng người', 'Nói chuyện', 'Đọc cảm xúc', 'Lúc quan trọng'];
      const o = [[8, 10], [125, 10], [242, 10], [66, 132], [183, 132]];
      return hvSvg(252, o.map(([x, y], i) => khungMay(x, y, 110, 62, i) + ch(x + 55, y + 82, CO[i].ten) + ch(x + 55, y + 100, ten[i], { c: 13, w: 600, m: PHU })).join(''),
        'Năm cỡ cảnh từ xa tới gần: toàn cảnh, toàn, trung cảnh, cận cảnh, đặc tả, kèm việc mỗi cỡ hay dùng');
    },
    'b1-goc': () => {
      const may = [['cao', 22, '#2b6cb0', 'Góc cao'], ['ngang', 74, '#6b5a48', 'Ngang mắt'], ['thap', 140, '#d9822b', 'Góc thấp']];
      let s = `<rect y="148" width="360" height="4" fill="#c9ab7c"/>` + tho(70, 148, .78, { nhin: 1 }) + meo(204, 150, .34, { may: false });
      for (const [, y, m, t] of may) s += `<path d="M232 ${y}L92 74" stroke="${m}" stroke-width="2.4" stroke-dasharray="6 5"/>` + mayQ(250, y, Math.atan2(74 - y, 92 - 250) * 180 / Math.PI, .9, m) + ch(272, y + (y > 100 ? -14 : 5), t, { a: 'start', m });
      // Ba khung thu được, vẽ riêng cho rõ khác biệt
      const id = 'g' + (++SO_ID);
      const cao = `<defs><linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c29a"/><stop offset="1" stop-color="#b89668"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id}a)"/>` +
        [-120, -40, 40, 120, 200, 280, 360, 440].map(x => `<path d="M${x} 0L${160 + (x - 160) * 1.6} 180" stroke="#9c7d55" stroke-width="2"/>`).join('') + [30, 70, 116, 166].map(y => `<path d="M0 ${y}H320" stroke="#9c7d55" stroke-width="2"/>`).join('') +
        `<ellipse cx="172" cy="148" rx="36" ry="9" fill="#1b1410" opacity=".3"/><g transform="translate(160 146) scale(1 .78) translate(-160 -146)">${tho(160, 146, .62, { mat: 'buon' })}</g>`;
      const thap = `<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb2e0"/><stop offset="1" stop-color="#d4ecf8"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id}b)"/>` +
        `<path d="M10 172L40 10H110L128 172Z" fill="#ece3d4" stroke="#8a7a68" stroke-width="2.4"/>` + [40, 80, 120, 160].map(y => `<path d="M${10 + (172 - y) / 162 * 30 + 2} ${172 - y + 10}H${128 - (172 - y) / 162 * 18 - 2}" stroke="#8a7a68" stroke-width="1.8"/>`).join('') +
        `<g stroke="#d58a3a" stroke-width="3" fill="none"><path d="M262 172L268 6M282 172L274 6M210 14H320"/></g><rect y="166" width="320" height="14" fill="#cdb184"/>` +
        `<g transform="translate(176 186) scale(1 1.12) translate(-176 -186)">${tho(176, 186, 1.32, { tay: 'vay' })}</g>`;
      const khung = (i, ve) => long(8 + i * 118, 172, 108, 61, `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">${ve}</svg>`);
      s += khung(0, cao) + khung(1, nen320({ nha: 'trai', cau: false }) + tho(176, 176, 1.05)) + khung(2, thap);
      may.forEach(([, , m, t], i) => { s += vien(8 + i * 118, 172, 108, 61, m, 3) + ch(62 + i * 118, 254, t, { m }) + ch(62 + i * 118, 272, ['nhỏ, yếu thế', 'bình thường', 'to lớn, oai'][i], { c: 13, w: 600, m: PHU }); });
      return hvSvg(282, s, 'Sơ đồ nhìn ngang: ba máy đặt cao, ngang mắt và thấp; bên dưới là ba khung: máy cao thấy anh Tôn nhỏ, buồn giữa nền đất; máy thấp thấy anh Tôn to lớn trên nền trời và tòa nhà vươn cao');
    },
    'b1-tl': () => hvSvg(376,
      khungMay(10, 10, 212, 119, 1, 'ngang', '169') + ch(116, 150, '16:9') + ch(116, 168, 'tivi, máy tính, YouTube', { c: 13, w: 600, m: PHU }) +
      khungMay(262, 10, 67, 119, 1, 'ngang', '916') + ch(296, 150, '9:16') + ch(296, 168, 'video ngắn', { c: 13, w: 600, m: PHU }) +
      khungMay(10, 186, 340, 142, 1, 'ngang', '239') + ch(180, 348, '2,39:1') + ch(180, 364, 'phim chiếu rạp màn rộng', { c: 13, w: 600, m: PHU }),
      'Cùng một cảnh ở ba tỷ lệ khung: 16:9, 9:16 và 2,39:1'),

    // ===== Bài 2 =====
    'b2-ba': () => {
      const ve = `<path d="M106.7 0V180M213.3 0V180M0 60H320M0 120H320" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>` + tho(84, 124, .66, { nhin: 1 }) +
        [[106.7, 60], [213.3, 60], [106.7, 120], [213.3, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#ffd23f" stroke-width="3.5"/>`).join('');
      return hvSvg(250, canh(30, 10, 300, 169, ve, { ct: 120 }) + ch(180, 202, 'Mắt anh Tôn gần một giao điểm') + ch(180, 220, 'Chân trời nằm trên đường chia dưới', { c: 13, w: 600, m: PHU }) + ch(180, 238, 'Bốn vòng vàng là bốn điểm mạnh', { c: 13, w: 600, m: PHU }),
        'Lưới chia ba trên khung hình, anh Tôn đứng trên đường chia bên trái, chân trời trên đường chia dưới');
    },
    'b2-tho': () => hvSvg(160,
      canh(8, 10, 166, 93, tho(90, 170, .95, { nhin: 1 }) + mui(150, 70, 230, 70, XANH, 3, '6 5')) + dau(160, 24, true) +
      canh(186, 10, 166, 93, tho(250, 170, .95, { nhin: 1 }) + mui(290, 70, 318, 70, DO, 3, '6 5')) + dau(338, 24, false) +
      ch(91, 124, 'Chừa khoảng trước mặt') + ch(91, 142, 'thấy thoáng, tự nhiên', { c: 13, w: 600, m: PHU }) +
      ch(269, 124, 'Mặt sát mép khung') + ch(269, 142, 'thấy bí, như sắp đụng', { c: 13, w: 600, m: PHU }),
      'Hai khung so sánh khoảng thở: bên trái anh Tôn nhìn vào khoảng trống, đúng; bên phải nhìn sát mép khung, sai'),
    'b2-dau': () => {
      const k = [[tho(160, 176, .55), 'Trống quá', 'lọt thỏm', false], [tho(160, 236, 1.35), 'Vừa đẹp', 'chừa chút trên mũ', true], [tho(160, 300, 1.9), 'Cắt mất mũ', 'như bị ép', false]];
      return hvSvg(126, k.map(([t, a, b, d], i) => canh(8 + i * 118, 10, 108, 61, t, { nha: 'phai', cau: false }) + dau(108 + i * 118, 20, d) + ch(62 + i * 118, 96, a) + ch(62 + i * 118, 114, b, { c: 13, w: 600, m: PHU })).join(''),
        'Ba khung so sánh khoảng trên đầu: trống quá, vừa đẹp và cắt mất mũ');
    },

    // ===== Bài 3 =====
    'b3-di': () => {
      // Mỗi thẻ 168 × 112: tên ở trên, sơ đồ ở dải dưới (y + 58 tới y + 104)
      const the = (x, y, t, mo, ve) => `<rect x="${x}" y="${y}" width="168" height="112" rx="10" fill="#fff" stroke="#e2d3bf" stroke-width="1.6"/>` + ch(x + 10, y + 22, t, { a: 'start' }) + ch(x + 10, y + 40, mo, { a: 'start', c: 13, w: 600, m: PHU }) + `<g transform="translate(${x} ${y + 52})">${ve}</g>`;
      const nguoi = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd23f" stroke="${MUC}" stroke-width="2"/>`, X = '#2b6cb0';
      return hvSvg(364,
        the(8, 8, 'Lia máy', 'máy đứng, xoay ngang', mayQ(44, 30, -10, .8) + cong(44, 30, 26, -70, 30, X) + nguoi(140, 28)) +
        the(184, 8, 'Nghiêng máy', 'máy đứng, ngước lên', mayQ(40, 40, -30, .8) + cong(40, 40, 26, 0, -70, X) + `<rect x="110" y="6" width="42" height="46" fill="#ebe3d6" stroke="${MUC}" stroke-width="2"/>`) +
        the(8, 128, 'Đẩy máy', 'cả máy tiến lại gần', mayQ(30, 28, 0, .8) + mui(54, 28, 116, 28, X, 3) + nguoi(144, 28)) +
        the(184, 128, 'Trượt ngang', 'máy chạy song song', mayQ(26, 40, -90, .8) + mui(46, 40, 150, 40, X, 3) + nguoi(100, 10)) +
        the(8, 248, 'Cẩu máy', 'máy bay lên cao', `<path d="M24 52L66 16" stroke="#e0892b" stroke-width="4"/>` + mayQ(74, 12, 20, .7) + mui(110, 50, 110, 10, X, 3) + nguoi(146, 40)) +
        the(184, 248, 'Cầm tay', 'rung nhẹ, như thật', mayQ(26, 28, 0, .8) + `<path d="M48 28q8 -10 16 0t16 0t16 0t16 0" fill="none" stroke="${X}" stroke-width="3"/>` + nguoi(146, 28)),
        'Sáu kiểu chuyển động máy: lia, nghiêng, đẩy, trượt ngang, cẩu và cầm tay');
    },
    'b3-zoom': () => {
      const nha = (s) => `<g transform="translate(160 124) scale(${s})"><rect x="-70" y="-120" width="140" height="120" fill="#ebe3d6" stroke="${MUC}" stroke-width="${2.4 / s}"/><path d="M-70 -80H70M-70 -40H70M-23 -120V0M23 -120V0" stroke="#7a6a58" stroke-width="${2 / s}"/></g>`;
      return hvSvg(168,
        canh(8, 10, 166, 93, nha(1.25) + tho(160, 176, .95)) + canh(186, 10, 166, 93, nha(.55) + tho(160, 176, .95)) +
        ch(91, 124, 'Zoom từ xa') + ch(91, 142, 'nền to, dẹt, ép sát', { c: 13, w: 600, m: PHU }) + ch(91, 158, 'vào người', { c: 13, w: 600, m: PHU }) +
        ch(269, 124, 'Đẩy máy lại gần') + ch(269, 142, 'nền nhỏ lại, cảnh có', { c: 13, w: 600, m: PHU }) + ch(269, 158, 'chiều sâu', { c: 13, w: 600, m: PHU }),
        'Hai khung: zoom từ xa làm nền to và ép sát; đẩy máy lại gần làm nền nhỏ và có chiều sâu, anh Tôn cùng một cỡ');
    },

    // ===== Bài 4 =====
    'b3-theo': () => {
      // Máy chạy song song theo anh Tôn: anh luôn ở giữa khung, phố phía sau trôi dần sang trái
      const o = (i) => { const d = i * 70;
        const pho = [[20, 60, '#ece3d4'], [80, 44, '#cfe0c4'], [140, 70, '#ece3d4'], [200, 76, '#ff9f6b'], [260, 50, '#cfd8ec'], [320, 64, '#ece3d4'], [380, 40, '#cfe0c4'], [440, 56, '#ece3d4']].map(([x, h, m]) => `<rect x="${x - d}" y="${124 - h}" width="44" height="${h}" fill="${m}" stroke="#8a7a68" stroke-width="2"/><path d="M${x - d + 10} ${124 - h + 12}h8M${x - d + 26} ${124 - h + 12}h8" stroke="#8a7a68" stroke-width="3"/>`).join('');
        return canh(8 + i * 118, 10, 108, 61, pho + tho(160, 170, .95, { nhin: 1 }) + `<path d="M${90} 150h20M${70} 140h14" stroke="#1b1410" stroke-width="3" opacity=".35"/>`, { cau: false }) + ch(62 + i * 118, 92, `Giây ${i + 1}`, { c: 13 }); };
      const tren = `<rect x="20" y="118" width="320" height="56" rx="8" fill="#fff" stroke="#e2d3bf"/>` + `<path d="M40 136H106" stroke="#c9ab7c" stroke-width="2" stroke-dasharray="6 5"/>` +
        `<circle cx="120" cy="136" r="9" fill="#ffd23f" stroke="${MUC}" stroke-width="2"/>` + mui(134, 136, 176, 136, '#2b6cb0', 3) + mayQ(120, 162, -90, .7) + mui(134, 162, 176, 162, '#2b6cb0', 3) +
        ch(190, 141, 'anh Tôn đi', { a: 'start', c: 13 }) + ch(190, 167, 'máy chạy theo', { a: 'start', c: 13 });
      return hvSvg(184, o(0) + o(1) + o(2) + tren, 'Ba khung liên tiếp khi máy chạy song song theo anh Tôn: anh luôn ở giữa khung, phố phía sau trôi sang trái; bên dưới là sơ đồ máy và người cùng đi');
    },
    'b4-ba': () => hvSvg(262,
      den(70, 180, -45, 1, 1.4) + den(296, 186, -140, .8, .6) + den(250, 40, 130, .8, 1) +
      `<ellipse cx="180" cy="118" rx="34" ry="24" fill="#ff9f43" stroke="${MUC}" stroke-width="2.4"/><circle cx="180" cy="116" r="24" fill="#f4f4f2" stroke="${MUC}" stroke-width="2.4"/><circle cx="180" cy="116" r="14" fill="none" stroke="#c9c9c4" stroke-width="2"/><path d="M174 140l6 8l6 -8" fill="#ffd38a" stroke="${MUC}" stroke-width="2"/>` + ch(180, 82, 'Anh Tôn nhìn từ trên', { c: 13 }) + meo(142, 252, .3, { may: false }) +
      mayQ(180, 236, -90, 1) + ch(206, 252, 'Máy quay', { a: 'start', c: 13 }) +
      chNhieu(8, 214, ['Đèn chính', 'sáng nhất'], { a: 'start', c: 13 }) + chNhieu(352, 214, ['Đèn phụ', 'làm dịu bóng'], { a: 'end', c: 13 }) +
      chNhieu(8, 24, ['Đèn sau', 'tạo viền sáng'], { a: 'start', c: 13 }),
      'Sơ đồ ánh sáng ba điểm nhìn từ trên xuống: đèn chính chéo phía trước, đèn phụ phía bên kia yếu hơn, đèn sau sau lưng, máy quay ở trước mặt'),
    'b4-cung': () => {
      const p1 = `<rect width="320" height="180" fill="#efe6d8"/><circle cx="60" cy="30" r="9" fill="#ffd23f" stroke="${MUC}" stroke-width="2"/>` + `<path d="M190 168L300 176L296 160Z" fill="#3a2b20" opacity=".75"/>` + tho(170, 168, .95);
      const mo = [0, 1, 2, 3, 4].map(i => `<ellipse cx="${230 + i * 6}" cy="170" rx="${60 - i * 8}" ry="${10 - i}" fill="#3a2b20" opacity=".1"/>`).join('');
      const p2 = `<rect width="320" height="180" fill="#efe6d8"/><rect x="16" y="14" width="90" height="56" rx="6" fill="#fffbe8" stroke="${MUC}" stroke-width="2"/>` + mo + tho(170, 168, .95);
      return hvSvg(160, long(8, 10, 166, 93, `<svg viewBox="0 0 320 180">${p1}</svg>`) + vien(8, 10, 166, 93) + long(186, 10, 166, 93, `<svg viewBox="0 0 320 180">${p2}</svg>`) + vien(186, 10, 166, 93) +
        ch(91, 124, 'Nguồn nhỏ: sáng cứng') + ch(91, 142, 'bóng đổ sắc, gắt', { c: 13, w: 600, m: PHU }) +
        ch(269, 124, 'Nguồn to: sáng mềm') + ch(269, 142, 'bóng nhòe, dịu mắt', { c: 13, w: 600, m: PHU }),
        'Hai khung: bóng đèn nhỏ cho bóng đổ sắc nét; tấm sáng to cho bóng đổ nhòe mềm');
    },
    'b4-key': () => {
      const id = 'k' + (++SO_ID);
      const sang = `<defs><radialGradient id="${id}a" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f1dfc2"/></radialGradient></defs><rect width="320" height="180" fill="url(#${id}a)"/>` +
        `<rect x="20" y="14" width="70" height="90" rx="4" fill="#fff" opacity=".8"/><path d="M55 14V104M20 59H90" stroke="#e8d6b8" stroke-width="3"/>` + nvSang('ton-dung', 172, 660, 640, { bong: false });
      const toi = `<defs><radialGradient id="${id}b" cx=".15" cy=".4" r=".7"><stop offset="0" stop-color="#4a3a2c"/><stop offset="1" stop-color="#0e0a08"/></radialGradient>
        <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="0"><stop offset=".38" stop-color="#000" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity=".82"/></linearGradient></defs>
        <rect width="320" height="180" fill="url(#${id}b)"/><path d="M0 40L60 0H90L0 70Z" fill="#ffe7a8" opacity=".18"/>` + nvSang('ton-nghi', 168, 660, 640, { huong: 'trai', toi: .86, giua: .36, vien: .55, bong: false });
      return hvSvg(160, long(8, 10, 166, 93, `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">${sang}</svg>`) + vien(8, 10, 166, 93) +
        long(186, 10, 166, 93, `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">${toi}</svg>`) + vien(186, 10, 166, 93) +
        ch(91, 124, 'Sáng đều, cửa sổ to') + ch(91, 142, 'phim hài, gia đình', { c: 13, w: 600, m: PHU }) +
        ch(269, 124, 'Một đèn, nửa mặt tối') + ch(269, 142, 'trinh thám, kinh dị', { c: 13, w: 600, m: PHU }),
        'Hai khung cận mặt anh Tôn: một khung sáng đều cạnh cửa sổ to, một khung chỉ một đèn bên trái nên nửa mặt chìm trong bóng tối');
    },
    'b4-gio': () => {
      const k = [['sang', 'Nắng sớm', 'ấm, bóng dài', 'vui'], ['trua', 'Giữa trưa', 'gắt, bóng ngắn', 'binh'], ['dem', 'Ban đêm', 'xanh, lặng, bí ẩn', 'so']];
      return hvSvg(126, k.map(([g, a, b, m], i) => { const x = 8 + i * 118;
        return canh(x, 10, 108, 61, bongDo(160, 168, { gio: g }) + tho(160, 168, .95, { mat: m }) + (g === 'dem' ? `<ellipse cx="160" cy="110" rx="70" ry="70" fill="#ffd97a" opacity=".12"/>` : ''), { gio: g, nha: 'trai' }) + ch(x + 54, 96, a, { c: 13 }) + ch(x + 54, 114, b, { c: 13, w: 600, m: PHU });
      }).join(''), 'Ba khung cùng một cảnh ở ba giờ trong ngày: nắng sớm ấm với bóng dài, giữa trưa gắt bóng ngắn, ban đêm xanh lặng');
    },
    'b5-banh': () => {
      const M = ['#e63946', '#f3722c', '#f8961e', '#f9c74f', '#c5d86d', '#90be6d', '#43aa8b', '#2a9d8f', '#277da1', '#4d5bd6', '#7b4fd6', '#c44fbf'];
      const cx = 100, cy = 118, R = 88, r = 40;
      let s = M.map((m, i) => {
        const a1 = (i * 30 - 105) * Math.PI / 180, a2 = ((i + 1) * 30 - 105) * Math.PI / 180, P = (a, q) => `${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`;
        return `<path d="M${P(a1, r)}L${P(a1, R)}A${R} ${R} 0 0 1 ${P(a2, R)}L${P(a2, r)}A${r} ${r} 0 0 0 ${P(a1, r)}Z" fill="${m}" stroke="#fff" stroke-width="2"/>`;
      }).join('');
      const g1 = (1 * 30 - 90) * Math.PI / 180, g2 = (7 * 30 - 90) * Math.PI / 180;
      s += `<path d="M${cx + 64 * Math.cos(g1)} ${cy + 64 * Math.sin(g1)}L${cx + 64 * Math.cos(g2)} ${cy + 64 * Math.sin(g2)}" stroke="${MUC}" stroke-width="3" stroke-dasharray="6 4"/>`;
      s += `<circle cx="${cx + 64 * Math.cos(g1)}" cy="${cy + 64 * Math.sin(g1)}" r="9" fill="none" stroke="${MUC}" stroke-width="3"/><circle cx="${cx + 64 * Math.cos(g2)}" cy="${cy + 64 * Math.sin(g2)}" r="9" fill="none" stroke="${MUC}" stroke-width="3"/>`;
      s += chNhieu(204, 42, ['Cam và xanh ngọc', 'nằm đối nhau'], { a: 'start' }) + chNhieu(204, 90, ['Đặt cạnh nhau thì', 'cả hai cùng nổi bật.', 'Nhiều phim để da', 'người ấm màu cam', 'trên nền xanh lạnh.'], { a: 'start', c: 13, w: 600, m: PHU });
      return hvSvg(224, s, 'Bánh xe màu mười hai ô, nối hai màu đối nhau là cam và xanh ngọc');
    },
    'b5-am': () => {
      const c = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">${nen320({ gio: 'trua', nha: 'phai', vat: true })}${tho(120, 170, .95, { nhin: 1 })}${coMi(190, 172, .62, { nhin: -1 })}</svg>`;
      return hvSvg(160, long(8, 10, 166, 93, c) + `<rect x="8" y="10" width="166" height="93" fill="#ff8a1f" opacity=".3"/>` + vien(8, 10, 166, 93) +
        long(186, 10, 166, 93, c) + `<rect x="186" y="10" width="166" height="93" fill="#1f4f9f" opacity=".38"/>` + vien(186, 10, 166, 93) +
        ch(91, 124, 'Ngả ấm') + ch(91, 142, 'gần gũi, hoài niệm', { c: 13, w: 600, m: PHU }) + ch(269, 124, 'Ngả lạnh') + ch(269, 142, 'cô đơn, bất an', { c: 13, w: 600, m: PHU }),
        'Cùng một cảnh anh Tôn nói chuyện với cô Mi, một bản ngả ấm và một bản ngả lạnh');
    },
    'b5-bang': () => {
      const B = [['Ấm áp', ['#7a3e1d', '#c4692d', '#f2a65a', '#f7d39a', '#fff1d6']], ['Lạnh lẽo', ['#13243b', '#2d4a73', '#4f7fae', '#9cc3e0', '#e4f0f8']],
        ['Hoài niệm', ['#5b4a3a', '#8f7a5e', '#bfa57e', '#d9c7a3', '#efe4cc']], ['Rực rỡ', ['#e63946', '#f9c74f', '#43aa8b', '#277da1', '#c44fbf']]];
      return hvSvg(196, B.map(([t, m], i) => ch(10, 36 + i * 46, t, { a: 'start' }) + m.map((c, k) => `<rect x="${112 + k * 48}" y="${14 + i * 46}" width="44" height="34" rx="6" fill="${c}" stroke="#0003"/>`).join('')).join(''),
        'Bốn bảng màu mẫu: ấm áp, lạnh lẽo, hoài niệm và rực rỡ');
    },

    // ===== Bài 6 =====
    'b6-cat': () => {
      const o = (x, y, ve, nen = '#cfe6f2') => `<svg x="${x}" y="${y}" width="64" height="36" viewBox="0 0 160 90"><rect width="160" height="90" fill="${nen}"/>${ve}</svg>` + vien(x, y, 64, 36, MUC, 2);
      const A = tho(80, 92, .62), B = `<rect width="160" height="90" fill="#f6cf9e"/><rect x="96" y="14" width="50" height="48" fill="#ece3d4" stroke="#8a7a68" stroke-width="2"/><rect y="62" width="160" height="28" fill="#c9a87a"/>` + tho(70, 92, .62, { nhin: -1, mu: '#8fd3ff', ao: '#7fd1a8' });
      const banh = `<circle cx="80" cy="45" r="28" fill="none" stroke="#3a2b20" stroke-width="8"/><path d="M80 17V73M52 45H108" stroke="#3a2b20" stroke-width="4"/>`, troi = `<circle cx="80" cy="45" r="28" fill="#ffd23f"/>`;
      const hang = (y, t, mo, ds) => ch(10, y + 16, t, { a: 'start' }) + ch(10, y + 34, mo, { a: 'start', c: 13, w: 600, m: PHU }) + ds.map((d, i) => d).join('');
      return hvSvg(262,
        hang(10, 'Cắt thẳng', 'A rồi B ngay', [o(140, 10, A), mui(208, 28, 220, 28), o(224, 10, B)]) +
        hang(72, 'Cắt khớp hình', 'tròn nối tròn', [o(140, 72, banh, '#efe6d8'), mui(208, 90, 220, 90), o(224, 72, troi, '#f2a65a')]) +
        hang(134, 'Xen kẽ', 'hai nơi, đan nhau', [o(140, 134, A), o(208, 134, B), o(276, 134, A)]) +
        hang(196, 'Mờ chồng', 'A nhạt dần thành B', [o(140, 196, A), `<g opacity=".5">${o(208, 196, A)}</g><g opacity=".5">${o(208, 196, B)}</g>`, o(276, 196, B)]),
        'Bốn cách nối cảnh: cắt thẳng, cắt khớp hình, xen kẽ hai nơi và mờ chồng');
    },
    'b6-nhip': () => {
      const day = (y, ds, m) => { let x = 10; return ds.map((w, i) => { const r = `<rect x="${x}" y="${y}" width="${w * 340 - 3}" height="30" rx="4" fill="${i % 2 ? m[1] : m[0]}"/>`; x += w * 340; return r; }).join(''); };
      const nhanh = [.14, .1, .09, .08, .08, .07, .07, .07, .07, .06, .06, .05, .06];
      return hvSvg(176, ch(10, 26, 'Cảnh dài: chậm, suy tư', { a: 'start' }) + day(36, [.42, .33, .25], ['#4f9bd9', '#86bce8']) +
        ch(10, 98, 'Cảnh ngắn dần: gấp, căng', { a: 'start' }) + day(108, nhanh, ['#e0835a', '#f0b08f']) +
        mui(10, 150, 350, 150, PHU, 2) + ch(180, 168, 'thời gian', { c: 13, w: 600, m: PHU }),
        'Hai dải thời gian: ba cảnh dài cho nhịp chậm, nhiều cảnh ngắn dần cho nhịp gấp');
    },
    'b6-jl': () => {
      const ray = (y, t, a, b, ta, tb, xa) => ch(10, y + 20, t, { a: 'start', c: 13 }) + `<rect x="${a[0]}" y="${y}" width="${a[1] - a[0]}" height="28" rx="4" fill="#4f9bd9"/><rect x="${b[0]}" y="${y}" width="${b[1] - b[0]}" height="28" rx="4" fill="#e0835a"/>` +
        ch(xa || (a[0] + a[1]) / 2, y + 19, ta, { c: 13, m: '#fff' }) + ch((b[0] + b[1]) / 2, y + 19, tb, { c: 13, m: '#fff' });
      return hvSvg(282,
        ch(10, 22, 'Tiếng đến trước hình (kiểu chữ J)', { a: 'start' }) + ray(32, 'Hình', [70, 220], [222, 350], 'Cảnh A', 'Cảnh B') + ray(66, 'Tiếng', [70, 170], [172, 350], 'A', 'Tiếng B') + ch(70, 116, 'Tiếng B vang lên trước khi đổi hình', { a: 'start', c: 13, w: 600, m: PHU }) +
        `<path d="M221 28V100" stroke="${MUC}" stroke-width="2" stroke-dasharray="4 4"/>` +
        ch(10, 146, 'Tiếng ở lại sau hình (kiểu chữ L)', { a: 'start' }) + ray(156, 'Hình', [70, 200], [202, 350], 'Cảnh A', 'Cảnh B') + ray(190, 'Tiếng', [70, 280], [282, 350], 'Tiếng A', 'B', 135) + ch(70, 240, 'Tiếng A còn vang sau khi đổi hình', { a: 'start', c: 13, w: 600, m: PHU }) +
        `<path d="M201 152V224" stroke="${MUC}" stroke-width="2" stroke-dasharray="4 4"/>` + ch(180, 270, 'Tiếng lệch hình giúp chuyển cảnh mượt', { c: 13 }),
        'Hai sơ đồ dòng thời gian: tiếng của cảnh sau vang lên trước khi đổi hình, và tiếng cảnh trước còn vang sau khi đổi hình');
    },

    // ===== Bài 7 =====
    'b7-ban': () => hvSvg(250,
      `<path d="M30 110A150 150 0 0 0 330 110Z" fill="#b9e6c9" opacity=".55"/><path d="M0 110H360" stroke="${DO}" stroke-width="3" stroke-dasharray="9 6"/>` +
      `<g stroke="${MUC}" stroke-width="2.4"><circle cx="120" cy="110" r="18" fill="#ffd23f"/><circle cx="240" cy="110" r="18" fill="#c9b8ff"/></g>` + ch(120, 115, 'Tôn', { c: 13 }) + ch(240, 115, 'Mi', { c: 13 }) +
      mayQ(180, 226, -90, .9) + dau(206, 214, true) + mayQ(70, 196, -55, .9) + dau(42, 186, true) + mayQ(296, 196, -125, .9) + dau(324, 186, true) +
      mayQ(180, 36, 90, .9, '#8a7a6a') + dau(206, 28, false) + ch(10, 102, 'Trục', { a: 'start', m: DO }) +
      ch(180, 160, 'Nửa vòng được đặt máy', { m: XANH }) + ch(180, 78, 'Vượt trục: trái phải đảo', { c: 13, m: DO }),
      'Sơ đồ quy tắc 180 độ: ba máy ở nửa vòng phía dưới trục là đúng, một máy phía trên trục là vượt trục'),
    'b7-ot': () => {
      const a = thoSau(70, 230, 1.7) + tho(220, 160, .75, { nhin: -1, mu: '#8fd3ff', ao: '#7fd1a8' });
      const b = tho(100, 160, .75, { nhin: 1 }) + thoSau(250, 230, 1.7, { mu: '#8fd3ff', ao: '#7fd1a8' });
      return hvSvg(166, canh(8, 10, 166, 93, a) + canh(186, 10, 166, 93, b) +
        ch(91, 124, 'Qua vai Tôn, nhìn Mi') + ch(91, 142, 'Tôn vẫn ở bên trái', { c: 13, w: 600, m: PHU }) +
        ch(269, 124, 'Qua vai Mi, nhìn Tôn') + ch(269, 142, 'Mi vẫn ở bên phải', { c: 13, w: 600, m: PHU }),
        'Hai cảnh qua vai giữ đúng quy tắc: Tôn luôn ở bên trái màn hình, Mi luôn ở bên phải');
    },
    'b7-chay': () => {
      const o = (x, y, h) => canh(x, y, 96, 54, `<g stroke="#1b1410" stroke-width="4" stroke-linecap="round" opacity=".45">${[100, 120, 140].map(yy => `<path d="M${160 - h * 56} ${yy}h${-h * 40}"/>`).join('')}</g>` + `<g transform="rotate(${h * 8} 160 168)">${tho(160, 168, .95, { nhin: h, dang: 'chay' })}</g>` + mui(h > 0 ? 190 : 130, 24, h > 0 ? 296 : 24, 24, '#2b6cb0', 6), { vat: true });
      return hvSvg(180, ch(10, 22, 'Đúng: cùng chạy sang phải', { a: 'start' }) + o(10, 30, 1) + o(116, 30, 1) + o(222, 30, 1) + dau(338, 56, true) +
        ch(10, 108, 'Sai: cảnh giữa bỗng chạy sang trái', { a: 'start' }) + o(10, 114, 1) + o(116, 114, -1) + o(222, 114, 1) + dau(338, 140, false),
        'Hai dãy ba cảnh anh Tôn chạy: dãy đúng cùng hướng sang phải, dãy sai có cảnh giữa đổi hướng');
    },

    // ===== Bài 8 =====
    'b8-lop': () => {
      const L = [['Lời thoại', '#4f9bd9', (x) => (Math.floor(x / 40) % 2 ? 0 : 10 * Math.abs(Math.sin(x / 3)))], ['Tiếng động', '#e0835a', (x) => (x % 46 < 6 ? 12 : 1)],
        ['Tiếng nền', '#43aa8b', (x) => 3 + Math.sin(x / 9) * 1.5], ['Nhạc', '#7b4fd6', (x) => 7 + 5 * Math.sin(x / 14)]];
      let s = long(98, 8, 254, 70, `<svg viewBox="0 0 320 88"><rect width="320" height="88" fill="#cfe6f2"/><rect y="64" width="320" height="24" fill="#dcc7a1"/>${tho(120, 80, .52, { nhin: 1 })}</svg>`) + vien(98, 8, 254, 70) + ch(10, 48, 'Hình', { a: 'start' });
      L.forEach(([t, m, f], i) => {
        const y = 106 + i * 40; let d = '';
        for (let x = 0; x <= 254; x += 2) { const a = f(x); d += `M${98 + x} ${y - a}V${y + a}`; }
        s += ch(10, y + 5, t, { a: 'start', c: 13 }) + `<rect x="98" y="${y - 16}" width="254" height="32" rx="5" fill="${m}" opacity=".13"/><path d="${d}" stroke="${m}" stroke-width="1.6"/>`;
      });
      return hvSvg(260, s, 'Bốn lớp âm thanh xếp dưới hình: lời thoại, tiếng động, tiếng nền và nhạc');
    },
    'b8-trong': () => {
      const p1 = tho(110, 168, .95, { nhin: 1 }) + `<rect x="190" y="118" width="56" height="34" rx="6" fill="#c4692d" stroke="${MUC}" stroke-width="2"/><circle cx="208" cy="135" r="9" fill="#3a2b20"/><path d="M232 118l10 -18" stroke="${MUC}" stroke-width="2"/>` + NOT(250, 96) + NOT(276, 76);
      const p2 = tho(160, 168, .95, { nhin: 0, mat: 'binh' });
      return hvSvg(228, canh(8, 10, 166, 93, p1) + canh(186, 10, 166, 93, p2) + NOT(206, 134) + NOT(268, 128) + NOT(330, 134) +
        `<g fill="#3a2b20">${[214, 250, 286, 322].map(x => `<circle cx="${x}" cy="156" r="9"/><path d="M${x - 14} 180q14 -18 28 0z"/>`).join('')}</g>` +
        ch(91, 124, 'Tiếng trong cảnh') + chNhieu(91, 142, ['radio trong phòng,', 'anh Tôn cũng nghe'], { c: 13, w: 600, m: PHU }) + ch(269, 202, 'Nhạc nền') + ch(269, 220, 'chỉ khán giả nghe', { c: 13, w: 600, m: PHU }),
        'Hai khung: bên trái chiếc radio trong cảnh mà nhân vật cũng nghe; bên phải nhạc nền bay ra ngoài khung tới khán giả');
    },
    'b8-foley': () => hvSvg(224,
      `<rect x="150" y="12" width="196" height="110" rx="6" fill="#1b1410"/>` + long(158, 20, 180, 94, `<svg viewBox="0 0 320 180"><rect width="320" height="180" fill="#cfe6f2"/><rect y="124" width="320" height="56" fill="#dcc7a1"/>${tho(160, 168, .95, { nhin: 1 })}</svg>`) +
      `<rect x="20" y="186" width="130" height="24" rx="4" fill="#a89580" stroke="${MUC}" stroke-width="2"/>` + [30, 44, 60, 76, 90, 104, 120, 136].map(x => `<circle cx="${x}" cy="194" r="4" fill="#7a6a58"/>`).join('') +
      coMi(84, 190, .62, { mat: 'vui' }) + `<path d="M168 212V160M168 160l-20 -8" stroke="${MUC}" stroke-width="3"/><rect x="130" y="142" width="20" height="14" rx="6" fill="#3a2b20" transform="rotate(20 158 147)"/>` +
      ch(266, 144, 'Cô Mi xem hình', { c: 13 }) + ch(266, 162, 'và giẫm lên khay sỏi', { c: 13, w: 600, m: PHU }) + ch(266, 180, 'đúng nhịp bước chân', { c: 13, w: 600, m: PHU }) + ch(178, 210, 'Micro thu tiếng', { a: 'start', c: 13 }),
      'Phòng làm tiếng động: cô Mi nhìn màn hình anh Tôn đi bộ và giẫm lên khay sỏi, micro thu lại tiếng bước chân'),

    // ===== Bài 9 =====
    'b9-dai': () => {
      const day = (y, n, t) => {
        let s = ch(10, y + 22, t, { a: 'start', c: 13 }) + `<rect x="96" y="${y}" width="256" height="34" rx="3" fill="#1b1410"/>`;
        const w = 252 / n;
        for (let i = 0; i < n; i++) { const x = 98 + i * w; s += `<rect x="${(x + .6).toFixed(1)}" y="${y + 4}" width="${(w - 1.2).toFixed(1)}" height="26" fill="#cfe6f2"/><circle cx="${(x + w / 2).toFixed(1)}" cy="${y + 8 + 18 * (i / (n - 1)) ** 2}" r="${Math.min(4, w / 3).toFixed(1)}" fill="#2b86d9"/>`; }
        return s;
      };
      return hvSvg(178, ch(180, 20, 'Một giây rơi của giọt nước, cắt thành bao nhiêu hình', { c: 13 }) + day(32, 12, '12 hình') + day(74, 24, '24 hình') + day(116, 60, '60 hình') +
        ch(180, 172, 'Càng nhiều hình, chuyển động càng mượt', { c: 13, w: 600, m: PHU }), 'Ba dải phim cho cùng một giây: 12, 24 và 60 hình');
    },
    'b9-man': () => {
      const dia = (cx, mo, t, a, vet) => {
        const r = 34, a2 = -90 + mo, P = (g) => `${(cx + r * Math.cos(g * Math.PI / 180)).toFixed(1)} ${(64 + r * Math.sin(g * Math.PI / 180)).toFixed(1)}`;
        const quat = mo >= 360 ? `<circle cx="${cx}" cy="64" r="${r}" fill="#fff6c8"/>` : `<circle cx="${cx}" cy="64" r="${r}" fill="#3a2b20"/><path d="M${cx} 64L${P(-90)}A${r} ${r} 0 ${mo > 180 ? 1 : 0} 1 ${P(a2)}Z" fill="#fff6c8"/>`;
        return quat + `<circle cx="${cx}" cy="64" r="${r}" fill="none" stroke="${MUC}" stroke-width="2.4"/>` + `<rect x="${cx - 40}" y="112" width="80" height="34" rx="4" fill="#cfe6f2" stroke="${MUC}" stroke-width="2"/><rect x="${cx - vet / 2}" y="124" width="${vet}" height="10" rx="5" fill="#2b86d9"/>` + ch(cx, 170, t, { c: 13 }) + ch(cx, 188, a, { c: 13, w: 600, m: PHU });
      };
      return hvSvg(200, ch(180, 20, 'Phần sáng của đĩa là lúc màn trập mở', { c: 13 }) + dia(64, 90, 'Mở một phần tư', 'nét, hơi giật', 12) + dia(180, 180, 'Mở một nửa', 'tự nhiên', 28) + dia(296, 359.9, 'Mở gần hết', 'nhòe nhiều', 56),
        'Ba đĩa màn trập mở một phần tư, một nửa và gần hết, bên dưới là vệt mờ của giọt nước tương ứng');
    },
    'b9-cham': () => {
      let s = ch(10, 24, 'Ngoài đời: 1 giây, máy chụp 120 hình', { a: 'start', c: 13 }) + `<rect x="10" y="34" width="85" height="26" rx="4" fill="#e0835a"/>`;
      for (let i = 1; i < 30; i++) s += `<path d="M${10 + i * 85 / 30} 36v22" stroke="#fff" stroke-width="1"/>`;
      s += mui(52, 66, 52, 96, MUC) + ch(10, 116, 'Phát 30 hình mỗi giây: thành 4 giây', { a: 'start', c: 13 });
      for (let k = 0; k < 4; k++) s += `<rect x="${10 + k * 86}" y="126" width="84" height="26" rx="4" fill="${k ? '#f0b08f' : '#e0835a'}"/>` + ch(52 + k * 86, 144, `giây ${k + 1}`, { c: 13, m: '#fff' });
      return hvSvg(176, s + ch(180, 170, '120 chia 30 bằng 4: chậm 4 lần', { c: 13, w: 600, m: PHU }), 'Một giây quay 120 hình, khi phát 30 hình mỗi giây thì kéo dài thành 4 giây');
    },

    // ===== Bài 10 =====
    'b10-mau': () => {
      const O = [[0, 'Toàn cảnh', '8 giây', 'Cả công trình'], [1, 'Toàn', '10 giây', 'Anh Tôn đi vào'], [2, 'Trung cảnh', '10 giây', 'Khu A'],
        [3, 'Cận cảnh', '8 giây', 'Mặt tự hào'], [4, 'Đặc tả', '6 giây', 'Chi tiết đắt'], [0, 'Toàn cảnh', '12 giây', 'Kết, câu chốt']];
      return hvSvg(296, O.map(([c, a, g, b], i) => {
        const x = 8 + (i % 3) * 118, y = 10 + Math.floor(i / 3) * 142;
        return `<rect x="${x - 3}" y="${y - 3}" width="114" height="132" rx="6" fill="#fff" stroke="#e2d3bf"/>` + khungMay(x, y, 108, 61, c) + `<circle cx="${x + 13}" cy="${y + 13}" r="10" fill="${MUC}"/>` + ch(x + 13, y + 18, `${i + 1}`, { c: 13, m: '#fff' }) +
          ch(x + 54, y + 80, a, { c: 13 }) + ch(x + 54, y + 98, g, { c: 13, w: 600, m: '#2b6cb0' }) + ch(x + 54, y + 116, b, { c: 13, w: 600, m: PHU });
      }).join(''), 'Bảng phân cảnh mẫu sáu ô cho video 60 giây giới thiệu đồ án, mỗi ô ghi cỡ cảnh, số giây và nội dung');
    },
    'b10-ds': () => {
      const M = ['#4f9bd9', '#e0835a'], xem = [0, 1, 0, 1, 0, 1], quay = [0, 2, 4, 1, 3, 5];
      let s = ch(90, 22, 'Thứ tự xem') + ch(270, 22, 'Thứ tự quay');
      xem.forEach((n, i) => { s += `<rect x="40" y="${32 + i * 30}" width="100" height="24" rx="5" fill="${M[n]}"/>` + ch(90, 49 + i * 30, `Cảnh ${i + 1}`, { c: 13, m: '#fff' }); });
      quay.forEach((k, j) => { s += `<rect x="220" y="${32 + j * 30}" width="100" height="24" rx="5" fill="${M[xem[k]]}"/>` + ch(270, 49 + j * 30, `Cảnh ${k + 1}`, { c: 13, m: '#fff' }) + `<path d="M142 ${44 + k * 30}L218 ${44 + j * 30}" stroke="${PHU}" stroke-width="1.4" opacity=".6"/>`; });
      s += `<rect x="40" y="218" width="14" height="14" rx="3" fill="${M[0]}"/>` + ch(60, 230, 'ở công trường', { a: 'start', c: 13 }) + `<rect x="190" y="218" width="14" height="14" rx="3" fill="${M[1]}"/>` + ch(210, 230, 'ở văn phòng', { a: 'start', c: 13 });
      return hvSvg(244, s, 'Thứ tự xem đan xen hai nơi, còn thứ tự quay gom hết cảnh ở công trường rồi mới tới văn phòng');
    },
    'b10-nhay': () => hvSvg(126,
      canh(8, 10, 80, 45, tho(150, 168, .95)) + canh(92, 10, 80, 45, tho(176, 168, .95)) + dau(162, 62, false) +
      khungMay(186, 10, 80, 45, 1) + khungMay(270, 10, 80, 45, 3) + dau(340, 62, true) +
      ch(90, 96, 'Cùng cỡ, xê dịch chút ít') + ch(90, 114, 'hình như bị giật', { c: 13, w: 600, m: PHU }) +
      ch(268, 96, 'Đổi cỡ cảnh') + ch(268, 114, 'nối mượt, rõ ý', { c: 13, w: 600, m: PHU }),
      'Hai cặp cảnh: cùng cỡ chỉ xê dịch chút ít thì giật, đổi từ toàn sang cận thì nối mượt'),

    // ===== Bài 11 =====
    'b11-so': () => {
      const W = 216, H = 121.5, w = H * 9 / 16, x0 = 10 + (W - w) / 2;
      return hvSvg(206, khungMay(10, 10, W, H, 0) + `<rect x="10" y="10" width="${x0 - 10}" height="${H}" fill="#1b1410" opacity=".6"/><rect x="${x0 + w}" y="10" width="${10 + W - x0 - w}" height="${H}" fill="#1b1410" opacity=".6"/>` +
        `<rect x="${x0}" y="10" width="${w}" height="${H}" fill="none" stroke="#ffd23f" stroke-width="3"/>` + mui(232, 70, 262, 70) + khungMay(270, 10, w, H, 0, 'ngang', '916') +
        chNhieu(118, 156, ['Cắt dọc từ hình ngang', 'mất hơn ba phần tư bề ngang'], { c: 13 }) + chNhieu(304, 156, ['Phần còn', 'lại'], { c: 13, w: 600, m: PHU }),
        'Cắt khung dọc 9:16 từ hình ngang 16:9: chỉ giữ lại dải giữa, mất hơn ba phần tư bề ngang');
    },
    'b11-vung': () => {
      const x = 24, y = 10, w = 150, h = 266;
      return hvSvg(286, long(x, y, w, h, `<svg viewBox="0 0 180 320" preserveAspectRatio="xMidYMid slice"><rect width="180" height="320" fill="#cfe6f2"/><rect y="230" width="180" height="90" fill="#dcc7a1"/>${tho(90, 300, 1.25)}</svg>`) +
        `<rect x="${x}" y="${y}" width="${w}" height="${h * .12}" fill="${DO}" opacity=".45"/><rect x="${x}" y="${y + h * .78}" width="${w}" height="${h * .22}" fill="${DO}" opacity=".45"/>` +
        `<rect x="${x + w * .8}" y="${y + h * .4}" width="${w * .2}" height="${h * .38}" fill="${DO}" opacity=".45"/>` +
        `<rect x="${x + 6}" y="${y + h * .12 + 4}" width="${w * .8 - 10}" height="${h * .66 - 8}" fill="none" stroke="${XANH}" stroke-width="3" stroke-dasharray="7 5"/>` + vien(x, y, w, h) +
        mui(196, 26, 178, 22, DO) + chNhieu(202, 24, ['Giờ, pin, sóng'], { a: 'start', c: 13, m: DO }) +
        mui(196, 160, 168, 160, DO) + chNhieu(202, 156, ['Nút thích,', 'bình luận'], { a: 'start', c: 13, m: DO }) +
        mui(196, 244, 178, 244, DO) + chNhieu(202, 240, ['Tên tài khoản,', 'chú thích'], { a: 'start', c: 13, m: DO }) +
        mui(196, 96, 160, 96, XANH) + chNhieu(202, 92, ['Vùng an toàn', 'đặt chữ ở đây'], { a: 'start', c: 13, m: XANH }),
        'Khung dọc 9:16 với các vùng hay bị che: thanh trạng thái ở trên, nút thích bên phải, tên tài khoản ở dưới; vùng an toàn ở giữa');
    },
    'b11-moc': () => {
      let s = `<rect x="10" y="40" width="340" height="30" rx="5" fill="#e2d3bf"/><rect x="10" y="40" width="68" height="30" rx="5" fill="#e0835a"/>` + ch(44, 60, '3 giây', { c: 13, m: '#fff' });
      for (const [g, x] of [[0, 10], [5, 123], [10, 237], [15, 350]]) s += ch(x, 88, g + ' giây', { c: 13, w: 600, m: PHU, a: x < 20 ? 'start' : x > 340 ? 'end' : 'middle' });
      return hvSvg(160, s + ch(10, 26, 'Video ngắn 15 giây', { a: 'start' }) + chNhieu(10, 116, ['3 giây đầu quyết định người xem ở lại hay lướt qua:', 'cho thấy kết quả trước, một câu hỏi, hoặc một hình lạ'], { a: 'start', c: 13, w: 600, m: PHU }),
        'Dòng thời gian video 15 giây, ba giây đầu được tô đậm');
    },

    // ===== Bài 12 =====
    'b12-ve': () => {
      const D = [[55, '#e0892b', 'Rạp giữ', '55 nghìn'], [6.75, '#c44fbf', 'Thuế, phí', '~6,75 nghìn'], [38.25, XANH, 'Nhà sản xuất', '~38 nghìn']];
      let s = `<g transform="translate(180 34)"><rect x="-70" y="-22" width="140" height="44" rx="8" fill="#ffd23f" stroke="${MUC}" stroke-width="2.4"/><circle cx="-70" cy="0" r="8" fill="${NEN}" stroke="${MUC}" stroke-width="2.4"/><circle cx="70" cy="0" r="8" fill="${NEN}" stroke="${MUC}" stroke-width="2.4"/></g>` + ch(180, 40, 'Vé 100 nghìn', { c: 15 });
      let x = 10;
      D.forEach(([v, m, a, b], i) => {
        const w = v * 3.4; s += `<rect x="${x}" y="78" width="${w - 2}" height="38" rx="4" fill="${m}"/>`;
        const cx = x + w / 2, tx = i === 1 ? cx : cx;
        s += i === 1 ? `<path d="M${cx} 118V140" stroke="${m}" stroke-width="2"/>` + ch(cx, 156, a, { c: 13, m }) + ch(cx, 174, b, { c: 13, w: 600, m: PHU }) : ch(tx, 102, b, { c: 13, m: '#fff' }) + ch(tx, 136, a, { c: 13 });
        x += w;
      });
      return hvSvg(222, s + ch(180, 212, 'Ước tính với mức rạp giữ trung bình 55 %', { c: 13, w: 600, m: PHU }), 'Một vé 100 nghìn chia ra: rạp giữ khoảng 55 nghìn, thuế và phí khoảng 6,75 nghìn, nhà sản xuất còn khoảng 38,25 nghìn');
    },
    'b12-quy': () => {
      const B = [['1', 'Ý tưởng,', 'kịch bản'], ['2', 'Chuẩn bị:', 'người, cảnh'], ['3', 'Quay', 'phim'], ['4', 'Hậu kỳ:', 'dựng, màu'], ['5', 'Ra rạp,', 'quảng bá']];
      const vt = [[10, 12], [128, 12], [246, 12], [69, 100], [187, 100]];
      let s = mui(116, 40, 126, 40) + mui(234, 40, 244, 40) + `<path d="M296 68V84H120V96" fill="none" stroke="${MUC}" stroke-width="2.6"/>` + mui(120, 88, 120, 98) + mui(175, 128, 185, 128);
      B.forEach(([n, a, b], i) => { const [x, y] = vt[i]; s += `<rect x="${x}" y="${y}" width="104" height="56" rx="10" fill="#fff" stroke="#e2d3bf" stroke-width="1.6"/><circle cx="${x + 14}" cy="${y + 14}" r="10" fill="#7c5cff"/>` + ch(x + 14, y + 19, n, { c: 13, m: '#fff' }) + ch(x + 56, y + 34, a, { c: 13 }) + ch(x + 56, y + 50, b, { c: 13, w: 600, m: PHU }); });
      return hvSvg(168, s, 'Năm bước làm một bộ phim: ý tưởng và kịch bản, chuẩn bị, quay, hậu kỳ, ra rạp và quảng bá');
    },
    'b12-dong': () => {
      const N = [['Tiền vé', 180, 22], ['Chiếu trên mạng', 74, 64], ['Truyền hình', 294, 64], ['Tài trợ, quảng cáo', 90, 176], ['Bán ra nước ngoài', 268, 176]];
      let s = N.map(([t, x, y]) => mui(x, y + 10, 180 + (x - 180) * .32, 120 + (y + 10 - 120) * .32, PHU, 2) + `<rect x="${x - t.length * 4 - 12}" y="${y - 16}" width="${t.length * 8 + 24}" height="28" rx="14" fill="#fff" stroke="#e2d3bf" stroke-width="1.6"/>` + ch(x, y + 3, t, { c: 13 })).join('');
      s += `<circle cx="180" cy="120" r="34" fill="#ffd23f" stroke="${MUC}" stroke-width="2.4"/>` + ch(180, 116, 'Bộ', { c: 13 }) + ch(180, 132, 'phim', { c: 13 });
      return hvSvg(206, s, 'Năm nguồn tiền của một bộ phim: tiền vé, chiếu trên mạng, truyền hình, tài trợ và quảng cáo, bán ra nước ngoài');
    },
  };
  // ===== Bài 13: hình giảng về các phim nổi tiếng (tự vẽ, không lấy hình từ phim) =====
  const mayNho = (x, y, g = 0, m = MUC, s = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><rect x="-9" y="-6" width="14" height="12" rx="2" fill="${m}"/><path d="M5 -3l6 -3v12l-6 -3z" fill="${m}"/></g>`;
  Object.assign(HV, {
    'b13-mau': () => {
      const ben = (x, mau, toi, a, b) => {
        const id = 'b13m' + (++SO_ID);
        return long(x, 10, 166, 93, `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><defs><filter id="${id}"><feColorMatrix type="matrix" values="${mau}"/></filter></defs><g filter="url(#${id})">${nen320({ nha: 'trai', cau: false })}${tho(190, 172, 1)}</g><rect width="320" height="180" fill="#000" opacity="${toi}"/></svg>`) + vien(x, 10, 166, 93) +
          ch(x + 83, 128, a) + ch(x + 83, 146, b, { c: 13, w: 600, m: PHU });
      };
      // Ma trận màu: thế giới ảo kéo về xanh lá, thế giới thật kéo về xanh dương và tối
      const xanhLa = '.55 .25 0 0 0  .2 .85 .15 0 .04  .1 .2 .45 0 0  0 0 0 1 0';
      const xanhDuong = '.45 .1 .15 0 0  .1 .55 .25 0 0  .15 .25 .85 0 .05  0 0 0 1 0';
      return hvSvg(160, ben(8, xanhLa, 0, 'Thế giới ảo', 'ám xanh lá, khó chịu') + ben(186, xanhDuong, .28, 'Thế giới thật', 'xanh dương, tối, lạnh'),
        'Cùng một cảnh anh Tôn đứng trước công trình, bên trái phủ màu xanh lá, bên phải phủ màu xanh dương và tối hơn');
    },
    'b13-may': () => {
      const cx = 180, cy = 150, R = 118, N = 11;
      let s = `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="#e2d3bf" stroke-width="10" stroke-linecap="round"/>`;
      for (let i = 0; i < N; i++) {
        const g = Math.PI * (1 - i / (N - 1)), x = cx + R * Math.cos(g), y = cy - R * Math.sin(g), quay = g * 180 / Math.PI + 180;
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${i < 4 ? '#ffd23f' : '#fff'}" stroke="#e2d3bf" stroke-width="1.5"/>` + mayNho(x, y, quay, MUC, .9);
        if (i === 0 || i === N - 1 || i === 5) s += ch(i === 0 ? x + 18 : i === N - 1 ? x - 18 : x, i === 5 ? y - 20 : y + 5, 'Máy ' + (i + 1), { c: 13, w: 600, m: PHU, a: i === 0 ? 'start' : i === N - 1 ? 'end' : 'middle' });
      }
      const r2 = 96, P = (a) => [cx + r2 * Math.cos(a * Math.PI / 180), cy - r2 * Math.sin(a * Math.PI / 180)];
      const [ax, ay] = P(165), [bx, by] = P(28), [qx, qy] = P(34);
      s += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}A${r2} ${r2} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}" fill="none" stroke="#c63d2f" stroke-width="2.6" stroke-dasharray="7 5"/>` + mui(qx, qy, bx, by, '#c63d2f');
      s += nv('ton-chay', cx, cy + 6, 84, { bong: false });
      s += ch(cx, 196, 'Máy vàng đã chụp, mũi tên chỉ thứ tự', { c: 13, w: 600, m: PHU });
      return hvSvg(208, s, 'Dàn máy ảnh xếp theo nửa vòng tròn quanh anh Tôn đang chạy, chụp lần lượt từ máy 1 tới máy 11');
    },
    'b13-hoden': () => {
      const cx = 180, cy = 104;
      const s = `<rect x="10" y="10" width="340" height="190" rx="10" fill="#0d0f1c"/>` +
        [[40, 30], [90, 170], [300, 40], [320, 160], [60, 110], [250, 185], [140, 26], [215, 175]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff" opacity=".8"/>`).join('') +
        // vành bị bẻ cong phía trên và dưới (ánh sáng từ phần đĩa phía sau)
        `<ellipse cx="${cx}" cy="${cy}" rx="58" ry="58" fill="none" stroke="#ffb347" stroke-width="7" opacity=".55"/>` +
        `<ellipse cx="${cx}" cy="${cy}" rx="44" ry="44" fill="#000"/>` +
        // đĩa khí phía trước, nằm ngang
        `<ellipse cx="${cx}" cy="${cy + 4}" rx="138" ry="14" fill="none" stroke="#ffcf7a" stroke-width="9"/>` +
        `<path d="M${cx - 44} ${cy + 4}a44 14 0 0 0 88 0" fill="none" stroke="#ffe2a8" stroke-width="9"/>` +
        mui(266, 58, 230, 66, '#ffe2a8', 2.4) + ch(340, 30, 'Đĩa khí phía sau', { c: 13, m: '#ffe2a8', a: 'end' }) + ch(340, 46, 'hiện lên trên', { c: 13, w: 600, m: '#ffe2a8', a: 'end' }) +
        mui(64, 150, 70, 122, '#ffe2a8', 2.4) + ch(24, 166, 'Đĩa khí phía trước', { c: 13, m: '#ffe2a8', a: 'start' }) +
        ch(180, 190, 'Vùng tối giữa: ánh sáng không thoát ra được', { c: 13, w: 600, m: '#cfd6ff' });
      return hvSvg(210, s, 'Hình vẽ đơn giản một hố đen: vùng tối ở giữa, đĩa khí sáng nằm ngang phía trước, và vành sáng vòng lên trên vì ánh sáng từ phần đĩa phía sau bị bẻ cong');
    },
    'b13-chieu': () => {
      const sao = [[30, 40], [80, 22], [120, 60], [250, 30], [290, 70], [60, 90], [200, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('');
      const a = long(8, 10, 166, 110, `<svg viewBox="0 0 320 212" preserveAspectRatio="xMidYMid slice"><rect width="320" height="212" fill="#2fb34f"/><rect y="176" width="320" height="36" fill="#7a6a58"/>${nv('ton-nghi', 160, 200, 170, { bong: false })}</svg>`) + vien(8, 10, 166, 110);
      const b = long(186, 10, 166, 110, `<svg viewBox="0 0 320 212" preserveAspectRatio="xMidYMid slice"><rect width="320" height="212" fill="#0d1230"/>${sao}<circle cx="250" cy="60" r="34" fill="#6fa7ff" opacity=".8"/><rect y="176" width="320" height="36" fill="#3b3550"/>${nvSang('ton-nghi', 160, 200, 170, { huong: 'trai', toi: .5, vien: .5, bong: false })}<rect width="320" height="212" fill="#6fa7ff" opacity=".12"/></svg>`) + vien(186, 10, 166, 110);
      return hvSvg(184, a + b + ch(91, 144, 'Phông xanh') + ch(91, 162, 'diễn viên phải tưởng tượng', { c: 13, w: 600, m: PHU }) + ch(269, 144, 'Màn chiếu sau lưng') + ch(269, 162, 'thấy cảnh thật, có ánh hắt', { c: 13, w: 600, m: PHU }),
        'Hai cách quay cảnh trong tàu vũ trụ: anh Tôn trước phông xanh trống, và anh Tôn trước màn chiếu bầu trời sao có ánh xanh hắt lên người');
    },
    'b13-sau': () => {
      const khung = (x, mo) => {
        const id = 'b13s' + (++SO_ID);
        return long(x, 10, 166, 110, `<svg viewBox="0 0 320 212" preserveAspectRatio="xMidYMid slice"><defs><filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${mo}"/></filter></defs><rect width="320" height="212" fill="#efe3cf"/><rect y="150" width="320" height="62" fill="#c9ae86"/><g filter="url(#${id})"><rect x="200" y="40" width="60" height="70" fill="#fff" stroke="#8a6f50" stroke-width="3"/>${nv('ton-chi', 228, 160, 96, { bong: false })}</g>${nv('mi-dung', 86, 226, 218, { bong: false })}</svg>`) + vien(x, 10, 166, 110);
      };
      return hvSvg(184, khung(8, 0) + khung(186, 5) + ch(91, 144, 'Nét sâu') + ch(91, 162, 'gần và xa đều rõ', { c: 13, w: 600, m: PHU }) + ch(269, 144, 'Nét nông') + ch(269, 162, 'chỉ người gần rõ', { c: 13, w: 600, m: PHU }),
        'Cùng một khung: cô Mi đứng gần, anh Tôn đứng xa. Bên trái cả hai đều rõ, bên phải anh Tôn bị mờ');
    },
    'b13-khop': () => {
      const a = canh(8, 10, 150, 100, tho(110, 176, 1, { tay: 'vay' }) + `<g transform="translate(220 56) rotate(-28)"><rect x="-46" y="-6" width="92" height="12" rx="2" fill="#f2c14e" stroke="#1b1410" stroke-width="2.4"/>${[-30, -14, 2, 18, 34].map(x => `<path d="M${x} -6v6" stroke="#1b1410" stroke-width="2"/>`).join('')}</g><path d="M174 92q-10 -14 6 -22" fill="none" stroke="#1b1410" stroke-width="2" stroke-dasharray="4 4"/>`, { cau: false });
      const b = canh(202, 10, 150, 100, `<g transform="translate(220 56) rotate(-28)"><rect x="-120" y="-7" width="230" height="14" fill="#f2a33a" stroke="#1b1410" stroke-width="2.4"/>${[-100, -70, -40, -10, 20, 50, 80].map(x => `<path d="M${x} -7l15 14M${x + 15} -7l15 14" stroke="#1b1410" stroke-width="1.6"/>`).join('')}</g><rect x="196" y="60" width="16" height="120" fill="#f2a33a" stroke="#1b1410" stroke-width="2.4"/>`, { cau: false });
      return hvSvg(160, a + b + mui(164, 60, 196, 60, '#7c5cff', 3) + ch(83, 132, 'Thước tung lên') + ch(277, 132, 'Cần cẩu cùng góc') + ch(180, 150, 'Cùng hình, cùng hướng: một lần cắt nối hai thời', { c: 13, w: 600, m: PHU }),
        'Hai khung cắt khớp hình: anh Tôn tung chiếc thước nghiêng lên trời, khung sau là cần cẩu tháp nghiêng đúng góc ấy');
    },
    'b13-thang': () => {
      const nhan = (x, y, t, m, a = 'middle') => { const w = t.length * 7 + 14, x0 = a === 'start' ? x - 7 : a === 'end' ? x - w + 7 : x - w / 2; return `<rect x="${x0}" y="${y - 14}" width="${w}" height="20" rx="10" fill="#fffaf3" opacity=".92"/>` + ch(x, y, t, { c: 13, m, a }); };
      let s = `<rect x="10" y="10" width="340" height="200" rx="8" fill="#cfe6f5"/>` +
        `<path d="M10 120L150 72H350V210H10Z" fill="#a98b66"/>` +
        // nhà giàu trên dốc
        `<rect x="190" y="22" width="140" height="56" fill="#fffaf3" stroke="#1b1410" stroke-width="2.4"/><rect x="200" y="30" width="56" height="40" fill="#bfe3ff" stroke="#1b1410" stroke-width="2"/><rect x="264" y="30" width="56" height="40" fill="#bfe3ff" stroke="#1b1410" stroke-width="2"/>` +
        nv('mi-vay', 300, 76, 50, { bong: false }) +
        // bậc thang đi xuống, nối liền thành một đường
        `<path d="M182 80${Array.from({ length: 9 }, () => 'h-6v11').join('')}h-6" fill="none" stroke="#1b1410" stroke-width="2.6" stroke-linejoin="round"/>` +
        // nhà bán hầm
        `<rect x="22" y="164" width="96" height="40" fill="#6b5a48" stroke="#1b1410" stroke-width="2.4"/><rect x="30" y="152" width="34" height="12" fill="#ffe9a8" stroke="#1b1410" stroke-width="2"/>` +
        nv('ton-buon', 88, 202, 40, { bong: false });
      s += mui(338, 162, 338, 112, XANH, 3) + mui(338, 168, 338, 206, DO, 3) + nhan(328, 142, 'Lên', XANH, 'end') + nhan(328, 194, 'Xuống', DO, 'end');
      return hvSvg(220, s + nhan(262, 100, 'Trên dốc: sáng, cửa kính', MUC) + nhan(20, 136, 'Bán hầm: ít nắng', MUC, 'start'),
        'Mặt cắt một con dốc: nhà sáng cửa kính lớn ở trên với cô Mi, bậc thang dài đi xuống, nhà bán hầm tối ở dưới với anh Tôn');
    },
    'b13-khung': () => {
      const a = long(8, 10, 166, 110, `<svg viewBox="0 0 320 212" preserveAspectRatio="xMidYMid slice"><rect width="320" height="212" fill="#e9d2b5"/><rect y="168" width="320" height="44" fill="#9a6b4f"/>${nv('mi-buon', 160, 200, 170, { bong: false })}</svg>`) + vien(8, 10, 166, 110);
      const b = long(186, 10, 166, 110, `<svg viewBox="0 0 320 212" preserveAspectRatio="xMidYMid slice"><rect width="320" height="212" fill="#e9d2b5"/><rect y="168" width="320" height="44" fill="#9a6b4f"/>${nv('mi-buon', 168, 180, 110, { bong: false })}<path d="M0 0H118V212H0ZM218 0H320V212H218ZM118 0H218V34H118Z" fill="#3a1f1a"/><path d="M118 34V212M218 34V212M118 34H218" stroke="#7a3d2e" stroke-width="6"/></svg>`) + vien(186, 10, 166, 110);
      return hvSvg(184, a + b + ch(91, 144, 'Nhìn thẳng') + ch(91, 162, 'bình thường', { c: 13, w: 600, m: PHU }) + ch(269, 144, 'Qua khe cửa') + ch(269, 162, 'kín đáo, cô đơn', { c: 13, w: 600, m: PHU }),
        'Cùng cô Mi đứng buồn: bên trái nhìn thẳng, bên phải nhìn qua khe cửa tối, cô nhỏ lại giữa hai mép cửa');
    },
  });
  const veHv = (goc = document) => { for (const o of $$('.hv[data-h]', goc)) { const f = HV[o.dataset.h]; if (f && !o.firstChild) o.innerHTML = f(); } };
  veHv();

  // ---------- 4. Đoán trước, câu hỏi nhanh ----------
  document.addEventListener('click', (e) => {
    const d = e.target.closest('.doan button');
    if (d) { const o = d.closest('.doan'); for (const x of $$('button', o)) x.setAttribute('aria-pressed', x === d); $('.kq', o).textContent = d.dataset.dap === '1' ? $('.kq', o).dataset.dung : $('.kq', o).dataset.sai; return; }
    const b = e.target.closest('.quiz-lc button'); if (!b) return;
    const q = b.closest('.quiz'), dung = b.dataset.dung === '1';
    if (dung) { b.classList.add('dung'); for (const x of $$('.quiz-lc button', q)) x.disabled = true; $('.quiz-giai', q).hidden = false; mung(b); }
    else { b.classList.add('sai'); b.disabled = true; q.classList.add('lung-lay'); setTimeout(() => q.classList.remove('lung-lay'), 320); }
  });

  // ---------- 5. Lộ trình, tiến độ, chuyển bài ----------
  const daXong = () => doc('hlt-dien-xong', []);
  const veTienDo = () => {
    const x = daXong(), n = $$('.duong li[data-bai]'), tong = $$('.duong li').length;
    for (const li of n) li.classList.toggle('xong', x.includes(+li.dataset.bai));
    $('#da-dem').textContent = `${x.length}/${tong} bài đã học · ${n.length} bài đã viết`;
    const sau = n.find(li => !x.includes(+li.dataset.bai)) || n[0];
    $('#da-tiep').href = '#bai-' + sau.dataset.bai; $('#da-tiep b').textContent = `Bài ${sau.dataset.bai}. ${$('.nd-chu b', sau).textContent}`;
    $('#da-tiep small').textContent = x.length === n.length ? 'Đã học hết, xem lại từ đầu' : x.length ? 'Học tiếp' : 'Bắt đầu từ đây';
    for (const b of $$('.xong-bai')) { const c = x.includes(+b.dataset.bai); b.innerHTML = c ? ic('check') + ' Đã học bài này' : ic('circle-check-big') + ' Xong bài này'; b.setAttribute('aria-pressed', c); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.xong-bai'); if (!b) return;
    const n = +b.dataset.bai, x = daXong(), co = x.includes(n);
    ghi('hlt-dien-xong', co ? x.filter(k => k !== n) : [...x, n]); veTienDo(); if (!co) mung(b);
  });
  const mo = () => {
    const ma = location.hash.slice(1), trang = $$('main > section.bai').find(s => s.id === ma) || $('#lo-trinh');
    for (const s of $$('main > section.bai')) s.classList.toggle('hien', s === trang);
    const nhom = /^bai-/.test(trang.id) ? 'lo-trinh' : trang.id;
    for (const a of $$('[data-trang]')) a.dataset.trang === nhom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = trang.dataset.ten ? trang.dataset.ten + ' · Điện ảnh' : 'Điện ảnh';
    scrollTo(0, 0);
    for (const f of HINH[trang.id] || []) f();
  };
  addEventListener('hashchange', mo);
  let hen; let rong = innerWidth;
  addEventListener('resize', () => { if (innerWidth === rong) return; rong = innerWidth; clearTimeout(hen); hen = setTimeout(() => { const s = $('section.bai.hien'); for (const f of HINH[s.id] || []) f(); }, 150); });
  addEventListener('scroll', () => { const h = document.documentElement; $('#thanh-doc').style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });

  // ---------- 6. Màu sáng tối (dùng chung lựa chọn với trang Học lập trình) ----------
  const MAU = [['', 'theo máy', 'sun-moon'], ['light', 'latte', 'coffee'], ['trang', 'trắng', 'sun'], ['dark', 'tối', 'moon']], nutMau = $('#nut-mau');
  const datMau = (k) => {
    const [ma, ten, icon] = MAU[k]; ma ? document.documentElement.dataset.theme = ma : delete document.documentElement.dataset.theme;
    try { ma ? localStorage.setItem('hlt-mau', ma) : localStorage.removeItem('hlt-mau'); } catch (e) { /* bỏ qua */ }
    nutMau.innerHTML = ic(icon); nutMau.title = 'Giao diện: ' + ten; nutMau.setAttribute('aria-label', 'Giao diện đang ' + ten + '. Bấm để đổi');
  };
  const dangMau = () => Math.max(0, MAU.findIndex(m => m[0] === (document.documentElement.dataset.theme || '')));
  nutMau.addEventListener('click', () => datMau((dangMau() + 1) % 4)); datMau(dangMau());

  veTienDo(); mo();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

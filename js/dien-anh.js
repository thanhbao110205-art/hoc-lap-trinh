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
     cỡ cảnh càng gần thì khung càng nhỏ, chỉ quanh mặt anh thợ.
     Góc máy đổi đường chân trời (chính là độ cao của máy) và dáng người:
     máy thấp thì chân trời hạ xuống, người vươn cao hơn; máy cao thì ngược lại. */
  const CO = [
    { ten: 'Toàn cảnh', thay: 'Cả công trường, anh thợ chỉ là một chấm nhỏ', cam: 'Biết mình đang ở đâu. Nhân vật nhỏ giữa bối cảnh' },
    { ten: 'Toàn', thay: 'Cả người anh thợ, từ mũ tới chân', cam: 'Thấy dáng đứng, cử chỉ và khoảng không quanh nhân vật' },
    { ten: 'Trung cảnh', thay: 'Từ thắt lưng trở lên', cam: 'Gần như đang đứng nói chuyện với anh thợ' },
    { ten: 'Cận cảnh', thay: 'Khuôn mặt anh thợ', cam: 'Đọc được cảm xúc, thấy gần gũi' },
    { ten: 'Đặc tả', thay: 'Chỉ còn đôi mắt', cam: 'Rất căng, rất mạnh. Dành cho khoảnh khắc quan trọng' },
  ];
  // khung quanh anh thợ, tính theo tọa độ của người (chân ở 0, đỉnh mũ ở −136): [tâm dọc, chiều cao]
  const KHUNG = [null, [-62, 154], [-95, 94], [-100, 52], [-94, 24]];
  const GOC = {
    cao: { ten: 'Góc cao', cam: 'Máy nhìn xuống làm anh trông nhỏ, yếu thế', ct: 140, chan: 330, sy: 0.84, nghieng: -1 },
    ngang: { ten: 'Ngang tầm mắt', cam: 'Bình thường, như đứng đối diện anh', ct: 262, chan: 360, sy: 1, nghieng: 0 },
    thap: { ten: 'Góc thấp', cam: 'Máy nhìn lên làm anh cao lớn, vững chãi', ct: 352, chan: 388, sy: 1.12, nghieng: 1 },
  };
  const TL = { 169: 16 / 9, 916: 9 / 16, 239: 2.39 };
  const veCanh = (c, g, tl) => {
    const G = GOC[g], r = TL[tl], ct = G.ct, n = G.nghieng;
    // Khung cắt
    let cx = 320, cy = 200, h = 400;
    if (KHUNG[c]) { cy = G.chan + KHUNG[c][0] * G.sy; h = KHUNG[c][1] * G.sy; }
    let w = h * r; if (w > 640) { w = 640; h = 640 / r; }
    if (!KHUNG[c]) cy = Math.max(h / 2, Math.min(400, G.chan + 24) - h / 2);   // toàn cảnh: giữ chân anh thợ trong khung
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
    // Anh thợ: chân tại (320, chan), giãn dọc theo góc máy
    const nguoi = `<g transform="translate(320 ${G.chan}) scale(1 ${G.sy})" stroke="#3a2b20" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="0" cy="3" rx="${g === 'cao' ? 46 : 34}" ry="${g === 'cao' ? 9 : 5}" fill="#0002" stroke="none"/>
      <path d="M-12 -10V0M12 -10V0" fill="none"/><path d="M-36 -70L-54 -40M36 -70L52 -98" fill="none"/>
      <ellipse cx="0" cy="-62" rx="36" ry="58" fill="#ffd38a"/>
      <path d="M-35 -44q35 18 70 0v22q-35 16-70 0z" fill="#ff9f43"/><path d="M-20 -38v20M20 -38v20" stroke="#fff6df" stroke-width="3"/>
      <path d="M-31 -112q31-40 62 0z" fill="#ffd23f"/><path d="M-38 -112h76" stroke-width="3"/>
      <ellipse cx="-12" cy="-94" rx="6" ry="7" fill="#fff"/><ellipse cx="12" cy="-94" rx="6" ry="7" fill="#fff"/>
      <path d="M-19 -105q6-4 12 0M7 -105q6-4 12 0" fill="none" stroke-width="2"/>
      <path d="M-8 -80q8 6 16 0" fill="none" stroke-width="2"/></g>
      <g transform="translate(320 ${G.chan}) scale(1 ${G.sy})"><circle cx="-11" cy="-93" r="3.2" fill="#3a2b20"/><circle cx="13" cy="-93" r="3.2" fill="#3a2b20"/>
      <circle cx="-10" cy="-94.5" r="1.1" fill="#fff"/><circle cx="14" cy="-94.5" r="1.1" fill="#fff"/>
      <circle cx="-22" cy="-84" r="4" fill="#ffb3a6" opacity=".7"/><circle cx="22" cy="-84" r="4" fill="#ffb3a6" opacity=".7"/></g>`;
    const troi = `<rect x="0" y="0" width="640" height="${ct + 2}" fill="#cfe6f2"/><circle cx="560" cy="${Math.max(40, ct - 190)}" r="26" fill="#ffd38a"/>
      <path d="M60 60q20-14 40 0q16-10 30 4H60z" fill="#fff" opacity=".9"/><path d="M300 34q20-14 40 0q16-10 30 4H300z" fill="#fff" opacity=".9"/>`;
    return `<svg viewBox="${(cx - w / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" preserveAspectRatio="xMidYMid slice">${troi}${dat}${nha}${cau}${nguoi}</svg>`;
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
    const mp = $('#mp-2'), dat = thuThach(mp, 2), xep = $('.xep', mp), kq = $('.xep-kq', mp);
    const THE = [
      { c: 2, chu: 'Anh thợ đứng trước giàn giáo, thấy từ thắt lưng' },
      { c: 0, chu: 'Cả công trường lúc sáng sớm' },
      { c: 3, chu: 'Gương mặt anh thợ ngước nhìn lên' },
      { c: 1, chu: 'Anh thợ bước vào, thấy cả người' },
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

/* =========================================================
   thien-van.js — Trang Thiên văn học: chuyển bài, câu hỏi, hình và mô phỏng.
   Biểu đồ: hàm veBieuDo dùng chung (chép từ vat-ly.js). Mỗi mô phỏng là một khối { … }, công thức tính ghi ở đầu khối.
   Số liệu có nguồn và ngày ghi ở cuối mỗi bài trong kinh-te.html.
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
    const p = $('.thu-thach', mp), daCo = doc('hlt-tv-thach', []);
    const xong = (vui) => { p.classList.add('dat'); $('.kq', p).textContent = ' ' + p.dataset.dat; if (vui) mung(p); };
    if (daCo.includes(ma)) xong(false);
    return (dat) => { if (!dat || p.classList.contains('dat')) return; xong(true); const d = doc('hlt-tv-thach', []); if (!d.includes(ma)) ghi('hlt-tv-thach', [...d, ma]); };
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

  // ---------- Thiên văn học: phần riêng của trang ----------
  const dang = (mp, ma, ve) => { noiNut(mp, ve); (HINH[ma] ||= []).push(ve); };
  const ra = (mp, ds) => { for (const [k, v] of Object.entries(ds)) $(`[data-ra=${k}]`, mp).textContent = v; };
  const gia = (mp, k) => +$(`[name=${k}]`, mp).value;
  const khungSvg = (vb, than, nhan) => `<svg viewBox="${vb}" role="img" aria-label="${nhan}" preserveAspectRatio="xMidYMid meet">${than}</svg>`;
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
      ${dong.map((d, i) => `<text x="${w / 2}" y="${17 + i * 14}" text-anchor="middle" font-family="Inter,sans-serif" style="fill:#1b1410;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">${d}</text>`).join('')}</g>`;
  };
  // Chữ hiệu ứng kiểu truyện tranh trên nền hình sao nổ
  const hu = (x, y, chu, co = 18, mau = '#ffd23f', q = -8) => {
    const r1 = chu.length * co * 0.42 + 10, r2 = r1 * 0.7, n = 12;
    x = Math.max(Math.min(r1, BW / 2), Math.min(x, BW - Math.min(r1, BW / 2)));
    const sao = Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.62).toFixed(1)}`; }).join(' ');
    return `<g transform="translate(${x} ${y}) rotate(${q})"><polygon points="${sao}" fill="${mau}" stroke="#1b1410" stroke-width="2.2" stroke-linejoin="round"/>
      <text y="${co * 0.36}" text-anchor="middle" font-family="Inter Tight,Inter,sans-serif" stroke="#1b1410" stroke-width="0.8" paint-order="stroke" style="fill:#d94f3d;font-size:${co};font-weight:800;font-family:Inter,sans-serif">${chu}</text></g>`;
  };
  const truyen = (k, khung) => {
    const n = khung.length, gap = 6, W = (348 - gap * (n - 1)) / n, H = 208;
    let s = `<defs><pattern id="cham-${k}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.2" fill="#1b141018"/></pattern>`;
    s += khung.map((_, i) => `<clipPath id="kt-${k}-${i}"><rect width="${W}" height="${H}"/></clipPath>`).join('') + '</defs>';
    s += khung.map((p, i) => `<g transform="translate(${6 + i * (W + gap)} 6)"><g clip-path="url(#kt-${k}-${i})"><rect width="${W}" height="${H}" fill="${p.nen || '#fdf3df'}"/>
      <rect width="${W}" height="${H}" fill="url(#cham-${k})"/>${(BW = W, p.ve(W, H))}</g>
      ${p.chu ? `<rect x="-1" y="-1" width="${p.chu.length * 6.2 + 14}" height="19" fill="#ffd23f" stroke="#1b1410" stroke-width="2"/><text x="6" y="12.5" font-family="Inter,sans-serif" style="fill:#1b1410;font-size:11px;font-weight:800;font-family:Inter,sans-serif">${p.chu}</text>` : ''}
      <rect width="${W}" height="${H}" rx="3" fill="none" stroke="#1b1410" stroke-width="3"/></g>`).join('');
    return s;
  };
  const NOT = (x, y) => `<g transform="translate(${x} ${y})" fill="#7c5cff" stroke="#1b1410" stroke-width="1.4"><ellipse cx="0" cy="0" rx="6" ry="4.5" transform="rotate(-20)"/><path d="M5 -1V-22l8 5" fill="none" stroke="#7c5cff" stroke-width="2.4"/></g>`;
  const DAT = (W, H, y = 172, mau = '#dcc7a1') => `<rect y="${y}" width="${W}" height="${H - y}" fill="${mau}"/>`;
  const TROI = (W, y = 172) => `<rect width="${W}" height="${y}" fill="#a9d6f0"/><rect y="${y * .55}" width="${W}" height="${y * .45}" fill="#cde9f7"/>` +
    [[0, 34], [18, 52], [40, 28], [58, 60], [84, 40], [104, 48], [128, 30], [150, 56]].filter(([x]) => x < W).map(([x, h]) => `<rect x="${x}" y="${y - h}" width="20" height="${h}" fill="#b9cfdd"/>`).join('') +
    `<path d="M${W * .2} ${y * .3}q10 -8 20 0q8 -5 15 2H${W * .2}z" fill="#fff" opacity=".85"/>`;


  // ---------- Hình giảng giải trong từng bài ----------
  /* Mỗi chỗ <div class="hv" data-h="…"> trong bài được vẽ bằng một hàm trong HV.
     Mọi hình rộng 360, nền kem riêng nên đọc rõ ở cả ba màu giao diện. Chữ tối thiểu cỡ 13. */
  const NEN = '#fffaf3', MUC = '#1b1410', PHU = '#5e4835', XANH = '#2f8a5b', DO = '#c63d2f';
  const hvSvg = (h, than, nhan) => `<svg viewBox="0 0 360 ${h}" role="img" aria-label="${nhan}"><rect width="360" height="${h}" fill="${NEN}"/>${than}</svg>`;
  const ch = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''} style="fill:${o.m || MUC};font-size:${o.c || 14};font-weight:${o.w || 700};font-family:Inter,sans-serif">${t}</text>`;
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


  // ---------- Thiên văn: tính vị trí Mặt Trời ----------
  /* Công thức Spencer (1971) cho độ nghiêng của tia nắng so với xích đạo (xích vĩ) và khoảng cách Trái Đất tới Mặt Trời,
     n là số ngày tính từ 1/1 (0 đến 364). Độ dài ngày tính theo lúc mép trên Mặt Trời chạm chân trời (−0,833°). Lệch lịch thiên văn chừng một ngày, vài phút. */
  const THANG = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const ngayThang = (n) => { let m = 0; while (n >= THANG[m]) { n -= THANG[m]; m++; } return `${n + 1}/${m + 1}`; };
  const xichVi = (n) => { const g = 2 * Math.PI * n / 365; return (0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)) * 180 / Math.PI; };
  const cachXa = (n) => { const g = 2 * Math.PI * n / 365; return 149.598 / Math.sqrt(1.000110 + 0.034221 * Math.cos(g) + 0.001280 * Math.sin(g) + 0.000719 * Math.cos(2 * g) + 0.000077 * Math.sin(2 * g)); };
  const doDaiNgay = (lat, d) => { const r = Math.PI / 180, c = (Math.sin(-0.833 * r) - Math.sin(lat * r) * Math.sin(d * r)) / (Math.cos(lat * r) * Math.cos(d * r)); return 2 * Math.acos(Math.max(-1, Math.min(1, c))) / r / 15; };
  const gioPhut = (h) => { let g = Math.floor(h), p = Math.round((h - g) * 60); if (p === 60) { g++; p = 0; } return `${g} giờ ${String(p).padStart(2, '0')} phút`; };
  const NOI = { hn: ['Hà Nội', 21.03], hcm: ['TP.HCM', 10.78], syd: ['Sydney', -33.87], oslo: ['Oslo', 59.91] };
  const SAO = (W, H, n = 40, hat = 7) => { let s = '', a = hat; for (let i = 0; i < n; i++) { a = (a * 9301 + 49297) % 233280; const x = a / 233280 * W; a = (a * 9301 + 49297) % 233280; const y = a / 233280 * H; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 5 ? .9 : 1.6}" fill="#fff" opacity="${i % 3 ? .55 : .9}"/>`; } return s; };
  // Trái Đất nhìn nghiêng: tâm (x, y), bán kính r, trục nghiêng về bên trái 23,4°, nửa xa Mặt Trời tối đi (hướng tới Mặt Trời là góc a, độ)
  const traiDat = (x, y, r, a, o = {}) => {
    const t = (a + 180) * Math.PI / 180, p1 = [x + r * Math.cos(t + Math.PI / 2), y + r * Math.sin(t + Math.PI / 2)], p2 = [x + r * Math.cos(t - Math.PI / 2), y + r * Math.sin(t - Math.PI / 2)];
    const k = 23.4 * Math.PI / 180, dx = Math.sin(k) * r * 1.5, dy = Math.cos(k) * r * 1.5;
    return `<g stroke="#1b1410" stroke-width="${o.net || 1.8}"><circle cx="${x}" cy="${y}" r="${r}" fill="#3d8fd6"/><path d="M${x - r * .5} ${y - r * .55}q${r * .3} ${-r * .2} ${r * .55} ${r * .05}q${r * .2} ${r * .3} ${-r * .1} ${r * .5}q${-r * .3} ${r * .1} ${-r * .45} ${-r * .55}z" fill="#5fbf73" stroke="none"/>
      <path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}A${r} ${r} 0 0 0 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}Z" fill="#0b1630" opacity=".55" stroke="none"/><circle cx="${x}" cy="${y}" r="${r}" fill="none"/>
      <path d="M${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}L${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}" stroke="#ff4d4d" stroke-width="${o.truc || 2.2}" stroke-linecap="round"/>${o.bac ? `<circle cx="${(x - dx).toFixed(1)}" cy="${(y - dy).toFixed(1)}" r="2.6" fill="#ff4d4d" stroke="none"/>` : ''}</g>`;
  };
  const MATTROI = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r * 1.6}" fill="#ffd23f" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc83d" stroke="#1b1410" stroke-width="2"/>`;

  // ---------- Bài 3. Mặt Trăng: hình trăng vẽ trên ảnh chụp thật ----------
  const THANG_AM = 29.53;
  // Trăng nhìn từ Bắc bán cầu sau d ngày kể từ trăng mới: ảnh thật + phần tối phủ lên (để lộ chút ánh sáng Trái Đất)
  const trangPha = (cx, cy, R, d, o = {}) => {
    const e = 2 * Math.PI * (((d % THANG_AM) + THANG_AM) % THANG_AM) / THANG_AM, c = Math.cos(e), dau = e < Math.PI, s1 = dau ? 0 : 1, s2 = c > 0 ? s1 : 1 - s1, rx = Math.abs(R * c);
    const t = `${cx} ${(cy - R).toFixed(1)}`, b = `${cx} ${(cy + R).toFixed(1)}`;
    return `<image href="anh/tv/trang.webp" x="${(cx - R).toFixed(1)}" y="${(cy - R).toFixed(1)}" width="${2 * R}" height="${2 * R}"/>` +
      `<path d="M${t}A${R} ${R} 0 0 ${s1} ${b}A${rx.toFixed(2)} ${R} 0 0 ${s2} ${t}Z" fill="#050914" opacity="${o.toi || .86}"/>` +
      (o.vien === 0 ? '' : `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#ffffff" stroke-opacity=".18" stroke-width="1"/>`);
  };
  const phanSang = (d) => (1 - Math.cos(2 * Math.PI * d / THANG_AM)) / 2;
  const tenTrang = (d) => d < 1 || d >= 28.5 ? 'Trăng mới' : d < 6.4 ? 'Lưỡi liềm đầu tháng' : d < 8.4 ? 'Thượng huyền' : d < 13.8 ? 'Trăng gần tròn' : d < 15.8 ? 'Trăng tròn' : d < 21.1 ? 'Trăng khuyết sau rằm' : d < 23.1 ? 'Hạ huyền' : 'Lưỡi liềm cuối tháng';
  const ngayAm = (d) => { const n = Math.min(30, Math.floor(d) + 1); return n === 15 ? 'Rằm, ngày 15' : n <= 10 ? 'Mùng ' + n : 'Ngày ' + n; };
  // Mặt Trăng nhỏ nhìn từ trên xuống: nửa quay về Mặt Trời (bên trái) sáng
  const trangTren = (x, y, r) => { x = +x; y = +y; return `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a3150" stroke="#1b1410" stroke-width="1.4"/><path d="M${x} ${y - r}A${r} ${r} 0 0 0 ${x} ${y + r}Z" fill="#e9e6dc"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1b1410" stroke-width="1.4"/>`; };
  const datTren = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3d8fd6" stroke="#1b1410" stroke-width="1.8"/><path d="M${x - r * .45} ${y - r * .5}q${r * .3} ${-r * .2} ${r * .55} ${r * .05}q${r * .2} ${r * .3} ${-r * .1} ${r * .5}q${-r * .3} ${r * .1} ${-r * .45} ${-r * .55}z" fill="#5fbf73"/><path d="M${x} ${y - r}A${r} ${r} 0 0 1 ${x} ${y + r}Z" fill="#0b1630" opacity=".55"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1b1410" stroke-width="1.8"/>`;
  const NANG = (x0, H, n = 5) => Array.from({ length: n }, (_, i) => { const y = (i + .5) * H / n; return `<path d="M${x0} ${y.toFixed(1)}h22" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M${x0 + 22} ${(y - 4).toFixed(1)}l6 4l-6 4" fill="none" stroke="#ffd23f" stroke-width="2.4" stroke-linejoin="round" opacity=".8"/>`; }).join('');
  const vienChu = 'stroke="#16203d" stroke-width="4" stroke-linejoin="round" paint-order="stroke"';

  // ---------- Bài 4. Nhật thực, nguyệt thực ----------
  // Trăng tròn nhìn từ Trái Đất, ảnh thật; phần nằm trong bóng tối Trái Đất phủ màu đỏ sẫm (cắt theo đĩa trăng)
  const trangThuc = (id, cx, cy, R, bx, by, Ru, Rp) => `<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>` +
    `<image href="anh/tv/trang.webp" x="${cx - R}" y="${cy - R}" width="${2 * R}" height="${2 * R}"/>` +
    `<g clip-path="url(#${id})"><circle cx="${bx}" cy="${by}" r="${Rp}" fill="#1b1410" opacity=".28"/><circle cx="${bx}" cy="${by}" r="${Ru}" fill="#8a1c08" opacity=".78"/></g>`;
  const MATTROI_THUC = (cx, cy, R, corona) => `<defs><radialGradient id="tvsang"><stop offset=".55" stop-color="#ffd23f" stop-opacity=".55"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><radialGradient id="tvvanh"><stop offset=".42" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff6d8" stop-opacity=".45"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs>` +
    (corona ? `<circle cx="${cx}" cy="${cy}" r="${R * 2.4}" fill="url(#tvvanh)"/>` : `<circle cx="${cx}" cy="${cy}" r="${R * 1.7}" fill="url(#tvsang)"/>`) + `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ffc83d"/>`;
  // Ngưỡng gần đúng (độ): xem chú thích dưới mô phỏng
  const NGHIENG = 5.1, TRUOT = 30.67, GOC0 = -14;
  const lechTrang = (k) => { const tron = Math.round(k * 2) % 2 === 1, phi = (GOC0 + TRUOT * k + (tron ? 180 : 0)) * Math.PI / 180; return [tron, NGHIENG * Math.sin(phi)]; };
  const ketQuaThuc = (tron, b) => { const a = Math.abs(b); return tron ? (a < .45 ? 'Nguyệt thực toàn phần' : a < 1 ? 'Nguyệt thực một phần' : a < 1.5 ? 'Nguyệt thực nửa tối, khó nhận ra' : 'Không có thực') : (a < .9 ? 'Nhật thực, có dải toàn phần' : a < 1.5 ? 'Nhật thực một phần' : 'Không có thực'); };

  // ---------- Truyện tranh đầu bài ----------
  const TRANH_TV = {
    1: ['Truyện tranh ba khung: anh Tôn chỉ Mặt Trời mọc và nói nó chạy quanh mình, cô Mi ngồi đu quay thấy hàng cây chạy ngược chiều, khung cuối là Trái Đất nhìn từ trên cực Bắc đang quay',
      [{ chu: 'Đoán bừa', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + MATTROI(16, 136, 14) + `<path d="M4 150h${W - 8}" stroke="#1b1410" stroke-width="1.6"/>` + tho(W * .64, 206, .62, { dang: 'chi', nhin: -1 }) + bong(4, 14, ['Mặt Trời chạy', 'quanh mình đó!'], [W * .62, 86]) },
       { chu: 'Thử xem', nen: '#fdf3df', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150, '#cfe3b5') +
         [10, W - 20].map(x => `<g stroke="#1b1410" stroke-width="1.6"><path d="M${x + 6} 150V124" stroke-width="3"/><circle cx="${x + 6}" cy="114" r="13" fill="#5fbf73"/></g><path d="M${x - 4} 100h-10M${x - 4} 106h-7" stroke="#1b1410" stroke-width="1.6" stroke-linecap="round"/>`).join('') +
         `<ellipse cx="${W / 2}" cy="184" rx="${W * .36}" ry="10" fill="#ff8f7a" stroke="#1b1410" stroke-width="2"/><path d="M${W / 2} 184V78" stroke="#1b1410" stroke-width="3"/><path d="M${W / 2 - 30} 80q30 -18 60 0z" fill="#ffd23f" stroke="#1b1410" stroke-width="2"/>` +
         coMi(W / 2 + 14, 182, .5, { mat: 'la' }) + `<path d="M${W * .2} 198q${W * .3} 10 ${W * .6} 0" fill="none" stroke="#d94f3d" stroke-width="2.4" marker-end="url(#mui-tv)"/>` +
         `<defs><marker id="mui-tv" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d94f3d"/></marker></defs>` + bong(4, 14, ['Mình quay,', 'cây chạy ngược!'], [W * .5, 58]) },
       { chu: 'Hiểu rồi', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` + SAO(W, H, 26, 11) + MATTROI(6, 96, 12) + datTren(W / 2 + 6, 96, 30) +
         `<path d="M${W / 2 + 46} 70A44 44 0 0 0 ${W / 2 - 20} 62" fill="none" stroke="#ffd23f" stroke-width="2.6" marker-end="url(#mui-tv3)"/><defs><marker id="mui-tv3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffd23f"/></marker></defs>` +
         `<text x="${W / 2}" y="168" text-anchor="middle" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Đất quay,</text><text x="${W / 2}" y="186" text-anchor="middle" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">trời chạy</text>` }]],
    5: ['Truyện tranh ba khung: anh Tôn chỉ Mặt Trời nói là đống lửa khổng lồ, cô Mi úp cốc lên ngọn nến và nến tắt vì hết ô-xi, khung cuối là bốn hạt hydro ép thành một hạt heli với chữ NHIỆT HẠCH',
      [{ chu: 'Đoán bừa', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + MATTROI(W * .26, 44, 20) + tho(W * .62, 206, .62, { dang: 'chi', nhin: -1 }) + bong(W - 104, 80, ['Đống lửa', 'khổng lồ!'], [W * .5, 60]) },
       { chu: 'Thử xem', nen: '#2b2440', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#2b2440"/><rect y="150" width="${W}" height="${H - 150}" fill="#6b4f3a"/>` +
         `<g stroke="#1b1410" stroke-width="1.6"><rect x="${W * .62}" y="118" width="12" height="32" fill="#fff6df"/><path d="M${W * .62 + 6} 118v-5" stroke-width="1.4"/></g>` +
         `<path d="M${W * .62 - 14} 152V96q0 -10 10 -10h20q10 0 10 10V152" fill="#cfe9f7" fill-opacity=".35" stroke="#dfe6ff" stroke-width="2"/><path d="M${W * .62 + 2} 106q4 -6 8 0" stroke="#9fb0d8" stroke-width="1.4" fill="none"/>` +
         coMi(W * .28, 206, .62, { mat: 'la' }) + bong(4, 14, ['Hết ô-xi', 'là tắt ngay!'], [W * .3, 58]) },
       { chu: 'Bí mật', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` + SAO(W, H, 22, 29) + `<circle cx="${W / 2}" cy="92" r="52" fill="#ffc83d" opacity=".25"/>` +
         [[-22, 46], [-8, 60], [-24, 76], [-6, 88]].map(([x, y]) => `<circle cx="${W / 2 + x - 10}" cy="${y}" r="7" fill="#ff6b5a" stroke="#1b1410" stroke-width="1.4"/><text x="${W / 2 + x - 10}" y="${y + 4}" text-anchor="middle" style="fill:#fff;font-size:9.5px;font-weight:800;font-family:Inter,sans-serif">H</text>`).join('') +
         `<path d="M${W / 2 + 6} 68h12" stroke="#ffd23f" stroke-width="2.4"/><path d="M${W / 2 + 14} 63l6 5-6 5" fill="none" stroke="#ffd23f" stroke-width="2.4"/>` +
         `<g stroke="#1b1410" stroke-width="1.4"><circle cx="${W / 2 + 34}" cy="62" r="7" fill="#ff6b5a"/><circle cx="${W / 2 + 44}" cy="70" r="7" fill="#9fb0d8"/><circle cx="${W / 2 + 32}" cy="74" r="7" fill="#9fb0d8"/><circle cx="${W / 2 + 42}" cy="58" r="7" fill="#ff6b5a"/></g>` +
         `<text x="${W / 2 + 38}" y="94" text-anchor="middle" style="fill:#dfe6ff;font-size:11px;font-weight:800;font-family:Inter,sans-serif">He</text>` +
         `<text x="${W / 2}" y="160" text-anchor="middle" style="fill:#ffd23f;font-size:14px;font-weight:800;font-family:Inter,sans-serif">NHIỆT HẠCH</text><text x="${W / 2}" y="180" text-anchor="middle" style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">4 hydro → 1 heli</text>` }]],
    2: ['Truyện tranh ba khung: anh Tôn chỉ lên trời nói hè nóng vì gần Mặt Trời, cô Mi cầm điện thoại bảo gần nhất là đầu tháng 1, khung cuối là Trái Đất nghiêng trục với chữ NGHIÊNG',
      [{ chu: 'Đoán bừa', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + MATTROI(20, 106, 12) + tho(W * .62, 206, .62, { dang: 'chi' }) + bong(W - 100, 14, ['Hè nóng vì', 'gần Mặt Trời!'], [W * .72, 84]) },
       { chu: 'Sự thật', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + coMi(W * .36, 198, .86, { cam: 'dt' }) + `<g transform="translate(${W - 34} 112)"><rect x="-22" y="-18" width="44" height="40" rx="5" fill="#fffaf3" stroke="#1b1410" stroke-width="2"/><rect x="-22" y="-18" width="44" height="11" rx="3" fill="#d94f3d" stroke="#1b1410" stroke-width="2"/><text y="16" text-anchor="middle" style="fill:#1b1410;font-size:15px;font-weight:800;font-family:Inter,sans-serif">3/1</text></g>` + bong(4, 24, ['Gần nhất là', 'đầu tháng 1!'], [26, 66]) },
       { chu: 'Thủ phạm', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` + SAO(W, H, 26, 3) + traiDat(W / 2, 108, 32, 200, { bac: 1, truc: 3 }) + `<text x="${W / 2}" y="186" text-anchor="middle" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Trục nghiêng</text><text x="${W / 2}" y="203" text-anchor="middle" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">23,4°</text>` + hu(W / 2, 46, 'NGHIÊNG!', 12) }]],
    3: ['Truyện tranh ba khung: anh Tôn nói bóng Trái Đất che làm trăng khuyết, cô Mi rọi đèn pin vào quả bóng chỉ sáng một nửa, khung cuối là trăng lưỡi liềm trên trời đêm',
      [{ chu: 'Đoán bừa', nen: '#1f2a4d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#1f2a4d"/>` + SAO(W, 120, 14, 9) + trangPha(W * .74, 46, 20, 4) + DAT(W, H, 150, '#3b3550') + tho(W * .62, 206, .62, { dang: 'chi' }) + bong(4, 72, ['Bóng Trái Đất', 'che đó!'], [W * .6, 50]) },
       { chu: 'Thử xem', nen: '#2b2440', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#2b2440"/><path d="M${W * .42} 128L${W - 6} 70V150Z" fill="#ffe98a" opacity=".35"/><circle cx="${W * .8}" cy="110" r="20" fill="#3a3550" stroke="#1b1410" stroke-width="2"/><path d="M${W * .8} 90A20 20 0 0 0 ${W * .8} 130Z" fill="#ffe7a3"/><circle cx="${W * .8}" cy="110" r="20" fill="none" stroke="#1b1410" stroke-width="2"/>` + coMi(W * .3, 198, .86, {}) + `<rect x="${W * .36}" y="122" width="16" height="9" rx="2" fill="#5a5a66" stroke="#1b1410" stroke-width="1.6"/>` + bong(4, 14, ['Chỉ sáng', 'một nửa!'], [W * .75, 80]) },
       { chu: 'Hiểu rồi', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` + SAO(W, H, 26, 5) + trangPha(W / 2, 104, 40, 5.5, { toi: .8 }) + `<text x="${W / 2}" y="174" text-anchor="middle" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Nửa sáng luôn</text><text x="${W / 2}" y="190" text-anchor="middle" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">quay về Mặt Trời</text>` + hu(W / 2, 34, 'A HA!', 13) }]],
    4: ['Truyện tranh ba khung: anh Tôn hỏi sao không tháng nào cũng có nhật thực, cô Mi cầm hai cái vòng nghiêng lệch nhau, khung cuối là Mặt Trăng đỏ với chữ TRĂNG MÁU',
      [{ chu: 'Thắc mắc', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) + MATTROI(W * .8, 36, 12) + tho(W * .5, 206, .62, { dang: 'nghi' }) + bong(4, 50, ['Tháng nào', 'cũng che', 'được chứ?'], [W * .45, 70]) },
       { chu: 'Bí mật', nen: '#2b2440', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#2b2440"/><ellipse cx="${W * .5}" cy="48" rx="44" ry="11" fill="none" stroke="#7ab8ff" stroke-width="3"/><ellipse cx="${W * .5}" cy="48" rx="44" ry="18" fill="none" stroke="#c9a8ff" stroke-width="3" transform="rotate(-10 ${W * .5} 48)"/><text x="${W * .5}" y="84" text-anchor="middle" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Lệch 5°</text>` + coMi(W * .5, 206, .64, {}) },
       { chu: 'Mùa thực', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` + SAO(W, H, 26, 17) + trangThuc('kt4tr', W / 2, 112, 40, W / 2 + 4, 116, 60, 90) + `<text x="${W / 2}" y="184" text-anchor="middle" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Trăng chui</text><text x="${W / 2}" y="199" text-anchor="middle" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">vào bóng</text>` + hu(W / 2, 36, 'TRĂNG MÁU!', 11) }]],
  };
  for (const [k, [nhan, khung]] of Object.entries(TRANH_TV)) { const o = $(`#bai-${k} .tranh-ve`); if (o) o.innerHTML = khungSvg('0 0 360 220', truyen('tv' + k, khung), nhan); }

  // ---------- Hình giảng giải ----------
  const HV_TV = {
    'tv1-tren-cuc': () => {
      // Nhìn từ trên cực Bắc: Mặt Trời ở bên trái, nửa phải là đêm. Góc của một điểm theo giờ Mặt Trời T: θ = 180° + (T − 12) × 15°, đo ngược chiều kim đồng hồ.
      const cx = 196, cy = 140, r = 74, R = Math.PI / 180;
      let s = `<rect width="360" height="286" rx="12" fill="#16203d"/>` + SAO(360, 286, 30, 41) + NANG(4, 286, 7) + MATTROI(-30, 140, 44) +
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3d8fd6" stroke="#1b1410" stroke-width="2"/><path d="M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z" fill="#0b1630" opacity=".62"/>` +
        `<circle cx="${cx}" cy="${cy}" r="4" fill="#ffd23f"/><path d="M${cx + r + 14} ${cy - 30}A${r + 16} ${r + 16} 0 0 0 ${cx + 30} ${cy - r - 14}" fill="none" stroke="#ffd23f" stroke-width="2.6" marker-end="url(#mui1a)"/>` +
        `<defs><marker id="mui1a" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ffd23f"/></marker></defs>`;
      const DIEM = [[6, 'Bình minh', 0, -18, 'middle'], [12, 'Giữa trưa', -8, 4, 'end'], [18, 'Hoàng hôn', 0, 28, 'middle'], [0, 'Nửa đêm', 10, 4, 'start']];
      for (const [T, ten, dx, dy, neo] of DIEM) {
        const t = (180 + (T - 12) * 15) * R, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t);
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="#ff4d4d" stroke="#fff" stroke-width="1.6"/>` +
          `<text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${neo}" ${vienChu} style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${ten}</text>`;
      }
      s += `<text x="${cx}" y="${cy + 5}" dx="12" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">cực Bắc</text>` +
        `<text x="352" y="22" text-anchor="end" style="fill:#9fb0d8;font-size:12.5px;font-weight:700;font-family:Inter,sans-serif">Nửa đêm tối</text><text x="8" y="22" style="fill:#ffe9a8;font-size:12.5px;font-weight:700;font-family:Inter,sans-serif">Nắng chiếu từ đây</text>` +
        `<text x="180" y="276" text-anchor="middle" style="fill:#dfe6ff;font-size:12.5px;font-weight:700;font-family:Inter,sans-serif">Mũi tên vàng: chiều quay, từ tây sang đông</text>`;
      return hvSvg(286, s, 'Trái Đất nhìn từ trên cực Bắc, quay ngược chiều kim đồng hồ. Mặt Trời ở bên trái nên nửa trái là ngày, nửa phải là đêm. Việt Nam đi qua bình minh ở mép trên, giữa trưa bên trái, hoàng hôn ở mép dưới, nửa đêm bên phải');
    },
    'tv1-mui-gio': () => {
      // Dải kinh độ −180…180, mỗi múi 15°. Thời điểm: 12 giờ giờ quốc tế, Hà Nội 19 giờ.
      const X = (l) => 14 + (l + 180) / 360 * 332;
      let s = `<rect width="360" height="236" rx="12" fill="#f6eee3"/>`;
      for (let k = -12; k < 12; k++) { const x0 = X(k * 15 - 7.5), x1 = X(k * 15 + 7.5); s += `<rect x="${Math.max(14, x0).toFixed(1)}" y="40" width="${(Math.min(346, x1) - Math.max(14, x0)).toFixed(1)}" height="96" fill="${k % 2 ? '#cfe6f2' : '#e3f0f7'}"/>`; }
      s += `<rect x="${X(97.5)}" y="40" width="${X(112.5) - X(97.5)}" height="96" fill="#ffd38a"/><rect x="14" y="40" width="332" height="96" fill="none" stroke="#1b1410" stroke-width="1.6"/>` +
        MATTROI(X(0), 24, 10) + ch(X(0) + 16, 28, 'trưa ở đây', { a: 'start', c: 12.5 });
      const TP = [['London', -0.1, 0, 112], ['New York', -74, -5, 152], ['Hà Nội', 105.8, 7, 112], ['Tokyo', 139.7, 9, 152]];
      for (const [ten, l, m, y] of TP) {
        const x = X(l), g = (12 + m + 24) % 24;
        s += `<circle cx="${x.toFixed(1)}" cy="${y - 52}" r="4.5" fill="#d94f3d" stroke="#1b1410" stroke-width="1.4"/><path d="M${x.toFixed(1)} ${y - 47}V${y - 14}" stroke="#1b1410" stroke-width="1"/>` +
          ch(x, y, ten, { c: 13 }) + ch(x, y + 17, `${g} giờ`, { c: 13.5, m: '#b3402e' });
      }
      s += ch(X(-180), 194, '180° Tây', { a: 'start', c: 12.5, w: 600 }) + ch(X(180), 194, '180° Đông', { a: 'end', c: 12.5, w: 600 }) + ch(X(0), 194, '0°', { c: 12.5, w: 600 }) + ch(180, 222, 'Đi về phía đông 15° thì sớm hơn 1 giờ', { c: 13.5 });
      return hvSvg(236, s, 'Dải múi giờ thế giới lúc 12 giờ giờ quốc tế: London 12 giờ, New York 7 giờ sáng, Hà Nội 19 giờ, Tokyo 21 giờ. Múi của Việt Nam tô màu cam');
    },
    'tv5-can': () => {
      // Cân hai đĩa: trái 4 hydro (4 × 1,008 = 4,032), phải 1 heli (4,003). Bên trái nặng hơn nên chúc xuống.
      const hat = (x, y, mau, chu) => `<circle cx="${x}" cy="${y}" r="11" fill="${mau}" stroke="#1b1410" stroke-width="1.6"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:800;font-family:Inter,sans-serif">${chu}</text>`;
      let s = `<rect width="360" height="250" rx="12" fill="#f6eee3"/>` +
        `<g stroke="#1b1410" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M180 60V206M140 206h80"/><path d="M76 74L284 50"/><path d="M76 74L48 124M76 74L104 124M284 50L256 100M284 50L312 100" stroke-width="1.6"/></g>` +
        `<g stroke="#1b1410" stroke-width="2"><path d="M40 124q36 22 72 0z" fill="#fffaf3"/><path d="M248 100q36 22 72 0z" fill="#fffaf3"/><circle cx="180" cy="62" r="6" fill="#ffd38a"/></g>` +
        hat(58, 112, '#e0573f', 'H') + hat(82, 112, '#e0573f', 'H') + hat(70, 94, '#e0573f', 'H') + hat(94, 94, '#e0573f', 'H') +
        hat(276, 88, '#e0573f', 'p') + hat(296, 88, '#5b6e9c', 'n') + hat(286, 70, '#5b6e9c', 'n') + hat(306, 70, '#e0573f', 'p') +
        ch(76, 154, '4 hydro', { c: 14 }) + ch(76, 172, '4,032', { c: 14, m: '#b3402e' }) + ch(284, 130, '1 heli', { c: 14 }) + ch(284, 148, '4,003', { c: 14, m: '#b3402e' }) +
        `<g transform="translate(284 188)"><polygon points="0,-24 7,-8 24,-8 10,2 16,20 0,9 -16,20 -10,2 -24,-8 -7,-8" fill="#ffd23f" stroke="#1b1410" stroke-width="1.6"/></g>` +
        ch(180, 240, 'Chênh 0,029 (0,7 %) thành năng lượng', { c: 13 }) + ch(180, 24, 'Khối lượng theo đơn vị khối lượng nguyên tử', { c: 12.5, w: 600 });
      return hvSvg(250, s, 'Cân hai đĩa: bên trái bốn hạt nhân hydro nặng 4,032, bên phải một hạt nhân heli nặng 4,003. Bên hydro nặng hơn 0,029, khoảng 0,7 phần trăm, phần chênh biến thành năng lượng');
    },
    'tv5-lop': () => {
      // Mặt Trời cắt đôi: lõi (0 – 0,25 bán kính), vùng bức xạ (0,25 – 0,7), vùng đối lưu (0,7 – 1). Nửa dưới bị cắt để lộ các lớp.
      const cx = 118, cy = 140, R = 106;
      let s = `<rect width="360" height="284" rx="12" fill="#16203d"/>` + SAO(360, 284, 26, 53) +
        `<circle cx="${cx}" cy="${cy}" r="${R + 10}" fill="#ffc83d" opacity=".18"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#f7a531" stroke="#1b1410" stroke-width="2"/>` +
        `<circle cx="${cx}" cy="${cy}" r="${R * .7}" fill="#ffcc4d" stroke="#1b1410" stroke-width="1.4"/><circle cx="${cx}" cy="${cy}" r="${R * .25}" fill="#fff3b0" stroke="#1b1410" stroke-width="1.4"/>`;
      // đường đi lạc của ánh sáng trong vùng bức xạ
      let p = `M${cx + R * .25} ${cy}`, a = 7;
      for (let i = 0; i < 16; i++) { a = (a * 9301 + 49297) % 233280; const g = a / 233280 * 6.28; const rr = R * (.27 + .42 * i / 16); const x = cx + rr * Math.cos(-.5 + .25 * Math.sin(g) + i * .02) + 8 * Math.cos(g), y = cy + rr * Math.sin(-.5 + .25 * Math.sin(g) + i * .02) + 8 * Math.sin(g); p += `L${x.toFixed(1)} ${y.toFixed(1)}`; }
      s += `<path d="${p}" fill="none" stroke="#d94f3d" stroke-width="1.8"/>`;
      // các vòng cuộn đối lưu
      for (let i = 0; i < 9; i++) { const t = -2.6 + i * .52, rr = R * .85, x = cx + rr * Math.cos(t), y = cy + rr * Math.sin(t); s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="12" ry="8" transform="rotate(${(t * 57.3 + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="none" stroke="#b3402e" stroke-width="1.6"/>`; }
      const nhan = (y, x2, t1, t2) => `<path d="M${x2} ${y}H238" stroke="#dfe6ff" stroke-width="1"/><text x="242" y="${y - 2}" style="fill:#ffd23f;font-size:13.5px;font-weight:800;font-family:Inter,sans-serif">${t1}</text><text x="242" y="${y + 15}" style="fill:#dfe6ff;font-size:12.5px;font-weight:600;font-family:Inter,sans-serif">${t2}</text>`;
      s += nhan(cy, cx + 8, 'Lõi', '15,7 triệu độ') + nhan(cy - R * .48, cx + R * .55, 'Vùng bức xạ', 'ánh sáng đi lạc') + nhan(cy - R * .86, cx + R * .6, 'Vùng đối lưu', 'khí nóng cuộn lên') + nhan(cy + R * .95, cx + R * .35, 'Bề mặt', 'khoảng 5.500 °C');
      return hvSvg(284, s, 'Mặt Trời cắt đôi gồm lõi nóng 15,7 triệu độ, vùng bức xạ nơi ánh sáng đi lạc theo đường zíc zắc, vùng đối lưu nơi khí nóng cuộn lên, và bề mặt khoảng 5.500 độ C');
    },
    'tv4-hai-loai': () => {
      // Hai hàng: trên là nhật thực (Mặt Trời, Mặt Trăng, Trái Đất), dưới là nguyệt thực (Mặt Trời, Trái Đất, Mặt Trăng). Nắng từ trái, bóng đổ sang phải.
      const hang = (y0, tieuDe, nhan) => `<text x="12" y="${y0 + 20}" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${tieuDe}</text><text x="348" y="${y0 + 20}" text-anchor="end" style="fill:#9fb0d8;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">${nhan}</text>`;
      let s = `<rect width="360" height="300" rx="12" fill="#16203d"/>` + SAO(360, 300, 34, 25) + `<path d="M0 150H360" stroke="#4d5c86" stroke-width="1" stroke-dasharray="3 4"/>`;
      // Hàng 1: nhật thực
      const y1 = 88;
      s += hang(0, 'Nhật thực', 'Ngày trăng mới') + MATTROI_THUC(-6, y1, 40) +
        `<path d="M150 ${y1 - 8}L306 ${y1 - 28}L306 ${y1 + 28}L150 ${y1 + 8}Z" fill="#9fb0d8" opacity=".14"/>` +
        `<path d="M150 ${y1 - 8}L292 ${y1 - 1.5}L292 ${y1 + 1.5}L150 ${y1 + 8}Z" fill="#05070f" opacity=".85"/>` +
        trangTren(150, y1, 8) + datTren(300, y1, 30) + `<circle cx="271" cy="${y1}" r="4" fill="#05070f" stroke="#ffd23f" stroke-width="1.2"/>` +
        `<text x="150" y="${y1 + 30}" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">Mặt Trăng</text><text x="300" y="${y1 + 48}" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">Trái Đất</text>` +
        `<text x="222" y="${y1 - 26}" text-anchor="middle" ${vienChu} style="fill:#ffd23f;font-size:11px;font-weight:700;font-family:Inter,sans-serif">vệt bóng tối</text><path d="M240 ${y1 - 22}L268 ${y1 - 6}" stroke="#ffd23f" stroke-width="1.4"/>`;
      // Hàng 2: nguyệt thực
      const y2 = 228;
      s += hang(150, 'Nguyệt thực', 'Đêm trăng tròn') + MATTROI_THUC(-6, y2, 40) +
        `<path d="M150 ${y2 - 30}L360 ${y2 - 48}L360 ${y2 + 48}L150 ${y2 + 30}Z" fill="#9fb0d8" opacity=".12"/>` +
        `<path d="M150 ${y2 - 30}L360 ${y2 - 6}L360 ${y2 + 6}L150 ${y2 + 30}Z" fill="#05070f" opacity=".8"/>` +
        datTren(150, y2, 30) + trangThuc('kt4hl', 300, y2, 10, 300, y2, 30, 40) +
        `<text x="150" y="${y2 + 48}" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">Trái Đất</text><text x="300" y="${y2 + 30}" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">Mặt Trăng đỏ</text>` +
        `<text x="236" y="${y2 - 40}" text-anchor="middle" ${vienChu} style="fill:#ffd23f;font-size:11px;font-weight:700;font-family:Inter,sans-serif">bóng Trái Đất</text>`;
      for (const y of [y1, y2]) s += `<text x="13" y="${y - 3}" text-anchor="middle" style="fill:#1b1410;font-size:11px;font-weight:800;font-family:Inter,sans-serif">Mặt</text><text x="13" y="${y + 11}" text-anchor="middle" style="fill:#1b1410;font-size:11px;font-weight:800;font-family:Inter,sans-serif">Trời</text>`;
      return khungSvg('0 0 360 300', s, 'Hai loại thực. Nhật thực: Mặt Trăng nằm giữa Mặt Trời và Trái Đất, bóng tối của Mặt Trăng chạm một vệt nhỏ trên Trái Đất. Nguyệt thực: Trái Đất nằm giữa, Mặt Trăng đi vào bóng Trái Đất và ửng đỏ.');
    },
    'tv4-mua-thuc': () => {
      // Trái Đất ở bốn chỗ quanh Mặt Trời (nhìn chéo từ trên). Quỹ đạo Mặt Trăng nghiêng, hai nút luôn nằm theo chiều ngang.
      const cx = 180, cy = 150, RX = 124, RY = 56, a = 30, e = Math.asin(RY / RX), i = 16 * Math.PI / 180;
      let s = `<rect width="360" height="300" rx="12" fill="#16203d"/>` + SAO(360, 300, 34, 31) + `<ellipse cx="${cx}" cy="${cy}" rx="${RX}" ry="${RY}" fill="none" stroke="#7d8db8" stroke-width="1.4" stroke-dasharray="5 5"/>` + MATTROI(cx, cy, 15);
      const VT = [[180, 'Có thực', 1], [0, 'Có thực', 1], [90, 'Trượt qua', 0], [270, 'Trượt qua', 0]];
      for (const [g, nhan, co] of VT) {
        const t = g * Math.PI / 180, ex = cx + RX * Math.cos(t), ey = cy - RY * Math.sin(t);
        // Hướng từ Trái Đất tới Mặt Trời trong mặt phẳng: (-cos t, -sin t)
        const ux = -Math.cos(t), uy = -Math.sin(t), tm = Math.atan2(uy / Math.cos(i), ux), mx = ex + a * Math.cos(tm), my = ey - a * Math.sin(tm) * Math.sin(e + i);
        s += `<ellipse cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" rx="${a}" ry="${(a * Math.sin(e)).toFixed(1)}" fill="none" stroke="#7d8db8" stroke-width="1" stroke-dasharray="2 3"/>` +
          `<path d="M${(ex - a).toFixed(1)} ${ey.toFixed(1)}A${a} ${(a * Math.sin(e + i)).toFixed(1)} 0 0 1 ${(ex + a).toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#c9a8ff" stroke-width="2.4"/>` +
          `<path d="M${(ex - a).toFixed(1)} ${ey.toFixed(1)}A${a} ${(a * Math.sin(e + i)).toFixed(1)} 0 0 0 ${(ex + a).toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="#c9a8ff" stroke-width="2.4" stroke-dasharray="4 3" opacity=".75"/>` +
          `<circle cx="${(ex - a).toFixed(1)}" cy="${ey.toFixed(1)}" r="3" fill="#fff"/><circle cx="${(ex + a).toFixed(1)}" cy="${ey.toFixed(1)}" r="3" fill="#fff"/>` +
          datTren(+ex.toFixed(1), +ey.toFixed(1), 9).replace(/<path d="M[^"]*A[^"]*Z" fill="#0b1630" opacity=".55"\/>/, '') +
          `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5" fill="#e9e6dc" stroke="#1b1410" stroke-width="1.2"/>`;
        const ly = g === 90 ? ey - 30 : g === 270 ? ey + 40 : ey + 42;
        s += `<text x="${ex.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" ${vienChu} style="fill:${co ? '#ffd23f' : '#9fb0d8'};font-size:12px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text>`;
      }
      return khungSvg('0 0 360 300', s, 'Trái Đất ở bốn vị trí quanh Mặt Trời. Quỹ đạo Mặt Trăng nghiêng, hai nút luôn nằm theo một hướng. Ở vị trí trái và phải có thực, ở trên và dưới thì trăng mới đi lệch nên bóng trượt qua.');
    },
    'tv4-lo-kim': () => {
      // Mặt Trời bị che một phần ở góc trên trái, tia sáng qua lỗ trên tấm bìa, hình lưỡi liềm lộn ngược trên tấm giấy bên phải
      const sx = 40, sy = 40, hx = 150, hy = 90, gx = 300, t1 = (sy - 26 - hy) / (sx - hx), t2 = (sy + 26 - hy) / (sx - hx);
      let s = `<rect width="360" height="236" rx="12" fill="#bfe2f5"/><rect y="210" width="360" height="26" fill="#cdb184"/>` +
        MATTROI_THUC(sx, sy, 26) + `<circle cx="${sx + 15}" cy="${sy - 9}" r="25" fill="#7c8aa3"/>` +
        `<path d="M${sx} ${sy - 26}L${gx} ${(hy + t1 * (gx - hx)).toFixed(1)}M${sx} ${sy + 26}L${gx} ${(hy + t2 * (gx - hx)).toFixed(1)}" stroke="#e0892b" stroke-width="1.6" stroke-dasharray="5 3" fill="none"/>` +
        `<rect x="${hx - 5}" y="${hy - 52}" width="10" height="104" fill="#8a6a45" stroke="#1b1410" stroke-width="1.6"/><rect x="${hx - 6}" y="${hy - 2}" width="12" height="4" fill="#bfe2f5"/>` +
        `<rect x="268" y="110" width="84" height="96" rx="3" fill="#fff" stroke="#1b1410" stroke-width="1.6"/><path d="M310 206V210" stroke="#1b1410" stroke-width="3"/>` +
        `<defs><clipPath id="kt4lk"><rect x="269" y="111" width="82" height="94"/></clipPath></defs><g clip-path="url(#kt4lk)"><g transform="translate(312 158)"><circle r="30" fill="#ffc83d"/><circle cx="-17" cy="10" r="29" fill="#fff"/></g></g>` +
        `<text x="${hx}" y="28" text-anchor="middle" style="fill:#1b1410;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Bìa có lỗ 1 mm</text>` +
        `<text x="10" y="112" style="fill:#1b1410;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Mặt Trời đang bị che</text>` +
        `<text x="352" y="228" text-anchor="end" style="fill:#5e4835;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Hình hiện lên giấy, lộn ngược</text>`;
      return khungSvg('0 0 360 236', s, 'Ánh nắng đi qua một lỗ nhỏ trên tấm bìa, chiếu hình Mặt Trời đang bị che lên tờ giấy trắng, hình lưỡi liềm bị lộn ngược');
    },
    'tv3-vong': () => {
      // Nhìn từ trên cực Bắc: Mặt Trời ở xa bên trái. Vòng trong là Mặt Trăng thật sự (nửa trái sáng), vòng ngoài là trăng ta thấy.
      const cx = 192, cy = 168, r = 70, R2 = 128;
      let s = `<rect width="360" height="336" fill="#16203d"/>` + SAO(360, 336, 40, 13) + NANG(4, 336, 7) +
        `<text x="8" y="16" style="fill:#ffd23f;font-size:12px;font-weight:800;font-family:Inter,sans-serif">Ánh nắng</text><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d8db8" stroke-width="1.4" stroke-dasharray="4 4"/>` +
        datTren(cx, cy, 18);
      const NH = ['Mùng 1', 'Mùng 4', 'Mùng 8', 'Mùng 11', 'Rằm', 'Ngày 19', 'Ngày 23', 'Ngày 26'];
      for (let i = 0; i < 8; i++) {
        const e = i * Math.PI / 4, d = i * THANG_AM / 8, x = cx - r * Math.cos(e), y = cy + r * Math.sin(e), X = cx - R2 * Math.cos(e), Y = cy + R2 * Math.sin(e);
        s += `<path d="M${(cx - (r + 12) * Math.cos(e)).toFixed(1)} ${(cy + (r + 12) * Math.sin(e)).toFixed(1)}L${(cx - (R2 - 21) * Math.cos(e)).toFixed(1)} ${(cy + (R2 - 21) * Math.sin(e)).toFixed(1)}" stroke="#4d5c86" stroke-width="1" stroke-dasharray="2 3"/>` + trangTren(x.toFixed(1), y.toFixed(1), 9) + trangPha(+X.toFixed(1), +Y.toFixed(1), 18, d);
        const ly = (Y + (Math.sin(e) < -0.3 ? -25 : 30)).toFixed(1);
        s += `<text x="${X.toFixed(1)}" y="${ly}" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:11.5px;font-weight:700;font-family:Inter,sans-serif">${NH[i]}</text>`;
      }
      s += `<text x="${cx}" y="${cy + 34}" text-anchor="middle" ${vienChu} style="fill:#9fb0d8;font-size:11px;font-weight:700;font-family:Inter,sans-serif">Trái Đất</text>`;
      return khungSvg('0 0 360 336', s, 'Mặt Trăng ở tám vị trí quanh Trái Đất, nửa quay về Mặt Trời luôn sáng; vòng ngoài là hình trăng ta thấy ở từng vị trí, từ mùng 1 không thấy trăng tới rằm trăng tròn');
    },
    'tv3-lich': () => {
      const L = [[0, 'Trăng mới', 'mùng 1'], [3.7, 'Lưỡi liềm', 'mùng 4'], [7.4, 'Thượng huyền', 'mùng 8'], [11.1, 'Gần tròn', 'mùng 11'], [14.8, 'Trăng tròn', 'rằm 15'], [18.5, 'Khuyết dần', 'ngày 19'], [22.1, 'Hạ huyền', 'ngày 23'], [25.8, 'Lưỡi liềm', 'ngày 26']];
      let s = `<rect width="360" height="236" rx="12" fill="#16203d"/>`;
      L.forEach(([d, t, n], i) => {
        const x = 45 + (i % 4) * 90, y = 50 + Math.floor(i / 4) * 116;
        s += trangPha(x, y, 30, d, { toi: .84 }) + `<text x="${x}" y="${y + 50}" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:800;font-family:Inter,sans-serif">${t}</text><text x="${x}" y="${y + 65}" text-anchor="middle" style="fill:#ffd23f;font-size:11.5px;font-weight:600;font-family:Inter,sans-serif">${n}</text>`;
      });
      s += `<path d="M20 128H340" stroke="#4d5c86" stroke-width="1" stroke-dasharray="3 4"/>`;
      return khungSvg('0 0 360 236', s, 'Tám hình trăng trong một tháng âm lịch: trăng mới mùng 1, lưỡi liềm mùng 4, thượng huyền mùng 8, gần tròn mùng 11, trăng tròn rằm, khuyết dần ngày 19, hạ huyền ngày 23, lưỡi liềm ngày 26');
    },
    'tv3-mot-mat': () => {
      // Mặt Trăng đi quanh Trái Đất, chấm đỏ (một miệng hố) luôn quay về Trái Đất. Có chuyển động chậm, tắt nếu máy đặt giảm chuyển động.
      const cx = 180, cy = 116, r = 78;
      const trang = (x, y, op) => `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="15" fill="#cfcac0" stroke="#1b1410" stroke-width="1.6"/><circle cx="${x + 5}" cy="${y - 5}" r="3.5" fill="#a9a395"/><circle cx="${x + 4}" cy="${y + 6}" r="2.5" fill="#a9a395"/><circle cx="${x - 10}" cy="${y}" r="4" fill="#e8483b" stroke="#1b1410" stroke-width="1.2"/></g>`;
      let s = `<rect width="360" height="232" rx="12" fill="#16203d"/>` + SAO(360, 232, 30, 21) + `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d8db8" stroke-width="1.4" stroke-dasharray="4 4"/>` + datTren(cx, cy, 20).replace(/<path d="M[^"]*A[^"]*Z" fill="#0b1630" opacity=".55"\/>/, '');
      for (let i = 1; i < 4; i++) s += `<g transform="rotate(${-i * 90} ${cx} ${cy})">${trang(cx + r, cy, .35)}</g>`;
      s += `<g>${itDong ? '' : `<animateTransform attributeName="transform" type="rotate" from="0 ${cx} ${cy}" to="-360 ${cx} ${cy}" dur="14s" repeatCount="indefinite"/>`}${trang(cx + r, cy, 1)}<path d="M${cx + r - 22} ${cy}H${cx + 24}" stroke="#e8483b" stroke-width="1.4" stroke-dasharray="3 3"/></g>`;
      s += `<text x="180" y="222" text-anchor="middle" style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">Chấm đỏ luôn nhìn về phía Trái Đất</text>`;
      return khungSvg('0 0 360 232', s, 'Mặt Trăng đi một vòng quanh Trái Đất và tự quay đúng một vòng, nên một miệng hố đánh dấu đỏ luôn quay về phía Trái Đất');
    },
    'tv2-quy-dao': () => {
      // Quỹ đạo nhìn chéo từ trên: Mặt Trời giữa, bốn vị trí Trái Đất, trục luôn chĩa cùng một hướng
      const cx = 180, cy = 150, rx = 128, ry = 66;
      let s = `<rect width="360" height="282" fill="#16203d"/>` + SAO(360, 282, 46, 11) + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#7d8db8" stroke-width="1.6" stroke-dasharray="5 5"/>` + MATTROI(cx, cy, 20);
      const VT = [[0, 'Hạ chí 21/6', 'Bắc bán cầu nghiêng về Mặt Trời'], [90, 'Thu phân 23/9', ''], [180, 'Đông chí 22/12', 'Bắc bán cầu nghiêng ra xa'], [270, 'Xuân phân 21/3', '']];
      for (const [g, t, m] of VT) {
        const r = g * Math.PI / 180, x = cx + rx * Math.cos(r), y = cy - ry * Math.sin(r), huong = Math.atan2(cy - y, cx - x) * 180 / Math.PI;
        s += traiDat(x, y, 15, huong, { bac: 1 });
        const ben = g === 0 ? 'end' : g === 180 ? 'start' : 'middle', tx = g === 0 ? 350 : g === 180 ? 10 : x, ty = g === 90 ? y - 26 : y + 44;
        s += `<text x="${tx}" y="${ty}" text-anchor="${ben}" stroke="#16203d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${t}</text>`;
        if (m) { const k = m.lastIndexOf(' ', 20); s += `<text x="${tx}" y="${ty + 16}" text-anchor="${ben}" stroke="#16203d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="fill:#dfe6ff;font-size:12px;font-weight:600;font-family:Inter,sans-serif">${m.slice(0, k)}</text><text x="${tx}" y="${ty + 31}" text-anchor="${ben}" stroke="#16203d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="fill:#dfe6ff;font-size:12px;font-weight:600;font-family:Inter,sans-serif">${m.slice(k + 1)}</text>`; }
      }
      s += `<text x="12" y="22" style="fill:#9fd0ef;font-size:13px;font-weight:700;font-family:Inter,sans-serif">Gần Mặt Trời nhất 3/1: 147,1 triệu km</text><text x="12" y="40" style="fill:#ffb38a;font-size:13px;font-weight:700;font-family:Inter,sans-serif">Xa Mặt Trời nhất 5/7: 152,1 triệu km</text>`;
      return hvSvg(282, s, 'Trái Đất đi quanh Mặt Trời, trục luôn nghiêng cùng một hướng. Ngày 21/6 Bắc bán cầu nghiêng về phía Mặt Trời, ngày 22/12 nghiêng ra xa. Trái Đất gần Mặt Trời nhất vào 3/1 và xa nhất vào 5/7');
    },
    'tv2-goc': () => {
      // Cùng một chùm nắng rộng 1 m: nắng gần đỉnh đầu chiếu gọn, nắng xiên trải rộng
      const khung = (x0, goc, tieu, phu, m2, dai) => {
        const gx = x0 + 86, gy = 150, L = 120, r = goc * Math.PI / 180, ux = -Math.cos(r), uy = -Math.sin(r), w = 26 / Math.sin(r);
        const a1 = [gx - w / 2, gy], a2 = [gx + w / 2, gy], b1 = [a1[0] + ux * L, gy + uy * L], b2 = [a2[0] + ux * L, gy + uy * L];
        return `<rect x="${x0}" y="10" width="172" height="152" rx="10" fill="#d9eef9"/><rect x="${x0}" y="${gy}" width="172" height="12" fill="#cdb184"/>
          <path d="M${b1[0].toFixed(1)} ${b1[1].toFixed(1)}L${a1[0].toFixed(1)} ${a1[1]}L${a2[0].toFixed(1)} ${a2[1]}L${b2[0].toFixed(1)} ${b2[1].toFixed(1)}Z" fill="#ffd23f" opacity=".55"/>
          <rect x="${(a1[0]).toFixed(1)}" y="${gy - 3}" width="${w.toFixed(1)}" height="6" fill="#e0892b" stroke="#1b1410" stroke-width="1.4"/>` + MATTROI((b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2, 11) +
          `<path d="M${gx + 40} ${gy}A40 40 0 0 0 ${(gx + 40 * Math.cos(Math.PI - r) * -1).toFixed(1)} ${(gy - 40 * Math.sin(r)).toFixed(1)}" fill="none" stroke="#1b1410" stroke-width="1.4" opacity="0"/>` +
          ch(x0 + 86, 182, tieu) + ch(x0 + 86, 200, phu, { c: 13, w: 600, m: PHU }) + ch(x0 + 86, 220, `Vệt nắng ${m2} m²`, { c: 13, m: '#b35c12' }) + ch(x0 + 86, 238, `Ngày dài ${dai}`, { c: 13, w: 600, m: PHU });
      };
      return hvSvg(250, khung(6, 87.6, 'Trưa 21/6', 'nắng gần đỉnh đầu, 87,6°', '1,00', '13 giờ 25') + khung(182, 45.5, 'Trưa 22/12', 'nắng xiên, 45,5°', '1,40', '10 giờ 51'),
        'Hai khung trưa ở Hà Nội: ngày 21/6 nắng gần đỉnh đầu, vệt nắng gọn 1 mét vuông, ngày dài 13 giờ 25 phút; ngày 22/12 nắng xiên 45,5 độ, cùng chùm nắng trải ra 1,4 mét vuông, ngày dài 10 giờ 51 phút');
    },
    'tv2-hai-mien': () => {
      const S = [['Hà Nội', 16.4, 29.2], ['TP.HCM', 26.0, 27.5]], y0 = 170, k = 4.6;
      let s = `<path d="M40 ${y0}H340" stroke="${MUC}" stroke-width="2"/>` + [10, 20, 30].map(t => `<path d="M40 ${y0 - t * k}H340" stroke="#e2d3bf" stroke-dasharray="4 4"/>` + ch(34, y0 - t * k + 5, t + '°', { a: 'end', c: 13, w: 600, m: PHU })).join('');
      S.forEach(([t, a, b], i) => {
        const x = 70 + i * 150;
        s += `<rect x="${x}" y="${(y0 - a * k).toFixed(1)}" width="44" height="${(a * k).toFixed(1)}" rx="4" fill="#5aa9e6"/><rect x="${x + 54}" y="${(y0 - b * k).toFixed(1)}" width="44" height="${(b * k).toFixed(1)}" rx="4" fill="#f08a5d"/>` +
          ch(x + 22, y0 - a * k - 8, String(a).replace('.', ','), { c: 13 }) + ch(x + 76, y0 - b * k - 8, String(b).replace('.', ','), { c: 13 }) + ch(x + 49, y0 + 22, t, { c: 15 });
      });
      s += `<rect x="70" y="206" width="14" height="14" rx="3" fill="#5aa9e6"/>` + ch(90, 218, 'Tháng 1', { a: 'start', c: 13, w: 600 }) + `<rect x="190" y="206" width="14" height="14" rx="3" fill="#f08a5d"/>` + ch(210, 218, 'Tháng 7', { a: 'start', c: 13, w: 600 });
      return hvSvg(232, s, 'Nhiệt độ trung bình tháng 1 và tháng 7: Hà Nội 16,4 và 29,2 độ C, chênh gần 13 độ; TP.HCM 26,0 và 27,5 độ C, chỉ chênh 1,5 độ');
    },
  };
  for (const o of $$('.hv[data-h^="tv"]')) { const f = HV_TV[o.dataset.h]; if (f && !o.firstChild) o.innerHTML = f(); }

  // ---------- Bài 2. Mô phỏng: Trái Đất quanh Mặt Trời ----------
  {
    const mp = $('#mp-2'), dat = thuThach(mp, 2), hinh = $('.ve-mua', mp);
    const ve = () => {
      const n = gia(mp, 'n'), [ten, lat] = NOI[chon(mp, 'noi')], d = xichVi(n), r = cachXa(n), goc = 90 - Math.abs(lat - d), dai = doDaiNgay(lat, d);
      // Bên trái: quỹ đạo nhìn chéo. Góc 0 là hạ chí (ngày 171), đi ngược chiều kim đồng hồ.
      const thY = (a) => (Math.abs(Math.cos(a)) * 2 >= 1 ? 130 : 100 - 66 * Math.sin(a) + 4).toFixed(1);
      const cx = 96, cy = 100, rx = 64, ry = 44, g = (n - 171) / 365 * 2 * Math.PI, ex = cx + rx * Math.cos(g), ey = cy - ry * Math.sin(g);
      let s = `<rect width="360" height="210" rx="12" fill="#16203d"/>` + SAO(184, 210, 24, 5) + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#7d8db8" stroke-width="1.4" stroke-dasharray="4 4"/>` + MATTROI(cx, cy, 13) +
        [[0, 'Th6'], [Math.PI / 2, 'Th9'], [Math.PI, 'Th12'], [Math.PI * 1.5, 'Th3']].map(([a, t]) => `<text x="${(cx + rx * Math.cos(a)).toFixed(1)}" y="${thY(a)}" text-anchor="middle" stroke="#16203d" stroke-width="4" stroke-linejoin="round" paint-order="stroke" style="fill:#9fb0d8;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${t}</text>`).join('') +
        traiDat(ex, ey, 11, Math.atan2(cy - ey, cx - ex) * 180 / Math.PI, { bac: 1 }) + `<text x="${cx}" y="196" text-anchor="middle" style="fill:#dfe6ff;font-size:13px;font-weight:700;font-family:Inter,sans-serif">${ngayThang(n)}: ${(r).toFixed(1).replace('.', ',')} triệu km</text>`;
      // Bên phải: nắng trưa ở nơi đã chọn. Mặt Trời ở phía nam nếu tia nắng trưa chếch về nam (vĩ độ lớn hơn xích vĩ).
      const ox = 274, oy = 170, R = 84, a = goc * Math.PI / 180, nam = lat > d, sx = ox + (nam ? -1 : 1) * R * Math.cos(a), sy = oy - R * Math.sin(a), w = 18 / Math.max(.05, Math.sin(a));
      s += `<rect x="188" y="0" width="172" height="210" rx="12" fill="#bfe2f5"/><rect x="188" y="${oy}" width="172" height="40" fill="#cdb184"/><path d="M188 ${oy}H360" stroke="#1b1410" stroke-width="2"/>
        <path d="M${(sx - 9 * Math.sin(a)).toFixed(1)} ${(sy - 9 * Math.cos(a) * (nam ? -1 : 1) * -1).toFixed(1)}L${(ox - w / 2).toFixed(1)} ${oy}H${(ox + w / 2).toFixed(1)}L${(sx + 9 * Math.sin(a)).toFixed(1)} ${(sy + 9 * Math.cos(a) * (nam ? -1 : 1) * -1).toFixed(1)}Z" fill="#ffd23f" opacity=".5"/>
        <rect x="${(ox - w / 2).toFixed(1)}" y="${oy - 3}" width="${w.toFixed(1)}" height="6" fill="#e0892b" stroke="#1b1410" stroke-width="1.2"/>` + MATTROI(sx, sy, 10) +
        `<text x="196" y="${oy + 26}" style="fill:#5e4835;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${nam ? 'Nam' : 'Bắc'}</text><text x="352" y="${oy + 26}" text-anchor="end" style="fill:#5e4835;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${nam ? 'Bắc' : 'Nam'}</text>` +
        `<text x="274" y="20" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Trưa ở ${ten}</text>` + `<path d="M${ox} ${oy}V${oy - 14}" stroke="#1b1410" stroke-width="2.4" stroke-linecap="round"/><circle cx="${ox}" cy="${oy - 18}" r="4" fill="#1b1410"/>`;
      hinh.innerHTML = khungSvg('0 0 360 210', s, `Ngày ${ngayThang(n)}: Trái Đất cách Mặt Trời ${r.toFixed(1)} triệu km, nắng trưa ở ${ten} cao ${goc.toFixed(1)} độ`);
      ra(mp, { n: ngayThang(n) });
      const mua = d > 8 ? 'Bắc bán cầu đang nghiêng về phía Mặt Trời: mùa hè ở phía bắc, mùa đông ở phía nam.' : d < -8 ? 'Nam bán cầu đang nghiêng về phía Mặt Trời: mùa hè ở phía nam, mùa đông ở phía bắc.' : 'Gần ngày xuân phân hoặc thu phân: hai bán cầu nhận nắng gần bằng nhau.';
      so(mp, { goc: vn(goc, 1) + '°', dai: gioPhut(dai), xa: vn(r, 1) + ' triệu km', nang: Math.round(Math.sin(a) * 100) + ' %', mua: mua + (n < 20 || n > 350 ? ' Lúc này Trái Đất lại đang gần Mặt Trời nhất năm.' : n > 175 && n < 200 ? ' Lúc này Trái Đất lại đang xa Mặt Trời nhất năm.' : '') });
      dat(chon(mp, 'noi') === 'hcm' && goc >= 89.6);
    };
    dang(mp, 'bai-2', ve);
  }

  // ---------- Bài 3. Mô phỏng: tuần trăng ----------
  {
    const mp = $('#mp-3'), dat = thuThach(mp, 3), hinh = $('.ve-trang', mp), o = $('[name=d]', mp), nut = $('.nut-chay', mp);
    const ve = () => {
      const d = gia(mp, 'd'), e = 2 * Math.PI * d / THANG_AM, cx = 92, cy = 104, r = 62, mx = cx - r * Math.cos(e), my = cy + r * Math.sin(e), k = phanSang(d), moc = (6 + 24 * d / THANG_AM) % 24;
      let s = `<rect width="360" height="210" rx="12" fill="#16203d"/>` + SAO(184, 210, 20, 4) + NANG(2, 210, 6) +
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7d8db8" stroke-width="1.4" stroke-dasharray="4 4"/>` + datTren(cx, cy, 14) +
        `<path d="M${cx} ${cy}L${mx.toFixed(1)} ${my.toFixed(1)}" stroke="#ffd23f" stroke-width="1.6" stroke-dasharray="3 3"/>` + trangTren(mx.toFixed(1), my.toFixed(1), 12) +
        `<text x="${cx}" y="200" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">Nhìn từ trên xuống</text>`;
      s += `<rect x="188" y="0" width="172" height="210" rx="12" fill="#0b1124"/>` + `<g transform="translate(188 0)">${SAO(172, 210, 22, 8)}</g>` + trangPha(274, 98, 62, d, { toi: .87 }) +
        `<text x="274" y="22" text-anchor="middle" style="fill:#9fb0d8;font-size:12px;font-weight:700;font-family:Inter,sans-serif">Trăng ta thấy</text><text x="274" y="190" text-anchor="middle" style="fill:#ffd23f;font-size:14px;font-weight:800;font-family:Inter,sans-serif">${ngayAm(d)}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 210', s, `${vn(d, 1)} ngày sau trăng mới: ${tenTrang(d)}, sáng ${Math.round(k * 100)} phần trăm`);
      ra(mp, { d: vn(d, 2).replace(/,?0+$/, '') + ' ngày' });
      so(mp, { ten: tenTrang(d), sang: Math.round(k * 100) + ' %', am: ngayAm(d), moc: gioPhut(moc).replace(/ phút$/, '') });
      dat(Math.abs(moc - 18) <= .35);
    };
    let chay = 0, t0 = 0, d0 = 0;
    const dung = () => { chay = 0; nut.innerHTML = ic('play') + ' Chạy một tháng'; };
    const buoc = (t) => {
      if (!chay) return; if (!t0) t0 = t;
      const d = d0 + (t - t0) / 1000 * 3.2; o.value = (d % 29.5).toFixed(2); ve();
      if (d - d0 >= 29.5) { o.value = (d0 % 29.5).toFixed(2); ve(); dung(); } else requestAnimationFrame(buoc);
    };
    nut.addEventListener('click', () => { if (chay) return dung(); chay = 1; t0 = 0; d0 = +o.value; nut.innerHTML = ic('pause') + ' Dừng'; requestAnimationFrame(buoc); });
    o.addEventListener('pointerdown', () => chay && dung());
    dang(mp, 'bai-3', ve);
  }

  // ---------- Bài 4. Mô phỏng: mùa thực ----------
  {
    const mp = $('#mp-4'), dat = thuThach(mp, 4), hinh = $('.ve-thuc', mp);
    const ve = () => {
      const k = gia(mp, 'k'), [tron, b] = lechTrang(k), kq = ketQuaThuc(tron, b), ex = 116, ey = 104, er = 16, sc = 10.3, my = ey - b * sc;
      // Bên trái: nhìn ngang. Nắng từ trái. Trăng mới ở bên trái Trái Đất, trăng tròn ở bên phải.
      let s = `<rect width="360" height="210" rx="12" fill="#16203d"/>` + SAO(196, 210, 18, 6) + MATTROI_THUC(-10, ey, 26) +
        `<path d="M18 ${ey}H196" stroke="#4d5c86" stroke-width="1" stroke-dasharray="3 4"/>`;
      if (!tron) {
        const mx = 66;
        if (Math.abs(b) < 1.5) s += `<path d="M${mx} ${(my - 6).toFixed(1)}L${ex + er + 2} ${(my - 1).toFixed(1)}L${ex + er + 2} ${(my + 1).toFixed(1)}L${mx} ${(my + 6).toFixed(1)}Z" fill="#05070f" opacity=".85"/>`;
        else s += `<path d="M${mx} ${(my - 6).toFixed(1)}L${ex + 30} ${(my - 1).toFixed(1)}L${ex + 30} ${(my + 1).toFixed(1)}L${mx} ${(my + 6).toFixed(1)}Z" fill="#05070f" opacity=".7"/>`;
        s += datTren(ex, ey, er) + trangTren(mx, +my.toFixed(1), 6);
      } else {
        const mx = 172;
        s += `<path d="M${ex} ${ey - er}L${ex + 105} ${ey}L${ex} ${ey + er}Z" fill="#05070f" opacity=".75"/>` + datTren(ex, ey, er);
        const doDo = Math.abs(b) < 1 ? `<circle cx="${mx}" cy="${my.toFixed(1)}" r="6" fill="#b3341a" opacity="${Math.abs(b) < .45 ? .85 : .5}"/>` : '';
        s += trangTren(mx, +my.toFixed(1), 6) + doDo;
      }
      s += `<text x="98" y="198" text-anchor="middle" ${vienChu} style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">Nhìn ngang, phóng to độ lệch</text>`;
      // Bên phải: nhìn từ Trái Đất
      const px = 280, py = 96;
      s += `<rect x="200" y="0" width="160" height="210" rx="12" fill="#0b1124"/><g transform="translate(200 0)">${SAO(160, 210, 16, 12)}</g>`;
      if (!tron) {
        const toan = Math.abs(b) < .9, d = toan ? 0 : Math.sign(b) * 47 * (Math.min(Math.abs(b), 3) - .5);
        s += MATTROI_THUC(px, py, 24, toan) + `<circle cx="${px}" cy="${(py - d).toFixed(1)}" r="${toan ? 24.5 : 23}" fill="#05070f"/>`;
      } else {
        s += trangThuc('kt4mp', px, py, 24, px, (py + b * 92).toFixed(1), 64, 115);
      }
      s += `<text x="${px}" y="22" text-anchor="middle" style="fill:#9fb0d8;font-size:12px;font-weight:700;font-family:Inter,sans-serif">${tron || Math.abs(b) >= 1.5 ? 'Nhìn từ Trái Đất' : Math.abs(b) < .9 ? 'Nhìn từ dải toàn phần' : 'Nhìn từ vùng bóng mờ'}</text><text x="${px}" y="186" text-anchor="middle" style="fill:#ffd23f;font-size:12.5px;font-weight:800;font-family:Inter,sans-serif">${tron ? 'Trăng tròn' : 'Trăng mới'}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 210', s, `Lần trăng thứ ${k}: ${tron ? 'trăng tròn' : 'trăng mới'}, lệch ${vn(Math.abs(b), 1)} độ, ${kq}`);
      ra(mp, { k: vn(k, 1).replace(/,0$/, '') });
      so(mp, { pha: tron ? 'Trăng tròn' : 'Trăng mới', lech: vn(Math.abs(b), 1) + '° ' + (b >= 0 ? 'phía trên' : 'phía dưới'), kq });
      dat(tron && Math.abs(b) < .45);
    };
    dang(mp, 'bai-4', ve);
  }

  // ---------- Bài 1. Mô phỏng: một ngày trên Trái Đất nhìn từ trên cực Bắc ----------
  /* Giờ Mặt Trời ở kinh độ L lúc giờ quốc tế U: T = U + L/15. Góc điểm đó trên hình: θ = 180° + (T − 12) × 15°, ngược chiều kim đồng hồ;
     Mặt Trời ở bên trái nên nửa trái là ngày (6 ≤ T < 18, tính lúc xuân phân). Giờ đồng hồ = U + múi giờ (tháng 1). */
  {
    const mp = $('#mp-1'), dat = thuThach(mp, 1), hinh = $('.ve-quay', mp), bang = $('.gio-tp', mp), o = $('[name=g]', mp), nut = $('.nut-chay', mp);
    const TP = [['Hà Nội', 105.85, 7, '#ff4d4d'], ['Tokyo', 139.7, 9, '#ffd23f'], ['Sydney', 151.2, 11, '#7fd1a8'], ['London', -0.13, 0, '#8fd3ff'], ['New York', -74, -5, '#c9a8ff']];
    const gio = (h) => { h = ((h % 24) + 24) % 24; const g = Math.floor(h), p = Math.round((h - g) * 60); return `${String(p === 60 ? g + 1 : g).padStart(2, '0')}:${String(p === 60 ? 0 : p).padStart(2, '0')}`; };
    const luc = (T) => T < 5.5 || T >= 18.5 ? ['Đêm', 'moon'] : T < 6.5 ? ['Bình minh', 'sunrise'] : T < 17.5 ? ['Ngày', 'sun'] : ['Hoàng hôn', 'sunset'];
    const ve = () => {
      const g = gia(mp, 'g'), U = g - 7, R = Math.PI / 180, cx = 214, cy = 120, r = 88;
      let s = `<rect width="360" height="240" rx="12" fill="#16203d"/>` + SAO(360, 240, 28, 61) + NANG(4, 240, 6) + MATTROI(-22, 120, 40) +
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#3d8fd6" stroke="#1b1410" stroke-width="2"/>`;
      // lục địa thô quay theo giờ: vẽ vài mảng xanh ở kinh độ cố định
      for (const [l0, l1, k] of [[95, 125, .55], [100, 110, .82], [-10, 40, .6], [-120, -70, .62], [130, 155, .35]]) {
        const a0 = (180 + (U + l0 / 15 - 12) * 15) * R, a1 = (180 + (U + l1 / 15 - 12) * 15) * R, rr = r * k;
        s += `<path d="M${cx + rr * Math.cos(a0)} ${cy - rr * Math.sin(a0)}A${rr} ${rr} 0 0 0 ${cx + rr * Math.cos(a1)} ${cy - rr * Math.sin(a1)}L${cx + r * .95 * Math.cos(a1)} ${cy - r * .95 * Math.sin(a1)}A${r * .95} ${r * .95} 0 0 1 ${cx + r * .95 * Math.cos(a0)} ${cy - r * .95 * Math.sin(a0)}Z" fill="#5fbf73" opacity=".9"/>`;
      }
      s += `<path d="M${cx} ${cy - r}A${r} ${r} 0 0 1 ${cx} ${cy + r}Z" fill="#0b1630" opacity=".62"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#1b1410" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="#ffd23f"/>`;
      TP.forEach(([ten, L, m, mau], i) => {
        const T = U + L / 15, t = (180 + (T - 12) * 15) * R, x = cx + r * Math.cos(t), y = cy - r * Math.sin(t), lx = cx + (r + 20) * Math.cos(t), ly = cy - (r + 20) * Math.sin(t);
        s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i ? 4.5 : 6.5}" fill="${mau}" stroke="#fff" stroke-width="1.5"/>`;
        if (i === 0) { const tx = -Math.sin(t), ty = -Math.cos(t); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(tx * 26).toFixed(1)} ${(ty * 26).toFixed(1)}" stroke="#ff4d4d" stroke-width="2.4" marker-end="url(#mui1b)"/>`; }
        let neo = Math.cos(t) > .3 ? 'start' : Math.cos(t) < -.3 ? 'end' : 'middle', nx = lx;
        if (neo === 'start' && lx + ten.length * 8 > 354) { neo = 'end'; nx = 354; }
        if (neo === 'middle') nx = Math.min(354 - ten.length * 4, Math.max(8 + ten.length * 4, lx));
        s += `<text x="${nx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${neo}" ${vienChu} style="fill:${mau};font-size:${i ? 13 : 14.5};font-weight:800;font-family:Inter,sans-serif">${ten}</text>`;
      });
      s += `<defs><marker id="mui1b" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff4d4d"/></marker></defs>` +
        '';
      hinh.innerHTML = khungSvg('0 0 360 240', s, `Lúc ${gio(g)} giờ Việt Nam, Trái Đất nhìn từ trên cực Bắc với các thành phố Hà Nội, Tokyo, Sydney, London, New York`);
      ra(mp, { g: gio(g) });
      bang.innerHTML = TP.map(([ten, L, m]) => { const T = U + L / 15, [tt, icon] = luc(((T % 24) + 24) % 24); return `<div><span>${ten}</span><b>${gio(U + m)}</b><small>${ic(icon)} ${tt}</small></div>`; }).join('');
      dat(Math.abs(g - 19) < 1e-9);
    };
    let chay = 0, t0 = 0, g0 = 0;
    const dung = () => { chay = 0; nut.innerHTML = ic('play') + ' Chạy một ngày'; };
    const buoc = (t) => {
      if (!chay) return; if (!t0) t0 = t;
      const g = g0 + (t - t0) / 1000 * 3; o.value = (Math.round((g % 24) * 4) / 4).toFixed(2); ve();
      if (g - g0 >= 24) { o.value = g0; ve(); dung(); } else requestAnimationFrame(buoc);
    };
    nut.addEventListener('click', () => { if (chay) return dung(); chay = 1; t0 = 0; g0 = +o.value; nut.innerHTML = ic('pause') + ' Dừng'; requestAnimationFrame(buoc); });
    o.addEventListener('pointerdown', () => chay && dung());
    dang(mp, 'bai-1', ve);
  }

  // ---------- Bài 5. Mô phỏng: lò nhiệt hạch bỏ túi ----------
  /* Năng lượng E = m × 0,0071 × c². 1 kWh = 3,6 MJ. Than đá khoảng 24 MJ/kg. Hộ gia đình giả định 200 kWh mỗi tháng. */
  {
    const mp = $('#mp-5b'), dat = thuThach(mp, '5b'), hinh = $('.ve-lo', mp);
    const ve = () => {
      const m = gia(mp, 'm'), E = m / 1000 * 0.0071 * 299792458 ** 2, kwh = E / 3.6e6, than = E / 24e6 / 1000, nam = kwh / 2400;
      ra(mp, { m: vn(m, 1) + ' gam' });
      so(mp, { hut: vn(m * 7.1, 1) + ' mg', kwh: vn(kwh / 1000, 0) + ' nghìn kWh', than: vn(than, 1) + ' tấn', nam: vn(nam, 0) + ' năm' });
      // Lọ hydro bên trái, xe than bên phải: mỗi xe 10 tấn
      const xe = Math.round(than / 10);
      let s = `<rect width="360" height="200" rx="12" fill="#f6eee3"/><g stroke="#1b1410" stroke-width="2"><rect x="30" y="70" width="44" height="80" rx="8" fill="#e3f0f7"/><rect x="38" y="58" width="28" height="14" rx="3" fill="#9fb0d8"/></g>` +
        `<circle cx="52" cy="${(146 - Math.min(64, 8 + m * 6)).toFixed(1)}" r="${(4 + Math.min(12, m * 1.2)).toFixed(1)}" fill="#ff6b5a" stroke="#1b1410" stroke-width="1.4"/>` +
        `<text x="52" y="172" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${vn(m, 1)} g hydro</text><text x="100" y="112" style="fill:#b3402e;font-size:22px;font-weight:800;font-family:Inter,sans-serif">=</text>`;
      const n = Math.min(xe, 12);
      for (let i = 0; i < n; i++) { const x = 126 + (i % 4) * 56, y = 20 + Math.floor(i / 4) * 44; s += `<g transform="translate(${x} ${y}) scale(1.55)" stroke="#1b1410" stroke-width="1.4"><rect x="0" y="6" width="22" height="14" fill="#3a3a44"/><path d="M2 6q9 -8 18 0" fill="#1b1410"/><rect x="22" y="10" width="9" height="10" fill="#ffd38a"/><circle cx="6" cy="22" r="3.4" fill="#7a6a58"/><circle cx="26" cy="22" r="3.4" fill="#7a6a58"/></g>`; }
      s += `<text x="236" y="172" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${xe > 12 ? `${xe} xe than, hình vẽ 12` : `${xe} xe than 10 tấn`}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 200', s, `${vn(m, 1)} gam hydro ép thành heli cho năng lượng bằng đốt ${vn(than, 1)} tấn than`);
      dat(m <= 1.4 + 1e-9 && nam >= 100);
    };
    dang(mp, 'bai-5', ve);
  }

  // ---------- Bài 5. Mô phỏng: tia sáng rời Mặt Trời ----------
  /* Khoảng cách trung bình tới Mặt Trời (triệu km, NASA Planetary Fact Sheet). Thời gian = khoảng cách ÷ 299.792 km/s.
     Vị trí trên hình: x = 40 + 300 × √(d ÷ 4.515). Khi bấm Bắn, tia sáng chạy hết quãng trong 3 giây, đồng hồ đếm theo thời gian thật. */
  {
    const mp = $('#mp-5'), dat = thuThach(mp, 5), hinh = $('.ve-tia', mp), nut = $('.nut-chay', mp);
    const HT = { thuy: ['Sao Thủy', 57.9, '#b8a693'], kim: ['Sao Kim', 108.2, '#e8c27a'], dat: ['Trái Đất', 149.6, '#3d8fd6'], hoa: ['Sao Hỏa', 228.0, '#d9643f'], moc: ['Sao Mộc', 778.5, '#d9b38c'], tho: ['Sao Thổ', 1432.0, '#e6cf8f'], thien: ['Sao Thiên Vương', 2867.0, '#9fd9e0'], hai: ['Sao Hải Vương', 4515.0, '#5b7fe0'] };
    const X = (d) => 40 + 300 * Math.sqrt(d / 4515);
    const thoiGian = (s) => s < 90 ? vn(s, 0) + ' giây' : s < 3600 ? `${Math.floor(s / 60)} phút ${Math.round(s % 60)} giây` : `${Math.floor(s / 3600)} giờ ${Math.round((s % 3600) / 60)} phút`;
    let tia = null;
    const ve = () => {
      const k = chon(mp, 'hanh'), [ten, d] = HT[k], tg = d * 1e6 / 299792, xd = X(d);
      let s = `<rect width="360" height="170" rx="12" fill="#16203d"/>` + SAO(360, 170, 26, 71) + MATTROI(6, 84, 30) + `<path d="M36 84H352" stroke="#4d5c86" stroke-width="1" stroke-dasharray="3 4"/>`;
      for (const [kk, [t, dd, mau]] of Object.entries(HT)) { const x = X(dd), chon_ = kk === k; s += `<circle cx="${x.toFixed(1)}" cy="84" r="${chon_ ? 7 : 4.5}" fill="${mau}" stroke="${chon_ ? '#fff' : '#1b1410'}" stroke-width="${chon_ ? 2 : 1}"/>`; }
      s += `<path d="M${xd.toFixed(1)} 76V52" stroke="#fff" stroke-width="1.2"/><text x="${Math.min(300, Math.max(70, xd)).toFixed(1)}" y="44" text-anchor="middle" ${vienChu} style="fill:#ffd23f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${ten}</text>`;
      if (tia != null) { const x = 36 + (xd - 36) * tia; s += `<circle cx="${x.toFixed(1)}" cy="84" r="5" fill="#fff6c8"/><path d="M${Math.max(36, x - 40).toFixed(1)} 84H${x.toFixed(1)}" stroke="#fff6c8" stroke-width="3" opacity=".6"/>`; }
      s += `<text x="180" y="132" text-anchor="middle" style="fill:#dfe6ff;font-size:14px;font-weight:800;font-family:Inter,sans-serif">${tia != null ? 'Đã đi: ' + thoiGian(tg * tia) : 'Bấm nút để bắn tia sáng'}</text><text x="180" y="158" text-anchor="middle" style="fill:#9fb0d8;font-size:13px;font-weight:600;font-family:Inter,sans-serif">Chấm là hành tinh, đã co khoảng cách</text>`;
      hinh.innerHTML = khungSvg('0 0 360 170', s, `Tia sáng từ Mặt Trời tới ${ten} mất ${thoiGian(tg)}`);
      so(mp, { xa: vn(d, 1) + ' triệu km', tg: thoiGian(tg), tat: `${ten} vẫn sáng thêm ${thoiGian(tg)}` });
      dat(k === 'tho');
    };
    nut.addEventListener('click', () => { let t0 = 0; tia = 0; const b = (t) => { if (!t0) t0 = t; tia = Math.min(1, (t - t0) / 3000); ve(); if (tia < 1) requestAnimationFrame(b); }; requestAnimationFrame(b); });
    for (const b of $$('.kp-chon button', mp)) b.addEventListener('click', () => { tia = null; });
    dang(mp, 'bai-5', ve);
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
  const daXong = () => doc('hlt-tv-xong', []);
  const veTienDo = () => {
    const x = daXong(), n = $$('.duong li[data-bai]'), tong = $$('.duong li').length;
    for (const li of n) li.classList.toggle('xong', x.includes(+li.dataset.bai));
    $('#tv-dem').textContent = `${x.length}/${tong} bài đã học · ${n.length} bài đã viết`;
    const sau = n.find(li => !x.includes(+li.dataset.bai)) || n[0];
    $('#tv-tiep').href = '#bai-' + sau.dataset.bai; $('#tv-tiep b').textContent = `Bài ${sau.dataset.bai}. ${$('.nd-chu b', sau).textContent}`;
    $('#tv-tiep small').textContent = x.length === n.length ? 'Đã học hết, xem lại từ đầu' : x.length ? 'Học tiếp' : 'Bắt đầu từ đây';
    for (const b of $$('.xong-bai')) { const c = x.includes(+b.dataset.bai); b.innerHTML = c ? ic('check') + ' Đã học bài này' : ic('circle-check-big') + ' Xong bài này'; b.setAttribute('aria-pressed', c); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.xong-bai'); if (!b) return;
    const n = +b.dataset.bai, x = daXong(), co = x.includes(n);
    ghi('hlt-tv-xong', co ? x.filter(k => k !== n) : [...x, n]); veTienDo(); if (!co) mung(b);
  });
  const mo = () => {
    const ma = location.hash.slice(1), trang = $$('main > section.bai').find(s => s.id === ma) || $('#lo-trinh');
    for (const s of $$('main > section.bai')) s.classList.toggle('hien', s === trang);
    const nhom = /^bai-/.test(trang.id) ? 'lo-trinh' : trang.id;
    for (const a of $$('[data-trang]')) a.dataset.trang === nhom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = trang.dataset.ten ? trang.dataset.ten + ' · Thiên văn học' : 'Thiên văn học';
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

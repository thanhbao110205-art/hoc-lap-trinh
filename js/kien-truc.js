/* =========================================================
   kien-truc.js — Trang Kiến trúc và công trình: chuyển bài, câu hỏi, hình và mô phỏng.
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
    const p = $('.thu-thach', mp), daCo = doc('hlt-ktr-thach', []);
    const xong = (vui) => { p.classList.add('dat'); $('.kq', p).textContent = ' ' + p.dataset.dat; if (vui) mung(p); };
    if (daCo.includes(ma)) xong(false);
    return (dat) => { if (!dat || p.classList.contains('dat')) return; xong(true); const d = doc('hlt-ktr-thach', []); if (!d.includes(ma)) ghi('hlt-ktr-thach', [...d, ma]); };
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

  // ---------- Kiến trúc và công trình: phần riêng của trang ----------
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


  // ---------- Kiến trúc: hình dùng chung ----------
  const vienTrang = 'stroke="#e9f4fb" stroke-width="4" stroke-linejoin="round" paint-order="stroke"';
  const DA = '#e8c48c', DA_TOI = '#c99a5b', GO = '#b9824a';
  const muiTen = (id, mau) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${mau}"/></marker></defs>`;
  const ten = (x1, y1, x2, y2, id, mau, d = 2.6) => `<path d="M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}" stroke="${mau}" stroke-width="${d}" stroke-linecap="round" marker-end="url(#${id})"/>`;
  // Viên đá nêm thứ i (0 … n−1, từ trái sang phải) của vòm bán nguyệt tâm (cx, cy), bán kính trong r, ngoài R
  const vienDa = (cx, cy, r, R, i, n) => {
    const a0 = Math.PI - i * Math.PI / n, a1 = Math.PI - (i + 1) * Math.PI / n, P = (rr, a) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy - rr * Math.sin(a)).toFixed(1)}`;
    return `M${P(r, a0)}L${P(R, a0)}A${R} ${R} 0 0 1 ${P(R, a1)}L${P(r, a1)}A${r} ${r} 0 0 0 ${P(r, a0)}Z`;
  };
  // Cây cầu vòm đá nhỏ trong truyện tranh
  const CAU_DA = (x, y, w) => {
    const h = w * .42;
    let s = `<path d="M${x} ${y}V${y - h}H${x + w}V${y}H${x + w * .82}A${w * .32} ${h * .78} 0 0 0 ${x + w * .18} ${y}Z" fill="${DA}" stroke="#1b1410" stroke-width="1.8" stroke-linejoin="round"/>`;
    for (let i = 1; i < 7; i++) { const a = Math.PI - i * Math.PI / 7, cx = x + w / 2, cy = y; s += `<path d="M${(cx + w * .32 * Math.cos(a)).toFixed(1)} ${(cy - h * .78 * Math.sin(a)).toFixed(1)}l${(Math.cos(a) * 7).toFixed(1)} ${(-Math.sin(a) * 7).toFixed(1)}" stroke="#1b1410" stroke-width="1.2"/>`; }
    return s;
  };

  // ---------- Truyện tranh đầu bài ----------
  const TRANH_KTR = {
    1: ['Truyện tranh ba khung: anh Tôn đứng trước cây cầu đá hỏi không có thép sao đá không sập, cô Mi uốn cong tờ giấy đặt giữa hai chồng sách và nó đỡ được cục tẩy, khung cuối là vòm đá với các mũi tên ép vào nhau và chữ CHỈ CÓ NÉN',
      [{ chu: 'Thắc mắc', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150, '#9fc98a') + CAU_DA(-10, 150, W * .8) + tho(W * .66, 206, .62, { dang: 'nghi' }) + bong(4, 14, ['Không thép,', 'sao đá', 'không sập?'], [W * .62, 74]) },
       { chu: 'Thử xem', nen: '#fdf3df', ve: (W, H) => `<rect y="150" width="${W}" height="${H - 150}" fill="#c99a5b"/>` +
         // hai chồng sách
         [[W * .1, '#ff8f7a'], [W * .64, '#7ab8ff']].map(([x, m]) => `<g stroke="#1b1410" stroke-width="1.5"><rect x="${x}" y="128" width="${W * .26}" height="11" fill="${m}"/><rect x="${x + 2}" y="117" width="${W * .24}" height="11" fill="#ffd23f"/><rect x="${x}" y="139" width="${W * .26}" height="11" fill="#9fd9a8"/></g>`).join('') +
         // tờ giấy uốn cong và cục tẩy
         `<path d="M${W * .36} 128Q${W * .5} 78 ${W * .64} 128" fill="none" stroke="#1b1410" stroke-width="3.4"/><path d="M${W * .36} 128Q${W * .5} 78 ${W * .64} 128" fill="none" stroke="#fff" stroke-width="1.8"/>` +
         `<rect x="${W * .5 - 9}" y="91" width="18" height="11" rx="2" fill="#ff6b9a" stroke="#1b1410" stroke-width="1.4"/>` +
         coMi(W * .3, 206, .5, { mat: 'la' }) + bong(4, 14, ['Cong lên', 'là đỡ được!'], [W * .42, 64]) },
       { chu: 'Bí mật', nen: '#16203d', ve: (W, H) => {
         const cx = W / 2, cy = 150, r = 34, R = 50;
         let s = `<rect width="${W}" height="${H}" fill="#16203d"/><rect y="150" width="${W}" height="${H - 150}" fill="#2b3558"/>`;
         for (let i = 0; i < 7; i++) s += `<path d="${vienDa(cx, cy, r, R, i, 7)}" fill="${i === 3 ? '#ffd23f' : DA}" stroke="#1b1410" stroke-width="1.6"/>`;
         for (const a of [150, 115, 65, 30]) { const t = a * Math.PI / 180, x = cx + 58 * Math.cos(t), y = cy - 58 * Math.sin(t); s += ten(x + 14 * Math.cos(t), y - 14 * Math.sin(t), x, y, 'mui-ktr1', '#ff6b5a', 2.4); }
         return s + muiTen('mui-ktr1', '#ff6b5a') + ten(cx, 28, cx, 60, 'mui-ktr1', '#ff6b5a', 2.8) +
           `<text x="${cx}" y="178" text-anchor="middle" style="fill:#ffd23f;font-size:14px;font-weight:800;font-family:Inter,sans-serif">CHỈ CÓ NÉN</text><text x="${cx}" y="197" text-anchor="middle" style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">không chỗ nào kéo</text>`;
       } }]],
    2: ['Truyện tranh ba khung: anh Tôn đứng dưới tòa tháp cao trong gió bão hỏi nhà có đổ không, cô Mi thổi vào cây thước mỏng cong oặt và cái hộp rỗng đứng thẳng, khung cuối là quả lắc trong đỉnh tháp đu ngược chiều gió',
      [{ chu: 'Thắc mắc', nen: '#cfd8e3', ve: (W, H) => {
         let s = `<rect width="${W}" height="150" fill="#9fb3c8"/><rect y="150" width="${W}" height="${H - 150}" fill="#8fa88a"/>` +
           `<g stroke="#1b1410" stroke-width="1.8"><path d="M${W * .14} 150V34l9 -16l9 16V150Z" fill="#dfe8f2"/></g>`;
         for (let y = 44; y < 148; y += 12) s += `<path d="M${W * .14 + 4} ${y}h10" stroke="#7a94b3" stroke-width="2"/>`;
         for (const [y, d] of [[70, 0], [96, 8], [122, 0]]) s += `<path d="M${W * .34 + d} ${y}q14 -8 28 0t28 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
         return s + tho(W * .68, 206, .62, { mat: 'so', nhin: -1 }) + bong(W * .3, 24, ['Bão to thế,', 'nhà có đổ?'], [W * .56, 76]);
       } },
       { chu: 'Thử xem', nen: '#fdf3df', ve: (W, H) => `<rect y="150" width="${W}" height="${H - 150}" fill="#c99a5b"/><rect x="${W * .04}" y="126" width="${W * .92}" height="8" fill="#8a6a4a" stroke="#1b1410" stroke-width="1.5"/>` +
         `<path d="M${W * .14} 126V88q2 -14 14 -20" fill="none" stroke="#ff8f7a" stroke-width="3.4" stroke-linecap="round"/><path d="M${W * .14 - 3} 126V88q2 -14 14 -20" fill="none" stroke="#1b1410" stroke-width="1" opacity=".5"/>` +
         `<rect x="${W * .62}" y="70" width="14" height="56" fill="#7ab8ff" stroke="#1b1410" stroke-width="1.6"/><rect x="${W * .62 + 4}" y="74" width="6" height="48" fill="#fdf3df" stroke="#1b1410" stroke-width="1"/>` +
         `<path d="M${W * .02} 82h14M${W * .02} 92h10M${W * .46} 82h12M${W * .46} 92h8" stroke="#5e8fc9" stroke-width="2" stroke-linecap="round"/>` +
         coMi(W * .5, 206, .5, { mat: 'la' }) + bong(W * .2, 24, ['Hộp rỗng', 'cứng hơn!'], [W * .5, 70]) },
       { chu: 'Bí mật', nen: '#16203d', ve: (W, H) => {
         const x0 = W * .2, x1 = W * .8, lech = 10;
         let s = `<rect width="${W}" height="${H}" fill="#16203d"/><path d="M${x0} 140L${x0 + lech} 20H${x1 + lech}L${x1} 140" fill="#2b3558" stroke="#dfe6ff" stroke-width="2"/>`;
         s += `<path d="M${(x0 + x1) / 2 + lech} 26V64" stroke="#ffd23f" stroke-width="2"/><path d="M${(x0 + x1) / 2 + lech - 16} 26L${(x0 + x1) / 2 - 10} 64M${(x0 + x1) / 2 + lech + 16} 26L${(x0 + x1) / 2 - 10 + 20} 64" stroke="#ffd23f" stroke-width="1.6"/>`;
         s += `<circle cx="${(x0 + x1) / 2 - 2}" cy="82" r="20" fill="#ffd23f" stroke="#1b1410" stroke-width="2"/>`;
         for (let i = -2; i <= 2; i++) s += `<path d="M${(x0 + x1) / 2 - 20} ${82 + i * 7}h36" stroke="#c99a1b" stroke-width="1.2"/>`;
         s += muiTen('mui-ktr2', '#ff6b5a') + ten(2, 60, 20, 60, 'mui-ktr2', '#7ab8ff', 3) + ten(W / 2 + 14, 118, W / 2 - 14, 118, 'mui-ktr2', '#ff6b5a', 3);
         return s + `<text x="${W / 2}" y="160" text-anchor="middle" style="fill:#ffd23f;font-size:14px;font-weight:800;font-family:Inter,sans-serif">QUẢ LẮC</text><text x="${W / 2}" y="182" text-anchor="middle" style="fill:#dfe6ff;font-size:12px;font-weight:700;font-family:Inter,sans-serif">đu ngược chiều</text>`;
       } }]],
    3: ['Truyện tranh ba khung: anh Tôn chỉ một cây cầu có dây gọi là cầu treo, cô Mi cầm hai mô hình cầu khác nhau, khung cuối so dây võng với dây căng xiên',
      [{ chu: 'Đoán bừa', ve: (W, H) => TROI(W, 150) + `<rect y="150" width="${W}" height="${H - 150}" fill="#8fc6ea"/>` +
         `<g stroke="#1b1410" stroke-width="1.6"><path d="M${W * .5} 150V60" stroke-width="3"/><path d="M${W * .5} 64L4 130M${W * .5} 64L${W * .2} 130M${W * .5} 64L${W * .8} 130M${W * .5} 64L${W - 4} 130" stroke-width="1"/><path d="M0 130H${W}" stroke-width="3"/></g>` +
         tho(W * .3, 206, .58, { dang: 'chi' }) + bong(W * .3, 24, ['Có dây là', 'cầu treo!'], [W * .4, 74]) },
       { chu: 'Khác nhau', nen: '#fdf3df', ve: (W, H) => `<rect y="150" width="${W}" height="${H - 150}" fill="#c99a5b"/>` +
         `<g stroke="#1b1410" stroke-width="1.4" fill="none"><path d="M8 60V96M${W - 8} 60V96" stroke-width="2.4"/><path d="M0 62Q${W / 2} 92 ${W} 62" stroke="#d94f3d" stroke-width="2"/><path d="M0 96H${W}" stroke-width="2.4"/>${[.25, .38, .5, .62, .75].map(t => `<path d="M${W * t} ${(62 + 30 * 4 * t * (1 - t) * .25 * 4 / 1).toFixed(1)}V96" stroke-width=".9"/>`).join('')}</g>` +
         `<g stroke="#1b1410" stroke-width="1.4"><path d="M${W / 2} 104V140" stroke-width="2.4"/><path d="M${W / 2} 106L10 138M${W / 2} 106L${W * .3} 138M${W / 2} 106L${W * .7} 138M${W / 2} 106L${W - 10} 138" stroke="#2f6fb3" stroke-width="1.2"/><path d="M0 140H${W}" stroke-width="2.4"/></g>` +
         coMi(W * .72, 206, .44, { mat: 'la' }) + bong(4, 20, ['Hai kiểu', 'dây khác!'], [W * .5, 56]) },
       { chu: 'Bí mật', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` +
         `<path d="M6 40Q${W / 2} 92 ${W - 6} 40" fill="none" stroke="#ffd23f" stroke-width="3"/><text x="${W / 2}" y="30" text-anchor="middle" style="fill:#ffd23f;font-size:12.5px;font-weight:800;font-family:Inter,sans-serif">CẦU TREO</text>` +
         `<path d="M${W / 2} 112V176M${W / 2} 114L8 170M${W / 2} 114L${W - 8} 170M${W / 2} 114L${W * .28} 170M${W / 2} 114L${W * .72} 170" stroke="#7ab8ff" stroke-width="2"/><path d="M0 172H${W}" stroke="#dfe6ff" stroke-width="3"/>` +
         `<text x="${W / 2}" y="200" text-anchor="middle" style="fill:#7ab8ff;font-size:12.5px;font-weight:800;font-family:Inter,sans-serif">DÂY VĂNG</text>` }]],
    4: ['Truyện tranh ba khung: anh Tôn lo nhà gỗ không đinh sẽ đổ, cô Mi chỉ mối mộng, khung cuối so khung vuông bị méo và tam giác đứng vững',
      [{ chu: 'Lo quá', ve: (W, H) => TROI(W, 150) + DAT(W, H, 150) +
         `<g stroke="#1b1410" stroke-width="2"><path d="M14 150V76M${W - 14} 150V76" stroke="${GO}" stroke-width="7"/><path d="M4 80L${W / 2} 44L${W - 4} 80Z" fill="#b5483a"/></g>` +
         tho(W * .5, 206, .56, { mat: 'so' }) + bong(4, 24, ['Không đinh', 'có đổ không?'], [W * .5, 80]) },
       { chu: 'Mộng gỗ', nen: '#fdf3df', ve: (W, H) => `<rect y="150" width="${W}" height="${H - 150}" fill="#e8d6b8"/>` +
         `<g stroke="#1b1410" stroke-width="2" fill="${GO}"><rect x="6" y="72" width="22" height="78"/><path d="M28 96H40V88L52 84V116L40 112V104H28" fill="#d9a466"/><rect x="52" y="82" width="26" height="36"/></g>` +
         coMi(W * .8, 206, .42, { mat: 'la' }) + bong(4, 24, ['Cắm khít', 'rồi đóng nêm'], [46, 80]) },
       { chu: 'Tam giác', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` +
         `<path d="M8 150L22 74H56L42 150Z" fill="none" stroke="#ff8a7a" stroke-width="3"/><text x="30" y="176" text-anchor="middle" style="fill:#ff8a7a;font-size:12px;font-weight:800;font-family:Inter,sans-serif">MÉO</text>` +
         `<path d="M66 150V74H104V150ZM66 150L104 74" fill="none" stroke="#7ee0a8" stroke-width="3"/><text x="85" y="176" text-anchor="middle" style="fill:#7ee0a8;font-size:12px;font-weight:800;font-family:Inter,sans-serif">VỮNG</text>` + hu(W / 2, 40, 'Xô!', 16) }]],
    5: ['Truyện tranh ba khung: anh Tôn ở trong căn nhà ống tối om giữa ban ngày, cô Mi mở giếng trời, khung cuối nắng và gió ùa vào giữa nhà',
      [{ chu: 'Tối om', nen: '#3b3550', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#3b3550"/><rect y="170" width="${W}" height="${H - 170}" fill="#2a2538"/>` +
         `<circle cx="${W / 2}" cy="34" r="9" fill="#ffe38a"/><path d="M${W / 2} 20V25" stroke="#1b1410" stroke-width="2"/>` +
         tho(W * .5, 206, .56, { mat: 'so' }) + bong(4, 52, ['Giữa trưa', 'mà bật đèn!'], [W * .5, 60]) },
       { chu: 'Mở trời', nen: '#fdf3df', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#e8d6b8"/><rect x="${W * .3}" width="${W * .4}" height="${H}" fill="#fff3b8"/>` +
         `<path d="M${W * .3} 0L${W * .2} 170H${W * .8}L${W * .7} 0Z" fill="#ffe38a" opacity=".55"/><path d="M${W * .42} 170c0-30 10-40 0-60c14 12 18 34 6 60z" fill="${XANH}"/>` +
         coMi(W * .76, 206, .42, { mat: 'la' }) + bong(4, 24, ['Mở một', 'giếng trời!'], [W * .4, 60]) },
       { chu: 'Mát rượi', nen: '#d8efff', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#d8efff"/>` +
         `<path d="M${W * .36} 0H${W * .64}V170H${W * .36}Z" fill="#fff3b8"/><g stroke="#2f6fb3" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M6 150q20-6 34-2M${W - 6} 150q-20-6-34-2"/><path d="M${W / 2} 120V40M${W / 2 - 8} 50l8-12l8 12" stroke="#c63d2f"/></g>` +
         tho(W * .3, 206, .5, { tay: 'vay' }) + hu(W * .72, 34, 'Mát!', 15) }]],
    6: ['Truyện tranh ba khung: anh Tôn bị nắng chiều chiếu thẳng vào bàn, cô Mi lắp mái hiên và lam, khung cuối gió thổi xuyên phòng',
      [{ chu: 'Nắng chiều', nen: '#ffe7c2', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#ffe7c2"/><circle cx="${W - 10}" cy="40" r="16" fill="#ffb020"/>` +
         `<g stroke="#ffb020" stroke-width="3" opacity=".8">${[60, 90, 120].map(y => `<path d="M${W - 22} ${y - 14}L10 ${y + 40}"/>`).join('')}</g>` +
         tho(W * .4, 206, .56, { mat: 'so' }) + bong(4, 24, ['Nóng', 'quá trời!'], [W * .4, 70]) },
       { chu: 'Mái hiên', nen: '#fdf3df', ve: (W, H) => `<rect x="${W - 28}" width="28" height="${H}" fill="#e8d6b8"/><path d="M${W - 28} 60H${W - 84}" stroke="#8a5a2b" stroke-width="8"/>` +
         `<g fill="#8a5a2b">${[0, 1, 2, 3].map(i => `<rect x="${W - 80 + i * 14}" y="70" width="6" height="80"/>`).join('')}</g>` +
         coMi(W * .3, 206, .42, { mat: 'la' }) + bong(4, 24, ['Lắp hiên', 'với lam!'], [W * .3, 66]) },
       { chu: 'Gió xuyên', nen: '#d8efff', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#d8efff"/><rect x="0" y="60" width="8" height="70" fill="#8fc6ea"/><rect x="${W - 8}" y="60" width="8" height="70" fill="#8fc6ea"/>` +
         `<g stroke="#2f6fb3" stroke-width="3" fill="none" stroke-linecap="round"><path d="M10 80q40-10 90 4"/><path d="M10 104q44 8 92-4"/></g>` +
         tho(W * .5, 206, .5, { tay: 'vay' }) + hu(W * .5, 34, 'Mát!', 15) }]],
    7: ['Truyện tranh ba khung: anh Tôn vấp trên cầu thang bậc cao bậc thấp, cô Mi đưa công thức hai lần chiều cao cộng mặt bậc, khung cuối anh đi lên đều nhịp',
      [{ chu: 'Vấp!', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#f3e9da"/><path d="M0 200V176H26V150H40V128H80V104H${W}V200Z" fill="#c9a97a" stroke="#1b1410" stroke-width="2"/>` +
         tho(W * .45, 150, .46, { dang: 'chay' }) + hu(W * .3, 40, 'Ối!', 15) },
       { chu: 'Công thức', nen: '#fdf3df', ve: (W, H) => `<rect x="8" y="40" width="${W - 16}" height="52" rx="6" fill="#16203d"/><text x="${W / 2}" y="72" text-anchor="middle" style="fill:#ffd23f;font-size:15px;font-weight:800;font-family:Inter,sans-serif">2R + G ≈ 64</text>` +
         coMi(W * .7, 206, .44, { mat: 'la' }) + bong(4, 98, ['Vừa một', 'bước chân!'], [W * .62, 44]) },
       { chu: 'Đều nhịp', nen: '#e6f4ea', ve: (W, H) => { let s = `<rect width="${W}" height="${H}" fill="#e6f4ea"/>`; let d = 'M0 200'; for (let i = 0; i < 6; i++) d += `V${200 - 18 * (i + 1)}H${Math.min(W, (i + 1) * 20)}`; s += `<path d="${d}V200Z" fill="#c9a97a" stroke="#1b1410" stroke-width="2"/>`;
         return s + tho(W * .7, 128, .4, { tay: 'vay' }) + bong(4, 24, ['Êm chân', 'hẳn!'], [W * .58, 40]); } }]],
    8: ['Truyện tranh ba khung: anh Tôn rối với ba bản vẽ của cùng một căn nhà, cô Mi cắt ổ bánh mì để giải thích, khung cuối ba hình chiếu của ổ bánh mì',
      [{ chu: 'Rối quá', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#eef3fb"/><g fill="#fff" stroke="#2f6fb3" stroke-width="1.6"><rect x="6" y="30" width="40" height="28"/><rect x="60" y="28" width="42" height="28" transform="rotate(8 81 42)"/><rect x="30" y="62" width="40" height="26" transform="rotate(-6 50 75)"/></g>` +
         tho(W * .55, 206, .5, { mat: 'so' }) + bong(4, 96, ['Ba hình?'], [58, 32]) },
       { chu: 'Bánh mì', nen: '#fdf3df', ve: (W, H) => `<ellipse cx="${W / 2}" cy="52" rx="46" ry="18" fill="#e0a458" stroke="#1b1410" stroke-width="2"/><path d="M${W / 2} 28V76" stroke="#c63d2f" stroke-width="2.4" stroke-dasharray="5 4"/>` +
         coMi(W * .5, 206, .42, { mat: 'la' }) + bong(4, 84, ['Cắt ra', 'mà xem!'], [52, 56]) },
       { chu: 'Ba hướng', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` +
         `<ellipse cx="${W / 2}" cy="52" rx="40" ry="14" fill="none" stroke="#ffd23f" stroke-width="2.4"/><text x="${W / 2}" y="82" text-anchor="middle" style="fill:#ffd23f;font-size:11px;font-weight:800;font-family:Inter,sans-serif">TỪ TRÊN</text>` +
         `<path d="M${W / 2 - 40} 124Q${W / 2} 96 ${W / 2 + 40} 124Z" fill="none" stroke="#7ab8ff" stroke-width="2.4"/><text x="${W / 2}" y="142" text-anchor="middle" style="fill:#7ab8ff;font-size:11px;font-weight:800;font-family:Inter,sans-serif">TỪ TRƯỚC</text>` +
         `<path d="M${W / 2 - 40} 190Q${W / 2} 160 ${W / 2 + 40} 190Z" fill="#e0a458" stroke="#fff" stroke-width="2"/><text x="${W / 2}" y="204" text-anchor="middle" style="fill:#fff;font-size:11px;font-weight:800;font-family:Inter,sans-serif">CẮT ĐÔI</text>` }]],
    9: ['Truyện tranh ba khung: anh Tôn so đấu trường La Mã còn đứng với ban công mới bị bong lòi thép, cô Mi chỉ hạt vôi tự vá, khung cuối vết nứt liền lại',
      [{ chu: 'Lạ thật', ve: (W, H) => TROI(W, 160) + DAT(W, H, 160) +
         `<g fill="${DA}" stroke="#1b1410" stroke-width="1.6"><path d="M4 160V70Q56 52 108 70V160Z"/>${[0, 1, 2].map(i => `<path d="M${16 + i * 30} 160V${136}a10 10 0 0 1 20 0V160" fill="#a9d6f0"/><path d="M${16 + i * 30} 110V${96}a10 10 0 0 1 20 0V110" fill="#a9d6f0"/>`).join('')}</g>` +
         tho(W * .5, 206, .5, { dang: 'nghi' }) + bong(4, 24, ['2.000 năm', 'vẫn đứng?'], [60, 46]) },
       { chu: 'Hạt vôi', nen: '#fdf3df', ve: (W, H) => `<rect x="8" y="26" width="${W - 16}" height="60" fill="#cfc6b8" stroke="#1b1410" stroke-width="2"/>` +
         [[24, 42], [60, 56], [86, 38], [40, 74], [82, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#1b1410" stroke-width="1"/>`).join('') +
         coMi(W * .5, 206, .42, { mat: 'la' }) + bong(4, 92, ['Kho vôi', 'tự vá!'], [40, 48]) },
       { chu: 'Tự liền', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/><rect x="14" y="50" width="${W - 28}" height="100" fill="#cfc6b8"/>` +
         `<path d="M${W / 2 - 6} 50L${W / 2 + 6} 80L${W / 2 - 4} 110L${W / 2 + 4} 150" fill="none" stroke="#fff" stroke-width="4"/><path d="M${W / 2 - 6} 50L${W / 2 + 6} 80L${W / 2 - 4} 110L${W / 2 + 4} 150" fill="none" stroke="#7ee0a8" stroke-width="2" stroke-dasharray="4 3"/>` +
         `<text x="${W / 2}" y="184" text-anchor="middle" style="fill:#7ee0a8;font-size:12px;font-weight:800;font-family:Inter,sans-serif">2 TUẦN SAU</text>` }]],
    10: ['Truyện tranh ba khung: anh Tôn thấy khe hở giữa hai nhịp cầu tưởng cầu hỏng, cô Mi giải thích thép nở ra khi nóng, khung cuối so khe rộng lúc lạnh và hẹp lúc nóng',
      [{ chu: 'Hỏng à?', ve: (W, H) => TROI(W, 150) + `<rect y="150" width="${W}" height="${H - 150}" fill="#8fc6ea"/><path d="M0 120H${W / 2 - 4}M${W / 2 + 4} 120H${W}" stroke="#5e4835" stroke-width="8"/>` +
         tho(W * .3, 206, .5, { mat: 'so' }) + bong(4, 24, ['Cầu nứt', 'rồi kìa!'], [60, 50]) },
       { chu: 'Nở nhiệt', nen: '#fff1dc', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#fff1dc"/><circle cx="${W - 20}" cy="40" r="14" fill="#ffb020"/>` +
         coMi(W * .45, 206, .44, { mat: 'la' }) + bong(4, 70, ['Thép nóng', 'dài ra đó!'], [40, 50]) },
       { chu: 'Khe thở', nen: '#16203d', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#16203d"/>` +
         `<text x="${W / 2}" y="44" text-anchor="middle" style="fill:#7ab8ff;font-size:11px;font-weight:800;font-family:Inter,sans-serif">SÁNG LẠNH</text><path d="M6 64H${W / 2 - 10}M${W / 2 + 10} 64H${W - 6}" stroke="#dfe6ff" stroke-width="8"/>` +
         `<text x="${W / 2}" y="124" text-anchor="middle" style="fill:#ffb020;font-size:11px;font-weight:800;font-family:Inter,sans-serif">TRƯA NÓNG</text><path d="M6 144H${W / 2 - 2}M${W / 2 + 2} 144H${W - 6}" stroke="#ffb020" stroke-width="8"/>` }]],
    11: ['Truyện tranh ba khung: anh Tôn không tin có máy in ra nhà, cô Mi chỉ cánh tay máy đùn vữa từng lớp, khung cuối tòa tháp gỗ cao',
      [{ chu: 'Viễn tưởng?', ve: (W, H) => TROI(W, 160) + DAT(W, H, 160) +
         tho(W * .5, 206, .5, { dang: 'nghi' }) + bong(4, 24, ['Máy in', 'ra nhà á?'], [56, 56]) },
       { chu: 'Đùn vữa', nen: '#fdf3df', ve: (W, H) => { let s = `<rect y="160" width="${W}" height="${H - 160}" fill="#dcc7a1"/><path d="M8 30H${W - 8}M${W / 2} 30V96" stroke="#5e4835" stroke-width="5"/><path d="M${W / 2 - 6} 96H${W / 2 + 6}L${W / 2} 106Z" fill="#5e4835"/>`;
         for (let i = 0; i < 6; i++) s += `<rect x="12" y="${152 - i * 8}" width="${W - 24}" height="7" rx="3.5" fill="#b9b0a2" stroke="#1b1410" stroke-width="1"/>`;
         return s + coMi(W * .8, 206, .38, { mat: 'la' }); } },
       { chu: 'Tháp gỗ', nen: '#16203d', ve: (W, H) => { let s = `<rect width="${W}" height="${H}" fill="#16203d"/><rect x="${W / 2 - 24}" y="70" width="48" height="130" fill="#d9a466" stroke="#fff" stroke-width="1.5"/>`;
         for (let i = 0; i < 7; i++) s += `<path d="M${W / 2 - 24} ${86 + i * 16}H${W / 2 + 24}" stroke="#8a5a2b" stroke-width="1.4"/>`;
         return s + `<path d="M${W / 2 - 24} 70L${W / 2} 52L${W / 2 + 24} 70" fill="none" stroke="#d9a466" stroke-width="3"/>` + hu(W * .66, 30, '85 m', 13); } }]],
    12: ['Truyện tranh ba khung: anh Tôn đứng trong con hẻm ngập nước sau cơn mưa, cô Mi chỉ mái tôn và sân bê tông, khung cuối mái cỏ và bể chứa giữ nước',
      [{ chu: 'Ngập rồi', nen: '#9fb4c8', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#9fb4c8"/>` + `<g stroke="#e9f4fb" stroke-width="1.4">${[10, 30, 50, 70, 90, 104].map((x, i) => `<path d="M${x} ${10 + i * 7}l-4 12"/>`).join('')}</g>` +
         tho(W * .5, 206, .5, { mat: 'so' }) + `<rect y="176" width="${W}" height="${H - 176}" fill="#5f8fb8" opacity=".85"/>` + bong(4, 40, ['Ngập tới', 'bánh xe!'], [56, 52]) },
       { chu: 'Bê tông', nen: '#fdf3df', ve: (W, H) => `<rect y="120" width="${W}" height="${H - 120}" fill="#b9b0a2"/><path d="M6 120V70L40 54L74 70V120Z" fill="#c9c2b8" stroke="#1b1410" stroke-width="1.6"/>` +
         `<g stroke="#2f6fb3" stroke-width="2.4" fill="none">${[20, 44, 68].map(x => `<path d="M${x} 80V${110}"/>`).join('')}</g>` +
         coMi(W * .78, 206, .4, { mat: 'la' }) + bong(4, 130, ['Chảy hết', 'ra cống!'], [40, 46]) },
       { chu: 'Bọt biển', nen: '#e6f4ea', ve: (W, H) => `<rect width="${W}" height="${H}" fill="#e6f4ea"/><path d="M6 110V72L40 54L74 72V110Z" fill="#f1e4cc" stroke="#1b1410" stroke-width="1.6"/><path d="M2 74L40 52L78 74" fill="none" stroke="${XANH}" stroke-width="7"/>` +
         `<rect x="80" y="80" width="26" height="40" rx="4" fill="#8fc6ea" stroke="#1b1410" stroke-width="1.6"/><rect y="150" width="${W}" height="${H - 150}" fill="#7bb661"/>` + hu(W / 2, 178, 'Giữ nước!', 12) }]],
  };
  for (const [k, [nhan, khung]] of Object.entries(TRANH_KTR)) { const o = $(`#bai-${k} .tranh-ve`); if (o) o.innerHTML = khungSvg('0 0 360 220', truyen('ktr' + k, khung), nhan); }

  // ---------- Hình giảng giải ----------
  const HV_KTR = {
    'ktr1-dam-vom': () => {
      let s = muiTen('m-do', DO) + muiTen('m-xanh', XANH) + muiTen('m-muc', MUC);
      // Dầm đá trên hai cột, võng xuống
      s += ch(180, 24, 'Dầm đá thẳng: bị uốn', { c: 15, w: 800 });
      for (let x = 60; x <= 300; x += 40) s += ten(x, 32, x, 50, 'm-muc', MUC, 2);
      s += `<g stroke="#1b1410" stroke-width="2"><rect x="30" y="80" width="26" height="56" fill="${DA_TOI}"/><rect x="304" y="80" width="26" height="56" fill="${DA_TOI}"/>` +
        `<path d="M28 56Q180 76 332 56V80Q180 100 28 80Z" fill="${DA}"/></g>` +
        `<path d="M174 90l3 -6 3 5 3 -5" fill="none" stroke="${DO}" stroke-width="2.4" stroke-linejoin="round"/>` +
        ten(138, 75, 162, 76, 'm-xanh', XANH) + ten(222, 75, 198, 76, 'm-xanh', XANH) + ch(180, 81, 'nén', { c: 13, m: XANH, w: 800 }) +
        ten(160, 96, 136, 94, 'm-do', DO) + ten(200, 96, 224, 94, 'm-do', DO) + ch(180, 118, 'kéo, nứt ở đây', { c: 13, m: DO, w: 800 });
      // Vòm đá
      const cx = 180, cy = 290, r = 86, R = 106;
      s += ch(180, 158, 'Vòm đá: chỉ bị nén', { c: 15, w: 800 });
      for (let x = 100; x <= 260; x += 32) s += ten(x, 168, x, 184, 'm-muc', MUC, 2);
      for (let i = 0; i < 9; i++) s += `<path d="${vienDa(cx, cy, r, R, i, 9)}" fill="${i === 4 ? '#ffd23f' : DA}" stroke="#1b1410" stroke-width="1.8"/>`;
      for (const a of [158, 128, 90, 52, 22]) { const t = a * Math.PI / 180, m = (r + R) / 2, x = cx + m * Math.cos(t), y = cy - m * Math.sin(t), tx = Math.sin(t), ty = Math.cos(t), k = a > 90 ? 1 : -1; if (a === 90) continue; s += ten(x - k * tx * 16, y - k * ty * 16, x - k * tx * 4, y - k * ty * 4, 'm-xanh', XANH, 2.4); }
      s += `<rect x="40" y="290" width="48" height="24" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/><rect x="272" y="290" width="48" height="24" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/>` +
        ten(76, 304, 44, 304, 'm-do', DO, 3) + ten(284, 304, 316, 304, 'm-do', DO, 3) +
        ch(64, 336, 'xô ngang', { c: 13, m: DO, w: 800 }) + ch(296, 336, 'xô ngang', { c: 13, m: DO, w: 800 }) + `<path d="M180 218V200" stroke="${PHU}" stroke-width="1.5"/>` + ch(180, 234, 'đá khóa', { c: 13, m: PHU, w: 800 });
      return hvSvg(346, s, 'Trên: dầm đá thẳng đặt trên hai cột bị võng, mặt trên bị nén, mặt dưới bị kéo và nứt giữa nhịp. Dưới: vòm đá chín viên với đá khóa ở đỉnh, các viên đều bị ép vào nhau, hai chân vòm bị đẩy ra ngoài.');
    },
    'ktr1-day-treo': () => {
      // Sợi xích treo 5 quả nặng đều nhau: đa giác dây (parabol gần đúng). Bên phải: lật ngược thành vòm.
      const n = 6, L = 140, f = 74, X = (i) => i * L / n, Y = (i) => f * 4 * (i / n) * (1 - i / n);
      let s = muiTen('m2-do', DO) + muiTen('m2-xanh', XANH);
      s += ch(90, 24, 'Dây treo: chỉ kéo', { c: 14, w: 800, m: DO }) + ch(270, 24, 'Lật ngược: chỉ nén', { c: 14, w: 800, m: XANH });
      const x0 = 20, y0 = 50;
      s += `<rect x="${x0 - 8}" y="${y0 - 10}" width="16" height="10" fill="${PHU}"/><rect x="${x0 + L - 8}" y="${y0 - 10}" width="16" height="10" fill="${PHU}"/>`;
      s += `<path d="${Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${(x0 + X(i)).toFixed(1)} ${(y0 + Y(i)).toFixed(1)}`).join('')}" fill="none" stroke="${DO}" stroke-width="3" stroke-linejoin="round"/>`;
      for (let i = 1; i < n; i++) { const x = x0 + X(i), y = y0 + Y(i); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}v14" stroke="${MUC}" stroke-width="1.5"/><rect x="${(x - 6).toFixed(1)}" y="${(y + 14).toFixed(1)}" width="12" height="12" rx="2" fill="${PHU}"/>`; }
      s += ten(x0 + 30, y0 + 18, x0 + 8, y0 + 4, 'm2-do', DO, 2.2) + ten(x0 + L - 30, y0 + 18, x0 + L - 8, y0 + 4, 'm2-do', DO, 2.2);
      const x1 = 200, y1 = 160;
      s += `<path d="${Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${(x1 + X(i)).toFixed(1)} ${(y1 - Y(i)).toFixed(1)}`).join('')}" fill="none" stroke="${XANH}" stroke-width="7" stroke-linejoin="round"/>`;
      for (let i = 1; i < n; i++) { const x = x1 + X(i), y = y1 - Y(i); s += `<rect x="${(x - 6).toFixed(1)}" y="${(y - 30).toFixed(1)}" width="12" height="12" rx="2" fill="${PHU}"/><path d="M${x.toFixed(1)} ${(y - 18).toFixed(1)}v12" stroke="${MUC}" stroke-width="1.5"/>`; }
      s += `<rect x="${x1 - 10}" y="${y1}" width="20" height="12" fill="${DA_TOI}" stroke="#1b1410" stroke-width="1.6"/><rect x="${x1 + L - 10}" y="${y1}" width="20" height="12" fill="${DA_TOI}" stroke="#1b1410" stroke-width="1.6"/>`;
      s += `<path d="M180 40V190" stroke="#d8c8b4" stroke-width="1.5" stroke-dasharray="4 5"/>` + ch(90, 196, 'kéo hai đầu vào trong', { c: 13, m: PHU }) + ch(270, 196, 'đẩy hai chân ra ngoài', { c: 13, m: PHU });
      return hvSvg(210, s, 'Bên trái: sợi dây treo năm quả nặng, võng xuống thành hình gãy khúc và chỉ chịu kéo. Bên phải: cùng hình ấy lật ngược thành vòm, chỉ chịu nén.');
    },
    'ktr2-gio-cao': () => {
      // Mũi tên áp lực gió dài theo (z/H)^0,28, tức theo bình phương tốc độ gió lũy thừa 0,14
      let s = muiTen('m4-xanh', '#2f6fb3') + muiTen('m4-do', DO);
      const y0 = 268, yT = 40, xL = 176, xR = 222;
      s += `<rect y="${y0}" width="360" height="${300 - y0}" fill="#d8c8a8"/><rect x="${xL - 14}" y="${y0}" width="${xR - xL + 28}" height="18" fill="${DA_TOI}" stroke="#1b1410" stroke-width="1.6"/>`;
      s += `<rect x="${xL}" y="${yT}" width="${xR - xL}" height="${y0 - yT}" fill="#dfe8f2" stroke="#1b1410" stroke-width="2"/>`;
      for (let y = yT + 10; y < y0; y += 14) s += `<path d="M${xL + 6} ${y}h${xR - xL - 12}" stroke="#a9bcd2" stroke-width="2"/>`;
      for (let i = 0; i < 8; i++) { const y = y0 - 14 - i * 29, t = (y0 - y) / (y0 - yT), L = 26 + 104 * Math.pow(t, .28); s += ten(xL - 4 - L, y, xL - 6, y, 'm4-xanh', '#2f6fb3', 2.4); }
      s += ch(72, 30, 'gió mạnh', { c: 13, m: '#2f6fb3', w: 800 }) + ch(90, 288, 'gió yếu dưới thấp', { c: 13, m: '#2f6fb3', w: 800 });
      const yF = y0 - (y0 - yT) * .56;
      s += ten(xR + 6, yF, xR + 66, yF, 'm4-do', DO, 4) + ch(262, yF - 26, 'hợp lực', { c: 13, m: DO, w: 800 }) + ch(262, yF - 10, 'của gió', { c: 13, m: DO, w: 800 });
      s += `<path d="M${xR + 20} ${y0 + 12}A26 26 0 0 0 ${xR + 20} ${y0 - 30}" fill="none" stroke="${DO}" stroke-width="2.6" marker-end="url(#m4-do)"/>` + ch(300, y0 - 4, 'moment lật', { c: 13, m: DO, w: 800 }) + ch(300, y0 + 13, 'ở chân nhà', { c: 13, m: DO, w: 800 });
      return hvSvg(296, s, 'Tòa tháp với các mũi tên gió bên trái, mũi tên dài dần theo độ cao. Bên phải là hợp lực của gió ở khoảng giữa thân nhà và moment lật ở chân nhà.');
    },
    'ktr2-he': () => {
      // Ba tòa cùng cao, chuyển vị đỉnh minh họa 30, 16, 8 px; dạng võng u(t) = d·t²
      const y0 = 214, h = 150, w = 56, CAC = [[64, 30, 'Khung cột dầm', 'lắc nhiều', DO, 'khung'], [182, 16, 'Thêm lõi cứng', 'lắc vừa', '#b7791f', 'loi'], [300, 8, 'Lõi + tầng giằng', 'lắc ít', XANH, 'giang']];
      let s = muiTen('m5', '#2f6fb3') + `<rect y="${y0}" width="360" height="${236 - y0}" fill="#d8c8a8"/>`;
      for (const [cx, d, ten_, danh, mau, kieu] of CAC) {
        const X = (x, t) => (x + d * t * t).toFixed(1), Y = (t) => (y0 - h * t).toFixed(1), xl = cx - w / 2, xr = cx + w / 2;
        s += `<rect x="${xl}" y="${y0 - h}" width="${w}" height="${h}" fill="none" stroke="#b9a58c" stroke-width="1.4" stroke-dasharray="4 4"/>`;
        const trai = [], phai = []; for (let i = 0; i <= 10; i++) { const t = i / 10; trai.push(`${X(xl, t)} ${Y(t)}`); phai.unshift(`${X(xr, t)} ${Y(t)}`); }
        s += `<path d="M${trai.join('L')}L${phai.join('L')}Z" fill="#e6eef7" stroke="#1b1410" stroke-width="2"/>`;
        for (let i = 1; i < 10; i++) { const t = i / 10; s += `<path d="M${X(xl, t)} ${Y(t)}L${X(xr, t)} ${Y(t)}" stroke="#a9bcd2" stroke-width="1.4"/>`; }
        for (const f of [.33, .66]) { const c = []; for (let i = 0; i <= 10; i++) { const t = i / 10; c.push(`${X(xl + w * f, t)} ${Y(t)}`); } s += `<path d="M${c.join('L')}" fill="none" stroke="#a9bcd2" stroke-width="1.4"/>`; }
        if (kieu !== 'khung') { const c1 = [], c2 = []; for (let i = 0; i <= 10; i++) { const t = i / 10; c1.push(`${X(cx - 9, t)} ${Y(t)}`); c2.unshift(`${X(cx + 9, t)} ${Y(t)}`); } s += `<path d="M${c1.join('L')}L${c2.join('L')}Z" fill="#7d8ca3" stroke="#1b1410" stroke-width="1.4"/>`; }
        if (kieu === 'giang') for (const t of [.5, 1]) { const t0 = t - .08; s += `<path d="M${X(xl, t0)} ${Y(t0)}L${X(cx - 9, t)} ${Y(t)}M${X(xr, t0)} ${Y(t0)}L${X(cx + 9, t)} ${Y(t)}" stroke="#c63d2f" stroke-width="2.4"/>`; }
        s += ch(cx, y0 + 18, ten_, { c: 13, w: 800 }) + ch(cx, 40, danh, { c: 13, m: mau, w: 800 });
      }
      s += ten(6, 56, 30, 56, 'm5', '#2f6fb3', 2.4) + ten(6, 70, 30, 70, 'm5', '#2f6fb3', 2.4) + ch(20, 22, 'gió', { c: 13, m: '#2f6fb3', w: 800 });
      return hvSvg(240, s, 'Ba tòa nhà cùng chiều cao bị gió đẩy: khung cột dầm lắc nhiều nhất, có lõi cứng ở giữa lắc vừa, lõi nối với cột ngoài bằng tầng giằng lắc ít nhất.');
    },
    'ktr3-hai-cau': () => {
      let s = muiTen('m7', DO);
      // Cầu treo: tháp x 90, 270; mặt cầu y 110; cáp chủ võng giữa 2 tháp, neo bờ x 14, 346
      const yd = 112, yt = 36, tx = [92, 268];
      s += ch(180, 20, 'Cầu treo', { c: 15, w: 800 });
      s += `<rect x="0" y="${yd + 10}" width="360" height="14" fill="#8fc6ea"/><path d="M4 ${yd}H356" stroke="#1b1410" stroke-width="3.2"/>`;
      s += `<path d="M14 ${yd + 4}L${tx[0]} ${yt}Q180 ${yd + 34} ${tx[1]} ${yt}L346 ${yd + 4}" fill="none" stroke="${DO}" stroke-width="2.6"/>`;
      for (let x = 104; x < 258; x += 14) { const t = (x - tx[0]) / (tx[1] - tx[0]), yc = yt + 4 * t * (1 - t) * (yd + 34 - yt) / 2 * 1; s += `<path d="M${x} ${yc.toFixed(1)}V${yd}" stroke="#5e4835" stroke-width="1"/>`; }
      for (const x of tx) s += `<path d="M${x} ${yt - 4}V${yd + 24}" stroke="#1b1410" stroke-width="4"/>`;
      s += `<rect x="4" y="${yd}" width="20" height="16" fill="${DA_TOI}" stroke="#1b1410" stroke-width="1.6"/><rect x="336" y="${yd}" width="20" height="16" fill="${DA_TOI}" stroke="#1b1410" stroke-width="1.6"/>` + ch(40, yd + 40, 'khối neo', { c: 13, m: PHU, w: 800 }) + ch(320, yd + 40, 'khối neo', { c: 13, m: PHU, w: 800 });
      // Cầu dây văng
      const y2 = 252, yt2 = 166;
      s += ch(180, 160 - 4, 'Cầu dây văng', { c: 15, w: 800 });
      s += `<rect x="0" y="${y2 + 10}" width="360" height="14" fill="#8fc6ea"/><path d="M4 ${y2}H356" stroke="#1b1410" stroke-width="3.2"/>`;
      for (const x of tx) { for (const dx of [-76, -56, -36, -18, 18, 36, 56, 76]) s += `<path d="M${x} ${yt2 + 8}L${x + dx} ${y2}" stroke="#2f6fb3" stroke-width="1.4"/>`; s += `<path d="M${x} ${yt2}V${y2 + 24}" stroke="#1b1410" stroke-width="4"/>`; }
      s += ch(180, y2 + 40, 'không cần neo bờ', { c: 13, m: PHU, w: 800 });
      return hvSvg(300, s, 'Trên: cầu treo có cáp chủ màu đỏ võng giữa hai tháp, neo vào hai khối neo trên bờ, các dây đứng treo mặt cầu. Dưới: cầu dây văng có các dây xiên màu xanh nối thẳng từ tháp xuống mặt cầu, không cần khối neo.');
    },
    'ktr4-tam-giac': () => {
      let s = muiTen('m9', DO);
      s += `<path d="M20 190H340" stroke="${PHU}" stroke-width="2"/>`;
      // trái: hình bình hành méo
      s += `<path d="M40 190V70H140V190" fill="none" stroke="#c9bfb0" stroke-width="4" stroke-dasharray="6 5"/><path d="M40 190L70 72H170L140 190" fill="none" stroke="${GO}" stroke-width="7" stroke-linejoin="round"/>`;
      for (const [x, y] of [[40, 190], [140, 190], [70, 72], [170, 72]]) s += `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#1b1410" stroke-width="2"/>`;
      s += ten(18, 72, 52, 72, 'm9', DO, 3) + ch(95, 30, 'khung 4 cạnh: méo', { c: 14, m: DO, w: 800 });
      // phải: có thanh chéo
      s += `<path d="M210 190V72H310V190M210 190L310 72" fill="none" stroke="${GO}" stroke-width="7" stroke-linejoin="round"/>`;
      for (const [x, y] of [[210, 190], [310, 190], [210, 72], [310, 72]]) s += `<circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#1b1410" stroke-width="2"/>`;
      s += ten(178, 72, 204, 72, 'm9', DO, 3) + ch(262, 30, 'có thanh chéo: vững', { c: 14, m: XANH, w: 800 });
      s += ch(95, 214, 'xô nhẹ là nghiêng', { c: 13, m: PHU }) + ch(262, 214, 'thành hai tam giác', { c: 13, m: PHU });
      return hvSvg(228, s, 'Bên trái, khung bốn thanh nối khớp bị đẩy ngang nên méo thành hình bình hành. Bên phải, khung có thêm thanh chéo chia thành hai tam giác, đẩy ngang không méo.');
    },
    'ktr5-mat-cat': () => {
      let s = muiTen('m11', '#2f6fb3') + muiTen('m12', '#c63d2f');
      const y0 = 60, y1 = 200;
      s += `<rect x="0" y="0" width="360" height="${y0}" fill="#cde9f7"/><rect x="20" y="${y0}" width="320" height="${y1 - y0}" fill="#f1e4cc" stroke="#1b1410" stroke-width="3"/>`;
      s += `<rect x="158" y="${y0 - 3}" width="44" height="${y1 - y0}" fill="#fff3b8"/><path d="M20 ${y0}H158M202 ${y0}H340M20 130H158M202 130H340" stroke="#1b1410" stroke-width="3"/>`;
      s += `<path d="M150 0L158 ${y0}M210 0L202 ${y0}" stroke="#e0a400" stroke-width="2"/><path d="M180 196c0-24 8-32 0-50c12 10 16 30 4 50z" fill="${XANH}"/>`;
      s += `<rect x="20" y="146" width="6" height="40" fill="#8fc6ea"/><rect x="334" y="146" width="6" height="40" fill="#8fc6ea"/>`;
      s += ten(4, 178, 60, 178, 'm11', '#2f6fb3', 3) + ten(356, 178, 300, 178, 'm11', '#2f6fb3', 3) + ten(180, 120, 180, 24, 'm12', '#c63d2f', 3.4);
      s += ch(32, 222, 'gió mát vào', { c: 13, m: '#2f6fb3', w: 800, a: 'start' }) + ch(328, 222, 'gió mát vào', { c: 13, m: '#2f6fb3', w: 800, a: 'end' }) + ch(228, 24, 'khí nóng ra', { c: 13, m: '#c63d2f', w: 800, a: 'start' });
      s += ch(90, 100, 'phòng trước', { c: 13, m: PHU }) + ch(270, 100, 'phòng sau', { c: 13, m: PHU }) + ch(180, 246, 'giếng trời', { c: 14, w: 800 });
      return hvSvg(258, s, 'Mặt cắt nhà ống hai tầng có giếng trời ở giữa. Nắng chiếu thẳng xuống giếng trời, khí nóng bốc lên thoát ra trên mái, gió mát vào từ cửa trước và cửa sau ở tầng trệt.');
    },
    'ktr6-nang': () => {
      let s = '';
      const tuong = (x0, a, nhan, mau, lam) => {
        let t = `<rect x="${x0 + 120}" y="40" width="14" height="190" fill="#e8d6b8" stroke="#1b1410" stroke-width="2"/><rect x="${x0 + 121}" y="110" width="12" height="80" fill="#8fc6ea"/><path d="M${x0 + 120} 100H${x0 + 80}" stroke="#8a5a2b" stroke-width="8"/>`;
        if (lam) for (let i = 0; i < 4; i++) t += `<rect x="${x0 + 92}" y="${112 + i * 20}" width="18" height="6" fill="#8a5a2b" transform="rotate(-30 ${x0 + 101} ${115 + i * 20})"/>`;
        const r = a * Math.PI / 180, dx = Math.cos(r), dy = Math.sin(r), tg = Math.tan(r);
        for (const k of [0, 1, 2]) {
          const yw = 116 + k * 30, L = 170, xc = x0 + 120 - (yw - 100) / tg;
          let xe = x0 + 120, ye = yw;
          if (xc >= x0 + 80) { xe = xc; ye = 100; } else if (lam) { xe = x0 + 100; ye = yw - 20 * tg; }
          t += `<path d="M${(xe - dx * L).toFixed(1)} ${(ye - dy * L).toFixed(1)}L${xe.toFixed(1)} ${ye.toFixed(1)}" stroke="${mau}" stroke-width="2.4" stroke-dasharray="6 4"/>`;
        }
        return t + ch(x0 + 64, 250, nhan, { c: 13, w: 800, m: mau });
      };
      s += `<clipPath id="c6a"><rect width="180" height="260"/></clipPath><clipPath id="c6b"><rect x="180" width="180" height="260"/></clipPath>`;
      s += `<g clip-path="url(#c6a)">${tuong(20, 65, 'nắng trưa: hiên chặn', '#e0a400', false)}</g><g clip-path="url(#c6b)">${tuong(200, 15, 'nắng chiều: cần lam', '#d9481b', true)}</g>`;
      s += `<path d="M180 20V250" stroke="#d6cbbd" stroke-width="1.5"/>`;
      return hvSvg(262, s, 'Bên trái, nắng trưa chiếu dốc bị mái hiên chặn trước khi tới cửa sổ. Bên phải, nắng chiều chiếu gần ngang, đi dưới mái hiên, chỉ các tấm lam trước cửa mới chặn được.');
    },
    'ktr7-bac': () => {
      let s = '';
      const thang = (x0, R, G, nhan) => {
        let d = `M${x0} 210`, x = x0, y = 210; const k = 1.1;
        for (let i = 0; i < 4; i++) { y -= R * k; d += `V${y.toFixed(1)}`; x += G * k; d += `H${x.toFixed(1)}`; }
        return `<path d="${d}V210Z" fill="${DA}" stroke="#1b1410" stroke-width="2"/>` + ch(x0 + 2 * G * k, 236, nhan, { c: 13, w: 800 });
      };
      s += thang(14, 15, 33, 'R 15, G 33') + thang(190, 19, 26, 'R 19, G 26');
      s += ch(180, 28, 'cả hai: 2R + G ≈ 63 cm', { c: 15, w: 800, m: XANH });
      return hvSvg(248, s, 'Hai cầu thang cùng thỏa công thức: bên trái bậc cao 15 cm, mặt bậc 33 cm, thoải; bên phải bậc cao 19 cm, mặt bậc 26 cm, dốc hơn.');
    },
    'ktr8-ba-hinh': () => {
      let s = '';
      // mặt bằng
      s += ch(90, 22, 'mặt bằng', { c: 14, w: 800 });
      s += `<rect x="20" y="34" width="140" height="70" fill="none" stroke="#1b1410" stroke-width="4"/><path d="M90 34V72M20 72H60" stroke="#1b1410" stroke-width="3"/><path d="M64 104H84" stroke="${NEN}" stroke-width="6"/><path d="M64 104A20 20 0 0 1 84 84" fill="none" stroke="${PHU}" stroke-width="1.2"/>`;
      for (let i = 0; i < 6; i++) s += `<path d="M${112 + i * 7} 78V102" stroke="${PHU}" stroke-width="1"/>`;
      // mặt đứng
      s += ch(270, 22, 'mặt đứng', { c: 14, w: 800 });
      s += `<path d="M200 110V50H340V110Z" fill="#f1e4cc" stroke="#1b1410" stroke-width="2"/><path d="M196 50L270 28L344 50Z" fill="#b5483a" stroke="#1b1410" stroke-width="2"/>`;
      for (const x of [214, 254, 294]) s += `<rect x="${x}" y="60" width="22" height="16" fill="#8fc6ea" stroke="#1b1410" stroke-width="1.2"/>`;
      s += `<rect x="228" y="86" width="18" height="24" fill="#8a5a2b"/><rect x="282" y="88" width="30" height="16" fill="#8fc6ea" stroke="#1b1410" stroke-width="1.2"/>`;
      // mặt cắt
      s += ch(20, 156, 'mặt cắt', { c: 14, w: 800, a: 'start' });
      s += `<path d="M100 230V160M260 230V160" stroke="#1b1410" stroke-width="5"/><path d="M92 160L180 138L268 160" fill="none" stroke="#1b1410" stroke-width="4"/>`;
      s += `<rect x="100" y="192" width="160" height="6" fill="#9a8f84" stroke="#1b1410" stroke-width="1.5"/><rect x="90" y="230" width="180" height="8" fill="#9a8f84" stroke="#1b1410" stroke-width="1.5"/>`;
      let d = 'M200 230'; for (let i = 0; i < 6; i++) d += `V${230 - (i + 1) * 6.3}H${200 + (i + 1) * 8}`; s += `<path d="${d}" fill="none" stroke="${PHU}" stroke-width="1.6"/>`;
      s += ch(272, 198, 'sàn tầng 2', { c: 12, m: PHU, a: 'start' }) + ch(278, 238, 'nền', { c: 12, m: PHU, a: 'start' });
      return hvSvg(246, s, 'Ba hình chiếu của một căn nhà hai tầng: mặt bằng tầng trệt có tường, cửa và cầu thang; mặt đứng có mái, cửa sổ, cửa đi; mặt cắt thấy nền, sàn tầng hai, mái và cầu thang.');
    },
    'ktr9-cacbon': () => {
      let s = muiTen('m13', '#5e4835');
      s += `<rect x="40" y="30" width="280" height="180" fill="#cfc6b8" stroke="#1b1410" stroke-width="2"/>`;
      s += `<rect x="40" y="30" width="280" height="52" fill="#e9e2d6"/><path d="M40 82H320" stroke="#c63d2f" stroke-width="2" stroke-dasharray="6 4"/>`;
      for (const x of [90, 180, 270]) s += `<circle cx="${x}" cy="104" r="11" fill="#5e5a55" stroke="#1b1410" stroke-width="2"/>`;
      for (const x of [50, 84, 276, 310]) s += ten(x, 8, x, 40, 'm13', '#5e4835', 2);
      s += `<text x="180" y="22" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:800;font-family:Inter,sans-serif">CO₂ trong không khí</text>`;
      s += `<path d="M330 30V104" stroke="#1b1410" stroke-width="1.4"/><path d="M326 30H334M326 104H334" stroke="#1b1410" stroke-width="1.4"/>`;
      s += ch(324, 134, 'lớp bảo vệ', { c: 12, a: 'end' });
      s += ch(180, 64, 'phần đã bị ngấm', { c: 13, m: '#c63d2f', w: 800 }) + ch(180, 146, 'cốt thép', { c: 13, w: 800 }) + ch(180, 196, 'bê tông còn tốt', { c: 13, m: PHU });
      return hvSvg(226, s, 'Mặt cắt một tấm bê tông: khí CO₂ từ không khí ngấm từ mặt ngoài vào, tạo một lớp đã bị ngấm phía trên; bên dưới là các thanh cốt thép nằm trong lớp bê tông bảo vệ, khi mặt ngấm chạm thép thì thép bắt đầu gỉ.');
    },
    'ktr10-khe': () => {
      let s = '';
      s += `<rect y="150" width="360" height="40" fill="#8fc6ea"/>`;
      for (const x of [20, 180, 340]) s += `<rect x="${x - 12}" y="96" width="24" height="94" fill="#9a8f84" stroke="#1b1410" stroke-width="1.6"/>`;
      s += `<rect x="20" y="70" width="154" height="20" fill="#5e4835"/><rect x="186" y="70" width="154" height="20" fill="#5e4835"/>`;
      s += `<path d="M14 96L20 88L26 96Z" fill="#1b1410"/><circle cx="168" cy="93" r="4" fill="#fff" stroke="#1b1410" stroke-width="1.5"/><circle cx="176" cy="93" r="4" fill="#fff" stroke="#1b1410" stroke-width="1.5"/>`;
      s += `<path d="M174 60V56M186 60V56M174 58H186" stroke="${DO}" stroke-width="2"/>`;
      s += ch(180, 44, 'khe co giãn', { c: 13, m: DO, w: 800 }) + ch(40, 122, 'gối cố định', { c: 12, a: 'start' }) + ch(160, 142, 'gối trượt', { c: 12, a: 'end' });
      s += ch(180, 216, 'nóng thì dài ra về phía gối trượt', { c: 13, m: PHU });
      return hvSvg(228, s, 'Hai nhịp cầu nằm trên ba trụ. Nhịp bên trái có gối cố định ở đầu trái và gối trượt bằng con lăn ở đầu phải, giữa hai nhịp có khe co giãn nhỏ.');
    },
    'ktr11-in': () => {
      let s = '';
      s += ch(90, 24, 'tường in 3D', { c: 14, w: 800 }) + ch(270, 24, 'gỗ ghép lớp chéo', { c: 14, w: 800 });
      for (let i = 0; i < 9; i++) s += `<rect x="30" y="${190 - i * 14}" width="120" height="12" rx="6" fill="#b9b0a2" stroke="#1b1410" stroke-width="1.2"/>`;
      s += `<path d="M90 44V${190 - 9 * 14 - 2}" stroke="#5e4835" stroke-width="6"/><path d="M82 ${190 - 9 * 14 - 2}H98L90 ${190 - 9 * 14 + 8}Z" fill="#5e4835"/>`;
      s += `<path d="M156 66V190" stroke="${PHU}" stroke-width="1.2"/><path d="M152 176H160M152 190H160" stroke="${PHU}" stroke-width="1.2"/>` + ch(164, 178, 'mỗi lớp', { c: 12, m: PHU, a: 'start' }) + ch(164, 194, 'vài cm', { c: 12, m: PHU, a: 'start' });
      const lop = (y, doc) => { let t = `<path d="M210 ${y}L310 ${y}L340 ${y - 22}L240 ${y - 22}Z" fill="${doc ? '#d9a466' : '#e8c48c'}" stroke="#1b1410" stroke-width="1.4"/>`;
        for (let k = 1; k < 6; k++) t += doc ? `<path d="M${210 + k * 20} ${y}L${240 + k * 20} ${y - 22}" stroke="#8a5a2b" stroke-width="1"/>` : `<path d="M${210 + k * 6} ${y - k * 3.7}H${310 + k * 6}" stroke="#8a5a2b" stroke-width="1"/>`; return t; };
      s += lop(180, true) + lop(150, false) + lop(120, true);
      s += ch(275, 208, 'vân lớp giữa xoay 90°', { c: 12, m: PHU });
      return hvSvg(222, s, 'Bên trái, tường in 3D gồm nhiều lớp vữa dày vài centimét chồng lên nhau, đầu in ở trên đang đùn lớp mới. Bên phải, ba lớp ván gỗ chồng lên nhau, vân lớp giữa xoay vuông góc với hai lớp ngoài.');
    },
    'ktr12-bot-bien': () => {
      let s = muiTen('m14', '#2f6fb3');
      const nha = (x0, xanh) => {
        let t = `<path d="M${x0 + 10} 150V96L${x0 + 60} 70L${x0 + 110} 96V150Z" fill="#f1e4cc" stroke="#1b1410" stroke-width="1.6"/>`;
        t += xanh ? `<path d="M${x0 + 4} 98L${x0 + 60} 66L${x0 + 116} 98" fill="none" stroke="${XANH}" stroke-width="9"/><rect x="${x0 + 124}" y="110" width="34" height="40" rx="4" fill="#8fc6ea" stroke="#1b1410" stroke-width="1.6"/>`
          : `<path d="M${x0 + 4} 98L${x0 + 60} 66L${x0 + 116} 98" fill="none" stroke="#9a8f84" stroke-width="6"/>`;
        t += `<rect x="${x0}" y="150" width="170" height="14" fill="${xanh ? '#7bb661' : '#b9b0a2'}"/>`;
        return t;
      };
      s += nha(4, false) + nha(186, true);
      s += ten(120, 166, 120, 200, 'm14', '#2f6fb3', 7) + ten(300, 166, 300, 182, 'm14', '#2f6fb3', 2.4);
      for (const x of [214, 244, 274]) s += `<path d="M${x} 166V186" stroke="#2f6fb3" stroke-width="2" stroke-dasharray="3 3"/>`;
      s += ch(90, 30, 'bê tông: ~90% ra cống', { c: 13, m: DO, w: 800 }) + ch(272, 30, 'xanh: phần lớn giữ lại', { c: 13, m: XANH, w: 800 });
      s += ch(130, 214, 'cống', { c: 12, m: '#2f6fb3', a: 'start' }) + ch(230, 214, 'ngấm xuống đất', { c: 12, m: '#2f6fb3' });
      return hvSvg(226, s, 'Bên trái, nhà mái tôn trên sân bê tông: một mũi tên nước lớn chảy ra cống. Bên phải, nhà mái cỏ có bể chứa và sân cỏ: chỉ mũi tên nhỏ ra cống, phần còn lại ngấm xuống đất.');
    },
  };
  for (const o of $$('.hv[data-h^="ktr"]')) { const f = HV_KTR[o.dataset.h]; if (f && !o.firstChild) o.innerHTML = f(); }

  const itChuyenDong = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Bài 1. Mô phỏng: thiết kế vòm cầu ----------
  /* Vòm parabol hai khớp, tải rải đều q (kN/m) theo phương ngang trên nhịp L (m), độ vồng f (m).
     Lực đứng mỗi chân V = qL/2, lực xô ngang H = qL²/(8f). Dầm đơn giản cùng nhịp, cùng tải: moment giữa nhịp M = qL²/8. */
  {
    const mp = $('#mp-1'), dat = thuThach(mp, 1), hinh = $('.ve-vom', mp);
    const ve = () => {
      const L = gia(mp, 'l'), f = gia(mp, 'f'), q = gia(mp, 'q'), V = q * L / 2, Hx = q * L * L / (8 * f), M = q * L * L / 8;
      ra(mp, { l: vn(L, 0) + ' m', f: vn(f, 1) + ' m', q: vn(q, 0) + ' kN/m' });
      so(mp, { v: vn(V, 0) + ' kN', h: vn(Hx, 0) + ' kN', m: vn(M, 0) + ' kN·m' });
      const k = Math.min(260 / L, 110 / f), w = L * k, hh = f * k, x0 = 180 - w / 2, yb = 196;
      let s = muiTen('m3-do', '#ff6b5a') + muiTen('m3-muc', '#1b1410') + `<rect width="360" height="250" rx="12" fill="#e9f4fb"/><rect y="${yb}" width="360" height="54" fill="#8fc6ea"/>`;
      // mặt cầu trên đỉnh vòm, tải rải đều
      const yd = yb - hh - 10;
      const nT = Math.max(4, Math.round(w / 26));
      for (let i = 0; i <= nT; i++) { const x = x0 + i * w / nT, dai = 8 + q / 200 * 18; s += ten(x, yd - 6 - dai, x, yd - 4, 'm3-muc', '#1b1410', 1.8); }
      s += `<rect x="${(x0 - 6).toFixed(1)}" y="${(yd - 4).toFixed(1)}" width="${(w + 12).toFixed(1)}" height="6" fill="#8a6a4a"/>`;
      // cột đỡ mặt cầu
      for (let i = 1; i < nT; i++) { const x = x0 + i * w / nT, t = i / nT, y = yb - 4 * hh * t * (1 - t); s += `<path d="M${x.toFixed(1)} ${(yd + 2).toFixed(1)}V${y.toFixed(1)}" stroke="#8a6a4a" stroke-width="2"/>`; }
      // vòm parabol
      s += `<path d="M${x0.toFixed(1)} ${yb}Q180 ${(yb - 2 * hh).toFixed(1)} ${(x0 + w).toFixed(1)} ${yb}" fill="none" stroke="#1b1410" stroke-width="10" stroke-linecap="round"/>` +
        `<path d="M${x0.toFixed(1)} ${yb}Q180 ${(yb - 2 * hh).toFixed(1)} ${(x0 + w).toFixed(1)} ${yb}" fill="none" stroke="${DA}" stroke-width="6" stroke-linecap="round"/>`;
      // mố cầu và lực xô ngang
      s += `<path d="M${(x0 - 38).toFixed(1)} ${yb - 10}H${(x0 + 6).toFixed(1)}L${(x0 + 14).toFixed(1)} 250H${(x0 - 38).toFixed(1)}Z" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/>` +
        `<path d="M${(x0 + w + 38).toFixed(1)} ${yb - 10}H${(x0 + w - 6).toFixed(1)}L${(x0 + w - 14).toFixed(1)} 250H${(x0 + w + 38).toFixed(1)}Z" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/>`;
      const dH = Math.min(70, 14 + Hx / 6000 * 56, x0 - 12);
      s += ten(x0 - 4, yb + 14, x0 - 4 - dH, yb + 14, 'm3-do', '#ff6b5a', 4) + ten(x0 + w + 4, yb + 14, x0 + w + 4 + dH, yb + 14, 'm3-do', '#ff6b5a', 4);
      // kích thước
      const ynhip = 238;
      s += `<path d="M${x0.toFixed(1)} ${ynhip}H${(x0 + w).toFixed(1)}" stroke="#1b1410" stroke-width="1.3"/><path d="M${x0.toFixed(1)} ${ynhip - 5}v10M${(x0 + w).toFixed(1)} ${ynhip - 5}v10" stroke="#1b1410" stroke-width="1.3"/>`;
      const nhanL = `nhịp ${vn(L, 0)} m`, nhanF = `vồng ${vn(f, 1)} m`;
      s += `<rect x="148" y="${ynhip - 10}" width="64" height="18" rx="4" fill="#e9f4fb"/><text x="180" y="${ynhip + 4}" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${nhanL}</text>`;
      s += `<path d="M180 ${yb}V${(yb - hh).toFixed(1)}" stroke="#2f8a5b" stroke-width="1.6" stroke-dasharray="4 3"/><text x="186" y="${(hh < 40 ? yb + 22 : yb - hh / 2 + 5).toFixed(1)}" ${vienTrang} style="fill:#2f8a5b;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${nhanF}</text>`;
      s += `<text x="12" y="22" style="fill:#b3402e;font-size:13px;font-weight:800;font-family:Inter,sans-serif">Mũi tên đỏ: vòm đẩy mố ra</text>`;
      hinh.innerHTML = khungSvg('0 0 360 250', s, `Vòm cầu nhịp ${vn(L, 0)} mét, vồng ${vn(f, 1)} mét, tải ${vn(q, 0)} kN/m. Lực xô ngang ${vn(Hx, 0)} kN đẩy hai mố cầu ra ngoài.`);
      dat(L === 30 && q === 100 && Math.abs(f - 6) < 1e-9);
    };
    dang(mp, 'bai-1', ve);
  }

  // ---------- Bài 1. Mô phỏng: tự xây vòm trên giàn chống ----------
  /* Chín viên đá nêm xếp lần lượt từ hai chân lên, viên giữa (thứ 5) là đá khóa. Tháo giàn khi chưa có đá khóa: các viên rơi.
     Có đủ chín viên: vòm tự đứng, xe chở đá chạy trên lưng vòm. */
  {
    const mp = $('#mp-1b'), dat = thuThach(mp, '1b'), hinh = $('.ve-xay', mp), kq = $('.xay-kq', mp);
    const nDat = $('.nut-dat', mp), nThao = $('.nut-thao', mp), nLai = $('.nut-lai', mp);
    const THU_TU = [0, 8, 1, 7, 2, 6, 3, 5, 4], cx = 180, cy = 190, r = 74, R = 100;
    let da = 0, gian = true, roi = 0, xe = -1;
    const ve = () => {
      let s = `<rect width="360" height="236" rx="12" fill="#eef6ee"/><rect y="${cy}" width="360" height="46" fill="#9fc98a"/>` +
        `<rect x="40" y="${cy}" width="66" height="30" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/><rect x="254" y="${cy}" width="66" height="30" fill="${DA_TOI}" stroke="#1b1410" stroke-width="2"/>`;
      if (gian) {
        s += `<path d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}Z" fill="#f3dfc3" stroke="${GO}" stroke-width="3"/>`;
        for (const dx of [-50, -18, 18, 50]) { const yt = cy - Math.sqrt(r * r - dx * dx); s += `<path d="M${cx + dx} ${cy}V${yt.toFixed(1)}" stroke="${GO}" stroke-width="3"/>`; }
        s += `<path d="M${cx - 60} ${cy}L${cx} ${cy - 50}L${cx + 60} ${cy}" fill="none" stroke="${GO}" stroke-width="2.4"/>`;
      }
      const daDat = THU_TU.slice(0, da);
      for (let i = 0; i < 9; i++) {
        const co = daDat.includes(i), khoa = i === 4;
        if (!co) { if (gian && !roi && THU_TU[da] === i) s += `<path d="${vienDa(cx, cy, r, R, i, 9)}" fill="none" stroke="#1b1410" stroke-width="1.5" stroke-dasharray="4 3"/>`; continue; }
        const g = roi ? ` transform="translate(${((i - 4) * 14 * roi).toFixed(1)} ${(260 * roi * roi).toFixed(1)}) rotate(${((i - 4) * 30 * roi).toFixed(1)} ${cx} ${cy - 90})"` : '';
        s += `<path d="${vienDa(cx, cy, r, R, i, 9)}" fill="${khoa ? '#ffd23f' : DA}" stroke="#1b1410" stroke-width="1.8"${g}/>`;
      }
      if (xe >= 0) {
        const a = Math.PI * (1 - xe), x = cx + (R + 11) * Math.cos(a), y = cy - (R + 11) * Math.sin(a);
        s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(90 - a * 180 / Math.PI).toFixed(1)})"><rect x="-16" y="-14" width="32" height="12" rx="2" fill="#ff8f7a" stroke="#1b1410" stroke-width="1.6"/><rect x="-10" y="-22" width="14" height="9" fill="${DA}" stroke="#1b1410" stroke-width="1.4"/><circle cx="-9" cy="0" r="4" fill="#1b1410"/><circle cx="9" cy="0" r="4" fill="#1b1410"/></g>`;
      }
      const dong = !gian && !roi && da === 9 ? 'Vòm tự đứng!' : gian ? `Đã đặt ${da} trên 9 viên` : '';
      if (dong) s += `<text x="180" y="28" text-anchor="middle" style="fill:#1b1410;font-size:15px;font-weight:800;font-family:Inter,sans-serif">${dong}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 236', s, gian ? `Vòm đá đang dựng trên giàn chống bằng gỗ, đã đặt ${da} trên 9 viên` : da === 9 ? 'Vòm đá chín viên tự đứng sau khi tháo giàn, xe chở đá chạy qua' : 'Giàn chống đã tháo khi chưa có đá khóa, các viên đá rơi xuống');
      nDat.disabled = !gian || da === 9; nThao.disabled = !gian || da === 0;
    };
    const chay = (ms, f, xong) => {
      if (itChuyenDong) { f(1); xong(); return; }
      let t0 = 0; const b = (t) => { if (!t0) t0 = t; const p = Math.min(1, (t - t0) / ms); f(p); if (p < 1) requestAnimationFrame(b); else xong(); }; requestAnimationFrame(b);
    };
    nDat.addEventListener('click', () => {
      if (!gian || da === 9) return; da++;
      kq.textContent = da === 9 ? 'Đá khóa đã vào chỗ. Giờ thử tháo giàn chống.' : da === 8 ? 'Còn một viên nữa: viên đá khóa ở đỉnh.' : '';
      ve();
    });
    nThao.addEventListener('click', () => {
      if (!gian || !da) return; gian = false;
      if (da < 9) { kq.textContent = 'Chưa có đá khóa, các viên không tựa được vào nhau nên đổ sập. Bấm Làm lại.'; chay(1100, (p) => { roi = p; ve(); }, () => {}); }
      else { kq.textContent = 'Giàn đã tháo. Các viên ép vào nhau nên vòm tự đứng.'; ve(); chay(3000, (p) => { xe = p; ve(); }, () => { xe = -1; ve(); dat(true); }); }
    });
    nLai.addEventListener('click', () => { da = 0; gian = true; roi = 0; xe = -1; kq.textContent = ''; ve(); });
    (HINH['bai-1'] ||= []).push(ve);
  }

  // ---------- Bài 2. Mô phỏng: gió thổi lên tòa tháp ----------
  /* v(z) = v10·(z/10)^0,14 (z ≥ 10 m), q = 0,613·v² (N/m²), hệ số cản 1,3. Cộng 200 lát theo chiều cao: F = Σ 1,3·q·B·dz, M = Σ 1,3·q·B·z·dz. */
  {
    const mp = $('#mp-2'), dat = thuThach(mp, 2), hinh = $('.ve-gio', mp);
    const vz = (v10, z) => v10 * Math.pow(Math.max(z, 10) / 10, .14);
    const ve = () => {
      const v = gia(mp, 'v'), H = gia(mp, 'h'), B = gia(mp, 'b');
      let F = 0, M = 0; const n = 200, dz = H / n;
      for (let i = 0; i < n; i++) { const z = (i + .5) * dz, q = .613 * vz(v, z) ** 2, f = 1.3 * q * B * dz; F += f; M += f * z; }
      const vd = vz(v, H), qd = .613 * vd * vd;
      ra(mp, { v: vn(v, 0) + ' m/s', h: vn(H, 0) + ' m', b: vn(B, 0) + ' m' });
      so(mp, { vd: `${vn(vd, 1)} m/s (${vn(vd * 3.6, 0)} km/h)`, qd: vn(qd / 1000, 2) + ' kN/m²', f: vn(F / 1e6, 1) + ' MN', m: vn(M / 1e9, 2) + ' triệu kN·m' });
      const y0 = 238, px = 200 / 500, hh = H * px, ww = 20 + B / 80 * 46, xl = 214 - ww / 2;
      const qMax = .613 * vz(60, 500) ** 2;
      let s = muiTen('m6', '#2f6fb3') + `<rect width="360" height="260" rx="12" fill="#e9f4fb"/><rect y="${y0}" width="360" height="22" fill="#c9b48e"/>`;
      const yL = y0 - 461 * px;
      s += `<path d="M120 ${yL.toFixed(1)}H354" stroke="#8a9bb0" stroke-width="1.2" stroke-dasharray="5 4"/><text x="354" y="${(yL - 5).toFixed(1)}" text-anchor="end" style="fill:#5b6b80;font-size:14px;font-weight:700;font-family:Inter,sans-serif">Landmark 81 cao 461 m</text>`;
      s += `<rect x="${xl.toFixed(1)}" y="${(y0 - hh).toFixed(1)}" width="${ww.toFixed(1)}" height="${hh.toFixed(1)}" fill="#dfe8f2" stroke="#1b1410" stroke-width="2"/>`;
      for (let y = y0 - 8; y > y0 - hh + 4; y -= 10) s += `<path d="M${(xl + 4).toFixed(1)} ${y}h${(ww - 8).toFixed(1)}" stroke="#a9bcd2" stroke-width="1.6"/>`;
      const so_ = Math.max(3, Math.min(9, Math.round(hh / 22)));
      for (let i = 0; i < so_; i++) { const z = H * (i + .5) / so_, y = y0 - z * px, L = 8 + 150 * (.613 * vz(v, z) ** 2) / qMax; s += ten(xl - 4 - L, y, xl - 5, y, 'm6', '#2f6fb3', 2.4); }
      const nhan = `gió đỉnh ${vn(vd, 0)} m/s`;
      s += `<text x="12" y="22" style="fill:#2f6fb3;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text><text x="12" y="${y0 - 8}" style="fill:#2f6fb3;font-size:13px;font-weight:800;font-family:Inter,sans-serif">mặt đất</text>`;
      hinh.innerHTML = khungSvg('0 0 360 260', s, `Tòa tháp cao ${vn(H, 0)} mét, rộng ${vn(B, 0)} mét trong gió ${vn(v, 0)} m/s ở độ cao 10 mét; gió ở đỉnh ${vn(vd, 1)} m/s`);
      dat(H === 190);
    };
    dang(mp, 'bai-2', ve);
  }

  // ---------- Bài 2. Mô phỏng: quả lắc giảm chấn ----------
  /* Hai khối: nhà m1 = 1, k1 = 1, cản 2 %; quả lắc m2 = μ, nhịp f, cản 10 %. Lực F·e^{iΩt}, giải biên độ phức 2 × 2.
     "Lắc gấp" = |X1| so với chuyển vị khi lực đặt tĩnh (= 1). */
  {
    const mp = $('#mp-2b'), dat = thuThach(mp, '2b'), hinh = $('.ve-lac', mp);
    const cong = (a, b) => [a[0] + b[0], a[1] + b[1]], tru = (a, b) => [a[0] - b[0], a[1] - b[1]], nhan = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const chia = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
    const giai = (W, mu, f) => {
      const z1 = .02, z2 = .1, k2 = mu * f * f, c2 = 2 * z2 * mu * f;
      const a11 = [1 + k2 - W * W, W * (2 * z1 + c2)], a12 = [-k2, -W * c2], a22 = [k2 - mu * W * W, W * c2];
      const det = tru(nhan(a11, a22), nhan(a12, a12));
      const X1 = chia(a22, det), X2 = chia(nhan([-1, 0], a12), det);
      return [X1, X2];
    };
    const bien = (W, mu, f) => Math.hypot(...giai(W, mu, f)[0]);
    let pha = 0, tGan = 0, chay = false;
    const ve = () => {
      const W = gia(mp, 'w'), mu = gia(mp, 'm') / 100, f = gia(mp, 'f'), bat = chon(mp, 'lac') === 'bat';
      const muT = bat ? mu : 1e-9, [X1, X2] = giai(W, muT, bat ? f : 1), A = Math.hypot(...X1), A0 = bien(W, 1e-9, 1);
      ra(mp, { w: vn(W, 2), m: vn(mu * 100, 1) + ' %', f: vn(f, 2) + ' × nhịp nhà' });
      so(mp, { a: vn(A, 1) + ' lần', giam: bat ? `còn ${vn(A / A0 * 100, 0)} %` : 'chưa bật quả lắc' });
      // Tòa nhà lắc theo thời gian: phần thực của X·e^{iθ}
      const re = (X) => X[0] * Math.cos(pha) - X[1] * Math.sin(pha);
      const d = Math.max(-40, Math.min(40, re(X1) * 1.5)), dl = bat ? Math.max(-14, Math.min(14, (re(X2) - re(X1)) * 1.5)) : 0;
      const y0 = 278, h = 214, w = 44, cx = 76, X = (x, t) => (x + d * t * t).toFixed(1), Y = (t) => (y0 - h * t).toFixed(1);
      let s = `<rect width="360" height="300" rx="12" fill="#eef2f8"/><rect y="${y0}" width="170" height="22" fill="#c9b48e"/>`;
      const trai = [], phai = []; for (let i = 0; i <= 10; i++) { const t = i / 10; trai.push(`${X(cx - w / 2, t)} ${Y(t)}`); phai.unshift(`${X(cx + w / 2, t)} ${Y(t)}`); }
      s += `<path d="M${trai.join('L')}L${phai.join('L')}Z" fill="#dfe8f2" stroke="#1b1410" stroke-width="2"/>`;
      for (let i = 1; i < 10; i++) { const t = i / 10; s += `<path d="M${X(cx - w / 2 + 4, t)} ${Y(t)}L${X(cx + w / 2 - 4, t)} ${Y(t)}" stroke="#a9bcd2" stroke-width="1.6"/>`; }
      if (bat) { const px = +X(cx, 1), py = y0 - h + 8, bx = px + dl, by = py + 30; s += `<path d="M${px} ${py}L${bx.toFixed(1)} ${by}" stroke="#1b1410" stroke-width="1.6"/><circle cx="${bx.toFixed(1)}" cy="${by}" r="${(6 + mu * 120).toFixed(1)}" fill="#ffd23f" stroke="#1b1410" stroke-width="1.6"/>`; }
      const nhanL = `lắc ${vn(A, 1)} lần`;
      const mauL = A > 10 ? '#c63d2f' : '#2f8a5b';
      s += `<text x="${cx}" y="20" text-anchor="middle" style="fill:${mauL};font-size:13px;font-weight:800;font-family:Inter,sans-serif">${nhanL}</text>`;
      // Đồ thị độ lắc theo nhịp gió
      const gx = (w_) => 196 + (w_ - .6) / .8 * 150, gy = (a) => 250 - Math.min(a, 26) / 26 * 200;
      s += `<path d="M196 50V250H346" fill="none" stroke="#5e4835" stroke-width="1.4"/>`;
      for (const a of [5, 10, 20]) s += `<path d="M192 ${gy(a)}H346" stroke="#d6cbbd" stroke-width="1"/><text x="188" y="${gy(a) + 4}" text-anchor="end" style="fill:#5e4835;font-size:14px;font-weight:700;font-family:Inter,sans-serif">${a}</text>`;
      for (const w_ of [.6, 1, 1.4]) s += `<text x="${gx(w_)}" y="266" text-anchor="middle" style="fill:#5e4835;font-size:14px;font-weight:700;font-family:Inter,sans-serif">${vn(w_, 1)}</text>`;
      const duong = (m_, f_) => { const p = []; for (let i = 0; i <= 80; i++) { const w_ = .6 + i * .01; p.push(`${i ? 'L' : 'M'}${gx(w_).toFixed(1)} ${gy(bien(w_, m_, f_)).toFixed(1)}`); } return p.join(''); };
      s += `<path d="${duong(1e-9, 1)}" fill="none" stroke="#9a8f84" stroke-width="2.4"/>`;
      if (bat) s += `<path d="${duong(mu, f)}" fill="none" stroke="#e07b24" stroke-width="3"/>`;
      s += `<circle cx="${gx(W).toFixed(1)}" cy="${gy(A).toFixed(1)}" r="5.5" fill="${bat ? '#e07b24' : '#9a8f84'}" stroke="#1b1410" stroke-width="1.5"/>`;
      s += `<text x="271" y="288" text-anchor="middle" style="fill:#5e4835;font-size:14px;font-weight:700;font-family:Inter,sans-serif">nhịp gió ÷ nhịp nhà</text><text x="196" y="40" style="fill:#5e4835;font-size:14px;font-weight:700;font-family:Inter,sans-serif">nhà lắc gấp</text>`;
      hinh.innerHTML = khungSvg('0 0 360 300', s, `Tòa nhà lắc gấp ${vn(A, 1)} lần khi gió giật với nhịp ${vn(W, 2)} lần nhịp nhà, quả lắc ${bat ? 'đang bật' : 'đang tắt'}`);
      dat(bat && Math.abs(W - 1) < 1e-6 && A <= 5);
    };
    const it = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vong = (t) => {
      if (!chay) return;
      if (tGan) pha += (t - tGan) / 1000 * gia(mp, 'w') * 2 * Math.PI * .7;
      tGan = t; if (mp.offsetParent) ve(); requestAnimationFrame(vong);
    };
    if (!it && 'IntersectionObserver' in window) new IntersectionObserver((e) => { const thay = e.some(x => x.isIntersecting); if (thay && !chay) { chay = true; tGan = 0; requestAnimationFrame(vong); } else if (!thay) chay = false; }).observe(mp);
    dang(mp, 'bai-2', ve);
  }

  // ---------- Bài 3. Mô phỏng: góc của một sợi dây văng ----------
  /* Dây đỡ sức nặng V (kN) tại điểm neo trên mặt cầu, nghiêng góc θ so với mặt cầu: T = V / sin θ, H = V / tan θ. */
  {
    const mp = $('#mp-3'), dat = thuThach(mp, 3), hinh = $('.ve-vang', mp);
    const ve = () => {
      const g = gia(mp, 'g'), V = gia(mp, 'v'), r = g * Math.PI / 180, T = V / Math.sin(r), Hh = V / Math.tan(r);
      ra(mp, { g: vn(g, 0) + '°', v: vn(V, 0) + ' kN' });
      so(mp, { t: vn(T, 0) + ' kN', h: vn(Hh, 0) + ' kN', k: vn(T / V, 2) + ' lần' });
      // Tháp ở x = 300, mặt cầu y = 180. Dây từ đỉnh tháp xuống điểm neo có góc g: dx = htháp / tan g (giới hạn trong hình)
      const y0 = 170, xt = 300, ht = Math.min(130, Math.tan(r) * 270), xa = xt - ht / Math.tan(r), yt = y0 - ht;
      let s = muiTen('m8d', '#c63d2f') + muiTen('m8m', '#1b1410') + `<rect width="360" height="260" rx="12" fill="#eef6fb"/><rect y="${y0 + 8}" width="360" height="82" fill="#8fc6ea"/>`;
      s += `<path d="M0 ${y0}H360" stroke="#1b1410" stroke-width="5"/><path d="M${xt} ${(yt - 8).toFixed(1)}V${y0 + 18}" stroke="#1b1410" stroke-width="7"/>`;
      s += `<path d="M${xa.toFixed(1)} ${y0}L${xt} ${yt.toFixed(1)}" stroke="#2f6fb3" stroke-width="${(1.5 + T / 2500).toFixed(1)}"/>`;
      s += `<path d="M${(xa + 40).toFixed(1)} ${y0}A40 40 0 0 0 ${(xa + 40 * Math.cos(r)).toFixed(1)} ${(y0 - 40 * Math.sin(r)).toFixed(1)}" fill="none" stroke="#5e4835" stroke-width="1.6"/>`;
      const nhanG = vn(g, 0) + "°", ax = Math.min(258, xa + 46 * Math.cos(r / 2)), ay = y0 - 46 * Math.sin(r / 2) + 5;
      s += `<text x="${ax.toFixed(1)}" y="${ay.toFixed(1)}" ${vienTrang} style="fill:#5e4835;font-size:14px;font-weight:800;font-family:Inter,sans-serif">${nhanG}</text>`;
      const dV = 24 + V / 3000 * 44;
      s += ten(xa - 8, y0 - 10 - dV, xa - 8, y0 - 6, 'm8m', '#1b1410', 3) + `<text x="${Math.max(16, xa - 8).toFixed(1)}" y="${(y0 - 18 - dV).toFixed(1)}" text-anchor="middle" style="fill:#1b1410;font-size:13px;font-weight:800;font-family:Inter,sans-serif">tải</text>`;
      const dH = Math.min(150, 16 + Hh / 11000 * 150);
      s += ten(Math.min(xa + 4, 200), y0 + 28, Math.min(xa + 4, 200) + dH, y0 + 28, 'm8d', '#c63d2f', 3.4);
      const nhanT = `dây kéo ${vn(T, 0)} kN`, nhanH = `ép mặt cầu ${vn(Hh, 0)} kN`;
      s += `<text x="14" y="28" style="fill:#2f6fb3;font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhanT}</text><text x="${Math.min(xa + 4, 190).toFixed(1)}" y="${y0 + 56}" style="fill:#8a1f14;font-size:13px;font-weight:800;font-family:Inter,sans-serif">${nhanH}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 260', s, `Dây văng nghiêng ${vn(g, 0)} độ đỡ ${vn(V, 0)} kN, lực kéo trong dây ${vn(T, 0)} kN, lực ép dọc mặt cầu ${vn(Hh, 0)} kN`);
      dat(g === 30);
    };
    dang(mp, 'bai-3', ve);
  }

  // ---------- Bài 4. Mô phỏng: khung gỗ trước gió ----------
  /* Khung cao h = 3 m, chân cột tựa đá kê (coi như khớp), dầm cứng, hai mộng đầu cột như lò xo xoay độ cứng k (kN·m/rad).
     Độ cứng ngang của khung: K = 2k/h² (kN/m). Thêm giằng: chống góc ước lượng 600 kN/m, chéo cả ô 10.000 kN/m. Lệch = P/K. */
  {
    const mp = $('#mp-4'), dat = thuThach(mp, 4), hinh = $('.ve-khung', mp);
    const ve = () => {
      const P = gia(mp, 'p'), k = gia(mp, 'k'), g = chon(mp, 'g'), h = 3;
      const K = 2 * k / (h * h) + (g === 'goc' ? 600 : g === 'cheo' ? 10000 : 0), d = P / K * 100, gh = h * 100 / 300;
      ra(mp, { p: vn(P, 0) + ' kN', k: vn(k, 0) + ' kN·m' });
      so(mp, { d: d >= 100 ? vn(d / 100, 2) + ' m' : vn(d, d < 1 ? 2 : 1) + ' cm', gh: vn(gh, 0) + ' cm' });
      const dv = Math.min(70, d * 4), x0 = 110, x1 = 250, yb = 210, yt = 80, qua = d > gh;
      let s = muiTen('m10', '#2f6fb3') + `<rect width="360" height="250" rx="12" fill="#f6efe4"/><rect y="${yb}" width="360" height="40" fill="#dcc7a1"/>`;
      s += `<path d="M${x0} ${yb}V${yt}H${x1}V${yb}" fill="none" stroke="#c9bfb0" stroke-width="3" stroke-dasharray="6 5"/>`;
      const X0 = x0 + dv, X1 = x1 + dv, mau = qua ? '#c63d2f' : '#8a5a2b';
      s += `<path d="M${x0} ${yb}L${X0.toFixed(1)} ${yt}H${X1.toFixed(1)}L${x1} ${yb}" fill="none" stroke="${mau}" stroke-width="9" stroke-linejoin="round"/>`;
      if (g === 'goc') { const a = 36, t = (yb - yt); s += `<path d="M${(x0 + dv * (a / t)).toFixed(1)} ${yt + a}L${(X0 + a).toFixed(1)} ${yt}M${(x1 + dv * (a / t)).toFixed(1)} ${yt + a}L${(X1 - a).toFixed(1)} ${yt}" stroke="#8a5a2b" stroke-width="6"/>`; }
      if (g === 'cheo') s += `<path d="M${x0} ${yb}L${X1.toFixed(1)} ${yt}" stroke="#8a5a2b" stroke-width="6"/>`;
      for (const x of [x0, x1]) s += `<rect x="${x - 16}" y="${yb}" width="32" height="12" rx="3" fill="#9a8f84"/>`;
      s += ten(30, yt, X0 - 12, yt, 'm10', '#2f6fb3', 2 + P / 2.5) + `<text x="24" y="${yt - 14}" style="fill:#2f6fb3;font-size:14px;font-weight:800;font-family:Inter,sans-serif">gió</text>`;
      const nhan = qua ? 'lệch quá mức cho phép' : 'trong giới hạn';
      s += `<text x="180" y="40" text-anchor="middle" style="fill:${qua ? '#c63d2f' : '#2f8a5b'};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text><text x="180" y="240" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">độ lệch được vẽ phóng to</text>`;
      hinh.innerHTML = khungSvg('0 0 360 250', s, `Khung gỗ bị gió đẩy ${vn(P, 0)} kN lệch ${vn(d, 1)} cm, ${nhan}`);
      dat(P === 5 && g === 'goc' && d <= gh);
    };
    dang(mp, 'bai-4', ve);
  }

  // ---------- Bài 5. Mô phỏng: ánh sáng trong nhà ống ----------
  /* Nhà sâu L m. Mỗi đầu nhà có cửa, mép trên cao h: chiếu sáng vào 2,5h. Mỗi giếng trời rộng 2 m, đặt cách đều,
     chiếu sáng chính nó và 2,5h mỗi bên. Tỷ lệ đủ sáng = độ dài hợp các đoạn sáng / L. */
  {
    const mp = $('#mp-5'), dat = thuThach(mp, 5), hinh = $('.ve-ong', mp);
    const ve = () => {
      const L = gia(mp, 'l'), h = gia(mp, 'h'), n = +chon(mp, 'n'), r = 2.5 * h;
      const doan = [[0, r], [L - r, L]], gieng = [];
      for (let i = 1; i <= n; i++) { const c = L * i / (n + 1); gieng.push([c - 1, c + 1]); doan.push([c - 1 - r, c + 1 + r]); }
      const ds = doan.map(([a, b]) => [Math.max(0, a), Math.min(L, b)]).sort((p, q) => p[0] - q[0]);
      let sang = 0, cuoi = 0; for (const [a, b] of ds) { if (b > cuoi) { sang += b - Math.max(a, cuoi); cuoi = b; } }
      const pt = sang / L * 100;
      ra(mp, { l: vn(L, 0) + ' m', h: vn(h, 1) + ' m' });
      so(mp, { c: vn(pt, 0) + '%', t: vn(L - sang, 1) + ' m' });
      const X = (m) => 16 + m / L * 328, y0 = 70, y1 = 170;
      let s = `<rect width="360" height="230" rx="12" fill="#f6efe4"/><rect x="16" y="${y0}" width="328" height="${y1 - y0}" fill="#4a4560"/>`;
      for (const [a, b] of ds) s += `<rect x="${X(a).toFixed(1)}" y="${y0}" width="${(X(b) - X(a)).toFixed(1)}" height="${y1 - y0}" fill="#ffe9a8"/>`;
      for (const [a, b] of gieng) s += `<rect x="${X(a).toFixed(1)}" y="${y0}" width="${(X(b) - X(a)).toFixed(1)}" height="${y1 - y0}" fill="#9fd6f5" stroke="#1b1410" stroke-width="1.5"/><circle cx="${X((a + b) / 2).toFixed(1)}" cy="${(y0 + y1) / 2}" r="6" fill="#ffd23f" stroke="#1b1410" stroke-width="1.2"/>`;
      s += `<rect x="16" y="${y0}" width="328" height="${y1 - y0}" fill="none" stroke="#1b1410" stroke-width="3"/><path d="M16 ${y0 + 30}V${y1 - 30}M344 ${y0 + 30}V${y1 - 30}" stroke="#8fc6ea" stroke-width="6"/>`;
      s += `<text x="16" y="${y0 - 12}" style="fill:#5e4835;font-size:14px;font-weight:800;font-family:Inter,sans-serif">mặt đường</text><text x="344" y="${y0 - 12}" text-anchor="end" style="fill:#5e4835;font-size:14px;font-weight:800;font-family:Inter,sans-serif">sân sau</text>`;
      const nhanT = `sâu ${vn(L, 0)} m, sáng ${vn(pt, 0)}%`;
      s += `<text x="180" y="204" text-anchor="middle" style="fill:#1b1410;font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhanT}</text><text x="180" y="26" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">nhìn từ trên xuống, vàng là đủ sáng</text>`;
      hinh.innerHTML = khungSvg('0 0 360 230', s, `Nhà ống sâu ${vn(L, 0)} m, ${n} giếng trời, ${vn(pt, 0)} phần trăm chiều sâu đủ sáng`);
      dat(L === 30 && pt >= 80);
    };
    dang(mp, 'bai-5', ve);
  }

  // ---------- Bài 6. Mô phỏng: mái hiên che nắng ----------
  /* Cửa sổ cao h ngay dưới mái hiên chìa d, nắng độ cao a chiếu vuông góc với tường.
     Bóng mái hiên phủ xuống một đoạn d·tan(a) tính từ mép trên cửa. Phần che = min(1, d·tan a / h). Chìa cần = h / tan a. */
  {
    const mp = $('#mp-6'), dat = thuThach(mp, 6), hinh = $('.ve-hien', mp);
    const ve = () => {
      const a = gia(mp, 'a'), h = gia(mp, 'h'), d = gia(mp, 'd'), r = a * Math.PI / 180;
      const bong_ = a >= 90 ? h : d * Math.tan(r), che = Math.min(1, bong_ / h), can = a >= 90 ? 0 : h / Math.tan(r);
      ra(mp, { a: vn(a, 0) + '°', h: vn(h, 1) + ' m', d: vn(d, 1) + ' m' });
      so(mp, { c: vn(che * 100, 0) + '%', can: vn(can, 2) + ' m' });
      const S = 60, xt = 250, yt = 60, yb = yt + h * S, xh = xt - d * S;
      let s = `<rect width="360" height="250" rx="12" fill="#eef6fb"/><rect y="230" width="360" height="20" fill="#dcc7a1"/>`;
      s += `<rect x="${xt}" y="30" width="26" height="200" fill="#e8d6b8" stroke="#1b1410" stroke-width="2"/><rect x="${xt + 2}" y="${yt}" width="22" height="${(h * S).toFixed(1)}" fill="#8fc6ea"/>`;
      const yBong = yt + Math.min(h, bong_) * S;
      s += `<rect x="${xt + 2}" y="${yt}" width="22" height="${(yBong - yt).toFixed(1)}" fill="#35506b" opacity=".75"/>`;
      s += `<path d="M${xt} ${yt}H${xh.toFixed(1)}" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>`;
      const dx = Math.cos(r), dy = Math.sin(r), L = 400;
      s += `<path d="M${(xh - dx * L).toFixed(1)} ${(yt - dy * L).toFixed(1)}L${xt} ${yBong.toFixed(1)}" stroke="#e0a400" stroke-width="2.6" stroke-dasharray="7 5"/>`;
      s += `<circle cx="${Math.max(18, xh - dx * 160).toFixed(1)}" cy="${Math.max(18, yt - dy * 160).toFixed(1)}" r="13" fill="#ffd23f" stroke="#1b1410" stroke-width="1.5"/>`;
      const kin = che >= 1, mauN = kin ? '#2f8a5b' : '#c63d2f', nhan = kin ? 'cửa được che kín' : `nắng lọt vào ${vn((1 - che) * 100, 0)}% cửa`;
      s += `<text x="20" y="214" style="fill:${mauN};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text><text x="${(xh - 4).toFixed(1)}" y="${yt + 22}" text-anchor="end" style="fill:#8a5a2b;font-size:13px;font-weight:800;font-family:Inter,sans-serif">hiên ${vn(d, 1)} m</text>`;
      hinh.innerHTML = khungSvg('0 0 360 250', s, `Nắng cao ${vn(a, 0)} độ, mái hiên chìa ${vn(d, 1)} m che ${vn(che * 100, 0)} phần trăm cửa sổ cao ${vn(h, 1)} m`);
      dat(a === 60 && Math.abs(h - 1.5) < 1e-6 && che >= 1 && d <= 0.9 + 1e-6);
    };
    dang(mp, 'bai-6', ve);
  }

  // ---------- Bài 7. Mô phỏng: chia bậc cầu thang ----------
  /* Tầng cao 330 cm. n = round(330 / R mong muốn), r = 330 / n. Chiều dài thang = (n − 1) × G. Thoải mái: 63 ≤ 2r + G ≤ 65. */
  {
    const mp = $('#mp-7'), dat = thuThach(mp, 7), hinh = $('.ve-thang', mp);
    const ve = () => {
      const R = gia(mp, 'r'), G = gia(mp, 'g'), n = Math.round(330 / R), r = 330 / n, B = 2 * r + G, L = (n - 1) * G;
      const vua = B >= 63 && B <= 65, gon = L <= 500;
      ra(mp, { r: vn(R, 1) + ' cm', g: vn(G, 0) + ' cm' });
      so(mp, { n: `${n} bậc · ${vn(r, 1)} cm`, b: vn(B, 1) + ' cm', l: vn(L / 100, 2) + ' m' });
      const k = Math.min(300 / L, 190 / 330), x0 = 30, y0 = 220;
      let s = `<rect width="360" height="250" rx="12" fill="#f6efe4"/><path d="M0 ${y0}H360" stroke="#5e4835" stroke-width="2"/>`;
      let d = `M${x0} ${y0}`, x = x0, y = y0;
      for (let i = 0; i < n; i++) { y -= r * k; d += `V${y.toFixed(1)}`; if (i < n - 1) { x += G * k; d += `H${x.toFixed(1)}`; } }
      s += `<path d="${d}H${(x + 30).toFixed(1)}V${y0}Z" fill="${vua ? '#e8c48c' : '#f0b3a8'}" stroke="#1b1410" stroke-width="1.6"/>`;
      s += `<path d="M${x0 + 500 * k} ${y0 + 6}V${y0 - 8}" stroke="#c63d2f" stroke-width="3"/><text x="${Math.min(340, x0 + 500 * k)}" y="${y0 + 22}" text-anchor="end" style="fill:#c63d2f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">giới hạn 5 m</text>`;
      const mauB = vua ? '#2f8a5b' : '#c63d2f', nhanB = vua ? 'vừa bước chân' : B < 63 ? 'bước hơi ngắn' : 'bước quá dài';
      s += `<text x="20" y="30" style="fill:${mauB};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhanB}</text><text x="20" y="50" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">${gon ? 'vừa chỗ' : 'thang quá dài'}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 250', s, `Cầu thang ${n} bậc, mỗi bậc cao ${vn(r, 1)} cm, mặt bậc ${vn(G, 0)} cm, dài ${vn(L / 100, 2)} m`);
      dat(vua && gon);
    };
    dang(mp, 'bai-7', ve);
  }

  // ---------- Bài 8. Mô phỏng: tỷ lệ bản vẽ trên giấy A4 ----------
  /* Nhà dài 12 m, rộng 5 m, cao 7 m. Giấy A4 ngang 297 × 210 mm, khung vẽ 250 × 170 mm. Trên giấy = thật (mm) / n. */
  {
    const mp = $('#mp-8'), dat = thuThach(mp, 8), hinh = $('.ve-giay', mp);
    const ve = () => {
      const v = chon(mp, 'v'), n = +chon(mp, 't'), Lg = 12000 / n, rong = (v === 'bang' ? 5000 : 7000) / n;
      so(mp, { g: vn(Lg, 0) + ' mm', c: n >= 100 ? vn(n / 100, 0) + ' m' : vn(n, 0) + ' cm' });
      const k = 1.15, px = 10, py = 14, kx = px + 23.5 * k, ky = py + 20 * k, W = 250 * k, Hk = 170 * k;
      const vua = Lg <= 250 && rong <= 170;
      let s = `<rect width="360" height="292" rx="12" fill="#d9d2c6"/><rect x="${px}" y="${py}" width="${297 * k}" height="${210 * k}" fill="#fff" stroke="#9a8f84"/>`;
      s += `<rect x="${kx}" y="${ky}" width="${W}" height="${Hk}" fill="none" stroke="#2f6fb3" stroke-width="1.2" stroke-dasharray="5 4"/>`;
      s += `<clipPath id="c8"><rect x="${px}" y="${py}" width="${297 * k}" height="${210 * k}"/></clipPath><g clip-path="url(#c8)">`;
      const x0 = kx + Math.max(0, (W - Lg * k) / 2), y0 = ky + Math.max(0, (Hk - rong * k) / 2), Lp = Lg * k, Rp = rong * k, mau = vua ? '#1b1410' : '#c63d2f';
      if (v === 'bang') s += `<rect x="${x0}" y="${y0}" width="${Lp}" height="${Rp}" fill="none" stroke="${mau}" stroke-width="3"/><path d="M${x0 + Lp * .55} ${y0}V${y0 + Rp * .6}M${x0} ${y0 + Rp * .55}H${x0 + Lp * .25}" stroke="${mau}" stroke-width="2"/>`;
      if (v === 'dung') s += `<path d="M${x0} ${y0 + Rp}V${y0 + Rp * .3}H${x0 + Lp}V${y0 + Rp}Z" fill="#f1e4cc" stroke="${mau}" stroke-width="2"/><path d="M${x0 - 4} ${y0 + Rp * .3}L${x0 + Lp / 2} ${y0}L${x0 + Lp + 4} ${y0 + Rp * .3}Z" fill="#b5483a" stroke="${mau}" stroke-width="2"/>`;
      if (v === 'cat') s += `<path d="M${x0} ${y0 + Rp}V${y0 + Rp * .3}M${x0 + Lp} ${y0 + Rp}V${y0 + Rp * .3}M${x0 - 4} ${y0 + Rp * .3}L${x0 + Lp / 2} ${y0}L${x0 + Lp + 4} ${y0 + Rp * .3}M${x0} ${y0 + Rp * .65}H${x0 + Lp}M${x0 - 4} ${y0 + Rp}H${x0 + Lp + 4}" fill="none" stroke="${mau}" stroke-width="3"/>`;
      s += '</g>';
      const nhan = vua ? 'vừa khung vẽ' : 'tràn ra ngoài khung';
      s += `<text x="180" y="${py + 210 * k + 22}" text-anchor="middle" style="fill:${mau};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 292', s, `Căn nhà dài 12 m vẽ ở tỷ lệ 1:${n} dài ${vn(Lg, 0)} mm trên tờ A4, ${nhan}`);
      dat(n === 50);
    };
    dang(mp, 'bai-8', ve);
  }

  // ---------- Bài 9. Mô phỏng: lớp bê tông bảo vệ cốt thép ----------
  /* Độ sâu cacbonat hóa x = k·√t (mm, t năm). Thép bắt đầu gỉ khi x = c: t = (c/k)². */
  {
    const mp = $('#mp-9'), dat = thuThach(mp, 9), hinh = $('.ve-bt', mp);
    const ve = () => {
      const c = gia(mp, 'c'), k = gia(mp, 'k'), t = (c / k) ** 2, x50 = k * Math.sqrt(50);
      ra(mp, { c: vn(c, 0) + ' mm', k: vn(k, 0) });
      so(mp, { t: vn(t, 0) + ' năm', x: vn(x50, 1) + ' mm' });
      const S = 3, y0 = 40, yc = y0 + c * S, yx = y0 + Math.min(x50, 70) * S, an = x50 <= c;
      let s = `<rect width="360" height="300" rx="12" fill="#f6efe4"/><rect x="20" y="${y0}" width="320" height="240" fill="#cfc6b8" stroke="#1b1410" stroke-width="2"/>`;
      s += `<rect x="20" y="${y0}" width="320" height="${(yx - y0).toFixed(1)}" fill="#e9e2d6"/><path d="M20 ${yx.toFixed(1)}H340" stroke="#c63d2f" stroke-width="2.4" stroke-dasharray="6 4"/>`;
      for (const x of [80, 180, 280]) s += `<circle cx="${x}" cy="${(yc + 14).toFixed(1)}" r="14" fill="${an ? '#5e5a55' : '#b5541c'}" stroke="#1b1410" stroke-width="2"/>`;
      s += `<path d="M350 ${y0}V${yc.toFixed(1)}" stroke="#1b1410" stroke-width="1.5"/><path d="M345 ${y0}H355M345 ${yc.toFixed(1)}H355" stroke="#1b1410" stroke-width="1.5"/>`;
      const nhanX = `sau 50 năm: ${vn(x50, 1)} mm`, nhanA = an ? 'thép vẫn an toàn' : 'thép đã bắt đầu gỉ', mauA = an ? '#2f8a5b' : '#c63d2f';
      s += `<text x="30" y="${Math.max(y0 + 18, yx - 8).toFixed(1)}" style="fill:#c63d2f;font-size:14px;font-weight:800;font-family:Inter,sans-serif">${nhanX}</text><text x="180" y="26" text-anchor="middle" style="fill:${mauA};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhanA}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 300', s, `Lớp bảo vệ ${vn(c, 0)} mm, sau 50 năm khí ngấm sâu ${vn(x50, 1)} mm, ${nhanA}`);
      dat(k === 5 && an && c <= 36);
    };
    dang(mp, 'bai-9', ve);
  }

  // ---------- Bài 10. Mô phỏng: khe co giãn nhịp cầu ----------
  /* ΔL = α·L·(Tmax − Tmin). α thép 11,7e-6 /°C, bê tông 10,8e-6 /°C. Khe đo lúc lạnh nhất: khe còn = g − ΔL. */
  {
    const mp = $('#mp-10'), dat = thuThach(mp, 10), hinh = $('.ve-khe', mp);
    const ve = () => {
      const vl = chon(mp, 'vl'), L = gia(mp, 'l'), a = gia(mp, 'a'), b = gia(mp, 'b'), g = gia(mp, 'g');
      const al = vl === 'thep' ? 11.7e-6 : 10.8e-6, dL = al * L * 1000 * (b - a), con = g - dL, cham = con < 0;
      ra(mp, { l: vn(L, 0) + ' m', a: vn(a, 0) + ' °C', b: vn(b, 0) + ' °C', g: vn(g, 0) + ' mm' });
      so(mp, { d: vn(dL, 1) + ' mm', k: cham ? 'chạm nhau' : vn(con, 1) + ' mm' });
      const S = 2.2, xg = 200, y = 100;
      const xTrai = xg - g * S / 2 + Math.min(dL, g + 12) * S;
      let s = `<rect width="360" height="220" rx="12" fill="#f6efe4"/><rect y="${y + 60}" width="360" height="60" fill="#8fc6ea"/>`;
      s += `<rect x="${xg - g * S / 2 - 200}" y="${y}" width="200" height="26" fill="#c9bfb0"/><rect x="${(xTrai - 200).toFixed(1)}" y="${y}" width="200" height="26" fill="${cham ? '#c63d2f' : '#5e4835'}" opacity=".9"/>`;
      s += `<rect x="${xg + g * S / 2}" y="${y}" width="${360 - xg - g * S / 2}" height="26" fill="#5e4835"/>`;
      s += `<path d="M${xg + g * S / 2} ${y - 6}V${y + 32}" stroke="#1b1410" stroke-width="1.5"/>`;
      const nhan = cham ? 'hai nhịp đẩy vào nhau' : `còn hở ${vn(con, 1)} mm lúc nóng nhất`, mauN = cham ? '#c63d2f' : '#2f8a5b';
      s += `<text x="180" y="40" text-anchor="middle" style="fill:${mauN};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text><text x="180" y="64" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">xám: lúc lạnh, nâu: lúc nóng</text>`;
      hinh.innerHTML = khungSvg('0 0 360 220', s, `Nhịp ${vn(L, 0)} m dài thêm ${vn(dL, 1)} mm, khe ${vn(g, 0)} mm, ${nhan}`);
      dat(vl === 'thep' && L === 80 && a === 10 && b === 45 && g === 35);
    };
    dang(mp, 'bai-10', ve);
  }

  // ---------- Bài 11. Mô phỏng: thời gian in tường ----------
  /* Tường cao 300 cm. Số lớp n = 300 / h. Thời gian (giờ) = P·100 / v · n / 3600, P m, v cm/s, h cm. */
  {
    const mp = $('#mp-11'), dat = thuThach(mp, 11), hinh = $('.ve-in', mp);
    const ve = () => {
      const P = gia(mp, 'p'), v = gia(mp, 'v'), h = gia(mp, 'h'), n = Math.ceil(300 / h), t = P * 100 / v * n / 3600;
      ra(mp, { p: vn(P, 0) + ' m', v: vn(v, 0) + ' cm/giây', h: vn(h, 1) + ' cm' });
      so(mp, { n: vn(n, 0) + ' lớp', t: t >= 48 ? vn(t / 24, 1) + ' ngày' : vn(t, 1) + ' giờ' });
      const xong = t <= 24;
      let s = `<rect width="360" height="240" rx="12" fill="#f6efe4"/><rect y="200" width="360" height="40" fill="#dcc7a1"/>`;
      const so_ = Math.min(n, 60), dy = 150 / so_;
      for (let i = 0; i < so_; i++) s += `<rect x="60" y="${(200 - (i + 1) * dy).toFixed(1)}" width="240" height="${Math.max(1, dy - .6).toFixed(1)}" fill="${i % 2 ? '#b9b0a2' : '#c7bfb2'}"/>`;
      s += `<rect x="60" y="50" width="240" height="150" fill="none" stroke="#1b1410" stroke-width="1.6"/>`;
      const ve24 = Math.min(1, 24 / t), yv = 200 - 150 * ve24;
      s += `<path d="M52 ${yv.toFixed(1)}H308" stroke="${xong ? '#2f8a5b' : '#c63d2f'}" stroke-width="2.6" stroke-dasharray="6 4"/>`;
      const nhan = xong ? 'in xong trong một ngày' : 'sau 24 giờ mới in tới vạch này', mauN = xong ? '#2f8a5b' : '#c63d2f';
      s += `<text x="180" y="30" text-anchor="middle" style="fill:${mauN};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text><text x="180" y="226" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">tường cao 3 m, ${vn(n, 0)} lớp</text>`;
      hinh.innerHTML = khungSvg('0 0 360 240', s, `In ${vn(P, 0)} m tường, ${vn(n, 0)} lớp, mất ${vn(t, 1)} giờ`);
      dat(P === 60 && h <= 2 && xong);
    };
    dang(mp, 'bai-11', ve);
  }

  // ---------- Bài 12. Mô phỏng: nước mưa chảy tràn ở một khu nhà ----------
  /* Khu 1.000 m². Phần vườn f (C = 0,15), phần còn lại mái, sân (C = 0,9). Nước chảy tràn V = C·i·A (i mm/h → m), ra cống = max(0, V − bể). */
  {
    const mp = $('#mp-12'), dat = thuThach(mp, 12), hinh = $('.ve-mua', mp);
    const ve = () => {
      const i = gia(mp, 'i'), f = gia(mp, 'f') / 100, b = gia(mp, 'b'), A = 1000;
      const mua = i / 1000 * A, tran = (0.9 * (1 - f) + 0.15 * f) * mua, cong = Math.max(0, tran - b);
      ra(mp, { i: vn(i, 0) + ' mm/giờ', f: vn(f * 100, 0) + '%', b: vn(b, 0) + ' m³' });
      so(mp, { m: vn(mua, 0) + ' m³', c: vn(cong, 1) + ' m³' });
      const W = 300, x0 = 30, hs = 150 / 150, y0 = 200;
      const cot = (x, gt, mau, nhan) => `<rect x="${x}" y="${(y0 - gt * hs).toFixed(1)}" width="70" height="${(gt * hs).toFixed(1)}" fill="${mau}" rx="4"/><text x="${x + 35}" y="${y0 + 20}" text-anchor="middle" style="fill:#5e4835;font-size:13px;font-weight:700;font-family:Inter,sans-serif">${nhan}</text>`;
      let s = `<rect width="360" height="250" rx="12" fill="#f6efe4"/><path d="M20 ${y0}H340" stroke="#5e4835" stroke-width="2"/>`;
      s += cot(40, mua, '#9fc7e8', 'mưa xuống') + cot(145, tran, '#5f8fb8', 'chảy tràn') + cot(250, cong, cong <= 50 ? '#2f8a5b' : '#c63d2f', 'ra cống');
      s += `<path d="M24 ${y0 - 50 * hs}H340" stroke="#c63d2f" stroke-width="2" stroke-dasharray="6 4"/><text x="340" y="${y0 - 50 * hs - 8}" text-anchor="end" style="fill:#c63d2f;font-size:13px;font-weight:800;font-family:Inter,sans-serif">cống nhận 50 m³</text>`;
      const nhan = `${vn(cong, 1)} m³ ra cống`, mauN = cong <= 50 ? '#2f8a5b' : '#c63d2f';
      s += `<text x="180" y="30" text-anchor="middle" style="fill:${mauN};font-size:15px;font-weight:800;font-family:Inter,sans-serif">${nhan}</text>`;
      hinh.innerHTML = khungSvg('0 0 360 250', s, `Mưa ${vn(i, 0)} mm trong một giờ trên 1.000 m², ${vn(f * 100, 0)} phần trăm vườn, bể ${vn(b, 0)} m³, ${nhan}`);
      dat(i === 100 && f <= 0.4 + 1e-9 && cong <= 50);
    };
    dang(mp, 'bai-12', ve);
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
  const daXong = () => doc('hlt-ktr-xong', []);
  const veTienDo = () => {
    const x = daXong(), n = $$('.duong li[data-bai]'), tong = $$('.duong li').length;
    for (const li of n) li.classList.toggle('xong', x.includes(+li.dataset.bai));
    $('#ktr-dem').textContent = `${x.length}/${tong} bài đã học · ${n.length} bài đã viết`;
    const sau = n.find(li => !x.includes(+li.dataset.bai)) || n[0];
    $('#ktr-tiep').href = '#bai-' + sau.dataset.bai; $('#ktr-tiep b').textContent = `Bài ${sau.dataset.bai}. ${$('.nd-chu b', sau).textContent}`;
    $('#ktr-tiep small').textContent = x.length === n.length ? 'Đã học hết, xem lại từ đầu' : x.length ? 'Học tiếp' : 'Bắt đầu từ đây';
    for (const b of $$('.xong-bai')) { const c = x.includes(+b.dataset.bai); b.innerHTML = c ? ic('check') + ' Đã học bài này' : ic('circle-check-big') + ' Xong bài này'; b.setAttribute('aria-pressed', c); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.xong-bai'); if (!b) return;
    const n = +b.dataset.bai, x = daXong(), co = x.includes(n);
    ghi('hlt-ktr-xong', co ? x.filter(k => k !== n) : [...x, n]); veTienDo(); if (!co) mung(b);
  });
  const mo = () => {
    const ma = location.hash.slice(1), trang = $$('main > section.bai').find(s => s.id === ma) || $('#lo-trinh');
    for (const s of $$('main > section.bai')) s.classList.toggle('hien', s === trang);
    const nhom = /^bai-/.test(trang.id) ? 'lo-trinh' : trang.id;
    for (const a of $$('[data-trang]')) a.dataset.trang === nhom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = trang.dataset.ten ? trang.dataset.ten + ' · Kiến trúc và công trình' : 'Kiến trúc và công trình';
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

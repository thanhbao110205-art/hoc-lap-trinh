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

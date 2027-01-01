/* =========================================================
   kinh-te.js — Trang Kinh tế dễ hiểu: chuyển bài, câu hỏi, biểu đồ và các mô phỏng.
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
    const p = $('.thu-thach', mp), daCo = doc('hlt-kt-thach', []);
    const xong = (vui) => { p.classList.add('dat'); $('.kq', p).textContent = ' ' + p.dataset.dat; if (vui) mung(p); };
    if (daCo.includes(ma)) xong(false);
    return (dat) => { if (!dat || p.classList.contains('dat')) return; xong(true); const d = doc('hlt-kt-thach', []); if (!d.includes(ma)) ghi('hlt-kt-thach', [...d, ma]); };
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

  // ---------- Bài 9a. Đường chữ J ----------
  /* Năm 1 và 2: chi vốn xây, mỗi năm một nửa. Từ năm 3: thu ròng R.(1+g)^(n-3), trừ tiền xây thêm A mỗi năm.
     Tiền cộng dồn C(n) = tổng các năm từ 1 tới n. Hòa vốn: năm đầu tiên C(n) >= 0 sau khi đã âm. */
  {
    const mp = $('#mp-9a'), dat = thuThach(mp, '9a'), N = 15;
    const MAU = { cau: { v: 2000, a: 0, r: 150, g: 5 }, ai: { v: 3000, a: 600, r: 300, g: 25 } };
    const lay = () => Object.fromEntries(['v', 'a', 'r', 'g'].map(k => [k, +$(`[name=${k}]`, mp).value]));
    const congDon = ({ v, a, r, g }) => { const c = [0]; for (let n = 1; n <= N; n++) c.push(c[n - 1] + (n <= 2 ? -v / 2 : r * (1 + g / 100) ** (n - 3) - a)); return c; };
    const ve = () => {
      const p = lay(), c = congDon(p), thap = Math.min(...c), namDay = c.indexOf(thap);
      const hoa = c.findIndex((x, n) => n > namDay && x >= 0);
      $('[data-ra=v]', mp).textContent = ty(p.v); $('[data-ra=a]', mp).textContent = ty(p.a);
      $('[data-ra=r]', mp).textContent = ty(p.r); $('[data-ra=g]', mp).textContent = p.g + ' %';
      so(mp, { day: '−' + ty(-thap), nam: 'Năm ' + namDay, hoa: hoa > 0 ? 'Năm ' + hoa : 'Quá 15 năm' });
      dat(p.v === 3000 && p.a === 600 && p.r === 300 && hoa > 0 && hoa <= 8);
      const y0 = -tron(-thap), y1 = tron(Math.max(1000, Math.min(Math.max(...c), 2 * -thap)));
      const buoc = tron((y1 - y0) / 6);
      const f = (x) => { const i = Math.floor(x), t = x - i; return i >= N ? c[N] : c[i] + (c[i + 1] - c[i]) * t; };
      veBieuDo($('.bd', mp), { ten: 'Tiền cộng dồn theo năm', x: [0, N, 1, 'Năm'], y: [y0 - ((y0 % buoc) + buoc) % buoc, y1, buoc, 'Tỷ đồng'], tx: 1, ty: 0, trai: 58, dv: ' tỷ',
        dai: (X, Y) => `<path d="M${X(0)} ${Y(0)}H${X(N)}" stroke="var(--dl2)" stroke-width="2" stroke-dasharray="6 5"/>`,
        day: [{ ten: 'Tiền cộng dồn', mau: 1, f }],
        moc: hoa > 0 ? { x: hoa, y: c[hoa], mau: 3 } : null, bang: Array.from({ length: N + 1 }, (_, i) => i) });
    };
    $('.kp-chon', mp).addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      for (const x of $$('button', e.currentTarget)) x.setAttribute('aria-pressed', x === b);
      for (const [k, v] of Object.entries(MAU[b.dataset.gt])) $(`[name=${k}]`, mp).value = v;
      ve();
    });
    for (const i of $$('input[type=range]', mp)) i.addEventListener('input', () => { for (const x of $$('.kp-chon button', mp)) x.setAttribute('aria-pressed', false); ve(); });
    (HINH['bai-9'] ||= []).push(ve);
  }

  // ---------- Bài 9b. Lỗ trên giấy ----------
  /* Cho vay 100 triệu, đổi được 10 % cổ phần. Giá trị phải ghi = max(100 triệu, 10 % × giá tiệm).
     Lỗ ghi sổ = giá trị phải ghi − 100 triệu. Tiền trong két không đổi. */
  {
    const mp = $('#mp-9b'), hien = $('.canh', mp), dat = thuThach(mp, '9b');
    const ve = () => {
      const d = +$('[name=d]', mp).value, no = Math.max(100, d * 100), lo = no - 100;
      $('[data-ra=d]', mp).textContent = vn(d, d % 1 ? 1 : 0) + ' tỷ';
      so(mp, { ket: '100 triệu', no: tien(no), lo: lo ? '−' + tien(lo) : '0 đồng' });
      dat(Math.abs(lo - 900) < 1);
      const vui = Math.min(1, (d - 1) / 12), cot = 26 + Math.min(84, lo / 1900 * 84);
      hien.innerHTML = `<svg viewBox="0 0 340 236" role="img" aria-label="Tiệm bánh mì ${vn(d, 1)} tỷ, chủ tiệm cười, sổ ghi lỗ ${tien(lo)}, két tiền vẫn 100 triệu">
        <g stroke="#3a2b20" stroke-width="2.5" stroke-linejoin="round">
          <path d="M18 70h150l-10-30H28z" fill="#ffb3a6"/><path d="M18 70q19 16 38 0q19 16 37 0q19 16 38 0q18 16 37 0" fill="#ffb3a6"/>
          <rect x="26" y="78" width="134" height="96" rx="8" fill="#f8f1e7"/>
          <ellipse cx="93" cy="116" rx="34" ry="12" fill="#f0c36d"/><path d="M70 116q23 8 46 0" fill="none" stroke-width="2"/>
          <circle cx="44" cy="190" r="12" fill="#b8a693"/><circle cx="142" cy="190" r="12" fill="#b8a693"/>
          <ellipse cx="93" cy="146" rx="18" ry="16" fill="#ffd38a"/>
        </g>
        <text x="93" y="60" text-anchor="middle" font-family="Inter Tight,Inter,sans-serif" font-weight="700" font-size="17" fill="#3a2b20">Bánh mì</text>
        <g fill="#3a2b20"><circle cx="86" cy="143" r="2.4"/><circle cx="100" cy="143" r="2.4"/></g>
        <path d="M85 ${151 - vui * 2}q8 ${2 + vui * 7} 16 0" fill="none" stroke="#3a2b20" stroke-width="2.2" stroke-linecap="round"/>
        <text x="93" y="226" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="14" fill="currentColor">Giá tiệm: ${vn(d, d % 1 ? 1 : 0)} tỷ</text>
        <g stroke="#3a2b20" stroke-width="2.2"><rect x="196" y="20" width="126" height="156" rx="10" fill="#fbf6ee"/><path d="M196 46h126"/></g>
        <text x="259" y="39" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="13.5" fill="#3a2b20">Sổ kế toán</text>
        <rect x="212" y="56" width="94" height="${cot}" rx="5" fill="#ff8f7a" stroke="#b3402e" stroke-width="2"/>
        <text x="259" y="${56 + cot / 2 + 5}" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="13.5" fill="#3a2b20">${lo ? 'Lỗ ' + tien(lo) : 'Chưa lỗ'}</text>
        <g stroke="#3a2b20" stroke-width="2.2"><rect x="212" y="186" width="94" height="40" rx="8" fill="#b9e6c9"/></g>
        <text x="259" y="203" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="12.5" fill="#3a2b20">Két tiền</text>
        <text x="259" y="219" text-anchor="middle" font-family="Inter,sans-serif" font-size="12.5" fill="#3a2b20">100 triệu</text>
      </svg>`;
    };
    noiNut(mp, ve); (HINH['bai-9'] ||= []).push(ve);
  }

  // ---------- Bài 9c. Cái cân giá AI ----------
  /* Tổng lực = tổng các lực đang bật (âm kéo giá xuống, dương đẩy giá lên). Kim lệch 9 độ mỗi đơn vị, tối đa 70 độ. */
  {
    const mp = $('#mp-9c'), hien = $('.canh', mp), giai = $('.can-giai', mp);
    let cuoi = null;
    const ve = () => {
      const bat = $$('[data-luc][aria-pressed=true]', mp), tong = bat.reduce((s, b) => s + +b.dataset.luc, 0);
      const goc = Math.max(-70, Math.min(70, tong * 9)), r = Math.PI / 180;
      const loi = tong <= -4 ? 'Giá nhiều khả năng giảm rõ.' : tong < 0 ? 'Nghiêng nhẹ về rẻ đi.' : tong === 0 ? 'Giằng co: mức thông thường rẻ đi, mức mạnh nhất vẫn đắt.' : tong < 4 ? 'Nghiêng nhẹ về đắt lên.' : 'Giá nhiều khả năng tăng rõ.';
      const vach = Array.from({ length: 15 }, (_, i) => { const a = (-70 + i * 10) * r; return `<path d="M${170 + Math.sin(a) * 118} ${172 - Math.cos(a) * 118}L${170 + Math.sin(a) * 130} ${172 - Math.cos(a) * 130}" stroke="var(--chu-phu)" stroke-width="2"/>`; }).join('');
      hien.innerHTML = `<svg viewBox="0 0 340 214" role="img" aria-label="Kim chỉ ${loi}">
        <path d="M${170 - Math.sin(70 * r) * 140} ${172 - Math.cos(70 * r) * 140}A140 140 0 0 1 170 32" fill="none" stroke="var(--dl3)" stroke-width="16" stroke-linecap="round"/>
        <path d="M170 32A140 140 0 0 1 ${170 + Math.sin(70 * r) * 140} ${172 - Math.cos(70 * r) * 140}" fill="none" stroke="var(--dl2)" stroke-width="16" stroke-linecap="round"/>
        ${vach}
        <text x="34" y="200" font-family="Inter,sans-serif" font-weight="700" font-size="15" fill="currentColor">Rẻ đi</text>
        <text x="306" y="200" text-anchor="end" font-family="Inter,sans-serif" font-weight="700" font-size="15" fill="currentColor">Đắt lên</text>
        <g style="transform-origin:170px 172px;transform:rotate(${goc}deg);transition:transform .5s cubic-bezier(.3,1.5,.5,1)"><path d="M164 172L170 58L176 172z" fill="var(--chu)"/></g>
        <circle cx="170" cy="172" r="14" fill="#ffd38a" stroke="#3a2b20" stroke-width="2.5"/>
        <g fill="#3a2b20"><circle cx="165" cy="170" r="1.8"/><circle cx="175" cy="170" r="1.8"/></g>
        <path d="M164 176q6 ${tong > 0 ? -3 : tong < 0 ? 4 : 0} 12 0" fill="none" stroke="#3a2b20" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
      giai.innerHTML = `<b>${loi}</b>` + (cuoi ? `<br><span>${cuoi.textContent}: ${cuoi.dataset.giai}</span>` : '<br><span>Bấm vào một lực để tắt hoặc bật, và đọc nguồn của nó.</span>');
    };
    mp.addEventListener('click', (e) => {
      const b = e.target.closest('[data-luc]'); if (!b) return;
      b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); cuoi = b; ve();
    });
    (HINH['bai-9'] ||= []).push(ve);
  }

  const dang = (mp, ma, ve) => { noiNut(mp, ve); (HINH[ma] ||= []).push(ve); };
  const ra = (mp, ds) => { for (const [k, v] of Object.entries(ds)) $(`[data-ra=${k}]`, mp).textContent = v; };
  const gia = (mp, k) => +$(`[name=${k}]`, mp).value;
  const nice = (y) => { const m = 10 ** Math.floor(Math.log10(Math.max(1e-9, y))); for (const k of [1, 2, 2.5, 5, 10]) if (k * m >= y) return k * m; return 10 * m; };

  // ---------- Bài 1. Cung và cầu sầu riêng ----------
  /* Cầu: giá P = C − 0,07.Q (khách càng mua nhiều thì chỉ chịu trả giá thấp hơn).
     Cung: giá P = 0,1.Q − V (V: vườn mới cho trái, càng lớn thì cùng một giá bán ra càng nhiều).
     Gặp nhau: Q* = (C + V) / 0,17; P* = C − 0,07.Q*. Q tính bằng nghìn tấn, P bằng nghìn đồng/kg. Số minh họa. */
  {
    const mp = $('#mp-1'), dat = thuThach(mp, 1);
    const ve = () => {
      const C = gia(mp, 'c'), V = gia(mp, 'v'), Q = (C + V) / 0.17, P = Math.max(0, C - 0.07 * Q);
      ra(mp, { c: C < 130 ? 'Ít' : C < 170 ? 'Vừa' : 'Rất đông', v: V <= 30 ? 'Ít' : V <= 70 ? 'Vừa' : 'Rất nhiều' });
      so(mp, { p: vn(P, 0) + ' nghìn đ/kg', q: vn(Q, 0) + ' nghìn tấn', tien: vn(P * Q / 1000, 1) + ' nghìn tỷ đ' });
      dat(V >= 95 && Math.abs(P - 70) <= 3);
      veBieuDo($('.bd', mp), { ten: 'Đường cung và đường cầu', x: [0, 2000, 250, 'Lượng bán (nghìn tấn)'], y: [0, 200, 50, 'Giá (nghìn đ/kg)'], tx: 0, ty: 0, trai: 40,
        day: [{ ten: 'Cầu: người mua', mau: 1, f: (q) => C - 0.07 * q }, { ten: 'Cung: nhà vườn', mau: 2, f: (q) => 0.1 * q - V }],
        moc: { x: Q, y: P, mau: 3 }, bang: [0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000] });
    };
    dang(mp, 'bai-1', ve);
  }

  // ---------- Bài 2. Lạm phát và lãi kép ----------
  /* Tiền trong sổ sau n năm: A = P.(1+i)^n. Sức mua tính theo giá hôm nay: A / (1+l)^n.
     Tiền để dưới gối: sức mua P / (1+l)^n. i: lãi suất gửi, l: lạm phát. */
  {
    const mp = $('#mp-2'), dat = thuThach(mp, 2);
    const ve = () => {
      const P = gia(mp, 'p'), i = gia(mp, 'ls') / 100, l = gia(mp, 'l') / 100, n = gia(mp, 'n');
      ra(mp, { p: vn(P, 0) + ' triệu', ls: vn(i * 100, 1) + ' %', l: vn(l * 100, 1) + ' %', n: n + ' năm' });
      const so_ = P * (1 + i) ** n, thuc = so_ / (1 + l) ** n, goi = P / (1 + l) ** n;
      so(mp, { so: vn(so_, 1) + ' triệu', thuc: vn(thuc, 1) + ' triệu', goi: vn(goi, 1) + ' triệu' });
      dat(n === 10 && Math.abs(l - 0.035) < 1e-9 && thuc >= P - 0.05 && i <= 0.036);
      const y1 = nice(Math.max(P * (1 + i) ** n, P) * 1.05);
      veBieuDo($('.bd', mp), { ten: 'Tiền và sức mua theo năm', x: [0, n, n > 20 ? 5 : n > 10 ? 2 : 1, 'Năm'], y: [0, y1, nice(y1 / 5), 'Triệu đồng'], tx: 0, ty: 1, trai: 44, dv: ' triệu',
        day: [{ ten: 'Số trong sổ', mau: 1, f: (t) => P * (1 + i) ** t }, { ten: 'Sức mua của sổ', mau: 3, f: (t) => P * ((1 + i) / (1 + l)) ** t }, { ten: 'Để dưới gối', mau: 2, nhat: true, f: (t) => P / (1 + l) ** t }],
        bang: Array.from({ length: Math.min(n, 10) + 1 }, (_, k) => Math.round(k * n / Math.min(n, 10))) });
    };
    dang(mp, 'bai-2', ve);
  }

  // ---------- Bài 3a. Ngân hàng tạo ra tiền ----------
  /* Gửi 100, ngân hàng giữ lại r %, cho vay phần còn lại; tiền vay lại được gửi vào ngân hàng khác.
     Vòng k có 100.(1−r)^(k−1). Tổng tiền gửi sau rất nhiều vòng tiến tới 100 / r. */
  {
    const mp = $('#mp-3a'), hien = $('.canh', mp);
    const ve = () => {
      const r = gia(mp, 'r') / 100; ra(mp, { r: vn(r * 100, 0) + ' %' });
      const vong = Array.from({ length: 8 }, (_, k) => 100 * (1 - r) ** k), tong8 = vong.reduce((a, b) => a + b, 0);
      so(mp, { v8: vn(tong8, 0) + ' triệu', max: vn(100 / r, 0) + ' triệu', boi: vn(1 / r, 1) + ' lần' });
      const W = 340, cao = 24, mau = ['#ffd38a', '#a8d8ff', '#b9e6c9', '#ffb3a6', '#c9b8ff', '#ffd38a', '#a8d8ff', '#b9e6c9'];
      hien.innerHTML = `<svg viewBox="0 0 ${W} ${8 * (cao + 8) + 20}" role="img" aria-label="Tám vòng gửi và cho vay, tiền gửi mỗi vòng nhỏ dần">${vong.map((v, k) =>
        `<text x="4" y="${k * (cao + 8) + 17 + 10}" font-size="13" fill="currentColor">Vòng ${k + 1}</text><rect x="62" y="${k * (cao + 8) + 10}" width="${Math.max(3, v / 100 * (W - 140))}" height="${cao}" rx="6" fill="${mau[k]}" stroke="#3a2b20" stroke-width="1.5"/><text x="${66 + Math.max(3, v / 100 * (W - 140))}" y="${k * (cao + 8) + 27}" font-size="13" fill="currentColor">${vn(v, 1)}</text>`).join('')}</svg>`;
    };
    noiNut(mp, ve); (HINH['bai-3'] ||= []).push(ve);
  }

  // ---------- Bài 3b. Trả góp mua nhà ----------
  /* Trả đều mỗi tháng (gốc và lãi): A = V.j / (1 − (1+j)^(−m)), j = lãi năm / 12, m = số tháng. */
  {
    const mp = $('#mp-3b'), dat = thuThach(mp, 3);
    const traThang = (V, nam, ln) => { const j = ln / 1200, m = nam * 12; return j ? V * j / (1 - (1 + j) ** -m) : V / m; };
    const ve = () => {
      const V = gia(mp, 'v'), nam = gia(mp, 'n'), ln = gia(mp, 'l');
      ra(mp, { v: vn(V / 1000, V % 1000 ? 1 : 0) + ' tỷ', n: nam + ' năm', l: vn(ln, 1) + ' %/năm' });
      const A = traThang(V, nam, ln), tong = A * nam * 12;
      so(mp, { a: vn(A, 1) + ' triệu', tong: vn(tong / 1000, 2) + ' tỷ', lai: vn((tong - V) / 1000, 2) + ' tỷ' });
      dat(V === 1000 && nam === 20 && A < 10);
      const y1 = nice(traThang(V, nam, 14) * 1.05);
      veBieuDo($('.bd', mp), { ten: 'Tiền trả mỗi tháng theo lãi suất', x: [4, 14, 1, 'Lãi suất (%/năm)'], y: [0, y1, nice(y1 / 5), 'Triệu đồng/tháng'], tx: 1, ty: 1, trai: 44, dv: ' triệu',
        day: [{ ten: 'Trả mỗi tháng', mau: 1, f: (x) => traThang(V, nam, x) }], moc: { x: ln, y: A, mau: 2 }, bang: [4, 6, 8, 9, 10, 11, 12, 14] });
    };
    noiNut(mp, ve); (HINH['bai-3'] ||= []).push(ve);
  }

  // ---------- Bài 4. Chi phí cơ hội: đi làm ngay hay học tiếp ----------
  /* Đi làm ngay: lương năm đầu L1, mỗi năm tăng g. Học tiếp 2 năm: mỗi năm tốn học phí H, rồi lương năm đầu L2, mỗi năm tăng g.
     So tiền cộng dồn của hai đường trong 15 năm. Số minh họa, tính bằng triệu đồng mỗi năm. */
  {
    const mp = $('#mp-4'), dat = thuThach(mp, 4), N = 15;
    const ve = () => {
      const L1 = gia(mp, 'a'), L2 = gia(mp, 'b'), H = gia(mp, 'h'), g = gia(mp, 'g') / 100;
      ra(mp, { a: vn(L1, 0) + ' triệu/tháng', b: vn(L2, 0) + ' triệu/tháng', h: vn(H, 0) + ' triệu/năm', g: vn(g * 100, 0) + ' %' });
      const c1 = [0], c2 = [0];
      for (let n = 1; n <= N; n++) { c1.push(c1[n - 1] + L1 * 12 * (1 + g) ** (n - 1)); c2.push(c2[n - 1] + (n <= 2 ? -H : L2 * 12 * (1 + g) ** (n - 3))); }
      const kip = c2.findIndex((x, n) => n > 2 && x >= c1[n]);
      so(mp, { mat: vn(c1[2] - c2[2], 0) + ' triệu', kip: kip > 0 ? 'Năm ' + kip : 'Chưa kịp trong 15 năm', hon: (c2[N] - c1[N] < 0 ? 'Học tiếp kém ' : 'Học tiếp hơn ') + vn(Math.abs(c2[N] - c1[N]), 0) + ' triệu' });
      dat(L1 === 12 && H === 40 && kip > 0 && kip <= 8);
      const f = (c) => (x) => { const i = Math.floor(x), t = x - i; return i >= N ? c[N] : c[i] + (c[i + 1] - c[i]) * t; };
      const y0 = -nice(Math.max(100, -Math.min(...c2))), y1 = nice(Math.max(...c1, ...c2));
      veBieuDo($('.bd', mp), { ten: 'Tiền kiếm được cộng dồn', x: [0, N, 1, 'Năm'], y: [y0, y1, nice((y1 - y0) / 6), 'Triệu đồng'], tx: 1, ty: 0, trai: 52, dv: ' triệu',
        day: [{ ten: 'Đi làm ngay', mau: 1, f: f(c1) }, { ten: 'Học tiếp 2 năm', mau: 2, f: f(c2) }], moc: kip > 0 ? { x: kip, y: c2[kip], mau: 3 } : null, bang: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15] });
    };
    dang(mp, 'bai-4', ve);
  }

  // ---------- Bài 5. Sổ lãi lỗ và két tiền của quán cà phê ----------
  /* Mỗi việc làm thay đổi hai con số khác nhau: lãi lỗ trong tháng và tiền mặt trong két.
     Máy pha 60 triệu dùng 5 năm: tiền mặt ra ngay 60, lãi lỗ chỉ trừ 1 triệu mỗi tháng (khấu hao). */
  {
    const mp = $('#mp-5'), hien = $('.canh', mp), dat = thuThach(mp, 5);
    const VIEC = {
      ban: { ten: 'Bán 1.000 ly, thu tiền ngay', lai: 25, tien: 25 },
      chiu: { ten: 'Một công ty đặt 1.000 ly, hẹn tháng sau trả', lai: 25, tien: 0 },
      may: { ten: 'Mua máy pha 60 triệu, dùng 5 năm', lai: -1, tien: -60 },
      thue: { ten: 'Trả trước tiền thuê 6 tháng', lai: -10, tien: -60 },
      hang: { ten: 'Nhập 3 tháng hạt cà phê một lần', lai: 0, tien: -30 },
      vay: { ten: 'Vay ngân hàng 100 triệu', lai: 0, tien: 100 },
    };
    let ds = [];
    const ve = () => {
      const lai = ds.reduce((s, k) => s + VIEC[k].lai, 0), tien = 50 + ds.reduce((s, k) => s + VIEC[k].tien, 0);
      so(mp, { lai: (lai >= 0 ? '+' : '−') + vn(Math.abs(lai), 0) + ' triệu', tien: (tien < 0 ? '−' : '') + vn(Math.abs(tien), 0) + ' triệu' });
      dat(lai > 0 && tien < 0);
      for (const b of $$('[data-viec]', mp)) b.querySelector('b').textContent = ds.filter(k => k === b.dataset.viec).length || '';
      const cot = (x, gt, ten, mau) => { const h = Math.min(110, Math.abs(gt) * 1.5), y = gt >= 0 ? 130 - h : 130;
        return `<rect x="${x}" y="${y}" width="96" height="${Math.max(2, h)}" rx="8" fill="${mau}" stroke="#3a2b20" stroke-width="2"/><text x="${x + 48}" y="${gt >= 0 ? y - 8 : y + h + 20}" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">${(gt < 0 ? '−' : '') + vn(Math.abs(gt), 0)}</text><text x="${x + 48}" y="276" text-anchor="middle" font-size="14" fill="currentColor">${ten}</text>`; };
      hien.innerHTML = `<svg viewBox="0 0 340 290" role="img" aria-label="Lãi lỗ ${vn(lai, 0)} triệu, tiền mặt ${vn(tien, 0)} triệu">
        <path d="M20 130H320" stroke="var(--chu-phu)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="320" y="124" text-anchor="end" font-size="12" fill="currentColor">0</text>
        ${cot(54, lai, 'Lãi lỗ tháng', '#ffd38a')}${cot(190, tien, 'Tiền trong két', '#b9e6c9')}</svg>`;
    };
    mp.addEventListener('click', (e) => {
      const b = e.target.closest('[data-viec]'); if (b) { ds.push(b.dataset.viec); ve(); return; }
      if (e.target.closest('.lam-lai')) { ds = []; ve(); }
    });
    (HINH['bai-5'] ||= []).push(ve);
  }

  // ---------- Bài 6. Điểm hòa vốn của xưởng gạch ----------
  /* Doanh thu = giá bán × số viên. Tổng chi phí = chi phí cố định + chi phí biến đổi × số viên.
     Hòa vốn khi hai đường gặp nhau: Q = F / (p − v). Đơn vị: nghìn viên mỗi tháng, triệu đồng. */
  {
    const mp = $('#mp-6'), dat = thuThach(mp, 6);
    const ve = () => {
      const F = gia(mp, 'f'), p = gia(mp, 'p'), v = gia(mp, 'v');
      ra(mp, { f: vn(F, 0) + ' triệu/tháng', p: vn(p, 0) + ' đ/viên', v: vn(v, 0) + ' đ/viên' });
      const lai1 = p - v, Q = lai1 > 0 ? F * 1000 / lai1 : Infinity;   // nghìn viên
      so(mp, { q: isFinite(Q) ? vn(Q, 0) + ' nghìn viên' : 'Không bao giờ', moi: vn(lai1, 0) + ' đ', lai: vn((600 * lai1) / 1000 - F, 0) + ' triệu' });
      dat(F === 300 && v === 900 && isFinite(Q) && Q <= 400);
      veBieuDo($('.bd', mp), { ten: 'Doanh thu và chi phí theo số viên bán', x: [0, 1000, 100, 'Nghìn viên mỗi tháng'], y: [0, 2000, 400, 'Triệu đồng'], tx: 0, ty: 0, trai: 46, dv: ' triệu',
        day: [{ ten: 'Doanh thu', mau: 1, f: (q) => q * p / 1000 }, { ten: 'Tổng chi phí', mau: 2, f: (q) => F + q * v / 1000 }],
        moc: isFinite(Q) && Q <= 1000 ? { x: Q, y: Q * p / 1000, mau: 3 } : null, bang: [0, 100, 200, 300, 400, 500, 600, 800, 1000] });
    };
    dang(mp, 'bai-6', ve);
  }

  // ---------- Bài 7. Chia chiếc bánh qua các vòng gọi vốn ----------
  /* Mỗi vòng bán thêm cổ phần mới: phần của người cũ bị pha loãng, nhân với (1 − phần bán ra).
     Giá trị phần của nhà sáng lập = phần trăm × định giá sau vòng. Số minh họa. */
  {
    const mp = $('#mp-7'), hien = $('.canh', mp), dat = thuThach(mp, 7);
    const ve = () => {
      const a = gia(mp, 'a') / 100, b = gia(mp, 'b') / 100, c = gia(mp, 'c') / 100;
      ra(mp, { a: vn(a * 100, 0) + ' %', b: vn(b * 100, 0) + ' %', c: vn(c * 100, 0) + ' %' });
      const sl = (1 - a) * (1 - b) * (1 - c), dinhGia = 2000;         // tỷ đồng sau khi lên sàn
      const phan = [['Nhà sáng lập', sl, '#ffd38a'], ['Hạt giống', a * (1 - b) * (1 - c), '#a8d8ff'], ['Vòng A', b * (1 - c), '#b9e6c9'], ['Công chúng', c, '#ffb3a6']];
      so(mp, { sl: vn(sl * 100, 1) + ' %', tri: vn(sl * dinhGia, 0) + ' tỷ đ' });
      dat(sl >= 0.5);
      let g = -Math.PI / 2; const R = 88, cx = 100, cy = 112;
      const lat = phan.map(([ten, p, mau]) => { const g2 = g + p * 2 * Math.PI, lon = p > 0.5 ? 1 : 0;
        const d = p >= 0.9999 ? `M${cx} ${cy - R}A${R} ${R} 0 1 1 ${cx - 0.01} ${cy - R}Z` : `M${cx} ${cy}L${cx + R * Math.cos(g)} ${cy + R * Math.sin(g)}A${R} ${R} 0 ${lon} 1 ${cx + R * Math.cos(g2)} ${cy + R * Math.sin(g2)}Z`; g = g2;
        return `<path d="${d}" fill="${mau}" stroke="#3a2b20" stroke-width="2"/>`; }).join('');
      hien.innerHTML = `<svg viewBox="0 0 340 226" role="img" aria-label="Nhà sáng lập còn ${vn(sl * 100, 1)} phần trăm">${lat}
        ${phan.map(([ten, p, mau], k) => `<rect x="204" y="${30 + k * 44}" width="18" height="18" rx="4" fill="${mau}" stroke="#3a2b20" stroke-width="1.5"/><text x="228" y="${43 + k * 44}" font-size="13.5" fill="currentColor">${ten}</text><text x="228" y="${61 + k * 44}" font-size="13.5" font-weight="700" fill="currentColor">${vn(p * 100, 1)} %</text>`).join('')}</svg>`;
    };
    dang(mp, 'bai-7', ve);
  }

  // ---------- Bài 8. Giá trị hôm nay của tiền thu phí sau này ----------
  /* Tiền nhận sau n năm đáng giá hôm nay: T / (1+r)^n. Cộng 20 năm thu phí rồi trừ vốn xây: NPV.
     Mức r làm NPV = 0 gọi là tỷ suất hoàn vốn nội bộ (IRR). Số minh họa, tỷ đồng. */
  {
    const mp = $('#mp-8'), dat = thuThach(mp, 8), N = 20;
    const ve = () => {
      const V = gia(mp, 'v'), T = gia(mp, 't'), r = gia(mp, 'r') / 100;
      ra(mp, { v: vn(V, 0) + ' tỷ', t: vn(T, 0) + ' tỷ/năm', r: vn(r * 100, 1) + ' %' });
      let pv = 0; for (let n = 1; n <= N; n++) pv += T / (1 + r) ** n;
      so(mp, { tong: vn(T * N, 0) + ' tỷ', pv: vn(pv, 0) + ' tỷ', npv: (pv - V >= 0 ? '+' : '−') + vn(Math.abs(pv - V), 0) + ' tỷ' });
      dat(V === 2000 && T === 250 && Math.abs(pv - V) <= 25);
      veBieuDo($('.bd', mp), { ten: 'Giá trị hôm nay của tiền thu mỗi năm', x: [1, N, 1, 'Năm thứ'], y: [0, nice(T * 1.1), nice(T / 4), 'Tỷ đồng'], tx: 0, ty: 0, trai: 40, dv: ' tỷ',
        day: [{ ten: 'Tiền thu trong năm', mau: 2, nhat: true, f: () => T }, { ten: 'Giá trị hôm nay', mau: 1, f: (n) => T / (1 + r) ** n }], bang: [1, 2, 5, 10, 15, 20] });
    };
    dang(mp, 'bai-8', ve);
  }

  // ---------- Bài 10. Hiệu ứng mạng ----------
  /* n người dùng thì có n.(n−1)/2 cặp có thể nhắn cho nhau. Thêm một người, số cặp tăng thêm n. */
  {
    const mp = $('#mp-10'), hien = $('.canh', mp), dat = thuThach(mp, 10);
    const ve = () => {
      const n = gia(mp, 'n'); ra(mp, { n: n + ' người' });
      const cap = n * (n - 1) / 2; so(mp, { cap: vn(cap, 0) + ' cặp', moi: vn(n, 0) + ' cặp' });
      dat(cap >= 1000 && cap < 1100);
      const cx = 170, cy = 120, R = 98, d = Array.from({ length: n }, (_, k) => [cx + R * Math.cos(k / n * 2 * Math.PI - Math.PI / 2), cy + R * Math.sin(k / n * 2 * Math.PI - Math.PI / 2)]);
      let s = ''; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += `M${d[i][0].toFixed(1)} ${d[i][1].toFixed(1)}L${d[j][0].toFixed(1)} ${d[j][1].toFixed(1)}`;
      const mau = ['#ffd38a', '#a8d8ff', '#b9e6c9', '#ffb3a6', '#c9b8ff'];
      hien.innerHTML = `<svg viewBox="0 0 340 240" role="img" aria-label="${n} người, ${cap} đường nối"><path d="${s}" stroke="var(--dl1)" stroke-opacity="${n > 30 ? 0.25 : 0.45}" stroke-width="1"/>
        ${d.map(([x, y], k) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${n > 30 ? 5 : 8}" fill="${mau[k % 5]}" stroke="#3a2b20" stroke-width="1.5"/>`).join('')}</svg>`;
    };
    dang(mp, 'bai-10', ve);
  }

  // ---------- Bài 11. Một cơn sốt giá trong làng ----------
  /* Mỗi tháng số người mua mới = số người đang giữ × tốc độ lan tin, tới khi hết người trong làng.
     Giá = giá trị thật × (1 + hệ số × số người mua mới tháng đó). Hết người mua mới thì giá rơi về giá trị thật.
     Mô hình đồ chơi để thấy hình dạng, không dự báo được giá thật. */
  {
    const mp = $('#mp-11'), dat = thuThach(mp, 11), N = 24;
    const tinh = (lan, dan, gt) => {
      const gia_ = [gt]; let giu = 1;
      for (let t = 1; t <= N; t++) { const moi = Math.min(dan - giu, giu * lan); giu += moi; gia_.push(gt * (1 + 6 * moi / dan)); }
      return gia_;
    };
    const ve = () => {
      const lan = gia(mp, 'l') / 100, dan = gia(mp, 'd'), gt = 10;
      ra(mp, { l: vn(lan * 100, 0) + ' %/tháng', d: vn(dan, 0) + ' người' });
      const g = tinh(lan, dan, gt), dinh = Math.max(...g), th = g.indexOf(dinh);
      so(mp, { dinh: vn(dinh, 1) + ' triệu', th: 'Tháng ' + th, gap: vn(dinh / gt, 1) + ' lần' });
      dat(dinh >= 30);
      const f = (x) => { const i = Math.floor(x), t = x - i; return i >= N ? g[N] : g[i] + (g[i + 1] - g[i]) * t; };
      veBieuDo($('.bd', mp), { ten: 'Giá một cây cảnh theo tháng', x: [0, N, 2, 'Tháng'], y: [0, 70, 10, 'Triệu đồng'], tx: 1, ty: 1, trai: 36, dv: ' triệu',
        day: [{ ten: 'Giá trên chợ', mau: 2, f }, { ten: 'Giá trị thật', mau: 1, nhat: true, f: () => gt }], moc: { x: th, y: dinh, mau: 3 }, bang: [0, 2, 4, 6, 8, 10, 12, 16, 20, 24] });
    };
    dang(mp, 'bai-11', ve);
  }

  // ---------- Bài 12. Giá thép nhập về tới kho ----------
  /* Giá về kho (đồng/kg) = (giá thế giới + cước) × tỷ giá × (1 + thuế chống bán phá giá) / 1000.
     So với giá thép làm trong nước. Chưa tính thuế giá trị gia tăng và phí khác. */
  {
    const mp = $('#mp-12'), dat = thuThach(mp, 12);
    const ve = () => {
      const tg = gia(mp, 'g'), tygia = gia(mp, 't'), thue = gia(mp, 'h') / 100, noi = gia(mp, 'n'), cuoc = 30;
      ra(mp, { g: vn(tg, 0) + ' USD/tấn', t: vn(tygia, 0) + ' đ', h: vn(thue * 100, 1) + ' %', n: vn(noi, 0) + ' đ/kg' });
      const nhap = (tg + cuoc) * tygia * (1 + thue) / 1000;
      so(mp, { nhap: vn(nhap, 0) + ' đ/kg', noi: vn(noi, 0) + ' đ/kg', chenh: (nhap >= noi ? 'Nhập đắt hơn ' : 'Nhập rẻ hơn ') + vn(Math.abs(nhap - noi), 0) + ' đ' });
      dat(tg === 480 && tygia === 26230 && noi === 15500 && nhap > noi);
      veBieuDo($('.bd', mp), { ten: 'Giá thép nhập về kho theo mức thuế', x: [0, 40, 5, 'Thuế chống bán phá giá (%)'], y: [10000, 20000, 2000, 'Đồng/kg'], tx: 1, ty: 0, trai: 52, dv: ' đ/kg',
        day: [{ ten: 'Thép nhập', mau: 2, f: (h) => (tg + cuoc) * tygia * (1 + h / 100) / 1000 }, { ten: 'Thép trong nước', mau: 1, nhat: true, f: () => noi }],
        moc: { x: thue * 100, y: nhap, mau: 3 }, bang: [0, 5, 10, 15, 20, 23.1, 27.83, 35] });
    };
    dang(mp, 'bai-12', ve);
  }


  // ---------- 3b. Truyện tranh bốn khung với anh Tôn (kỹ sư) và cô Mi ----------
  /* Nhân vật nét manga trong anh/nv/ (dùng chung với trang Điện ảnh). Mỗi truyện là hình 360 × 418 gồm 4 khung 171 × 200,
     xếp 2 × 2 để trên điện thoại chữ trong bong bóng hiện đúng cỡ 12,5 px. Khung vẽ trong tọa độ riêng (0…W, 0…H).
     Nhân vật đứng "trung cảnh": chân nằm dưới mép khung, chỉ thấy từ thắt lưng trở lên. */
  const NV_K = {"ton-dung":[275,894],"ton-like":[309,898],"ton-nghi":[251,900],"ton-chi":[313,900],"ton-chay":[615,845],"ton-hoang":[305,894],"ton-quay":[330,900],"ton-buon":[273,894],"ton-sau":[285,893],"mi-dung":[237,895],"mi-loa":[314,900],"mi-bang":[241,900],"mi-vay":[291,896],"mi-dt":[299,900],"mi-reo":[317,905],"mi-quy":[376,677],"mi-la":[252,900],"mi-buon":[223,884],"mi-sau":[234,892]};
  const TW = 171, TH = 200, VIEN = '#1b1410';
  // nv: chân giữa tại (x, y), cao = chiều cao cả người; lat = lật ngang cho quay mặt sang trái
  const nv = (k, x, y, cao, lat) => {
    const [w, h] = NV_K[k], ww = w * cao / h;
    return `<g transform="translate(${x} ${y})${lat ? ' scale(-1 1)' : ''}"><image href="anh/nv/${k}.webp" x="${(-ww / 2).toFixed(1)}" y="${-cao}" width="${ww.toFixed(1)}" height="${cao}" preserveAspectRatio="none"/></g>`;
  };
  // ng: nhân vật trung cảnh, đầu bắt đầu ở độ cao dinh (mặc định 74)
  const ng = (k, x, o = {}) => { const c = o.c || 250; return nv(k, x, (o.dinh ?? 74) + c, c, o.lat); };
  const T = (x, y, chu, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.neo || 'middle'}" font-size="${o.co || 12.5}" font-weight="${o.dam ?? 700}" fill="${o.mau || VIEN}">${chu}</text>`;
  // Bong bóng lời: góc trên trái (x, y), đuôi chỉ về điểm (tx, ty) trong khung. Chữ đậm 12,5.
  const bong = (x, y, dong, tx, ty, o = {}) => {
    const w = Math.max(...dong.map(d => d.length)) * 7.4 + 18, h = dong.length * 15 + 9;
    x = Math.max(4, Math.min(x, TW - w - 4));
    const goc = Math.max(12, Math.min(tx - x - 6, w - 24));
    const duoi = ty > y + h ? `<path d="M${goc} ${h - 1}L${tx - x} ${ty - y}L${goc + 13} ${h - 1}" fill="#fff" stroke="${VIEN}" stroke-width="2" stroke-linejoin="round"/>` : '';
    const nen = o.nghi ? `<rect width="${w}" height="${h}" rx="${h / 2}" fill="#fff" stroke="${VIEN}" stroke-width="2" stroke-dasharray="5 3"/>` : `<rect width="${w}" height="${h}" rx="10" fill="#fff" stroke="${VIEN}" stroke-width="2"/>`;
    return `<g transform="translate(${x.toFixed(1)} ${y})">${duoi}${nen}${duoi ? `<path d="M${goc + 1.5} ${h - 1.2}H${goc + 11.5}" stroke="#fff" stroke-width="3"/>` : ''}` +
      dong.map((d, i) => T(w / 2, 17 + i * 15, d)).join('') + '</g>';
  };
  // Chữ hiệu ứng trên hình sao nổ
  const hu = (x, y, chu, co = 17, mau = '#ffd23f', q = -6) => {
    const r1 = Math.min(chu.length * co * 0.36 + 14, 84), r2 = r1 * 0.72, n = 11; x = Math.max(r1 - 6, Math.min(x, TW - r1 + 6));
    const sao = Array.from({ length: n * 2 }, (_, i) => { const a = i * Math.PI / n, r = i % 2 ? r2 : r1; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r * 0.6).toFixed(1)}`; }).join(' ');
    return `<g transform="translate(${x} ${y}) rotate(${q})"><polygon points="${sao}" fill="${mau}" stroke="${VIEN}" stroke-width="2" stroke-linejoin="round"/>` +
      `<text y="${co * 0.36}" text-anchor="middle" font-size="${co}" font-weight="800" fill="#c2331f" stroke="#fff" stroke-width="3" paint-order="stroke">${chu}</text></g>`;
  };
  const nhan = (chu) => `<rect x="-1" y="-1" width="${chu.length * 7.4 + 14}" height="21" fill="#ffd23f" stroke="${VIEN}" stroke-width="2"/>${T(7, 14.5, chu, { neo: 'start', co: 12.5 })}`;
  // ---- Đồ vật nhỏ ----
  const net = `stroke="${VIEN}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const TIEN = (x, y, chu, q = 0, mau = '#b9e6c9') => { const w = Math.max(60, chu.length * 7.8 + 24);
    return `<g transform="translate(${x} ${y}) rotate(${q})" ${net}><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="4" fill="${mau}"/><circle cx="${-w / 2 + 8}" cy="0" r="3.5" fill="none" stroke-width="1.4"/><circle cx="${w / 2 - 8}" cy="0" r="3.5" fill="none" stroke-width="1.4"/></g>` +
    `<g transform="translate(${x} ${y}) rotate(${q})">${T(0, 4.5, chu, { co: 12.5 })}</g>`; };
  const XU = (x, y, r = 9) => `<g ${net}><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/></g>${T(x, y + r * 0.42, 'đ', { co: r * 1.2, mau: '#8a5a00' })}`;
  const HEO = (x, y, s = 1, vo) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M-22 14v8M14 14v8" stroke-width="5"/>` +
    `<ellipse cx="0" cy="0" rx="30" ry="21" fill="#ffb3c7"/><path d="M-14 -17l-4 -10 10 5z" fill="#ffb3c7"/><ellipse cx="29" cy="2" rx="7" ry="8" fill="#ff9ab4"/><circle cx="29" cy="0" r="1.3" fill="${VIEN}"/><circle cx="29" cy="5" r="1.3" fill="${VIEN}"/>` +
    `<circle cx="16" cy="-6" r="2" fill="${VIEN}"/><path d="M-6 -19h12" stroke-width="3"/>${vo ? '<path d="M-10 -20l6 12 -8 8 7 10" fill="none" stroke-width="2.4"/>' : ''}</g>`;
  const LY = (x, y, s = 1, sua) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}>${sua ? '<path d="M4 -42l10 -16" stroke-width="3"/>' : '<path d="M-6 -44q-4 -8 2 -14M4 -44q-4 -8 2 -14" fill="none" stroke="#9b7b63"/>'}` +
    `<path d="M-16 -40h32l-4 40h-24z" fill="${sua ? '#f3dcc0' : '#fffaf3'}"/><path d="M-18 -42h36" stroke-width="3"/>` +
    (sua ? '<circle cx="-6" cy="-8" r="3" fill="#3a2b20"/><circle cx="3" cy="-6" r="3" fill="#3a2b20"/><circle cx="-1" cy="-13" r="3" fill="#3a2b20"/>' : '<path d="M-14 -24h28" stroke="#7a4a2a" stroke-width="6"/>') + '</g>';
  const GIA = (x, y, chu, q = -8, mau = '#fff6c8') => {
    const w = chu.length * 7.6 + 22; x = Math.max(2, Math.min(x, TW - w - 16));
    return `<g transform="translate(${x} ${y}) rotate(${q})" ${net}><path d="M0 0l12 -13h${w}v26h-${w}z" fill="${mau}"/><circle cx="12" cy="0" r="3" fill="#fff"/></g>` +
      `<g transform="translate(${x} ${y}) rotate(${q})">${T(12 + w / 2 + 2, 4.5, chu)}</g>`;
  };
  const DT = (x, y, dong, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><rect x="-44" y="-46" width="88" height="92" rx="9" fill="#3a3a44"/><rect x="-38" y="-38" width="76" height="74" rx="4" fill="#eef6ff" stroke-width="1.2"/></g>` +
    `<g transform="translate(${x} ${y}) scale(${s})">${dong.map((d, i) => T(0, -16 + i * 19, d, { co: 12.5, dam: i ? 800 : 600, mau: i && d.startsWith('+') ? '#1f7a44' : VIEN })).join('')}</g>`;
  const GIAY = (x, y, w, dong, o = {}) => {
    const h = dong.length * 17 + 14;
    return `<g transform="translate(${x} ${y}) rotate(${o.q || 0})"><path d="M0 0h${w}v${h}l-6 5 -6 -5 -6 5 -6 -5 -6 5 -6 -5 -6 5 -6 -5 -6 5 -6 -5H0z" fill="${o.nen || '#fffdf6'}" ${net}/>` +
      dong.map((d, i) => { const [a, b] = d.split('|'); return b === undefined ? T(w / 2, 19 + i * 17, a, { co: 12.5 }) : T(7, 19 + i * 17, a, { neo: 'start', co: 12, dam: 600 }) + T(w - 7, 19 + i * 17, b, { neo: 'end', co: 12.5 }); }).join('') + '</g>';
  };
  const VI = (x, y, s = 1, day = true) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}>${day ? '<rect x="-20" y="-30" width="40" height="22" rx="3" fill="#b9e6c9"/><rect x="-14" y="-34" width="40" height="22" rx="3" fill="#a3dbb9"/>' : ''}` +
    `<rect x="-30" y="-16" width="60" height="38" rx="7" fill="#a8743f"/><path d="M8 -4h24v14H8z" fill="#8a5a2a"/><circle cx="15" cy="3" r="2.5" fill="#ffd23f"/></g>`;
  const LICH = (x, y, chu, nho = '') => `<g transform="translate(${x} ${y})" ${net}><rect x="-26" y="-24" width="52" height="50" rx="5" fill="#fff"/><path d="M-26 -24h52v14h-52z" fill="#ff8f7a"/><path d="M-14 -30v10M14 -30v10" stroke-width="3"/></g>` +
    `<g transform="translate(${x} ${y})">${T(0, -12.5, nho, { co: 11, mau: '#fff' })}${T(0, 17, chu, { co: 19 })}</g>`;
  const THE = (x, y, q = -10, s = 1) => `<g transform="translate(${x} ${y}) rotate(${q}) scale(${s})" ${net}><rect x="-30" y="-19" width="60" height="38" rx="5" fill="#7c5cff"/><path d="M-30 -8h60" stroke="#1b1410" stroke-width="6"/><rect x="-22" y="2" width="12" height="9" rx="2" fill="#ffd23f" stroke-width="1.2"/></g>`;
  const NGAN_HANG = (x, y, chu, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M-40 -34L0 -56L40 -34z" fill="#d9e6f2"/><rect x="-40" y="-34" width="80" height="8" fill="#c3d4e6"/>` +
    `<path d="M-30 -26v40M-10 -26v40M10 -26v40M30 -26v40" stroke-width="6" stroke="#9fb6cc"/><path d="M-30 -26v40M-10 -26v40M10 -26v40M30 -26v40" stroke-width="1.2"/><rect x="-44" y="14" width="88" height="8" fill="#c3d4e6"/></g>` +
    `<rect x="${Math.min(x, 99) - 46}" y="${y + 22 * s + 4}" width="92" height="20" rx="3" fill="#fffaf3" stroke="${VIEN}" stroke-width="1.5"/>${T(Math.min(x, 99), y + 22 * s + 19, chu, { co: 12 })}`;
  const CHAU = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M0 -20C-4 -44 -20 -50 -26 -62M0 -20C2 -48 14 -56 22 -70M0 -20C6 -36 24 -38 30 -46" fill="none" stroke="#3f7a3a" stroke-width="3"/>` +
    `<ellipse cx="-26" cy="-64" rx="9" ry="6" fill="#ff9ab4"/><ellipse cx="22" cy="-72" rx="9" ry="6" fill="#c9b8ff"/><ellipse cx="31" cy="-48" rx="8" ry="5" fill="#ff9ab4"/><path d="M-18 -20h36l-6 26h-24z" fill="#d9864a"/></g>`;
  const TUI = (x, y, s = 1, mau = '#ff8f7a') => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M-9 -24q9 -16 18 0" fill="none" stroke-width="2.4"/><path d="M-18 -24h36l4 34h-44z" fill="${mau}"/></g>`;
  const HOP = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M-22 -14h44v30h-44z" fill="#e8b878"/><path d="M-22 -14l8 -10h44l-8 10M22 -14l8 -10v30l-8 10" fill="#d9a35f"/><path d="M-4 -14v10h8v-10" fill="#fff6c8" stroke-width="1.4"/></g>`;
  const BANH_MI = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" ${net}><path d="M-34 4q-4 -18 18 -20h32q22 2 18 20q-34 10 -68 0z" fill="#f0c36d"/><path d="M-16 -8l6 -6M0 -9l6 -6M16 -8l6 -6" stroke="#b07d1f"/></g>`;
  const MUI = (x1, y1, x2, y2, mau = '#c2331f') => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos, s = Math.sin; return `<g stroke="${mau}" stroke-width="3.2" stroke-linecap="round" fill="none"><path d="M${x1} ${y1}L${x2} ${y2}M${x2} ${y2}L${(x2 - 10 * c(a - .5)).toFixed(1)} ${(y2 - 10 * s(a - .5)).toFixed(1)}M${x2} ${y2}L${(x2 - 10 * c(a + .5)).toFixed(1)} ${(y2 - 10 * s(a + .5)).toFixed(1)}"/></g>`; };
  const SACH = (x, y) => `<g ${net}><rect x="${x - 24}" y="${y - 10}" width="48" height="10" fill="#a8d8ff"/><rect x="${x - 20}" y="${y - 20}" width="44" height="10" fill="#ffb3a6"/><rect x="${x - 26}" y="${y - 30}" width="46" height="10" fill="#b9e6c9"/></g>`;
  // Nền khung: phòng có cửa sổ, hoặc đường phố có cây cầu
  const PHONG = (nen = '#fdf3df') => `<rect width="${TW}" height="${TH}" fill="${nen}"/>`;
  const PHO = () => `<rect width="${TW}" height="${TH}" fill="#d6ecf7"/><path d="M0 150h${TW}v50H0z" fill="#b9b3a8"/><path d="M0 172h${TW}" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>` +
    `<g ${net}><path d="M-4 128q90 -56 180 0" fill="none" stroke="#e0892b" stroke-width="4"/><path d="M-4 130H176" stroke-width="4" stroke="#7a6a58"/><path d="M40 106v24M86 98v32M132 106v24" stroke="#e0892b" stroke-width="2.4"/></g>`;
  const SO_CHAM = (id) => `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.1" fill="#1b141014"/></pattern>`;
  // truyen(id, [4 khung]): khung = { nen: chuỗi nền, ve: chuỗi SVG, nhan: 'chữ góc trái' }
  const truyen = (id, khung) => {
    let s = `<defs>${SO_CHAM('ch-' + id)}${khung.map((_, i) => `<clipPath id="kc-${id}-${i}"><rect width="${TW}" height="${TH}"/></clipPath>`).join('')}</defs>`;
    s += `<rect width="360" height="418" fill="#fffaf3"/>`;
    s += khung.map((k, i) => { const x = 6 + (i % 2) * (TW + 6), y = 6 + Math.floor(i / 2) * (TH + 6);
      return `<g transform="translate(${x} ${y})"><g clip-path="url(#kc-${id}-${i})">${k.nen || PHONG()}<rect width="${TW}" height="${TH}" fill="url(#ch-${id})"/>${k.ve}</g>` +
        `${k.nhan ? nhan(k.nhan) : ''}<rect width="${TW}" height="${TH}" rx="3" fill="none" stroke="${VIEN}" stroke-width="3"/>` +
        `<circle cx="${TW - 13}" cy="${TH - 13}" r="9" fill="${VIEN}"/>${T(TW - 13, TH - 8.5, i + 1, { co: 12.5, mau: '#fff' })}</g>`; }).join('');
    return s;
  };

  const TRUYEN = {
    // Bài 2. Lạm phát
    b2: ['Truyện tranh: tờ 100 nghìn cất trong heo đất mười năm. Năm 2025 đập heo ra, tờ tiền y nguyên mà chỉ còn mua được khoảng 74 nghìn hàng hóa. Cô Mi giải thích: tiền không co, giá thì lên, đó là lạm phát.', [
      { nhan: 'Năm 2015', ve: ng('ton-like', 50) + HEO(124, 150, 1) + TIEN(122, 104, '100.000', -14) + bong(8, 26, ['Cất 100 nghìn', 'vào heo đất!'], 40, 78) },
      { nhan: 'Năm 2025', nen: PHONG('#fdeee0'), ve: ng('ton-nghi', 118, { lat: 1 }) + HEO(50, 156, 1, true) + TIEN(50, 112, '100.000', 8) + bong(8, 26, ['Đập heo, đi', 'chợ thôi!'], 110, 80) },
      { ve: ng('ton-hoang', 42) + BANH_MI(118, 118, .9) + GIA(84, 162, 'mua ít hơn', -6, '#ffd5cc') + bong(18, 24, ['Tờ tiền y nguyên', 'mà mua ít đi?'], 48, 76) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-loa', 110, { lat: 1 }) + hu(52, 158, '≈ 74 nghìn', 14) + bong(6, 24, ['Tiền không co,', 'giá thì lên.', 'Đó là lạm phát!'], 102, 82) },
    ]],
    // Bài 3. Ngân hàng tạo ra tiền gửi (dự trữ 3 %)
    b3: ['Truyện tranh: cô Mi gửi 100 triệu. Ngân hàng giữ lại 3 triệu, cho anh Tôn vay 97 triệu mua thép. Cửa hàng thép đem 97 triệu gửi ngân hàng khác. Cộng lại, tiền gửi trong hệ thống đã là 197 triệu từ 100 triệu ban đầu.', [
      { nhan: 'Gửi tiền', ve: ng('mi-dung', 44) + NGAN_HANG(124, 140, 'Ngân hàng A', .9) + TIEN(120, 86, '100 tr', 8) + bong(6, 26, ['Em gửi', '100 triệu nha!'], 40, 78) },
      { nhan: 'Cho vay', ve: NGAN_HANG(46, 140, 'Ngân hàng A', .8) + ng('ton-like', 128, { lat: 1 }) + GIA(4, 112, 'giữ 3', -4, '#fff') + MUI(74, 100, 98, 100) + TIEN(50, 82, '97 tr', -6) + bong(70, 24, ['Vay 97 triệu', 'mua thép!'], 128, 76) },
      { nhan: 'Tiệm thép', nen: PHONG('#e6f2ea'), ve: ng('ton-chi', 44) + NGAN_HANG(126, 146, 'Ngân hàng B', .8) + TIEN(120, 96, '97 tr', 10) + bong(6, 26, ['Tiệm thép gửi 97', 'vào ngân hàng B'], 44, 78) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-la', 120, { lat: 1 }) + hu(56, 116, '197 triệu!', 14) + bong(8, 26, ['Ơ, tiền gửi', 'tự nhiều thêm?'], 112, 80) + T(50, 164, 'tiền gửi', { co: 12.5 }) + T(50, 180, 'cả hệ thống', { co: 12.5 }) },
    ]],
    // Bài 4. Chi phí cơ hội
    b4: ['Truyện tranh: anh Tôn tốt nghiệp, phân vân đi làm ngay với lương 12 triệu mỗi tháng hay học tiếp 2 năm với học phí 40 triệu mỗi năm. Cô Mi nhắc: giá thật của việc học tiếp gồm cả học phí và tiền lương bỏ lỡ.', [
      { nhan: 'Tốt nghiệp', nen: PHO(), ve: ng('ton-nghi', 118, { lat: 1 }) + `<g ${net}><path d="M44 196V96" stroke-width="4"/><path d="M8 96h62l8 10 -8 10H8z" fill="#fff6c8"/><path d="M80 126H18l-8 10 8 10h62z" fill="#cfe6f2"/></g>` + T(40, 111, 'Đi làm', { co: 12 }) + T(48, 141, 'Học tiếp', { co: 12 }) + bong(22, 24, ['Đi làm ngay', 'hay học tiếp?'], 112, 78, { nghi: 1 }) },
      { nhan: 'Đi làm ngay', nen: PHONG('#e6f2ea'), ve: ng('ton-like', 50) + VI(126, 150, 1) + GIA(92, 104, '12 tr/tháng', -6) + bong(10, 26, ['Có lương', 'từ năm đầu!'], 50, 78) },
      { nhan: 'Học tiếp 2 năm', nen: PHONG('#e6eefb'), ve: ng('ton-buon', 46) + SACH(124, 160) + T(124, 116, 'học phí', { co: 12 }) + GIA(84, 136, '40 tr/năm', -4) + bong(8, 26, ['Hai năm không', 'có đồng lương...'], 46, 78) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-loa', 116, { lat: 1 }) + bong(4, 24, ['Giá thật = học phí', '+ lương bỏ lỡ.', 'Gọi là chi phí', 'cơ hội!'], 108, 96) },
    ]],
    // Bài 11. Bong bóng
    b11: ['Truyện tranh: chậu cây cảnh đáng khoảng 10 triệu. Tin đồn lan ra, giá lên 80 triệu, ai cũng mua để bán lại. Rồi hết người mua mới, giá vỡ. Người mua sau cùng ôm chậu cây chỉ còn bán được khoảng 12 triệu.', [
      { nhan: 'Tháng 1', ve: ng('ton-nghi', 46) + CHAU(128, 192, .85) + GIA(80, 104, '10 triệu', -6) + bong(8, 26, ['Cây đẹp, đáng', 'chừng 10 triệu.'], 46, 78) },
      { nhan: 'Tháng 8', nen: PHONG('#fff1d6'), ve: ng('mi-reo', 118, { lat: 1 }) + CHAU(40, 194, .8) + GIA(2, 112, '80 triệu', -10, '#ffd5cc') + bong(32, 24, ['Mua ngay,', 'mai bán 100!'], 110, 76) },
      { nhan: 'Tháng 12', nen: PHONG('#ffe4dc'), ve: CHAU(86, 184, 1.1) + hu(86, 82, 'BỤP!', 28, '#ffd23f', -10) + bong(8, 150, ['Hết người mua mới'], 60, 150) },
      { ve: ng('ton-buon', 50) + CHAU(130, 194, .8) + GIA(88, 108, '12 triệu', -6) + bong(8, 26, ['Mua đỉnh rồi,', 'ôm cây về...'], 48, 78) },
    ]],
    // Bài 13. Lương gộp, lương về tay
    b13: ['Truyện tranh: hợp đồng của anh Tôn ghi lương 20 triệu, nhưng tài khoản chỉ nhận 17,78 triệu. Cô Mi chỉ ra hai khoản bị trừ trước: 2,1 triệu bảo hiểm và 120 nghìn thuế thu nhập cá nhân, rồi giải thích mỗi khoản dùng vào việc gì.', [
      { nhan: 'Ký hợp đồng', ve: ng('ton-like', 48) + GIAY(94, 98, 70, ['HỢP ĐỒNG', 'Lương', '20 triệu'], { q: 6 }) + bong(8, 26, ['Lương 20 triệu', 'mỗi tháng!'], 48, 78) },
      { nhan: 'Ngày nhận lương', nen: PHONG('#ffe9e2'), ve: ng('ton-hoang', 48) + DT(126, 130, ['Tài khoản', '+17,78 tr']) + bong(8, 26, ['Ơ, sao chỉ', 'có 17,78 triệu?'], 48, 78) },
      { ve: ng('mi-dung', 40) + GIAY(54, 88, 114, ['Lương|20 tr', 'Bảo hiểm|−2,1 tr', 'Thuế|−0,12 tr', 'Về tay|17,78 tr']) + bong(4, 24, ['Bị trừ hai', 'khoản trước!'], 38, 76) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-reo', 118, { lat: 1 }) + XU(34, 160, 12) + XU(56, 176, 10) + bong(4, 24, ['Bảo hiểm lo lúc', 'ốm, lúc về già.', 'Thuế làm đường,', 'trường học!'], 110, 100) },
    ]],
    // Bài 14. Thuế trong giá hàng
    b14: ['Truyện tranh: cô Mi mua ly cà phê 33 nghìn. Hóa đơn ghi giá 30 nghìn cộng 3 nghìn thuế giá trị gia tăng 10 %. Anh Tôn giải thích quán chỉ nộp hộ, người uống mới là người chịu thuế, và tiền thuế góp lại thành đường sá, cầu cống.', [
      { nhan: 'Quán cà phê', ve: ng('mi-dt', 48) + LY(128, 180, 1.2) + GIA(94, 104, '33.000 đ', -6) + bong(8, 26, ['Cho em một', 'ly cà phê sữa!'], 48, 78) },
      { nhan: 'Hóa đơn', nen: PHONG('#fff6e0'), ve: ng('mi-la', 36, { c: 230, dinh: 96 }) + GIAY(38, 44, 128, ['Giá|30.000', 'Thuế 10 %|3.000', 'Tổng|33.000'], { q: 3 }) + hu(96, 158, '3.000 đ thuế!', 12.5) },
      { nen: PHONG('#e6eefb'), ve: ng('ton-chi', 118, { lat: 1 }) + LY(40, 180, 1) + bong(4, 24, ['Quán nộp hộ, người', 'uống mới là người', 'chịu thuế đó.'], 110, 88) },
      { nen: PHO(), ve: ng('ton-like', 40, { c: 200, dinh: 96 }) + ng('mi-reo', 130, { c: 190, dinh: 100, lat: 1 }) + bong(20, 24, ['Góp lại thành', 'đường, thành cầu!'], 84, 64) },
    ]],
    // Bài 15. Quản lý chi tiêu
    b15: ['Truyện tranh: ngày lương về anh Tôn có 12 triệu và tiêu thoải mái: trà sữa, quần áo, đồ ăn giao tận nơi. Tới ngày 25 chỉ còn 300 nghìn. Cô Mi khuyên cất phần để dành ngay khi lương về, rồi mới tiêu phần còn lại.', [
      { nhan: 'Ngày 5', ve: ng('ton-like', 48) + VI(126, 150, 1.1) + GIA(92, 102, '12 triệu', -6) + bong(8, 26, ['Lương về rồi,', 'tiêu thôi!'], 48, 78) },
      { nhan: 'Ngày 6 tới 20', nen: PHONG('#fff1d6'), ve: LY(38, 100, .9, true) + TUI(128, 118, 1.1) + HOP(44, 172, 1) + GIA(2, 130, '−45k', -8, '#ffd5cc') + GIA(78, 66, '−600k', 6, '#ffd5cc') + GIA(76, 166, '−120k', -4, '#ffd5cc') },
      { nhan: 'Ngày 25', nen: PHONG('#ffe4dc'), ve: ng('ton-buon', 48) + VI(126, 160, 1.1, false) + bong(8, 26, ['Còn có', '300 nghìn...'], 48, 78) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-dt', 118, { lat: 1 }) + HEO(44, 168, .9) + TIEN(44, 128, '2,4 tr', -8) + bong(4, 24, ['Lương về thì cất', 'phần để dành', 'trước, rồi mới tiêu!'], 110, 92) },
    ]],
    // Bài 16. Trả tối thiểu thẻ tín dụng
    b16: ['Truyện tranh: anh Tôn quẹt thẻ tín dụng mua điện thoại 20 triệu, mỗi tháng chỉ trả tối thiểu 5 %. Bảy năm sau vẫn còn nợ, và tổng tiền đã trả lên gần 37 triệu. Cô Mi giải thích lãi tính trên cả số còn nợ, chỉ trả đủ mới thoát.', [
      { nhan: 'Mua điện thoại', ve: ng('ton-like', 48) + THE(130, 92, -12) + DT(128, 160, ['', ''], .5) + GIA(70, 130, '20 triệu', -4) + bong(8, 26, ['Mỗi tháng trả', '5 % thôi mà!'], 48, 78) },
      { nhan: 'Nhiều năm sau', nen: PHONG('#e6eefb'), ve: ng('ton-nghi', 118, { lat: 1 }) + LICH(36, 108, '2030', 'NĂM') + LICH(48, 166, '2033', 'NĂM') + bong(8, 24, ['Trả đều mà sao', 'còn nợ hoài?'], 112, 78, { nghi: 1 }) },
      { nen: PHONG('#ffe4dc'), ve: ng('ton-hoang', 48) + hu(120, 116, 'gần 37 tr', 13) + bong(6, 24, ['Máy 20 triệu', 'mà trả tới 37?'], 48, 78) },
      { nen: PHONG('#efe6ff'), ve: ng('mi-loa', 116, { lat: 1 }) + THE(42, 160, 8) + bong(4, 24, ['Lãi tính trên cả', 'số còn nợ. Trả', 'đủ mới thoát!'], 108, 90) },
    ]],
  };
  const veTruyen = (goc) => {
    for (const o of $$('.tranh-ve[data-tv]', goc)) {
      if (o.dataset.xong) continue;
      const [nhanTruyen, khung] = TRUYEN[o.dataset.tv];
      o.innerHTML = `<svg viewBox="0 0 360 418" role="img" aria-label="${nhanTruyen}">${truyen(o.dataset.tv, khung)}</svg>`;
      o.dataset.xong = 1;
    }
  };
  for (const s of $$('main > section.bai')) if ($('.tranh-ve[data-tv]', s)) (HINH[s.id] ||= []).push(() => veTruyen(s));

  // ---------- Bài 13. Phiếu lương: bảo hiểm, giảm trừ, thuế lũy tiến ----------
  /* Bảo hiểm người lao động: 8 % BHXH + 1,5 % BHYT tính trên lương, trần 50,6 triệu (20 × lương cơ sở 2,53 triệu);
     1 % BHTN, trần 106,2 triệu (20 × lương tối thiểu vùng I 5,31 triệu).
     Thu nhập tính thuế = lương − bảo hiểm − giảm trừ (15,5 + 6,2 × người phụ thuộc; cách cũ 11 + 4,4).
     Thuế lũy tiến từng phần: mỗi bậc chỉ đánh trên phần nằm trong bậc. */
  {
    const mp = $('#mp-13'), dat = thuThach(mp, 13), hop = $('.bac-thue', mp);
    const BAC = { moi: [[10, 5], [30, 10], [60, 20], [100, 30], [Infinity, 35]], cu: [[5, 5], [10, 10], [18, 15], [32, 20], [52, 25], [80, 30], [Infinity, 35]] };
    const GT = { moi: [15.5, 6.2], cu: [11, 4.4] };
    const tr = (x) => (Math.round(x * 100) / 100).toLocaleString('vi-VN', { maximumFractionDigits: 2 }) + ' tr';
    const ve = () => {
      const g = gia(mp, 'g'), n = gia(mp, 'n'), l = chon(mp, 'luat');
      const bh = 0.095 * Math.min(g, 50.6) + 0.01 * Math.min(g, 106.2), [a, b] = GT[l], tt = Math.max(0, g - bh - a - b * n);
      let thue = 0, d = 0; const dong = [];
      for (const [c, r] of BAC[l]) { const phan = Math.max(0, Math.min(tt, c) - d); thue += phan * r / 100; dong.push({ d, c, r, phan, tien: phan * r / 100 }); d = c; }
      const net = g - bh - thue;
      ra(mp, { g: vn(g, g % 1 ? 1 : 0) + ' triệu', n: n + ' người' });
      so(mp, { bh: tr(bh), tt: tr(tt), thue: thue >= 1 ? vn(thue, 2) + ' triệu' : thue ? vn(thue * 1000, 0) + ' nghìn' : '0 đồng', net: vn(net, 2) + ' triệu' });
      mp.style.setProperty('--ve', net / g * 100 + '%'); mp.style.setProperty('--bh', bh / g * 100 + '%'); mp.style.setProperty('--th', thue / g * 100 + '%');
      const bq = thue / g * 100;
      hop.innerHTML = `<p>Bậc thuế cao nhất chạm tới: <b>${tt ? dong.filter(x => x.phan > 0).pop().r + ' %' : 'chưa tới bậc nào'}</b>. Thuế chỉ bằng <b>${vn(bq, 2)} %</b> lương gộp.</p>` +
        dong.map(x => `<div class="bac${x.phan ? ' co' : ''}"><span>${x.c === Infinity ? 'trên ' + x.d : x.d + '–' + x.c} tr · ${x.r} %</span><i style="--w:${x.c === Infinity ? (x.phan ? 100 : 0) : x.phan / (x.c - x.d) * 100}%"></i><b>${x.tien ? vn(x.tien * 1000, 0) + ' nghìn' : '–'}</b></div>`).join('');
      dat(l === 'moi' && n === 1 && g === 24 && thue === 0);
    };
    dang(mp, 'bai-13', ve);
  }

  // ---------- Bài 14. Thuế giá trị gia tăng trong ly cà phê ----------
  /* Giá bán = giá trước thuế × (1 + t). Thuế mỗi ly = giá trước thuế × t. Một năm = thuế mỗi ly × số ly mỗi tháng × 12. */
  {
    const mp = $('#mp-14'), dat = thuThach(mp, 14), hien = $('.canh', mp);
    const ve = () => {
      const g = gia(mp, 'g'), l = gia(mp, 'l'), t = +chon(mp, 'ts') / 100, ban = g * (1 + t), thue = g * t;
      ra(mp, { g: g + ' nghìn', l: l + ' ly' });
      so(mp, { ban: vn(ban, ban % 1 ? 1 : 0) + ' nghìn', thue: vn(thue * 1000, 0) + ' đồng', nam: vn(thue * l * 12 / 1000, 2) + ' triệu' });
      const hT = 150 * thue / ban;          // chiều cao phần thuế trong ly cao 150
      hien.innerHTML = `<svg viewBox="0 0 320 210" role="img" aria-label="Ly cà phê giá ${vn(ban, 1)} nghìn, phần trên cùng là thuế ${vn(thue, 1)} nghìn">
        <defs><clipPath id="ly14"><path d="M90 40h110l-12 160h-86z"/></clipPath></defs>
        <g clip-path="url(#ly14)"><rect x="80" y="40" width="130" height="170" fill="#c99a6b"/><rect x="80" y="${(40 + 10).toFixed(1)}" width="130" height="${hT.toFixed(1)}" fill="#ff8f7a"/></g>
        <path d="M90 40h110l-12 160h-86z" fill="none" stroke="#3a2b20" stroke-width="3" stroke-linejoin="round"/><path d="M84 40h122" stroke="#3a2b20" stroke-width="5" stroke-linecap="round"/>
        <path d="M206 ${(50 + hT / 2).toFixed(1)}h30" stroke="#b3402e" stroke-width="2"/><path d="M206 130h30" stroke="#7a4a2a" stroke-width="2"/>
        <text x="240" y="${(54 + hT / 2).toFixed(1)}" font-size="13" font-weight="700" fill="#b3402e">Thuế ${vn(thue, 1)}k</text>
        <text x="240" y="134" font-size="13" font-weight="700" fill="#5e4835">Quán ${g}k</text>
        <text x="145" y="24" text-anchor="middle" font-size="15" font-weight="800" fill="#3a2b20">${vn(ban, ban % 1 ? 1 : 0)} nghìn</text></svg>`;
      dat(t === 0.1 && Math.abs(ban - 33) < 1e-9);
    };
    dang(mp, 'bai-14', ve);
  }

  // ---------- Bài 15a. Chia lương 50/30/20 ----------
  /* Để dành = lương về tay − thiết yếu − mong muốn. Quỹ khẩn cấp mục tiêu = 3 × chi thiết yếu; số tháng = quỹ ÷ để dành. */
  {
    const mp = $('#mp-15'), dat = thuThach(mp, 15);
    const ve = () => {
      const t = gia(mp, 't'), ty = gia(mp, 'a') + gia(mp, 'b') + gia(mp, 'c'), mm = gia(mp, 'd') + gia(mp, 'e'), dd = t - ty - mm;
      ra(mp, { t: vn(t, t % 1 ? 1 : 0) + ' triệu', ...Object.fromEntries(['a', 'b', 'c', 'd', 'e'].map(k => [k, vn(gia(mp, k), 1) + ' tr'])) });
      const pt = (x) => vn(x / t * 100, 0) + ' %';
      so(mp, { ty: `${vn(ty, 1)} tr · ${pt(ty)}`, mm: `${vn(mm, 1)} tr · ${pt(mm)}`, dd: dd >= 0 ? `${vn(dd, 1)} tr · ${pt(dd)}` : `Thiếu ${vn(-dd, 1)} tr`, quy: dd > 0.05 ? Math.ceil(3 * ty / dd) + ' tháng' : 'Chưa để dành được' });
      const tong = Math.max(t, ty + mm);
      mp.style.setProperty('--ty', ty / tong * 100 + '%'); mp.style.setProperty('--mm', mm / tong * 100 + '%'); mp.style.setProperty('--dd', Math.max(0, dd) / tong * 100 + '%');
      $('.phieu.chia', mp).classList.toggle('am', dd < 0);
      dat(t === 12 && ty <= 6 + 1e-9 && dd >= 2.4 - 1e-9);
    };
    dang(mp, 'bai-15', ve);
  }

  // ---------- Bài 15b. Bài toán ly trà sữa ----------
  /* Mỗi tháng c = giá × số ly mỗi tuần × 52 ÷ 12. Gửi đều cuối mỗi tháng, lãi tháng j = lãi năm ÷ 12:
     sau 120 tháng có c × ((1 + j)^120 − 1) ÷ j (j = 0 thì c × 120). */
  {
    const mp = $('#mp-15b');
    const ve = () => {
      const g = gia(mp, 'g'), s = gia(mp, 's'), l = gia(mp, 'l'), c = g * s * 52 / 12 / 1000, j = l / 1200;
      const muoi = j ? c * ((1 + j) ** 120 - 1) / j : c * 120;
      ra(mp, { g: g + ' nghìn', s: s + ' ly', l: vn(l, 1) + ' %' });
      so(mp, { thang: vn(c * 1000, 0) + ' nghìn', nam: vn(c * 12, 1) + ' triệu', muoi: vn(muoi, 0) + ' triệu' });
    };
    dang(mp, 'bai-15', ve);
  }

  // ---------- Bài 16. Trả nợ thẻ tín dụng ----------
  /* Mỗi tháng: nợ ← nợ × (1 + j), j = lãi năm ÷ 12; rồi trả p. Trả tối thiểu: p = max(phần trăm × nợ, 0,2 triệu), không quá số nợ.
     Trả cố định: p = số cố định. Nếu p không lớn hơn lãi tháng đầu thì nợ không bao giờ giảm. */
  {
    const mp = $('#mp-16'), dat = thuThach(mp, 16);
    const chay_ = (N, j, cach, pt, t) => {
      let B = N, tong = 0; const d = [N];
      for (let m = 0; m < 600 && B > 1e-6; m++) { B *= 1 + j; const p = Math.min(B, cach === 'tt' ? Math.max(B * pt / 100, 0.2) : t); B -= p; tong += p; d.push(B); }
      return { d, tong, het: B <= 1e-6 };
    };
    const ve = () => {
      const N = gia(mp, 'n'), l = gia(mp, 'l'), pt = gia(mp, 'p'), t = gia(mp, 't'), cach = chon(mp, 'cach'), j = l / 1200;
      ra(mp, { n: N + ' triệu', l: l + ' %', p: pt + ' %', t: vn(t, 1) + ' triệu' });
      const khong = cach === 'cd' && t <= N * j;
      const k = chay_(N, j, cach, pt, t), m = k.d.length - 1;
      if (khong || !k.het) so(mp, { thang: 'Không bao giờ', tong: '–', lai: 'Tiền trả không đủ đắp lãi' });
      else so(mp, { thang: m >= 24 ? `${vn(m / 12, 1)} năm` : m + ' tháng', tong: vn(k.tong, 1) + ' triệu', lai: vn(k.tong - N, 1) + ' triệu' });
      const M = Math.min(khong || !k.het ? 120 : m, 600), f = (x) => { const i = Math.floor(x), r = x - i; return i >= k.d.length - 1 ? k.d[Math.min(i, k.d.length - 1)] ?? 0 : k.d[i] + (k.d[i + 1] - k.d[i]) * r; };
      const buoc = M > 60 ? 12 : M > 24 ? 6 : M > 12 ? 3 : 1;
      veBieuDo($('.bd', mp), { ten: 'Số còn nợ theo tháng', x: [0, M, buoc, 'Tháng'], y: [0, nice(Math.max(...k.d.slice(0, M + 1)) * 1.05), nice(N / 4), 'Triệu đồng'], tx: 0, ty: 1, trai: 44, dv: ' triệu',
        day: [{ ten: 'Số còn nợ', mau: 2, f }], bang: Array.from({ length: 9 }, (_, i) => Math.round(i * M / 8)) });
      dat(cach === 'cd' && N === 20 && l === 30 && k.het && m <= 12 && t <= 2 + 1e-9);
    };
    dang(mp, 'bai-16', ve);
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
  const daXong = () => doc('hlt-kt-xong', []);
  const veTienDo = () => {
    const x = daXong(), n = $$('.duong li[data-bai]'), tong = $$('.duong li').length;
    for (const li of n) li.classList.toggle('xong', x.includes(+li.dataset.bai));
    $('#kt-dem').textContent = `${x.length}/${tong} bài đã học · ${n.length} bài đã viết`;
    const sau = n.find(li => !x.includes(+li.dataset.bai)) || n[0];
    $('#kt-tiep').href = '#bai-' + sau.dataset.bai; $('#kt-tiep b').textContent = `Bài ${sau.dataset.bai}. ${$('.nd-chu b', sau).textContent}`;
    $('#kt-tiep small').textContent = x.length === n.length ? 'Đã học hết, xem lại từ đầu' : x.length ? 'Học tiếp' : 'Bắt đầu từ đây';
    for (const b of $$('.xong-bai')) { const c = x.includes(+b.dataset.bai); b.innerHTML = c ? ic('check') + ' Đã học bài này' : ic('circle-check-big') + ' Xong bài này'; b.setAttribute('aria-pressed', c); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.xong-bai'); if (!b) return;
    const n = +b.dataset.bai, x = daXong(), co = x.includes(n);
    ghi('hlt-kt-xong', co ? x.filter(k => k !== n) : [...x, n]); veTienDo(); if (!co) mung(b);
  });
  const mo = () => {
    const ma = location.hash.slice(1), trang = $$('main > section.bai').find(s => s.id === ma) || $('#lo-trinh');
    for (const s of $$('main > section.bai')) s.classList.toggle('hien', s === trang);
    const nhom = /^bai-/.test(trang.id) ? 'lo-trinh' : trang.id;
    for (const a of $$('[data-trang]')) a.dataset.trang === nhom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = trang.dataset.ten ? trang.dataset.ten + ' · Kinh tế dễ hiểu' : 'Kinh tế dễ hiểu';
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

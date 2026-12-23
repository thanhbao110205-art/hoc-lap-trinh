/* =========================================================
   vat-ly.js — Trang Vật lý: chuyển bài, công thức, câu hỏi, biểu đồ và 6 mô phỏng.
   1. Công thức: viết mã TeX trong <span class="ct">…</span>, tệp này vẽ ra phân số, căn, chỉ số.
   2. Biểu đồ: hàm veBieuDo dùng chung cho mọi bài (rê hoặc chạm để đọc số, có bảng số liệu).
   3. Mỗi mô phỏng là một khối { … } riêng, công thức tính nằm ở đầu khối.
   Số liệu và công thức có nguồn ghi ở cuối mỗi bài trong vat-ly.html.
   ========================================================= */
{
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)];
  const ic = (t) => `<svg class="ic" aria-hidden="true"><use href="#i-${t}"/></svg>`;
  const vn = (x, n = 2) => x.toLocaleString('vi-VN', { minimumFractionDigits: n, maximumFractionDigits: n });
  const kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const doc = (k, m) => { try { return JSON.parse(localStorage.getItem(k)) ?? m; } catch (e) { return m; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = 9.81;                                      // gia tốc rơi tự do ở Trái Đất, m/s²

  // ---------- 1. Công thức ----------
  const DAU = { pi: 'π', gamma: 'γ', lambda: 'λ', Delta: 'Δ', zeta: 'ζ', tau: 'τ', times: '×', approx: '≈', sim: '∼', leq: '≤', geq: '≥' };
  const QUAN = '=≈∼≤≥<>×+−';
  const veCT = (s) => {
    let i = 0;
    const nhom = () => { let r = ''; if (s[i] === '{') { i++; while (i < s.length && s[i] !== '}') r += mot(); i++; } else r = mot(); return r; };
    const mot = () => {
      const c = s[i++];
      if (c === '\\') {
        let t = ''; while (/[a-zA-Z]/.test(s[i] || '')) t += s[i++];
        if (t === 'frac') { const a = nhom(), b = nhom(); return `<span class="ps"><span>${a}</span><span>${b}</span></span>`; }
        if (t === 'sqrt') return `<span class="can"><svg viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0 12L2.6 10.6L6 20L10 0"/></svg><span>${nhom()}</span></span>`;
        if (t === 'text') { let r = ''; i++; while (s[i] !== '}') r += s[i++]; i++; return r === ' ' ? '&nbsp;' : r; }
        if (s[i] === ' ') i++;
        const d = DAU[t] || t; return QUAN.includes(d) ? `<span class="q">${d}</span>` : d;
      }
      if (c === '_') return `<span class="cs">${nhom()}</span>`;
      if (c === '^') return `<span class="cm">${nhom()}</span>`;
      if (c === '{') { i--; return nhom(); }
      if (c === '-') return '<span class="q">−</span>';
      if (c === '.') return '<span class="cham">.</span>';
      if (c === ' ') return '';
      return QUAN.includes(c) ? `<span class="q">${c}</span>` : c;
    };
    let r = ''; while (i < s.length) r += mot(); return r;
  };
  // Cắt công thức dài ở dấu =, ≈ (ngoài ngoặc) để màn hình hẹp thì xuống dòng đúng chỗ
  const catCT = (s) => {
    const ds = ['']; let sau = 0;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '{') sau++; if (s[i] === '}') sau--;
      if (!sau && ds.at(-1) && (s[i] === '=' || s.startsWith('\\approx', i))) ds.push('');
      ds[ds.length - 1] += s[i];
    }
    return ds;
  };
  for (const e of $$('.ct')) {
    const tex = e.textContent.trim(); e.dataset.tex = tex;
    e.setAttribute('role', 'math'); e.setAttribute('aria-label', e.dataset.doc || tex.replace(/\\text\{([^}]*)\}/g, '$1').replace(/\\frac\{(.*?)\}\{(.*?)\}/g, '$1 chia $2').replace(/\\sqrt/g, 'căn của ').replace(/\\times/g, ' nhân ').replace(/[\\{}]/g, ''));
    e.innerHTML = e.classList.contains('to') ? catCT(tex).map(d => `<span class="doan-ct">${veCT(d)}</span>`).join('') : veCT(tex);
  }
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('.chep'); if (!b) return;
    const tex = `\\[${b.closest('[data-ct],.khung-ct,li').querySelector('.ct').dataset.tex}\\]`;
    let duoc = true;
    try { await navigator.clipboard.writeText(tex); } catch (er) {
      const o = document.createElement('textarea'); o.value = tex; document.body.append(o); o.select(); duoc = document.execCommand('copy'); o.remove();
    }
    const cu = b.dataset.cu ||= b.innerHTML; b.innerHTML = duoc ? ic('check') + ' Đã chép' : 'Máy không cho chép'; setTimeout(() => { b.innerHTML = cu; }, 1800);
  });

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
    const p = $('.thu-thach', mp), daCo = doc('hlt-vl-thach', []);
    const xong = (vui) => { p.classList.add('dat'); $('.kq', p).textContent = ' ' + p.dataset.dat; if (vui) mung(p); };
    if (daCo.includes(ma)) xong(false);
    return (dat) => { if (!dat || p.classList.contains('dat')) return; xong(true); const d = doc('hlt-vl-thach', []); if (!d.includes(ma)) ghi('hlt-vl-thach', [...d, ma]); };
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

  // ---------- Bài 1. Rơi tự do: t = căn(2h/g), v = căn(2gh) ----------
  {
    const mp = $('#mp-1'), dat = thuThach(mp, 1), hien = $('.canh', mp), TEN = { 9.81: 'Trái Đất', 3.71: 'Sao Hỏa', 1.62: 'Mặt Trăng' };
    const NHA = 60;                                    // chiều cao lớn nhất trên hình, m
    const ve = (y = null) => {
      const h = +$('[name=h]', mp).value, g = +chon(mp, 'g'), t = Math.sqrt(2 * h / g), v = Math.sqrt(2 * g * h), Y = (m) => 206 - m / NHA * 176;
      $('[data-ra=h]', mp).textContent = vn(h, 1) + ' m';
      so(mp, { t: vn(t) + ' s', v: vn(v, 1) + ' m/s', kmh: vn(v * 3.6, 0) + ' km/h' });
      const m = y == null ? h : y, D = Y(m);
      hien.innerHTML = `<svg viewBox="0 0 340 226" role="img" aria-label="Viên gạch và chiếc lông rơi từ ${vn(h, 1)} m ở ${TEN[g]}, không có không khí">
        <rect y="206" width="340" height="20" fill="var(--dl3)" opacity=".45"/>${[0, 20, 40, 60].map(k => `<path d="M44 ${Y(k)}h10" stroke="var(--chu-phu)"/><text x="38" y="${Y(k) + 5}" text-anchor="end">${k} m</text>`).join('')}<path d="M54 30V206" stroke="var(--chu-phu)"/>
        <path d="M74 ${Y(h)}H250" stroke="var(--chu-phu)" stroke-dasharray="5 5"/>
        <rect x="100" y="${D - 14}" width="30" height="14" rx="2" fill="#c8562f" stroke="#7a2f17" stroke-width="2"/>
        <path d="M190 ${D - 2}q10-22 34-18q-4 20-34 18z" fill="#fff" stroke="#7d6c5a" stroke-width="2"/><path d="M186 ${D}l30-16" stroke="#7d6c5a" stroke-width="2"/>
        <text x="332" y="42" text-anchor="end">${TEN[g]}</text><text x="332" y="62" text-anchor="end">chân không</text></svg>`;
      dat(g === 9.81 && Math.abs(t - 3) < .02);
      if (y != null) return;
      const tM = 9;
      veBieuDo($('.bd', mp), { ten: 'Độ cao còn lại theo thời gian ở ba nơi', x: [0, tM, 1, 'Thời gian (s)'], y: [0, NHA, 20, 'Độ cao còn lại (m)'], tx: 1, ty: 1, dv: ' m', tenX: 'Thời gian (s)',
        day: [[9.81, 1], [3.71, 2], [1.62, 3]].map(([a, mau]) => ({ ten: TEN[a], mau, nhat: a !== g, f: (x) => { const c = h - a * x * x / 2; return c >= 0 ? c : null; }, nhan: null })),
        moc: { x: t, y: 0, mau: g === 9.81 ? 1 : g === 3.71 ? 2 : 3 }, bang: [0, 1, 2, 3, 4, 6, 8] });
    };
    noiNut(mp, () => { mp.lanChay = (mp.lanChay || 0) + 1; ve(); });
    $('.nut', mp).addEventListener('click', () => { const h = +$('[name=h]', mp).value, g = +chon(mp, 'g'); chay(mp, (t) => { const y = Math.max(0, h - g * t * t / 2); ve(y); return y === 0; }); });
    HINH[1] = ve;
  }

  // ---------- Bài 2. Định luật hai: a = F/m, đi 10 m từ đứng yên mất t = căn(2s/a) ----------
  {
    const mp = $('#mp-2'), dat = thuThach(mp, 2), hien = $('.canh', mp), S = 10;
    const ve = (s = 0) => {
      const F = +$('[name=F]', mp).value, m = +$('[name=m]', mp).value, a = F / m, t = Math.sqrt(2 * S / a), X = 40 + s / S * 240, gach = Math.round((m - 20) / 20);
      $('[data-ra=F]', mp).textContent = F + ' N'; $('[data-ra=m]', mp).textContent = m + ' kg';
      so(mp, { a: vn(a) + ' m/s²', t: vn(t) + ' s', v: vn(a * t, 1) + ' m/s' });
      hien.innerHTML = `<svg viewBox="0 0 340 170" role="img" aria-label="Xe ${m} kg được đẩy với hợp lực ${F} niu tơn"><path d="M0 136H340" stroke="var(--chu-phu)" stroke-width="2"/>
        <path d="M306 60V136" stroke="var(--dl2)" stroke-width="4" stroke-dasharray="7 5"/><text x="336" y="50" text-anchor="end">vạch 10 m</text>
        <g transform="translate(${X} 0)"><rect x="-26" y="102" width="52" height="16" rx="4" fill="#5b7a86" stroke="#2e444d" stroke-width="2"/><circle cx="-15" cy="126" r="9" fill="#3b2a20"/><circle cx="15" cy="126" r="9" fill="#3b2a20"/>
        ${Array.from({ length: gach }, (_, i) => `<rect x="${-23 + (i % 3) * 16}" y="${92 - Math.floor(i / 3) * 10}" width="14" height="9" fill="#c8562f" stroke="#7a2f17"/>`).join('')}
        </g><path d="M12 28h${(F / 300 * 170).toFixed(0)}" stroke="var(--dl1)" stroke-width="7"/><path d="M${12 + F / 300 * 170} 17l16 11l-16 11z" fill="var(--dl1)"/><text x="12" y="58">Hợp lực ${F} N</text></svg>`;
      dat(Math.abs(t - 4) < .03);
      if (s) return;
      veBieuDo($('.bd', mp), { ten: 'Gia tốc theo khối lượng khi giữ nguyên lực', x: [20, 200, 20, 'Khối lượng (kg)'], y: [0, 6, 1, 'Gia tốc (m/s²)'], tx: 0, ty: 2, trai: 28,
        day: [{ ten: `Lực ${F} N`, mau: 1, f: (x) => F / x }], moc: { x: m, y: a }, bang: [20, 40, 60, 80, 100, 150, 200] });
    };
    noiNut(mp, () => { mp.lanChay = (mp.lanChay || 0) + 1; ve(); });
    $('.nut', mp).addEventListener('click', () => { const a = +$('[name=F]', mp).value / +$('[name=m]', mp).value; chay(mp, (t) => { const s = Math.min(S, a * t * t / 2); ve(s || 1e-6); return s >= S; }); });
    HINH[2] = ve;
  }

  // ---------- Bài 3. Bảo toàn năng lượng: m.g.h = m.v²/2 + m.g.y + nhiệt ----------
  {
    const mp = $('#mp-3'), dat = thuThach(mp, 3), hien = $('.canh', mp), H2 = 15, D2 = 68;   // đỉnh hai cao 15 m, cách 68 m theo phương ngang (hình minh họa)
    const muot = (x) => (1 - Math.cos(Math.PI * kep(x, 0, 1))) / 2;
    const cao = (x, h) => x < 40 ? h * (1 - muot(x / 40)) : x < D2 ? H2 * muot((x - 40) / (D2 - 40)) : H2 * (1 - muot((x - D2) / 28));
    const XC = D2 + 28;
    const tinh = () => {
      const h = +$('[name=h]', mp).value, p = +$('[name=p]', mp).value / 100;
      let L = 0; const ds = [{ x: 0, l: 0, y: h }];
      for (let x = .5; x <= XC + 1e-9; x += .5) { const y = cao(x, h); L += Math.hypot(.5, y - ds.at(-1).y); ds.push({ x, l: L, y }); }
      const L2 = ds.find(d => d.x >= D2).l;            // mất đều theo quãng đường, tới đỉnh hai thì mất đúng p
      let dung = false;
      for (const d of ds) { d.nhiet = Math.min(1, p * d.l / L2); d.the = d.y / h; d.dong = 1 - d.nhiet - d.the;
        if (d.x < 40 && d.dong < 0) { d.nhiet = 1 - d.the; d.dong = 0; }      // sát đỉnh đầu dốc còn thoải, coi như tàu được đẩy nhẹ
        if (d.dong < -1e-9) dung = true; d.dung = dung; }
      return { h, p, ds, qua: h * (1 - p) > H2 + 1e-9 };
    };
    const ve = (vt = 0) => {
      const { h, p, ds, qua } = tinh(), d = ds[Math.min(vt, ds.length - 1)], X = (x) => 16 + x / XC * 308, Y = (y) => 190 - y / 42 * 160;
      $('[data-ra=h]', mp).textContent = vn(h, 1) + ' m'; $('[data-ra=p]', mp).textContent = vn(p * 100, 0) + ' %';
      const chan = ds.reduce((a, b) => b.x <= 40 ? b : a), vc = Math.sqrt(Math.max(0, 2 * G * h * (1 - chan.nhiet)));
      so(mp, { v: vn(vc, 1) + ' m/s', con: vn(h * (1 - p), 1) + ' m', kl: qua ? 'Qua được' : 'Không qua' });
      hien.innerHTML = `<svg viewBox="0 0 340 214" role="img" aria-label="Tàu lượn từ đỉnh ${vn(h, 1)} m, đỉnh hai 15 m"><path d="M${ds.map(q => `${X(q.x).toFixed(1)} ${Y(q.y).toFixed(1)}`).join('L')}L324 206H16Z" fill="var(--dl3)" opacity=".18"/>
        <path d="M${ds.map(q => `${X(q.x).toFixed(1)} ${Y(q.y).toFixed(1)}`).join('L')}" fill="none" stroke="var(--chu)" stroke-width="4"/>
        <path d="M16 ${Y(h * (1 - p))}H324" stroke="var(--dl2)" stroke-width="2" stroke-dasharray="6 5"/><text x="332" y="20" text-anchor="end">vạch đứt: còn lên được ${vn(h * (1 - p), 1)} m</text>
        <text x="${X(D2)}" y="205" text-anchor="middle">đỉnh hai 15 m</text>
        <g transform="translate(${X(d.x)} ${Y(d.y) - 9})"><rect x="-13" y="-9" width="26" height="14" rx="5" fill="#d94f3d" stroke="#7a2418" stroke-width="2"/><circle cx="-6" cy="6" r="4" fill="#3b2a20"/><circle cx="6" cy="6" r="4" fill="#3b2a20"/></g></svg>`;
      dat(qua && Math.round(p * 100) === 20 && h <= 19.01);
      if (vt) return;
      const tai = (x) => { const k = kep(x, 0, XC) / .5, a = ds[Math.floor(k)], b = ds[Math.ceil(k)], f = k % 1, n = (t) => a[t] + (b[t] - a[t]) * f; return { the: n('the'), dong: n('dong'), nhiet: n('nhiet') }; },
        cuoi = ds.find(q => q.dung)?.x ?? XC;
      veBieuDo($('.bd', mp), { ten: 'Năng lượng đổi dạng dọc đường ray', x: [0, qua ? 96 : Math.max(48, Math.floor(cuoi / 8) * 8), 8, 'Vị trí theo phương ngang (m)'], y: [0, 100, 25, 'Phần trăm năng lượng ban đầu'], tx: 0, ty: 0, dv: ' %', tenX: 'Vị trí (m)', chong: true,
        day: [{ ten: 'Thế năng', mau: 1, f: (x) => tai(x).the * 100 }, { ten: 'Động năng', mau: 2, f: (x) => Math.max(0, tai(x).dong) * 100 }, { ten: 'Nhiệt do ma sát', mau: 3, f: (x) => tai(x).nhiet * 100 }],
        bang: qua ? [0, 16, 40, 56, 68, 96] : [0, 16, 32, 40, 48] });
    };
    noiNut(mp, () => { mp.lanChay = (mp.lanChay || 0) + 1; ve(); });
    $('.nut', mp).addEventListener('click', () => {
      const { h, ds } = tinh(); let l = 0, truoc = 0;
      chay(mp, (t) => {
        const b = Math.min(.05, t - truoc); truoc = t; const i = Math.max(1, ds.findIndex(q => q.l >= l)), q = ds[i];
        if (l >= ds.at(-1).l) { ve(ds.length - 1); return true; }
        if (q.dung) { ve(i); return true; }
        l += Math.max(1.2, Math.sqrt(Math.max(0, 2 * G * h * q.dong))) * b * 1.6; ve(i); return false;   // chiếu nhanh gấp 1,6 lần; ở đỉnh cho tàu nhích nhẹ
      });
    });
    HINH[3] = ve;
  }

  // ---------- Bài 4. Cộng hưởng: D = 1/căn((1−r²)² + (2ζr)²), r = T nhà / T nền; T nhà ≈ 0,1.N ----------
  {
    const mp = $('#mp-4'), hien = $('.canh', mp), dat = thuThach(mp, 4), da = new Set();
    const D = (r, z) => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2);
    const lay = () => { const N = +$('[name=N]', mp).value, Tn = +$('[name=T]', mp).value, z = +chon(mp, 'z') / 100, T = .1 * N, r = T / Tn; return { N, Tn, z, T, r, d: D(r, z) }; };
    const veNha = (t) => {
      const { N, Tn, z, r, d } = lay(), w = 2 * Math.PI / Tn, pha = Math.atan2(2 * z * r, 1 - r * r), nen = 5 * Math.sin(w * t), lac = 3.2 * d * Math.sin(w * t - pha), cao = 13, Y = 196;
      const dx = (k) => nen + lac * k / N, goc = Array.from({ length: N + 1 }, (_, k) => [170 + dx(k), Y - k * cao]);
      hien.innerHTML = `<svg viewBox="0 0 340 220" role="img" aria-label="Nhà ${N} tầng rung khi nền rung chu kỳ ${vn(Tn, 1)} giây"><rect x="${40 + nen}" y="196" width="260" height="24" rx="3" fill="#a5794f"/>
        ${goc.slice(1).map(([x, y], k) => `<path d="M${goc[k][0] - 34} ${goc[k][1]}L${x - 34} ${y}H${x + 34}L${goc[k][0] + 34} ${goc[k][1]}Z" fill="var(--mat)" stroke="var(--dl1)" stroke-width="2.4"/><path d="M${x - 18} ${y + 7}h10M${x + 8} ${y + 7}h10" stroke="var(--dl2)" stroke-width="4"/>`).join('')}
        <text x="8" y="20">${N} tầng</text><text x="332" y="20" text-anchor="end">phóng đại ${vn(d, 1)} lần</text></svg>`;
    };
    const ve = () => {
      const { N, Tn, z, T, d } = lay();
      $('[data-ra=N]', mp).textContent = N + ' tầng'; $('[data-ra=T]', mp).textContent = vn(Tn, 1) + ' s';
      so(mp, { T: vn(T, 1) + ' s', d: vn(d, 1) + ' lần', kl: d > 3 ? 'Gần cộng hưởng' : d < 1.5 ? 'Khá yên' : 'Cần để ý' });
      if (Math.abs(Tn - .8) < .01 && z === .05 && d < 1.5) { da.add(T < Tn ? 'thap' : 'cao'); const k = $('.thu-thach .kq', mp); if (da.size === 1 && !$('.thu-thach', mp).classList.contains('dat')) k.textContent = ` Đã tìm được nhà ${T < Tn ? 'thấp' : 'cao'}, còn nhà ${T < Tn ? 'cao' : 'thấp'} nữa.`; dat(da.size === 2); }
      veNha(0);
      veBieuDo($('.bd', mp), { ten: 'Hệ số phóng đại theo chu kỳ của nhà', x: [0, 1.6, .2, 'Chu kỳ riêng của nhà (s)'], y: [0, 10, 2, 'Phóng đại (lần)'], lx: 1, tx: 2, ty: 1, dv: ' lần', trai: 30, tenX: 'Chu kỳ nhà (s)',
        day: [{ ten: `Tắt dần ${chon(mp, 'z')} %`, mau: 1, f: (x) => D(x / Tn, z) }], moc: { x: T, y: Math.min(10, d) }, bang: [.2, .4, .6, .8, 1, 1.2] });
    };
    noiNut(mp, ve);
    $('.nut', mp).addEventListener('click', () => { const tn = lay().Tn; chay(mp, (t) => { veNha(t); return t > Math.max(6, tn * 5); }); });
    HINH[4] = ve;
  }

  // ---------- Bài 5. Trời xanh: phần nắng còn lại = e^(−τ.m) ----------
  {
    const mp = $('#mp-5'), hien = $('.canh', mp), dat = thuThach(mp, 5);
    const tau = (l) => { const q = 1 / (l * l); return .008569 * q * q * (1 + .0113 * q + .00013 * q * q); };    // Hansen và Travis (1974), λ tính bằng µm
    const khoi = (g) => 1 / (Math.sin(g * Math.PI / 180) + .50572 * (g + 6.07995) ** -1.6364);                   // Kasten và Young (1989), g là độ cao mặt trời
    const con = (l, m) => Math.exp(-tau(l) * m);
    const mauBuoc = (l) => { const c = [[400, 118, 60, 200], [440, 60, 70, 235], [480, 30, 150, 235], [510, 40, 180, 90], [570, 215, 205, 40], [600, 240, 140, 30], [650, 225, 50, 40], [700, 170, 25, 25]]; let i = 0; while (i < c.length - 2 && l > c[i + 1][0]) i++; const k = (l - c[i][0]) / (c[i + 1][0] - c[i][0]); return `rgb(${[1, 2, 3].map(j => Math.round(c[i][j] + (c[i + 1][j] - c[i][j]) * k)).join(',')})`; };
    const ve = () => {
      const g = +$('[name=g]', mp).value, m = khoi(g), xanh = con(.45, m), luc = con(.55, m), doT = con(.7, m);
      $('[data-ra=g]', mp).textContent = vn(g, 1) + '°';
      so(mp, { m: vn(m, 1) + ' lần', x: vn(xanh * 100, 0) + ' %', d: vn(doT * 100, 0) + ' %' });
      const lon = Math.max(doT, luc, xanh), kenh = (v) => Math.round(255 * (v / lon) ** .6), troi = kep(g / 25, 0, 1), pha = (a, b) => a.map((x, i) => Math.round(x + (b[i] - x) * troi)).join(',');
      const sx = 60 + (90 - g) / 90 * 200, sy = 186 - Math.sin(g * Math.PI / 180) * 142;
      hien.innerHTML = `<svg viewBox="0 0 340 220" role="img" aria-label="Mặt trời cao ${vn(g, 1)} độ"><defs><linearGradient id="vl-troi" x2="0" y2="1"><stop offset="0" stop-color="rgb(${pha([58, 74, 128], [58, 132, 214])})"/><stop offset="1" stop-color="rgb(${pha([240, 142, 78], [176, 214, 240])})"/></linearGradient></defs>
        <rect width="340" height="220" fill="url(#vl-troi)"/><circle cx="${sx}" cy="${sy}" r="30" fill="rgb(${kenh(doT)},${kenh(luc)},${kenh(xanh)})" opacity=".35"/><circle cx="${sx}" cy="${sy}" r="19" fill="rgb(${kenh(doT)},${kenh(luc)},${kenh(xanh)})"/>
        <path d="M0 190h340v30H0z" fill="#3b2f26"/><path d="M20 190v-26h22v-14h20v40zM262 190v-46h26v18h22v28z" fill="#2a211a"/></svg>`;
      dat(xanh < .2 && doT > .5);
      veBieuDo($('.bd', mp), { ten: 'Phần ánh sáng còn lại theo bước sóng', x: [400, 700, 50, 'Bước sóng (nm)'], y: [0, 100, 25, 'Còn lại (%)'], tx: 0, ty: 0, dv: ' %', trai: 38,
        dai: (X, Y) => Array.from({ length: 60 }, (_, i) => `<rect x="${X(400 + i * 5).toFixed(1)}" y="${Y(0) + 1}" width="${(X(405) - X(400) + .6).toFixed(1)}" height="5" fill="${mauBuoc(402 + i * 5)}"/>`).join(''),
        day: [{ ten: 'Lúc này', mau: 2, f: (x) => con(x / 1000, m) * 100 }, { ten: 'Giữa trưa', mau: 1, nhat: true, f: (x) => con(x / 1000, 1) * 100 }], bang: [400, 450, 500, 550, 600, 650, 700] });
    };
    noiNut(mp, ve); HINH[5] = ve;
  }

  // ---------- Bài 6. Thời gian chậm lại: gamma = 1/căn(1 − β²), β = v/c ----------
  {
    const mp = $('#mp-6'), hien = $('.canh', mp), dat = thuThach(mp, 6), gam = (b) => 1 / Math.sqrt(1 - b * b);
    const ve = (t = null) => {
      const b = +$('[name=b]', mp).value, y = gam(b), nam = 10 / y;
      $('[data-ra=b]', mp).textContent = vn(b, 3) + ' c';
      so(mp, { g: vn(y), n: vn(nam) + ' năm', k: vn(b * 299792.458, 0) + ' km/s' });
      // Hai đồng hồ ánh sáng: 1 nhịp dưới đất dài 1,2 giây trên hình; nhịp trên tàu nhìn từ mặt đất dài gấp gamma lần
      const P = 1.2, tt = t ?? 0, zz = (q) => { const f = (q % 1 + 1) % 1; return f < .5 ? 2 * f : 2 - 2 * f; };
      const dh = (x, yy, q, ten, dem) => `<path d="M${x - 24} ${yy}h48M${x - 24} ${yy + 72}h48" stroke="var(--chu)" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${yy + 66 - 60 * zz(q)}" r="7" fill="var(--dl2)"/><text x="${x}" y="${yy + 98}" text-anchor="middle">${ten}: ${dem} nhịp</text>`;
      const xT = 60 + ((tt * b * 70 + 40) % 260);
      hien.innerHTML = `<svg viewBox="0 0 340 250" role="img" aria-label="Đồng hồ ánh sáng ở mặt đất và trên tàu"><g>${dh(60, 18, tt / P, 'Mặt đất', Math.floor(tt / P))}</g>
        <path d="M0 128H340" stroke="var(--vien)" stroke-width="2"/><g><rect x="${xT - 42}" y="138" width="84" height="84" rx="20" fill="var(--mat)" stroke="var(--dl1)" stroke-width="3"/>
        <path d="M${xT - 20} 146h40M${xT - 20} 212h40" stroke="var(--chu)" stroke-width="5" stroke-linecap="round"/><circle cx="${xT}" cy="${206 - 54 * zz(tt / P / y)}" r="7" fill="var(--dl2)"/></g>
        <text x="170" y="243" text-anchor="middle">Trên tàu: ${Math.floor(tt / P / y)} nhịp</text><text x="332" y="60" text-anchor="end">γ = ${vn(y)}</text></svg>`;
      dat(Math.abs(nam - 5) < .05);
      if (t != null) return;
      veBieuDo($('.bd', mp), { ten: 'Hệ số gamma theo tốc độ', x: [0, 1, .1, 'Tốc độ v/c'], y: [0, 8, 2, 'Hệ số γ (lần)'], lx: 1, tx: 2, ty: 2, trai: 28,
        day: [{ ten: 'Hệ số γ', mau: 1, f: (x) => x < .9999 ? gam(x) : null }], moc: { x: b, y: Math.min(8, y) }, bang: [.1, .3, .5, .6, .8, .866, .9, .99] });
    };
    noiNut(mp, () => { mp.lanChay = (mp.lanChay || 0) + 1; ve(); });
    $('.nut', mp).addEventListener('click', () => chay(mp, (t) => { ve(t); return t > 12; }));
    HINH[6] = ve;
  }

  // ---------- 4. Đoán trước, câu hỏi nhanh ----------
  document.addEventListener('click', (e) => {
    const d = e.target.closest('.doan button');
    if (d) { const o = d.closest('.doan'); for (const x of $$('button', o)) x.setAttribute('aria-pressed', x === d); $('.kq', o).textContent = 'Ghi lại rồi. Xem phim để biết bạn đoán trúng không nhé.'; return; }
    const b = e.target.closest('.quiz-lc button'); if (!b) return;
    const q = b.closest('.quiz'), dung = b.dataset.dung === '1';
    if (dung) { b.classList.add('dung'); for (const x of $$('.quiz-lc button', q)) x.disabled = true; $('.quiz-giai', q).hidden = false; mung(b); }
    else { b.classList.add('sai'); b.disabled = true; q.classList.add('lung-lay'); setTimeout(() => q.classList.remove('lung-lay'), 320); }
  });

  // ---------- 5. Lộ trình, tiến độ, chuyển bài ----------
  const daXong = () => doc('hlt-vl-xong', []);
  const veTienDo = () => {
    const x = daXong(), n = $$('.duong li[data-bai]');
    for (const li of n) li.classList.toggle('xong', x.includes(+li.dataset.bai));
    $('#vl-dem').textContent = `${x.length}/${n.length} bài đã học`;
    const sau = n.find(li => !x.includes(+li.dataset.bai)) || n[0];
    $('#vl-tiep').href = '#bai-' + sau.dataset.bai; $('#vl-tiep b').textContent = `Bài ${sau.dataset.bai}. ${$('.nd-chu b', sau).textContent}`;
    $('#vl-tiep small').textContent = x.length === n.length ? 'Đã học hết, xem lại từ đầu' : x.length ? 'Học tiếp' : 'Bắt đầu từ đây';
    for (const b of $$('.xong-bai')) { const c = x.includes(+b.dataset.bai); b.innerHTML = c ? ic('check') + ' Đã học bài này' : ic('circle-check-big') + ' Xong bài này'; b.setAttribute('aria-pressed', c); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.xong-bai'); if (!b) return;
    const n = +b.dataset.bai, x = daXong(), co = x.includes(n);
    ghi('hlt-vl-xong', co ? x.filter(k => k !== n) : [...x, n]); veTienDo(); if (!co) mung(b);
  });
  const mo = () => {
    const ma = location.hash.slice(1), trang = $$('main > section.bai').find(s => s.id === ma) || $('#lo-trinh');
    for (const s of $$('main > section.bai')) s.classList.toggle('hien', s === trang);
    const nhom = /^bai-/.test(trang.id) ? 'lo-trinh' : trang.id;
    for (const a of $$('[data-trang]')) a.dataset.trang === nhom ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    document.title = trang.dataset.ten ? trang.dataset.ten + ' · Vật lý trực quan' : 'Vật lý trực quan';
    scrollTo(0, 0);
    HINH[+trang.id.slice(4)]?.();
  };
  addEventListener('hashchange', mo);
  let hen; let rong = innerWidth;
  addEventListener('resize', () => { if (innerWidth === rong) return; rong = innerWidth; clearTimeout(hen); hen = setTimeout(() => { const s = $('section.bai.hien'); HINH[+s.id.slice(4)]?.(); }, 150); });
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

  // Thời lượng phim lấy từ tệp do bộ dựng phim ghi ra
  for (const e of $$('[data-dai]')) { const v = window.PHIM_VIDEO?.[e.dataset.dai]; if (v) e.textContent = Math.floor(v.giay / 60) + ':' + String(Math.floor(v.giay % 60)).padStart(2, '0'); }
  veTienDo(); mo();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}

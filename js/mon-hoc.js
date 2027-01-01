/* =========================================================
   mon-hoc.js — Phần dùng chung cho mọi môn: Lập trình, Vật lý, Kinh tế, Điện ảnh.
   1. Bảng chọn môn: bấm tên trang ở thanh trên hoặc nút "Môn học" ở thanh dưới,
      một tấm thẻ trượt từ dưới lên, kéo xuống hoặc bấm ra ngoài để đóng.
   2. Vuốt ngang: đang trong bài thì sang bài trước, bài sau.
      Đang ở trang lộ trình thì đổi sang môn kế bên.
   3. Chuyển trang mượt: trang cũ trượt ra, trang mới trượt vào (View Transitions),
      trang môn khác được tải sẵn ngay khi bạn chạm vào.
   4. Nhớ bài đang học của từng môn, để nút "Học tiếp" mở đúng chỗ.
   5. Thanh dưới tự ẩn khi cuộn xuống đọc, hiện lại khi cuộn lên.
   ========================================================= */
(() => {
  // ---------- 0. Icon riêng của phần này (bộ Lucide, giấy phép ISC) ----------
  const ICON = {
'landmark': '<path d="M10 18v-7" /> <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" /> <path d="M14 18v-7" /> <path d="M18 18v-7" /> <path d="M3 22h18" /> <path d="M6 18v-7" />',
    'code-xml': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    'orbit': '<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>',
    'coins': '<path d="M13.744 17.736a6 6 0 1 1-7.48-7.48"/><path d="M15 6h1v4"/><path d="m6.134 14.768.866-.5 2 3.464"/><circle cx="16" cy="8" r="6"/>',
    'clapperboard': '<path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    'telescope': '<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" /><path d="m13.56 11.747 4.332-.924" /><path d="m16 21-3.105-6.21" /><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" /><path d="m6.158 8.633 1.114 4.456" /><path d="m8 21 3.105-6.21" /><circle cx="12" cy="13" r="2" />',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'move-horizontal': '<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  };
  const ic = (t) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[t]}</svg>`;

  // ---------- 1. Danh sách môn. Thêm môn mới chỉ cần thêm một dòng ở đây ----------
  // khoa: chỗ trang của môn đó lưu danh sách bài đã học trong máy (localStorage)
  const MON = [
    { ma: 'lap-trinh', ten: 'Lập trình', tep: 'index.html', ic: 'code-xml', nen: '#e6f5c8', chu: '#00463c', mo: 'Code, AI, tính kết cấu bằng code', khoa: 'hlt-da-hoc', tong: 39 },
    { ma: 'vat-ly', ten: 'Vật lý', tep: 'vat-ly.html', ic: 'orbit', nen: '#d6e8ff', chu: '#1d4b86', mo: 'Rơi, lực, dao động, ánh sáng', khoa: 'hlt-vl-xong', tong: 6 },
    { ma: 'kinh-te', ten: 'Kinh tế', tep: 'kinh-te.html', ic: 'coins', nen: '#ffe6b3', chu: '#6e4300', mo: 'Giá cả, ngân hàng, công ty AI', khoa: 'hlt-kt-xong', tong: 16 },
    { ma: 'dien-anh', ten: 'Điện ảnh', tep: 'dien-anh.html', ic: 'clapperboard', nen: '#ffd7df', chu: '#7d1835', mo: 'Ngôn ngữ phim, tự quay video', khoa: 'hlt-dien-xong', tong: 13 },
    { ma: 'thien-van', ten: 'Thiên văn học', tep: 'thien-van.html', ic: 'telescope', nen: '#dcd6ff', chu: '#2e2470', mo: 'Mùa, Mặt Trăng, sao, vũ trụ', khoa: 'hlt-tv-xong', tong: 12, moi: true },
    { ma: 'kien-truc', ten: 'Kiến trúc', tep: 'kien-truc.html', ic: 'landmark', nen: '#ffd9c2', chu: '#7a3410', mo: 'Vòm, nhà cao tầng, nhà ở, cầu', khoa: 'hlt-ktr-xong', tong: 12, moi: true },
  ];
  const tep = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
  const dang = MON.find(m => m.tep === tep) || MON[0];
  const itDong = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const doc = (k, m) => { try { return JSON.parse(localStorage.getItem(k)) ?? m; } catch (e) { return m; } };
  const ghi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };
  const rung = (ms) => { try { navigator.vibrate?.(ms); } catch (e) { /* bỏ qua */ } };
  document.documentElement.dataset.mon = dang.ma;

  // ---------- 2. Nhớ bài đang học của môn này ----------
  const nhoBai = () => setTimeout(() => {
    if (!/^#bai-/.test(location.hash)) return;
    const cuoi = doc('hlt-mon-cuoi', {});
    cuoi[dang.ma] = { h: location.hash, t: document.title.split(' · ')[0] };
    ghi('hlt-mon-cuoi', cuoi);
  }, 80);
  addEventListener('hashchange', nhoBai); nhoBai();

  // Chuyển sang trang môn khác: ghi hướng trượt để trang mới trượt vào đúng phía
  const huongToi = (m) => MON.indexOf(m) >= MON.indexOf(dang) ? 'tien' : 'lui';
  const sangMon = (m, h = '') => { try { sessionStorage.setItem('mh-huong', huongToi(m)); } catch (e) { /* bỏ qua */ } location.href = m.tep + h; };

  // ---------- 3. Tấm thẻ chọn môn ----------
  const man = document.createElement('div');
  man.className = 'mh-man'; man.hidden = true;
  man.innerHTML = `<div class="mh-tam" role="dialog" aria-modal="true" aria-labelledby="mh-tieu-de">
    <div class="mh-keo"><span class="mh-tay"></span><div class="mh-dau"><h2 id="mh-tieu-de">Chọn môn học</h2>
    <button type="button" class="mh-dong" aria-label="Đóng">${ic('x')}</button></div></div>
    <ul class="mh-ds"></ul>
    <p class="mh-meo">${ic('move-horizontal')}<span>Trong bài, vuốt ngang để sang bài trước hoặc bài sau. Ở trang lộ trình, vuốt ngang để đổi môn.</span></p></div>`;
  document.body.append(man);
  const tam = man.querySelector('.mh-tam'), ds = man.querySelector('.mh-ds');

  const veDs = () => {
    const cuoi = doc('hlt-mon-cuoi', {});
    ds.innerHTML = MON.map(m => {
      const x = Math.min(m.tong, (doc(m.khoa, []) || []).length), p = Math.round(x / m.tong * 100), c = cuoi[m.ma], la = m === dang;
      return `<li style="--mn:${m.nen};--mc:${m.chu}"><a class="mh-the" href="${la ? '#lo-trinh' : m.tep}" data-mon="${m.ma}"${la ? ' aria-current="page"' : ''}>
        <span class="mh-o">${ic(m.ic)}</span>
        <span class="mh-chu"><b>${m.ten}${m.moi ? '<em>Mới</em>' : ''}${la ? '<em class="mh-dang">Đang xem</em>' : ''}</b><small>${m.mo}</small>
        <span class="mh-tien"><span class="mh-thanh"><i style="width:${p}%"></i></span>${x}/${m.tong} bài</span></span>
        ${ic('arrow-right')}</a>
        ${c ? `<a class="mh-tiep" href="${la ? c.h : m.tep + c.h}" data-mon="${m.ma}" data-h="${c.h}">Học tiếp: ${c.t.replace(/[<>&]/g, '')}</a>` : ''}</li>`;
    }).join('');
  };
  let truocDo = null;
  const mo = () => {
    veDs(); truocDo = document.activeElement;
    man.hidden = false; document.documentElement.classList.add('mh-khoa');
    requestAnimationFrame(() => requestAnimationFrame(() => man.classList.add('mo')));
    rung(6);
    setTimeout(() => (ds.querySelector('[aria-current]') || ds.querySelector('a'))?.focus({ preventScroll: true }), itDong ? 0 : 240);
  };
  const dong = () => {
    if (man.hidden) return;
    man.classList.remove('mo'); tam.style.transform = '';
    document.documentElement.classList.remove('mh-khoa');
    setTimeout(() => { man.hidden = true; }, itDong ? 0 : 260);
    truocDo?.focus?.({ preventScroll: true });
  };
  man.addEventListener('click', (e) => {
    if (e.target === man || e.target.closest('.mh-dong')) return dong();
    const a = e.target.closest('a[data-mon]'); if (!a) return;
    const m = MON.find(k => k.ma === a.dataset.mon);
    if (m === dang) { dong(); return; }               // cùng trang: để đường dẫn # tự chuyển
    e.preventDefault(); sangMon(m, a.dataset.h || '');
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') dong(); });
  // Kéo tấm thẻ xuống để đóng
  {
    const keo = man.querySelector('.mh-keo'); let y0 = null, dy = 0;
    keo.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; y0 = e.clientY; dy = 0; keo.setPointerCapture(e.pointerId); tam.style.transition = 'none'; });
    keo.addEventListener('pointermove', (e) => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); tam.style.transform = `translateY(${dy}px)`; });
    const tha = () => { if (y0 === null) return; y0 = null; tam.style.transition = ''; if (dy > 90) dong(); else tam.style.transform = ''; };
    keo.addEventListener('pointerup', tha); keo.addEventListener('pointercancel', tha);
  }

  // Nút mở: thay các liên kết sang trang khác ở thanh trên và thanh dưới bằng một nút "Môn học"
  for (const nav of document.querySelectorAll('.thanh-duoi, .thanh nav')) {
    for (const a of nav.querySelectorAll('a[href$=".html"]')) a.remove();
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mh-mo'; b.setAttribute('aria-haspopup', 'dialog');
    b.innerHTML = ic('layout-grid') + '<span>Môn học</span>';
    b.addEventListener('click', mo); nav.append(b);
    if (nav.classList.contains('thanh-duoi')) nav.style.gridTemplateColumns = `repeat(${nav.children.length},1fr)`;
  }
  // Tên trang ở thanh trên cũng mở bảng chọn môn
  const ten = document.querySelector('.thanh .ten');
  if (ten) {
    ten.insertAdjacentHTML('beforeend', `<span class="mh-xuong">${ic('chevron-down')}</span>`);
    ten.setAttribute('aria-haspopup', 'dialog'); ten.setAttribute('aria-label', dang.ten + '. Bấm để chọn môn khác');
    ten.addEventListener('click', (e) => { e.preventDefault(); mo(); });
  }

  // ---------- 4. Vuốt ngang ----------
  // Không bắt vuốt khi ngón tay bắt đầu trên ô nhập, thanh kéo, hình vẽ tương tác, khung code,
  // vùng cuộn ngang, hay sát mép màn hình (mép là cử chỉ "quay lại" của Android).
  const KHONG = 'input, textarea, select, pre, svg, canvas, video, iframe, [contenteditable], .kp, .phim, .cm-editor, .mh-man, .the-lat, [data-khong-vuot]';
  const cuonNgang = (el) => { for (; el && el !== document.body; el = el.parentElement) { if (el.scrollWidth > el.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return true; } return false; };
  const dich = (huong) => {   // huong 1: tới (vuốt sang trái), -1: lui (vuốt sang phải)
    const ma = location.hash.slice(1).split('/')[0], sec = ma && document.getElementById(ma);
    if (sec && /^bai-/.test(ma)) {
      const a = huong > 0 ? sec.querySelector('.dieu-huong a.sau, .cuoi-bai a.dam') : sec.querySelector('.dieu-huong a:not(.sau), .cuoi-bai a.nhat');
      if (!a) return null;
      const href = a.getAttribute('href');
      return { href, nhan: (a.querySelector('b') || a).textContent.trim().replace(/\s+/g, ' ').slice(0, 42), trang: href.startsWith('#') };
    }
    if (!ma || ma === 'lo-trinh') {
      const m = MON[(MON.indexOf(dang) + huong + MON.length) % MON.length];
      return { mon: m, nhan: m.ten, href: m.tep };
    }
    return null;
  };
  const goi = document.createElement('div'); goi.className = 'mh-goi'; goi.setAttribute('aria-hidden', 'true'); document.body.append(goi);
  const main = document.querySelector('main');
  let t0 = null;
  addEventListener('touchstart', (e) => {
    t0 = null;
    if (e.touches.length !== 1 || !man.hidden) return;
    const p = e.touches[0];
    if (p.clientX < 26 || p.clientX > innerWidth - 26) return;
    if (e.target.closest(KHONG) || cuonNgang(e.target)) return;
    t0 = { x: p.clientX, y: p.clientY, t: Date.now(), ngang: null, dx: 0 };
  }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (!t0) return;
    const p = e.touches[0], dx = p.clientX - t0.x, dy = p.clientY - t0.y;
    if (t0.ngang === null && Math.hypot(dx, dy) > 12) {
      t0.ngang = Math.abs(dx) > Math.abs(dy) * 1.6;
      if (t0.ngang) { t0.dich = dich(dx < 0 ? 1 : -1); t0.huong = dx < 0 ? 1 : -1; if (!t0.dich) { t0 = null; return; } }
    }
    if (!t0.ngang) { if (t0.ngang === false) t0 = null; return; }
    if ((dx < 0 ? 1 : -1) !== t0.huong) { t0.dx = 0; main.style.transform = ''; goi.className = 'mh-goi'; return; }
    e.preventDefault();
    t0.dx = dx;
    const k = Math.min(1, Math.abs(dx) / 110);
    if (!itDong) main.style.transform = `translateX(${Math.sign(dx) * Math.min(64, Math.abs(dx) * .35)}px)`;
    goi.className = 'mh-goi hien ' + (t0.huong > 0 ? 'phai' : 'trai') + (k >= 1 ? ' du' : '');
    goi.style.setProperty('--k', k);
    goi.innerHTML = t0.huong > 0 ? `<span>${t0.dich.nhan}</span>${ic('arrow-right')}` : `${ic('arrow-left')}<span>${t0.dich.nhan}</span>`;
  }, { passive: false });
  const thaTay = () => {
    if (!t0) return;
    const { dx, t, dich: dd, huong } = t0; t0 = null;
    const nhanh = Math.abs(dx) > 50 && Date.now() - t < 260;
    goi.className = 'mh-goi';
    if (dd && (Math.abs(dx) >= 110 || nhanh)) { di(dd, huong); return; }
    main.style.transition = 'transform .22s ease'; main.style.transform = '';
    setTimeout(() => { main.style.transition = ''; }, 240);
  };
  addEventListener('touchend', thaTay); addEventListener('touchcancel', thaTay);

  // ---------- 5. Đi tới bài hoặc môn khác, có hiệu ứng trượt ----------
  const di = (dd, huong) => {
    rung(8);
    if (dd.mon) { sangMon(dd.mon); return; }
    if (!dd.trang) { location.href = dd.href; return; }
    const doi = () => new Promise((xong) => {
      const het = setTimeout(xong, 900);
      addEventListener('hashchange', () => { clearTimeout(het); setTimeout(xong, 20); }, { once: true });
      main.style.transition = ''; main.style.transform = '';
      if (location.hash === dd.href) { clearTimeout(het); xong(); } else location.hash = dd.href;
    });
    if (document.startViewTransition && !itDong) {
      const g = document.documentElement; g.dataset.mhHuong = huong > 0 ? 'tien' : 'lui';
      document.startViewTransition(doi).finished.finally(() => delete g.dataset.mhHuong);
    } else doi();
  };
  // Nút Bài trước, Bài sau ở cuối bài cũng trượt cùng hướng
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.dieu-huong a, .cuoi-bai a'); if (!a || e.defaultPrevented) return;
    const href = a.getAttribute('href'); if (!/^#bai-/.test(href || '')) return;
    e.preventDefault(); di({ href, trang: true }, a.matches('.sau, .dam') ? 1 : -1);
  });

  // ---------- 6. Tải sẵn trang môn khác khi chạm vào liên kết tới nó ----------
  if (HTMLScriptElement.supports?.('speculationrules')) {
    const s = document.createElement('script'); s.type = 'speculationrules';
    s.textContent = JSON.stringify({ prerender: [{ source: 'list', urls: MON.filter(m => m !== dang).map(m => m.tep), eagerness: 'moderate' }] });
    document.head.append(s);
  }

  // ---------- 7. Thanh dưới tự ẩn khi cuộn xuống, hiện khi cuộn lên ----------
  const duoi = document.querySelector('.thanh-duoi');
  if (duoi) {
    let yTruoc = scrollY;
    addEventListener('scroll', () => {
      const y = scrollY, d = y - yTruoc;
      if (Math.abs(d) < 6) return;
      duoi.classList.toggle('mh-an', d > 0 && y > 140 && innerHeight + y < document.documentElement.scrollHeight - 40);
      yTruoc = y;
    }, { passive: true });
    addEventListener('hashchange', () => duoi.classList.remove('mh-an'));
  }

  // ---------- 8. Mẹo vuốt: hiện một lần ở bài đầu tiên bạn mở ----------
  const meo = () => {
    if (!/^#bai-/.test(location.hash) || doc('hlt-mh-meo', 0) || !matchMedia('(pointer: coarse)').matches) return;
    ghi('hlt-mh-meo', 1);
    const m = document.createElement('div'); m.className = 'mh-bao'; m.setAttribute('role', 'status');
    m.innerHTML = ic('move-horizontal') + 'Vuốt ngang để sang bài khác';
    document.body.append(m); setTimeout(() => m.classList.add('di'), 2600); setTimeout(() => m.remove(), 3200);
  };
  addEventListener('hashchange', () => setTimeout(meo, 500)); setTimeout(meo, 800);

  // ---------- 9. Cuối mỗi bài: một khuôn chung "Xong bài", bài trước, bài sau ----------
  const baiViet = [...document.querySelectorAll('main > section.bai[id^="bai-"]')];
  baiViet.forEach((s, i) => {
    const cb = s.querySelector('.cuoi-bai'); if (!cb) return;
    const xong = cb.querySelector('.xong-bai'), truoc = baiViet[i - 1], sau = baiViet[i + 1], so = (x) => x.id.slice(4);
    cb.textContent = ''; cb.classList.add('mh-khuon'); if (xong) cb.append(xong);
    if (truoc) { const a = document.createElement('a'); a.className = 'nut nhat'; a.href = '#' + truoc.id; a.setAttribute('aria-label', 'Bài trước: bài ' + so(truoc)); a.innerHTML = ic('arrow-left') + 'Bài ' + so(truoc); cb.append(a); }
    const a = document.createElement('a'); a.className = 'nut dam mh-sau';
    if (sau) { a.href = '#' + sau.id; a.innerHTML = `<span><small>Bài sau · bài ${so(sau)}</small><b></b></span>` + ic('arrow-right'); a.querySelector('b').textContent = sau.dataset.ten || 'Bài ' + so(sau); }
    else { a.href = '#lo-trinh'; a.innerHTML = '<span><small>Đây là bài cuối</small><b>Về lộ trình</b></span>' + ic('arrow-right'); }
    cb.append(a);
  });
})();

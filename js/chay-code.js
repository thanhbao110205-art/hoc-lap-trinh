/* =========================================================
   chay-code.js — "Hệ thống điện nước" của trang
   Việc của tệp này:
   1. Biết có những bài nào (danh sách CHANG, BAI) và vẽ lộ trình.
   2. Hiện đúng trang theo địa chỉ (#lo-trinh, #bai-1, #video...).
   3. Ghi nhớ bài đã học và giao diện sáng / tối (lưu trong trình duyệt).
   4. Chạy code JavaScript / Python trong các ô code.
   5. Các phần tương tác: câu hỏi nhanh, xếp code, giải thích từng dòng,
      chạy từng bước, thanh trượt, form mẫu, video, sổ tra nhanh.
   Toàn bộ nằm trong một khối { } để không "đụng tên" với code khác.
   ========================================================= */
{
  // Vẽ một icon từ bộ icon đã nhúng sẵn trong trang
  const ic = (ten) => `<svg class="ic" aria-hidden="true"><use href="#i-${ten}"/></svg>`;

  // ---------- 1. Danh sách chặng và bài ----------
  const CHANG = [
    { ten: 'Làm quen', mo: 'Máy chạy code thế nào', mau: '#e6f5c8' },
    { ten: 'Học cùng AI', mo: 'Ra lệnh cho AI, Claude Code, giao diện', mau: '#d9d0ff' },
    { ten: 'Bài toán ngành', mo: 'Thuật toán, tính kết cấu bằng code', mau: '#8fe0c4' },
    { ten: 'Web và công cụ', mo: 'Trang web, ngôn ngữ, Git, đưa lên mạng', mau: '#ffd38a' },
    { ten: 'An toàn', mo: 'Bảo mật, dữ liệu người dùng', mau: '#ffb3a6' }
  ];
  const BAI = [
    { so: 1, chang: 0, icon: ic('monitor'), ten: 'Máy tính, tệp và dòng lệnh', mo: 'Code nằm ở đâu, chạy dòng code đầu tiên', gio: '45 phút', viet: true },
    { so: 2, chang: 0, icon: ic('function-square'), ten: 'Biến, phép tính và hàm', mo: 'Hàm là công thức có tên, đọc từng dòng', gio: '1 đến 2 buổi', viet: true },
    { so: 3, chang: 0, icon: ic('repeat'), ten: 'Điều kiện, vòng lặp và mảng', mo: 'Tự liệt kê phương án chọn thép', gio: '1 đến 2 buổi', viet: true },
    { so: 4, chang: 1, icon: ic('message-square-text'), ten: 'AI là gì, ra lệnh cho AI viết code', mo: 'Khuôn lời nhắc 5 phần, bắt lỗi AI', gio: '1 buổi', viet: true, ai: true },
    { so: 5, chang: 1, icon: ic('square-terminal'), ten: 'Claude Code', mo: 'Giao việc trong kho code, làm việc nhóm', gio: '1 đến 2 buổi', viet: true, ai: true },
    { so: 6, chang: 1, icon: ic('layout-template'), ten: 'Nhờ AI làm giao diện và form', mo: 'Form chạy thật, mô tả giao diện cho AI', gio: '1 buổi', viet: true, ai: true },
    { so: 7, chang: 2, icon: ic('route'), ten: 'Thuật toán cơ bản', mo: 'Tìm kiếm, sắp xếp, chia đôi', gio: '', viet: false },
    { so: 8, chang: 2, icon: ic('calculator'), ten: 'Bài toán kết cấu bằng code', mo: 'Moment, As, chọn thép, kiểm chứng', gio: '', viet: false },
    { so: 9, chang: 3, icon: ic('globe'), ten: 'Một trang web gồm những gì', mo: 'HTML, CSS, JavaScript, máy chủ', gio: '', viet: false },
    { so: 10, chang: 3, icon: ic('languages'), ten: 'Python, JavaScript, C, Java', mo: 'Mỗi ngôn ngữ dùng làm gì', gio: '', viet: false },
    { so: 11, chang: 3, icon: ic('git-branch'), ten: 'Git và GitHub', mo: 'Lịch sử, nhánh, pull request', gio: '', viet: false },
    { so: 12, chang: 3, icon: ic('rocket'), ten: 'Đưa web lên mạng', mo: 'Hosting, tên miền, HTTPS, GitHub Pages', gio: '', viet: false },
    { so: 13, chang: 4, icon: ic('shield-check'), ten: 'Bảo mật và dữ liệu người dùng', mo: 'Mật khẩu, khóa API, Luật 91/2025/QH15', gio: '', viet: false }
  ];

  // ---------- 2. Ghi nhớ trong trình duyệt (có thể bị chặn, nên bọc try/catch) ----------
  const doc = (khoa, macDinh) => { try { return JSON.parse(localStorage.getItem(khoa)) ?? macDinh; } catch (e) { return macDinh; } };
  const ghi = (khoa, gt) => { try { localStorage.setItem(khoa, JSON.stringify(gt)); } catch (e) { /* bỏ qua */ } };
  const docDaHoc = () => doc('hlt-da-hoc', []);

  // ---------- 3. Giao diện sáng / tối ----------
  const MAU = [
    { ma: '', ten: 'theo máy', icon: ic('sun-moon') },
    { ma: 'light', ten: 'sáng', icon: ic('sun') },
    { ma: 'dark', ten: 'tối', icon: ic('moon') }
  ];
  const nutMau = document.getElementById('nut-mau');
  const datMau = (ma) => {
    const m = MAU.find(x => x.ma === ma) || MAU[0];
    if (m.ma) document.documentElement.dataset.theme = m.ma; else delete document.documentElement.dataset.theme;
    try { m.ma ? localStorage.setItem('hlt-mau', m.ma) : localStorage.removeItem('hlt-mau'); } catch (e) { /* bỏ qua */ }
    nutMau.innerHTML = m.icon;
    nutMau.title = 'Giao diện: ' + m.ten + '. Bấm để đổi';
    nutMau.setAttribute('aria-label', 'Giao diện đang ' + m.ten + '. Bấm để đổi');
  };
  nutMau.addEventListener('click', () => {
    const hien = document.documentElement.dataset.theme || '';
    const i = MAU.findIndex(x => x.ma === hien);
    datMau(MAU[(i + 1) % MAU.length].ma);
  });
  datMau(document.documentElement.dataset.theme || '');

  // ---------- 4. Trang chủ: thẻ bài theo chặng, thẻ "Học tiếp", vòng tiến độ ----------
  const nhanBai = (b, da) => da ? '<span class="nhan hoc">Đã học</span>'
    : b.viet ? (b.ai ? '<span class="nhan ai">Học cùng AI</span>' : '<span class="nhan viet">Đã viết</span>')
    : '<span class="nhan soan">Đang soạn</span>';
  const veLoTrinh = () => {
    const daHoc = docDaHoc();
    document.getElementById('lo-trinh-the').innerHTML = CHANG.map((c, i) => {
      const ds = BAI.filter(b => b.chang === i);
      return `<div class="chang-khoi" style="--mau:${c.mau}">
        <h3 class="chang-ten-lon"><span class="so">${i + 1}</span>${c.ten} <small>· ${c.mo}</small></h3>
        <div class="luoi-the">${ds.map(b => {
          const da = daHoc.includes(b.so);
          return `<a class="the-bai${da ? ' xong' : ''}" href="#bai-${b.so}" style="--mau:${c.mau}">
            <span class="o-icon">${b.icon}</span>
            <span><span class="so-bai">Bài ${b.so}</span><b>${b.ten}</b><small>${b.mo}</small>
            <span class="chan">${nhanBai(b, da)}${b.gio ? `<span>${ic('clock')} ${b.gio}</span>` : ''}</span></span></a>`;
        }).join('')}</div></div>`;
    }).join('');
    const n = daHoc.length;
    const pt = Math.round(n / BAI.length * 100);
    document.getElementById('tien-do').textContent = `${n}/${BAI.length}`;
    document.getElementById('vong-nho').style.setProperty('--p', pt);
    document.getElementById('vong-nho').title = `Đã học ${n} trên ${BAI.length} bài`;
    document.getElementById('vong-lon').style.setProperty('--p', pt);
    document.getElementById('phan-tram').textContent = pt + '%';
    const tiep = BAI.find(b => b.viet && !daHoc.includes(b.so)) || BAI.find(b => !daHoc.includes(b.so));
    const theTiep = document.getElementById('the-tiep');
    if (tiep) {
      theTiep.href = '#bai-' + tiep.so;
      document.getElementById('tiep-nhan').textContent = n ? 'Học tiếp' : 'Bắt đầu từ đây';
      document.getElementById('tiep-ten').textContent = `Bài ${tiep.so}. ${tiep.ten}`;
    } else {
      theTiep.href = '#thuc-hanh';
      document.getElementById('tiep-nhan').textContent = 'Đã học hết các bài';
      document.getElementById('tiep-ten').textContent = 'Làm 6 dự án thực hành';
    }
  };

  // ---------- 5. Chuyển trang theo địa chỉ # ----------
  const TRANG_CHINH = ['lo-trinh', 'thuc-hanh', 'video', 'tra-nhanh'];
  const hienTrang = () => {
    let ma = (location.hash || '#lo-trinh').slice(1);
    if (!document.getElementById(ma) || !document.getElementById(ma).classList.contains('bai')) ma = 'lo-trinh';
    for (const t of document.querySelectorAll('.bai')) t.classList.toggle('hien', t.id === ma);
    const nhom = TRANG_CHINH.includes(ma) ? ma : 'lo-trinh';   // đang ở bài học thì sáng nút Lộ trình
    for (const a of document.querySelectorAll('[data-trang]')) {
      if (a.dataset.trang === nhom) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    const tieuDe = document.querySelector('.bai.hien h1');
    document.title = (tieuDe && ma !== 'lo-trinh' ? tieuDe.textContent + ' · ' : '') + 'Học lập trình từ nền tảng';
    window.scrollTo(0, 0);
    capNhatThanhDoc();
  };

  // Thanh tiến độ đọc ở mép trên, chỉ hiện trong bài học
  const thanhDoc = document.getElementById('thanh-doc');
  const capNhatThanhDoc = () => {
    const trongBai = /^#bai-/.test(location.hash);
    const cao = document.documentElement.scrollHeight - innerHeight;
    thanhDoc.style.width = trongBai && cao > 0 ? Math.min(100, scrollY / cao * 100) + '%' : '0';
  };
  addEventListener('scroll', capNhatThanhDoc, { passive: true });

  // ---------- 6. Cuối mỗi bài: nút Trước / Tiếp và nút đánh dấu đã học ----------
  const ganDieuHuong = () => {
    for (const b of BAI) {
      const trang = document.getElementById('bai-' + b.so);
      if (!trang) continue;
      const cho = trang.querySelector('.dieu-huong');
      const truoc = BAI.find(x => x.so === b.so - 1);
      const sau = BAI.find(x => x.so === b.so + 1);
      if (cho) cho.innerHTML =
        (truoc ? `<a href="#bai-${truoc.so}"><small>← Bài trước</small><b>Bài ${truoc.so}. ${truoc.ten}</b></a>` : '<a href="#lo-trinh"><small>← Quay lại</small><b>Lộ trình</b></a>') +
        (sau ? `<a class="sau" href="#bai-${sau.so}"><small>Bài tiếp →</small><b>Bài ${sau.so}. ${sau.ten}</b></a>` : '<a class="sau" href="#thuc-hanh"><small>Tiếp →</small><b>6 dự án thực hành</b></a>');
      const nutDD = trang.querySelector('.danh-dau button');
      if (!nutDD) continue;
      const capNhat = () => {
        const da = docDaHoc().includes(b.so);
        nutDD.setAttribute('aria-pressed', String(da));
        nutDD.innerHTML = da ? ic('circle-check-big') + 'Đã học xong bài này' : ic('circle') + 'Đánh dấu đã học';
      };
      nutDD.addEventListener('click', () => {
        let ds = docDaHoc();
        ds = ds.includes(b.so) ? ds.filter(x => x !== b.so) : [...ds, b.so];
        ghi('hlt-da-hoc', ds);
        capNhat();
        veLoTrinh();
      });
      capNhat();
    }
  };

  // ---------- 7. Ô chạy JavaScript ----------
  // Code của bạn được chạy trong một "Web Worker": một luồng riêng, tách khỏi trang.
  // Nhờ vậy, nếu code lặp vô hạn, ta dừng được nó sau 3 giây mà trang không bị treo.
  const MO_DAU = [
    'const __gui = (t, v) => postMessage({ t, v });',
    'const __viet = (x, trong) => {',
    '  if (typeof x === "string") return trong ? JSON.stringify(x) : x;',
    '  if (Array.isArray(x)) return "[" + x.map(y => __viet(y, true)).join(", ") + "]";',
    '  if (typeof x === "function") return "[hàm " + (x.name || "không tên") + "]";',
    '  if (x && typeof x === "object") { try { return JSON.stringify(x, null, 2); } catch (e) { return String(x); } }',
    '  return String(x);',
    '};',
    'console.log = (...a) => __gui("log", a.map(x => __viet(x)).join(" "));',
    'console.warn = console.log;',
    'console.error = (...a) => __gui("err", a.map(x => __viet(x)).join(" "));',
    'try {'
  ].join('\n');
  const DOI_DONG = MO_DAU.split('\n').length; // số dòng phải trừ đi để ra đúng số dòng code của bạn
  const KET_THUC = '\n__gui("xong");\n} catch (e) {\n  const m = /blob:[^\\n]*?:(\\d+):(\\d+)/.exec(e.stack || "");\n  __gui("loi", { ten: e.name, tin: e.message, dong: m ? +m[1] : 0 });\n}';

  // Dịch thông báo lỗi tiếng Anh sang lời gợi ý dễ hiểu
  const goiY = (ten, tin) => {
    if (ten === 'ReferenceError') {
      const m = /(\S+) is not defined/.exec(tin);
      if (m) return `Chưa có biến hay hàm nào tên "${m[1]}". Kiểm tra: gõ đúng tên chưa (phân biệt chữ hoa, chữ thường), đã khai báo trước khi dùng chưa.`;
      if (/before initialization/.test(tin)) return 'Bạn dùng biến trước dòng khai báo nó. Đưa dòng khai báo lên trên.';
    }
    if (ten === 'SyntaxError') return 'Sai cú pháp (sai "ngữ pháp" của ngôn ngữ): hay gặp nhất là thiếu dấu ngoặc ) } ], thiếu dấu nháy " hoặc gõ dấu phẩy tiếng Việt.';
    if (ten === 'TypeError') {
      if (/is not a function/.test(tin)) return 'Bạn gọi một thứ như hàm (có dấu ngoặc ()), nhưng nó không phải hàm. Kiểm tra tên hàm.';
      if (/Assignment to constant/.test(tin)) return 'Biến khai báo bằng const thì không gán lại được. Đổi sang let nếu cần thay đổi giá trị.';
      if (/undefined|null/.test(tin)) return 'Bạn đang lấy dữ liệu từ một thứ đang rỗng (undefined). Thường do sai tên hoặc sai chỉ số mảng.';
    }
    return '';
  };

  const themDong = (o, chu, lop) => {
    const d = document.createElement('div');
    if (lop) d.className = lop;
    d.textContent = chu;
    o.append(d);
  };

  const chayJS = (code, o) => {
    o.textContent = '';
    let worker;
    try {
      const url = URL.createObjectURL(new Blob([MO_DAU + '\n' + code + KET_THUC], { type: 'text/javascript' }));
      worker = new Worker(url);
      URL.revokeObjectURL(url);
    } catch (e) {
      themDong(o, 'Trình duyệt này không cho chạy code thử. Hãy mở trang bằng Chrome, Edge hoặc Safari bản mới.', 'loi');
      return;
    }
    let coIn = false;
    const dongHo = setTimeout(() => {
      worker.terminate();
      themDong(o, 'Đã dừng: code chạy quá 3 giây.', 'loi');
      themDong(o, 'Thường là vòng lặp không bao giờ kết thúc. Kiểm tra điều kiện dừng của while/for.', 'goi-y');
    }, 3000);
    const ketThuc = () => { clearTimeout(dongHo); worker.terminate(); };
    worker.onmessage = (ev) => {
      const { t, v } = ev.data;
      if (t === 'log') { coIn = true; themDong(o, v); }
      if (t === 'err') { coIn = true; themDong(o, v, 'loi'); }
      if (t === 'loi') {
        ketThuc();
        const dong = v.dong > DOI_DONG ? ` (dòng ${v.dong - DOI_DONG})` : '';
        themDong(o, `Lỗi${dong}: ${v.ten}: ${v.tin}`, 'loi');
        const g = goiY(v.ten, v.tin);
        if (g) themDong(o, g, 'goi-y');
      }
      if (t === 'xong') {
        ketThuc();
        if (!coIn) themDong(o, 'Code đã chạy xong nhưng không in gì. Dùng console.log(...) để in kết quả.', 'cho');
      }
    };
    worker.onerror = (ev) => {
      ev.preventDefault();
      ketThuc();
      const dong = ev.lineno > DOI_DONG ? ` (dòng ${ev.lineno - DOI_DONG})` : '';
      const tin = String(ev.message || 'Lỗi không rõ').replace(/^Uncaught /, '');
      themDong(o, `Lỗi${dong}: ${tin}`, 'loi');
      const ten = (/^(\w+Error)/.exec(tin) || [])[1] || 'SyntaxError';
      const g = goiY(ten, tin);
      if (g) themDong(o, g, 'goi-y');
    };
  };

  // ---------- 8. Ô chạy Python (tải Pyodide khi cần, khoảng 10 MB lần đầu) ----------
  let pyHua = null;
  const taiPython = () => {
    if (pyHua) return pyHua;
    pyHua = new Promise((ok, hong) => {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
      s.onload = () => window.loadPyodide().then(ok, hong);
      s.onerror = () => hong(new Error('Không tải được Python. Kiểm tra mạng rồi bấm Chạy lại.'));
      document.head.append(s);
    });
    pyHua.catch(() => { pyHua = null; });
    return pyHua;
  };
  const chayPython = async (code, o) => {
    o.textContent = '';
    themDong(o, 'Đang tải Python vào trình duyệt (lần đầu mất vài giây đến nửa phút)...', 'cho');
    let py;
    try { py = await taiPython(); } catch (e) { o.textContent = ''; themDong(o, e.message, 'loi'); return; }
    o.textContent = '';
    let coIn = false;
    py.setStdout({ batched: s => { coIn = true; themDong(o, s); } });
    py.setStderr({ batched: s => { coIn = true; themDong(o, s, 'loi'); } });
    try {
      await py.runPythonAsync(code);
      if (!coIn) themDong(o, 'Code đã chạy xong nhưng không in gì. Dùng print(...) để in kết quả.', 'cho');
    } catch (e) {
      const dongCuoi = String(e.message).trim().split('\n').pop();
      const m = /line (\d+)/.exec([...String(e.message).matchAll(/File "<exec>", line \d+/g)].pop()?.[0] || '');
      themDong(o, `Lỗi${m ? ' (dòng ' + m[1] + ')' : ''}: ${dongCuoi}`, 'loi');
    }
  };

  // ---------- 9. Gắn nút cho mọi ô code, lệnh, lời nhắc ----------
  const vuaKhit = (ta) => { ta.rows = Math.max(3, ta.value.split('\n').length + 1); };
  const chep = async (chu, nut, ta) => {
    const nhan = nut.querySelector('span') || nut;   // nút có icon thì chỉ đổi chữ, giữ icon
    const cu = nhan.textContent;
    try { await navigator.clipboard.writeText(chu); nhan.textContent = 'Đã chép'; }
    catch (e) { if (ta) { ta.focus(); ta.select(); } nhan.textContent = 'Đã chọn, tự chép nhé'; }
    setTimeout(() => { nhan.textContent = cu; }, 1800);
  };
  for (const hop of document.querySelectorAll('.o-code')) {
    const ta = hop.querySelector('textarea');
    const o = hop.querySelector('.ket-qua');
    const goc = ta.value;
    const py = hop.dataset.ngonNgu === 'python';
    ta.spellcheck = false;
    ta.setAttribute('autocapitalize', 'off');
    ta.setAttribute('autocorrect', 'off');
    vuaKhit(ta);
    ta.addEventListener('input', () => vuaKhit(ta));
    const chay = () => (py ? chayPython(ta.value, o) : chayJS(ta.value, o));
    hop.querySelector('.chay').addEventListener('click', chay);
    hop.querySelector('.lai').addEventListener('click', () => { ta.value = goc; vuaKhit(ta); o.textContent = ''; });
    hop.querySelector('.chep').addEventListener('click', (ev) => chep(ta.value, ev.currentTarget, ta));
    ta.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); chay(); }
      if (ev.key === 'Tab' && !ev.shiftKey) { // Tab chèn 2 dấu cách thay vì nhảy ra ngoài
        ev.preventDefault();
        ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end');
      }
    });
  }
  for (const nut of document.querySelectorAll('.lenh button')) {
    nut.addEventListener('click', () => chep(nut.previousElementSibling.textContent, nut));
  }
  for (const hop of document.querySelectorAll('.prompt')) {
    const nut = hop.querySelector('button');
    nut.addEventListener('click', () => chep(hop.querySelector('pre').textContent, nut));
  }

  // ---------- 10. Câu hỏi nhanh: bấm chọn đáp án ----------
  for (const q of document.querySelectorAll('.quiz')) {
    const nut = [...q.querySelectorAll('.quiz-lc button')];
    const giai = q.querySelector('.quiz-giai');
    for (const n of nut) n.addEventListener('click', () => {
      const dung = n.dataset.dung === '1';
      for (const x of nut) { x.disabled = true; if (x.dataset.dung === '1') x.classList.add('dung'); }
      if (!dung) { n.classList.add('sai'); q.classList.add('lung-lay'); }
      giai.innerHTML = `<b>${dung ? 'Đúng rồi.' : 'Chưa đúng.'}</b> ` + giai.innerHTML;
      giai.hidden = false;
      const lai = document.createElement('button');
      lai.type = 'button'; lai.className = 'nut nhat'; lai.style.marginTop = '10px';
      lai.textContent = 'Làm lại câu này';
      lai.addEventListener('click', () => {
        for (const x of nut) { x.disabled = false; x.classList.remove('dung', 'sai'); }
        q.classList.remove('lung-lay');
        giai.innerHTML = giai.innerHTML.replace(/^<b>.*?<\/b> /, '');
        giai.hidden = true; lai.remove();
      });
      giai.after(lai);
    });
  }

  // ---------- 11. Bài xếp dòng code: bấm theo thứ tự ----------
  const tron = (ds) => {   // xáo trộn, và chắc chắn không trùng thứ tự đúng
    const a = [...ds];
    do { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } }
    while (a.length > 1 && a.every((x, i) => +x.dataset.so === i));
    return a;
  };
  for (const x of document.querySelectorAll('.xep')) {
    const kho = x.querySelector('.xep-kho');
    const dap = x.querySelector('.xep-dap');
    const kq = x.querySelector('.xep-kq');
    const n = +x.dataset.n;
    const tatCa = [...kho.querySelectorAll('button[data-so]')];
    const batDau = () => { dap.textContent = ''; kq.textContent = ''; kq.className = 'xep-kq'; kho.append(...tron(tatCa)); };
    for (const b of tatCa) b.addEventListener('click', () => {
      kq.textContent = '';
      if (b.parentElement === kho) { const li = document.createElement('li'); li.append(b); dap.append(li); }
      else { const li = b.parentElement; kho.append(b); li.remove(); }
    });
    x.querySelector('.kiem-tra').addEventListener('click', () => {
      const chon = [...dap.querySelectorAll('button')].map(b => +b.dataset.so);
      if (chon.length < n) { kq.className = 'xep-kq sai'; kq.textContent = `Còn ${n - chon.length} dòng chưa xếp.`; return; }
      const dung = chon.every((s, i) => s === i);
      kq.className = 'xep-kq ' + (dung ? 'dung' : 'sai');
      kq.textContent = dung ? 'Đúng thứ tự rồi. Máy chạy code từ trên xuống dưới, đúng như vậy.' : 'Chưa đúng. Nhớ: máy chạy từ trên xuống, thứ gì dùng thì phải có trước. Bấm dòng để bỏ và xếp lại.';
    });
    x.querySelector('.lam-lai').addEventListener('click', batDau);
    batDau();
  }

  // ---------- 12. Giải thích từng dòng: bấm để mở ----------
  for (const g of document.querySelectorAll('.dong-giai')) {
    const nut = [...g.querySelectorAll('li > button')];
    for (const n of nut) n.addEventListener('click', () => n.setAttribute('aria-expanded', String(n.getAttribute('aria-expanded') !== 'true')));
    const moHet = g.querySelector('.mo-het');
    moHet.addEventListener('click', () => {
      const mo = moHet.textContent === 'Mở hết';
      for (const n of nut) n.setAttribute('aria-expanded', String(mo));
      moHet.textContent = mo ? 'Đóng hết' : 'Mở hết';
    });
  }

  // ---------- 13. Chạy code từng bước ----------
  for (const f of document.querySelectorAll('.buoc-chay')) {
    const buoc = JSON.parse(f.dataset.buoc);
    const dong = [...f.querySelectorAll('.bc-ma li')];
    const bien = f.querySelector('.bc-bien');
    const ghiChu = f.querySelector('.bc-ghi');
    const so = f.querySelector('.bc-so');
    const lui = f.querySelector('.bc-lui');
    const toi = f.querySelector('.bc-toi');
    let i = -1;
    const ve = () => {
      for (const d of dong) d.classList.remove('dang');
      lui.disabled = i < 0;
      if (i < 0) { bien.textContent = ''; ghiChu.textContent = 'Bấm Bước tiếp để xem máy đọc dòng nào trước.'; so.textContent = `0/${buoc.length}`; toi.innerHTML = 'Bước tiếp' + ic('arrow-right'); return; }
      const [d, ds, g] = buoc[i];
      dong[d - 1]?.classList.add('dang');
      const cu = i > 0 ? Object.fromEntries(buoc[i - 1][1]) : {};
      bien.innerHTML = ds.length ? ds.map(([k, v]) => `<span class="${cu[k] !== v ? 'moi' : ''}"><i>${k}</i><b>${v}</b></span>`).join('') : '<small style="color:var(--chu-phu)">Chưa có biến nào</small>';
      ghiChu.textContent = g;
      so.textContent = `Bước ${i + 1}/${buoc.length}`;
      toi.innerHTML = i === buoc.length - 1 ? 'Xem lại' + ic('rotate-ccw') : 'Bước tiếp' + ic('arrow-right');
    };
    toi.addEventListener('click', () => { i = i === buoc.length - 1 ? -1 : i + 1; ve(); });
    lui.addEventListener('click', () => { if (i >= 0) i--; ve(); });
    ve();
  }

  // ---------- 14. Thanh trượt đường kính thép (bài 2) ----------
  const keo = document.getElementById('keo-d');
  if (keo) {
    const D = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32];
    const dienTichThanh = (d) => Math.PI * d ** 2 / 4;
    const kgMoiMet = (d) => dienTichThanh(d) * 1e-6 * 7850;
    const capNhat = () => {
      const d = D[+keo.value];
      document.getElementById('keo-tron').setAttribute('r', (d / 32 * 88).toFixed(1));
      document.getElementById('keo-so').textContent = 'Ø' + d;
      document.getElementById('keo-a').textContent = dienTichThanh(d).toFixed(1) + ' mm²';
      document.getElementById('keo-kg').textContent = kgMoiMet(d).toFixed(3) + ' kg/m';
      document.getElementById('keo-ma').textContent = `dienTichThanh(${d}) → ${dienTichThanh(d).toFixed(2)}`;
      keo.setAttribute('aria-valuetext', d + ' mm');
    };
    keo.addEventListener('input', capNhat);
    capNhat();
  }

  // ---------- 15. Form mẫu máy tính thép (bài 6) ----------
  const form = document.getElementById('form-thep');
  if (form) {
    const oD = document.getElementById('f-d'), oN = document.getElementById('f-n'), oL = document.getElementById('f-l');
    const oA = document.getElementById('f-a'), oKg = document.getElementById('f-kg');
    const dienTichThanh = (d) => Math.PI * d ** 2 / 4;
    const baoLoi = (o, chu) => { o.setAttribute('aria-invalid', chu ? 'true' : 'false'); document.getElementById(o.id + '-loi').textContent = chu; };
    for (const o of [oN, oL]) o.addEventListener('input', () => baoLoi(o, ''));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Number(oD.value);
      const n = Number(oN.value.trim());
      const L = Number(oL.value.trim().replace(',', '.'));
      let ok = true;
      if (oN.value.trim() === '' || !Number.isInteger(n) || n < 1 || n > 20) { baoLoi(oN, 'Nhập số nguyên từ 1 đến 20'); ok = false; }
      if (oL.value.trim() === '' || !Number.isFinite(L) || L <= 0 || L > 50) { baoLoi(oL, 'Nhập số mét lớn hơn 0, tối đa 50'); ok = false; }
      if (!ok) { oA.textContent = '—'; oKg.textContent = '—'; return; }
      const A = n * dienTichThanh(d);
      oA.textContent = A.toFixed(1) + ' mm²';
      oKg.textContent = (A * 1e-6 * L * 7850).toFixed(1) + ' kg';
    });
  }

  // ---------- 16. Video: chỉ tải trình phát YouTube khi bấm vào ảnh ----------
  for (const v of document.querySelectorAll('.video')) {
    const nut = v.querySelector('.video-xem');
    nut.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&rel=0`;
      f.title = v.querySelector('.video-chu b').textContent;
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      nut.replaceWith(f);
    });
  }

  // ---------- 17. Sổ tra nhanh ----------
  const TU = [
    ['Ghi chú (comment)', 'Dòng bắt đầu bằng // trong JavaScript hay # trong Python. Máy bỏ qua, để người đọc hiểu.', 1],
    ['Dòng lệnh (terminal)', 'Cửa sổ gõ lệnh bằng chữ để điều khiển máy tính: PowerShell, Terminal.', 1],
    ['Đường dẫn', 'Địa chỉ của tệp, ví dụ css/giao-dien.css. Tương đối thì tính từ chỗ đang đứng.', 1],
    ['Node.js', 'Chương trình giúp chạy JavaScript trên máy tính, không cần trình duyệt.', 1],
    ['Lỗi cú pháp', 'Code viết sai “ngữ pháp” của ngôn ngữ nên máy không đọc được, ví dụ thiếu dấu ngoặc.', 1],
    ['Biến', 'Cái hộp có dán nhãn để cất một giá trị, ví dụ const L = 6.', 2],
    ['const / let', 'const: gán một lần, không đổi. let: đổi giá trị được về sau.', 2],
    ['Kiểu dữ liệu', 'Loại của giá trị: số, chuỗi chữ, đúng/sai, mảng, đối tượng.', 2],
    ['Hàm', 'Công thức có tên: nhận đầu vào, tính, trả kết quả. Viết một lần, dùng nhiều lần.', 2],
    ['Tham số', 'Đầu vào của hàm, ví dụ d trong dienTichThanh(d).', 2],
    ['return', 'Lệnh trả kết quả của hàm ra ngoài. Không có return thì hàm trả về undefined.', 2],
    ['Điều kiện (if)', 'Rẽ nhánh: nếu đúng thì làm việc này, không thì làm việc kia.', 3],
    ['Vòng lặp', 'Lặp lại một việc nhiều lần: for, for...of, while.', 3],
    ['Mảng', 'Danh sách có thứ tự, ví dụ [10, 12, 14, 16].', 3],
    ['Chỉ số', 'Vị trí của phần tử trong mảng, đếm từ 0. Phần tử cuối có chỉ số length - 1.', 3],
    ['Đối tượng', 'Nhóm các giá trị có tên, ví dụ { b: 220, h: 500 }.', 3],
    ['Mô hình ngôn ngữ (LLM)', 'Loại AI học từ rất nhiều văn bản, đoán chữ tiếp theo để viết câu trả lời. Có thể sai rất tự tin.', 4],
    ['Prompt (lời nhắc)', 'Tin nhắn bạn gửi cho AI. Tốt khi có đủ: bối cảnh, việc, đầu vào và đơn vị, ràng buộc, cách trả lời.', 4],
    ['Bộ kiểm chứng', 'Các ví dụ đã biết đáp số, chạy lại sau mỗi lần sửa code để bắt lỗi.', 4],
    ['Claude Code', 'Công cụ AI của Anthropic làm việc ngay trong thư mục dự án: đọc, sửa tệp, chạy lệnh, hỏi bạn trước.', 5],
    ['CLAUDE.md', 'Tệp ghi quy tắc của dự án, Claude Code đọc mỗi lần mở phiên. Tạo bằng /init.', 5],
    ['Form', 'Nhóm ô nhập và nút gửi trên trang web.', 6],
    ['NaN', 'Not a Number: kết quả khi đổi chữ không phải số sang số, ví dụ Number("6m").', 6],
    ['localStorage', 'Ngăn lưu nhỏ trong trình duyệt của chính máy bạn. Không cất mật khẩu ở đây.', 6],
    ['Thuật toán', 'Các bước rõ ràng, có thứ tự, để giải một bài toán. Như quy trình tính trong thuyết minh.', 7],
    ['HTML', 'Phần khung, nội dung của trang web: tiêu đề, đoạn văn, nút bấm.', 9],
    ['CSS', 'Phần hoàn thiện của trang: màu, chữ, khoảng cách, bố cục.', 9],
    ['JavaScript', 'Ngôn ngữ làm trang web “chạy”: tính toán, phản hồi khi bấm nút.', 9],
    ['Máy chủ (server)', 'Máy tính luôn bật trên mạng, giữ trang web và trả về khi có người hỏi.', 9],
    ['Biên dịch / thông dịch', 'Biên dịch: dịch cả chương trình ra mã máy rồi mới chạy (C). Thông dịch: đọc và chạy dần (Python).', 10],
    ['Git', 'Công cụ lưu lịch sử thay đổi của code, quay lại bản cũ được.', 11],
    ['Commit', 'Một lần “chốt” thay đổi vào lịch sử, kèm lời ghi chú.', 11],
    ['Nhánh (branch)', 'Bản làm việc tách riêng để thử, không ảnh hưởng bản chính.', 11],
    ['Pull request (PR)', 'Đề nghị gộp một nhánh vào nhánh khác, để người khác xem trước khi gộp.', 11],
    ['Hosting', 'Chỗ đặt trang web lên mạng, ví dụ GitHub Pages.', 12],
    ['HTTPS', 'Kết nối có mã hóa giữa trình duyệt và máy chủ. Có ổ khóa trên thanh địa chỉ.', 12],
    ['Khóa API', 'Mật khẩu để dùng một dịch vụ qua API. Lộ khóa là người khác dùng tiền của bạn.', 13],
    ['Băm mật khẩu', 'Biến mật khẩu thành chuỗi không đảo ngược được. Máy chủ chỉ cất chuỗi băm.', 13],
    ['Xác thực / phân quyền', 'Xác thực: bạn là ai (đăng nhập). Phân quyền: bạn được làm gì.', 13]
  ];
  const veTu = (loc) => {
    const q = loc.trim().toLowerCase();
    const hop = document.getElementById('tu-dien');
    const ds = TU.filter(([t, g]) => !q || (t + ' ' + g).toLowerCase().includes(q));
    hop.textContent = '';
    for (const [t, g, so] of ds) {
      const the = document.createElement('div');
      the.className = 'the';
      the.innerHTML = '<b></b><p></p><small><a></a></small>';
      the.querySelector('b').textContent = t;
      the.querySelector('p').textContent = g;
      const a = the.querySelector('a');
      a.textContent = 'Xem bài ' + so;
      a.href = '#bai-' + so;
      hop.append(the);
    }
    if (!ds.length) hop.textContent = 'Chưa có thuật ngữ này. Thử gõ từ khác.';
  };
  const oTim = document.getElementById('o-tim');
  oTim.addEventListener('input', () => veTu(oTim.value));

  // ---------- 18. Mục lục trong bài: cuộn tới mục, không đổi địa chỉ # ----------
  for (const a of document.querySelectorAll('a[data-den]')) {
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      const dich = document.getElementById(a.dataset.den);
      if (dich) dich.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ---------- 19. Bảng trên điện thoại: mỗi ô ghi kèm tên cột ----------
  for (const bang of document.querySelectorAll('table.stack')) {
    const ten = [...bang.rows[0].cells].map(c => c.textContent);
    for (const hang of bang.tBodies[0].rows) [...hang.cells].forEach((o, i) => { o.dataset.l = ten[i] || ''; });
  }

  // ---------- Khởi động ----------
  veLoTrinh();
  ganDieuHuong();
  veTu('');
  hienTrang();
  addEventListener('hashchange', hienTrang);
}

/* =========================================================
   chay-code.js — "Hệ thống điện nước" của trang
   Việc của tệp này:
   1. Biết có những bài nào (danh sách BAI).
   2. Hiện đúng bài theo địa chỉ (#bai-1, #bai-2...).
   3. Ghi nhớ bài nào bạn đã học (lưu trong trình duyệt).
   4. Chạy code JavaScript / Python trong các ô "Chạy thử".
   5. Sổ tra nhanh: lọc thuật ngữ khi gõ.
   Toàn bộ nằm trong một khối { } để không "đụng tên" với code khác.
   ========================================================= */
{
  // ---------- 1. Danh sách bài học ----------
  const CHANG = [
    { ten: 'Chặng 1 · Làm quen', mau: '#e6f5c8' },
    { ten: 'Chặng 2 · Tư duy thuật toán và bài toán ngành', mau: '#8fe0c4' },
    { ten: 'Chặng 3 · Web và công cụ', mau: '#ffd38a' },
    { ten: 'Chặng 4 · An toàn và AI', mau: '#ff9c8c' }
  ];
  const BAI = [
    { so: 1, chang: 0, ten: 'Máy tính, tệp và dòng lệnh', mo: 'Copy một dòng code và chạy nó', viet: true },
    { so: 2, chang: 0, ten: 'Biến, phép tính và hàm', mo: 'Hàm nằm ở đâu, mỗi dòng nghĩa là gì', viet: true },
    { so: 3, chang: 0, ten: 'Điều kiện, vòng lặp và mảng', mo: 'Tự chọn số thanh thép cho dầm', viet: true },
    { so: 4, chang: 1, ten: 'Thuật toán cơ bản', mo: 'Tìm kiếm, sắp xếp, lặp tính gần đúng', viet: false },
    { so: 5, chang: 1, ten: 'Bài toán kết cấu bằng code', mo: 'Moment dầm, tính As, chọn thép', viet: false },
    { so: 6, chang: 2, ten: 'Một trang web gồm những gì', mo: 'HTML, CSS, JavaScript, trình duyệt, máy chủ', viet: false },
    { so: 7, chang: 2, ten: 'Python, JavaScript, C, Java', mo: 'Mỗi ngôn ngữ dùng làm gì', viet: false },
    { so: 8, chang: 2, ten: 'Git và GitHub', mo: 'Lưu lịch sử, nhánh, PR', viet: false },
    { so: 9, chang: 2, ten: 'Đưa web lên mạng', mo: 'Hosting, tên miền, HTTPS, GitHub Pages', viet: false },
    { so: 10, chang: 3, ten: 'Bảo mật và dữ liệu người dùng', mo: 'Mật khẩu, mã hóa, khóa API, quyền riêng tư', viet: false },
    { so: 11, chang: 3, ten: 'AI cơ bản và viết code cùng AI', mo: 'Dùng AI mà vẫn hiểu code', viet: false }
  ];

  // ---------- 2. Ghi nhớ bài đã học (localStorage có thể bị chặn, nên bọc try/catch) ----------
  const KHOA = 'hlt-da-hoc';
  const docDaHoc = () => { try { return JSON.parse(localStorage.getItem(KHOA)) || []; } catch (e) { return []; } };
  const ghiDaHoc = (ds) => { try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) { /* bỏ qua */ } };

  // ---------- 3. Vẽ bản đồ tuyến ở trang chủ ----------
  const veTuyen = () => {
    const daHoc = docDaHoc();
    const hop = document.getElementById('tuyen');
    hop.innerHTML = CHANG.map((c, i) => `
      <li class="chang" style="--mau:${c.mau}">
        <h3>${c.ten}</h3>
        <ol class="tuyen">${BAI.filter(b => b.chang === i).map(b => `
          <li class="ga${daHoc.includes(b.so) ? ' xong' : ''}">
            <span class="cham" aria-hidden="true"></span>
            <a href="#bai-${b.so}"><b>Bài ${b.so}. ${b.ten}
              ${daHoc.includes(b.so) ? '<span class="nhan hoc">Đã học</span>' : b.viet ? '<span class="nhan viet">Đã viết</span>' : '<span class="nhan soan">Đang soạn</span>'}</b>
              <small>${b.mo}</small></a>
          </li>`).join('')}
        </ol>
      </li>`).join('');
    const n = daHoc.length;
    document.getElementById('tien-do').textContent = `Đã học ${n}/${BAI.length} bài`;
    document.getElementById('so-da-hoc').textContent = n;
  };

  // ---------- 4. Chuyển trang theo địa chỉ # ----------
  const hienTrang = () => {
    const ma = (location.hash || '#lo-trinh').slice(1);
    let co = false;
    for (const t of document.querySelectorAll('.bai')) {
      const dung = t.id === ma;
      t.classList.toggle('hien', dung);
      if (dung) co = true;
    }
    if (!co) document.getElementById('lo-trinh').classList.add('hien');
    const tieuDe = document.querySelector('.bai.hien h1');
    document.title = (tieuDe && ma !== 'lo-trinh' ? tieuDe.textContent + ' · ' : '') + 'Học lập trình từ nền tảng';
    window.scrollTo(0, 0);
  };

  // nút "Bài trước / Bài sau" và nút đánh dấu ở cuối mỗi bài
  const ganDieuHuong = () => {
    for (const b of BAI) {
      const trang = document.getElementById('bai-' + b.so);
      if (!trang) continue;
      const cho = trang.querySelector('.dieu-huong');
      const truoc = BAI.find(x => x.so === b.so - 1);
      const sau = BAI.find(x => x.so === b.so + 1);
      cho.innerHTML =
        (truoc ? `<a class="nut" href="#bai-${truoc.so}">Trước: Bài ${truoc.so}. ${truoc.ten}</a>` : '<a class="nut" href="#lo-trinh">Về lộ trình</a>') +
        (sau ? `<a class="nut" href="#bai-${sau.so}">Tiếp: Bài ${sau.so}. ${sau.ten}</a>` : '<a class="nut" href="#lo-trinh">Về lộ trình</a>');
      const nutDD = trang.querySelector('.danh-dau button');
      if (!nutDD) continue;
      const capNhat = () => {
        const da = docDaHoc().includes(b.so);
        nutDD.setAttribute('aria-pressed', String(da));
        nutDD.textContent = da ? 'Đã học xong bài này' : 'Đánh dấu đã học';
      };
      nutDD.addEventListener('click', () => {
        let ds = docDaHoc();
        ds = ds.includes(b.so) ? ds.filter(x => x !== b.so) : [...ds, b.so];
        ghiDaHoc(ds);
        capNhat();
        veTuyen();
      });
      capNhat();
    }
  };

  // ---------- 5. Ô chạy JavaScript ----------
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

  // ---------- 6. Ô chạy Python (tải Pyodide khi cần, khoảng 10 MB lần đầu) ----------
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

  // ---------- 7. Gắn nút cho mọi ô code ----------
  const vuaKhit = (ta) => { ta.rows = Math.max(3, ta.value.split('\n').length + 1); };
  const chep = async (chu, nut, ta) => {
    try { await navigator.clipboard.writeText(chu); nut.textContent = 'Đã chép'; }
    catch (e) { if (ta) { ta.focus(); ta.select(); } nut.textContent = 'Đã chọn, tự chép nhé'; }
    setTimeout(() => { nut.textContent = 'Chép'; }, 1800);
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
        const a = ta.selectionStart;
        ta.setRangeText('  ', a, ta.selectionEnd, 'end');
      }
    });
  }
  for (const nut of document.querySelectorAll('.lenh button')) {
    nut.addEventListener('click', () => chep(nut.previousElementSibling.textContent, nut));
  }

  // ---------- 8. Sổ tra nhanh ----------
  const TU = [
    ['Biến', 'Cái hộp có dán nhãn để cất một giá trị, ví dụ const L = 6.', 'Bài 2'],
    ['Kiểu dữ liệu', 'Loại của giá trị: số, chuỗi chữ, đúng/sai, mảng, đối tượng.', 'Bài 2'],
    ['Hàm', 'Một công thức có tên: nhận đầu vào, tính, trả kết quả. Viết một lần, dùng nhiều lần.', 'Bài 2'],
    ['Tham số', 'Đầu vào của hàm, ví dụ d trong dienTichThanh(d).', 'Bài 2'],
    ['return', 'Lệnh trả kết quả của hàm ra ngoài. Không có return thì hàm trả về undefined.', 'Bài 2'],
    ['Điều kiện (if)', 'Rẽ nhánh: nếu đúng thì làm việc này, không thì làm việc kia.', 'Bài 3'],
    ['Vòng lặp', 'Lặp lại một việc nhiều lần: for, for...of, while.', 'Bài 3'],
    ['Mảng', 'Danh sách có thứ tự, ví dụ [10, 12, 14, 16]. Phần tử đầu có chỉ số 0.', 'Bài 3'],
    ['Đối tượng', 'Nhóm các giá trị có tên, ví dụ { b: 220, h: 500 }.', 'Bài 3'],
    ['Thuật toán', 'Các bước rõ ràng, có thứ tự, để giải một bài toán. Như quy trình tính toán trong thuyết minh.', 'Bài 4'],
    ['Lỗi cú pháp', 'Code viết sai "ngữ pháp" của ngôn ngữ nên máy không đọc được, ví dụ thiếu dấu ngoặc.', 'Bài 1'],
    ['Dòng lệnh (terminal)', 'Cửa sổ gõ lệnh bằng chữ để điều khiển máy tính: cmd, PowerShell, Terminal.', 'Bài 1'],
    ['Đường dẫn', 'Địa chỉ của tệp trong máy, ví dụ C:\\Users\\Bao\\hoc\\chao.js.', 'Bài 1'],
    ['Node.js', 'Chương trình giúp chạy JavaScript trên máy tính, không cần trình duyệt.', 'Bài 1'],
    ['HTML', 'Phần khung, nội dung của trang web: tiêu đề, đoạn văn, nút bấm.', 'Bài 6'],
    ['CSS', 'Phần hoàn thiện của trang: màu, chữ, khoảng cách, bố cục.', 'Bài 6'],
    ['JavaScript', 'Ngôn ngữ làm trang web "chạy": tính toán, phản hồi khi bấm nút.', 'Bài 6'],
    ['Trình duyệt', 'Chrome, Edge, Safari: phần mềm tải và hiển thị trang web.', 'Bài 6'],
    ['Máy chủ (server)', 'Máy tính luôn bật trên mạng, giữ trang web và trả về khi có người hỏi.', 'Bài 6'],
    ['Biên dịch / thông dịch', 'Biên dịch: dịch cả chương trình ra mã máy rồi mới chạy (C). Thông dịch: đọc và chạy dần (Python).', 'Bài 7'],
    ['Git', 'Công cụ lưu lịch sử thay đổi của code, quay lại bản cũ được.', 'Bài 8'],
    ['Commit', 'Một lần "chốt" thay đổi vào lịch sử, kèm lời ghi chú.', 'Bài 8'],
    ['Nhánh (branch)', 'Một bản làm việc tách riêng để thử, không ảnh hưởng bản chính.', 'Bài 8'],
    ['Pull request (PR)', 'Đề nghị gộp một nhánh vào nhánh khác, để người khác xem trước khi gộp.', 'Bài 8'],
    ['Hosting', 'Chỗ thuê để đặt trang web lên mạng, ví dụ GitHub Pages.', 'Bài 9'],
    ['Tên miền', 'Địa chỉ dễ nhớ của trang, ví dụ ten-ban.github.io.', 'Bài 9'],
    ['HTTPS', 'Kết nối có mã hóa giữa trình duyệt và máy chủ. Có ổ khóa trên thanh địa chỉ.', 'Bài 9'],
    ['API', 'Cửa giao tiếp để một chương trình gọi dịch vụ của chương trình khác.', 'Bài 10'],
    ['Khóa API', 'Mật khẩu để dùng một dịch vụ qua API. Lộ khóa là người khác dùng tiền của bạn.', 'Bài 10'],
    ['Băm mật khẩu', 'Biến mật khẩu thành chuỗi không đảo ngược được. Máy chủ chỉ cất chuỗi băm, không cất mật khẩu.', 'Bài 10'],
    ['Mã hóa', 'Biến dữ liệu thành dạng không đọc được nếu không có khóa giải mã.', 'Bài 10'],
    ['Xác thực / phân quyền', 'Xác thực: bạn là ai (đăng nhập). Phân quyền: bạn được làm gì.', 'Bài 10'],
    ['Mô hình ngôn ngữ (LLM)', 'Loại AI học từ rất nhiều văn bản, đoán chữ tiếp theo để viết câu trả lời. Có thể sai.', 'Bài 11'],
    ['Prompt', 'Lời yêu cầu bạn viết cho AI.', 'Bài 11']
  ];
  const veTu = (loc) => {
    const q = loc.trim().toLowerCase();
    const hop = document.getElementById('tu-dien');
    const ds = TU.filter(([t, g]) => !q || (t + ' ' + g).toLowerCase().includes(q));
    hop.textContent = '';
    for (const [t, g, b] of ds) {
      const the = document.createElement('div');
      the.className = 'the';
      const so = b.replace('Bài ', '');
      the.innerHTML = '<b></b><p></p><small><a></a></small>';
      the.querySelector('b').textContent = t;
      the.querySelector('p').textContent = g;
      const a = the.querySelector('a');
      a.textContent = b;
      a.href = '#bai-' + so;
      hop.append(the);
    }
    if (!ds.length) hop.textContent = 'Chưa có thuật ngữ này. Thử gõ từ khác.';
  };
  const oTim = document.getElementById('o-tim');
  oTim.addEventListener('input', () => veTu(oTim.value));

  // ---------- 9. Mục lục trong bài: cuộn tới mục, không đổi địa chỉ # ----------
  for (const a of document.querySelectorAll('a[data-den]')) {
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      const dich = document.getElementById(a.dataset.den);
      if (dich) dich.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ---------- 10. Bảng trên điện thoại: mỗi ô ghi kèm tên cột ----------
  for (const bang of document.querySelectorAll('table.stack')) {
    const ten = [...bang.rows[0].cells].map(c => c.textContent);
    for (const hang of bang.tBodies[0].rows) [...hang.cells].forEach((o, i) => { o.dataset.l = ten[i] || ''; });
  }

  // ---------- Khởi động ----------
  veTuyen();
  ganDieuHuong();
  veTu('');
  hienTrang();
  window.addEventListener('hashchange', hienTrang);
}

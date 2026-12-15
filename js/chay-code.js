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
    { ten: 'An toàn', mo: 'Bảo mật, dữ liệu người dùng', mau: '#ffb3a6' },
    { ten: 'Thành thạo', mo: 'Gỡ lỗi, AI nâng cao, xử lý dữ liệu', mau: '#b9e4ff' },
    { ten: 'Về đích', mo: 'Dự án cuối: máy tính sàn hoàn chỉnh', mau: '#ffe08a' }
  ];
  const BAI = [
    { so: 1, chang: 0, icon: ic('monitor'), ten: 'Máy tính, tệp và dòng lệnh', mo: 'Code nằm ở đâu, chạy dòng code đầu tiên', gio: '45 phút', viet: true },
    { so: 2, chang: 0, icon: ic('function-square'), ten: 'Biến, phép tính và hàm', mo: 'Hàm là công thức có tên, đọc từng dòng', gio: '1 đến 2 buổi', viet: true },
    { so: 3, chang: 0, icon: ic('repeat'), ten: 'Điều kiện, vòng lặp và mảng', mo: 'Tự liệt kê phương án chọn thép', gio: '1 đến 2 buổi', viet: true },
    { so: 4, chang: 1, icon: ic('message-square-text'), ten: 'AI là gì, ra lệnh cho AI viết code', mo: 'Khuôn lời nhắc 5 phần, bắt lỗi AI', gio: '1 buổi', viet: true, ai: true },
    { so: 5, chang: 1, icon: ic('square-terminal'), ten: 'Claude Code', mo: 'Giao việc trong kho code, làm việc nhóm', gio: '1 đến 2 buổi', viet: true, ai: true },
    { so: 6, chang: 1, icon: ic('layout-template'), ten: 'Nhờ AI làm giao diện và form', mo: 'Form chạy thật, mô tả giao diện cho AI', gio: '1 buổi', viet: true, ai: true },
    { so: 7, chang: 2, icon: ic('route'), ten: 'Thuật toán cơ bản', mo: 'Tìm nhẹ nhất, sắp xếp, chia đôi, nội suy', gio: '1 đến 2 buổi', viet: true },
    { so: 8, chang: 2, icon: ic('calculator'), ten: 'Bài toán sàn bằng code', mo: 'Tải sàn, moment, As, chọn thép, kiểm chứng', gio: '2 buổi', viet: true },
    { so: 9, chang: 3, icon: ic('globe'), ten: 'Một trang web gồm những gì', mo: 'Tự làm trang tính thép, hộp đồ nghề F12', gio: '1 buổi', viet: true },
    { so: 10, chang: 3, icon: ic('languages'), ten: 'Python, JavaScript, C, Java', mo: 'Một hàm bốn ngôn ngữ, nên học gì', gio: '1 buổi', viet: true },
    { so: 11, chang: 3, icon: ic('git-branch'), ten: 'Git và GitHub', mo: 'Nhánh, pull request, gỡ xung đột', gio: '1 đến 2 buổi', viet: true },
    { so: 12, chang: 3, icon: ic('rocket'), ten: 'Đưa web lên mạng', mo: 'Bật GitHub Pages từng màn hình, DNS, HTTPS', gio: '1 buổi', viet: true },
    { so: 13, chang: 4, icon: ic('shield-check'), ten: 'Bảo mật và dữ liệu người dùng', mo: 'Băm mật khẩu, chèn mã, khóa API', gio: '1 buổi', viet: true },
    { so: 14, chang: 5, icon: ic('bug'), ten: 'Gỡ lỗi và thao tác nhanh', mo: 'Đọc lỗi, chia đôi tìm lỗi, phím tắt', gio: '1 buổi', viet: true },
    { so: 15, chang: 5, icon: ic('bot'), ten: 'Làm việc với AI nâng cao', mo: 'Đặc tả, kiểm thử trước, đọc thay đổi', gio: '1 buổi', viet: true, ai: true },
    { so: 16, chang: 5, icon: ic('table-2'), ten: 'Dữ liệu: đối tượng, JSON, CSV', mo: 'map, filter, reduce, thống kê thép', gio: '1 đến 2 buổi', viet: true },
    { so: 17, chang: 6, icon: ic('trophy'), ten: 'Dự án cuối: máy tính sàn hoàn chỉnh', mo: 'Đặc tả, 6 hàm, kiểm chứng, trang chạy thật', gio: '3 đến 4 buổi', viet: true }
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

  // Tình huống mở đầu mỗi bài: đặt bài học vào một chuyện có thật của người học xây dựng
  const CANH = {
    1: 'Bạn tải về một thư mục code tính dầm. Mở ra thấy toàn tệp lạ, không biết bấm vào đâu để chạy.',
    2: 'Thuyết minh của bạn có công thức As = π·d²/4. Làm sao để máy tính lại công thức này cho mọi đường kính?',
    3: 'Cần thử 2 đến 6 thanh với 6 cỡ đường kính để chọn thép cho dầm. Tính tay 36 lần thì quá lâu.',
    4: 'Bạn nhờ AI viết hàm tính thép, nó trả code chạy được nhưng ra số sai. Làm sao để nhờ đúng và bắt được lỗi?',
    5: 'Nhóm có một kho code chung. Bạn muốn giao cho AI sửa một chỗ mà không làm hỏng phần của bạn bè.',
    6: 'Thầy muốn một trang nhập b, h, M rồi bấm ra As. Bạn cần mô tả giao diện cho AI thật rõ.',
    7: 'Có 200 phương án bố trí thép. Làm sao để máy tìm phương án nhẹ nhất mà không thử mò?',
    8: 'Từ tải trọng và nhịp dầm, bạn muốn code tự tính moment, As và chọn thép, rồi tự kiểm tra kết quả.',
    9: 'Bạn mở trang web của mình trên điện thoại. Điều gì xảy ra từ lúc gõ địa chỉ tới lúc trang hiện ra?',
    10: 'Bạn bè bảo học Python, thầy bảo học C. Ngôn ngữ nào hợp với việc bạn định làm?',
    11: 'Hôm qua code còn chạy, hôm nay hỏng. Bạn muốn quay lại bản hôm qua và biết ai đã sửa gì.',
    12: 'Trang của bạn chạy tốt trên máy. Giờ bạn muốn gửi đường dẫn để cả lớp mở được.',
    13: 'Trang của bạn sắp cho người khác đăng nhập và lưu số liệu. Cần giữ an toàn những gì?',
    14: 'Code chạy ra As gần bằng 0 mà không báo lỗi gì. Tìm chỗ sai thế nào cho nhanh?',
    15: 'Bạn muốn AI làm cả bảng thống kê thép sàn, mà vẫn chắc chắn số liệu đúng.',
    16: 'Danh sách ô sàn nằm trong Excel. Làm sao đọc vào code, tính, rồi xuất lại bảng thống kê?',
    17: 'Thầy giao tính thép sàn cho cả tầng, mười mấy ô. Bạn muốn một trang nhập ô, bấm Tính là ra bảng thép và kg.'
  };

  // ---------- 3b. Chia mỗi bài thành các bước nhỏ, giống lộ trình trong app học ----------
  // Mỗi tiêu đề lớn (h2) trong bài thành một bước. Bước chỉ mở ra khi bấm vào,
  // nên màn hình bài học gọn: chỉ thấy chuỗi bước có icon.
  const LOAI = [ // [kiểm tra, nhãn, icon, màu nền]
    [(k, t) => k.querySelector('.muc-tieu'), 'Mục tiêu', ic('target'), '#e6f5c8'],
    [(k, t) => k.querySelector('.tom-tat'), 'Tóm tắt', ic('bookmark-check'), '#e6f5c8'],
    [(k, t) => k.querySelector('.kiem-tra-chang'), 'Kiểm tra chặng', ic('trophy'), '#ffe08a'],
    [(k, t) => /bài tập/i.test(t), 'Bài tập', ic('dumbbell'), '#ffd38a'],
    [(k, t) => /xem trước/i.test(t), 'Xem trước', ic('eye'), '#8fe0c4'],
    [(k, t) => k.querySelector('.sap-viet'), 'Giới thiệu', ic('pencil-ruler'), '#ffd38a'],
    [(k, t) => k.querySelector('.prompt'), 'Học cùng AI', ic('bot'), '#d9d0ff'],
    [(k, t) => k.querySelector('form'), 'Thực hành form', ic('form-input'), '#8fe0c4'],
    [(k, t) => k.querySelector('.keo-thep, .keo-san'), 'Kéo thả', ic('sliders-horizontal'), '#8fe0c4'],
    [(k, t) => k.querySelector('.buoc-chay'), 'Chạy từng bước', ic('footprints'), '#ffd38a'],
    [(k, t) => k.querySelector('.lenh'), 'Dòng lệnh', ic('square-terminal'), '#ffb3a6'],
    [(k, t) => k.querySelector('.video'), 'Xem video', ic('clapperboard'), '#ffb3a6'],
    [(k, t) => k.querySelector('.o-web'), 'Tự làm trang', ic('app-window'), '#ffd38a'],
    [(k, t) => k.querySelector('.o-code'), 'Thử code', ic('code-xml'), '#8fe0c4'],
    [(k, t) => k.querySelector('.xep'), 'Xếp code', ic('list-ordered'), '#ffd38a'],
    [(k, t) => /\bAI\b|Claude|lời nhắc/.test(t), 'Học cùng AI', ic('sparkles'), '#d9d0ff'],
    [(k, t) => k.querySelector('.luong, .vong, svg[role=img], .cay'), 'Sơ đồ', ic('workflow'), '#d9d0ff'],
    [(k, t) => k.querySelector('table'), 'Bảng so sánh', ic('table-2'), '#d9d0ff'],
    [() => true, 'Khái niệm', ic('lightbulb'), '#e6f5c8']
  ];
  // Icon theo chủ đề của bước, để chuỗi bước nhìn đa dạng hơn
  const ICON_TU = [
    [/bản đồ dự án/i, ic('map')], [/dữ liệu và kiểm tra/i, ic('database')], [/chia tải/i, ic('chart-column')],
    [/ghép thành trang/i, ic('app-window')], [/mở rộng/i, ic('sparkles')], [/tải và phân loại/i, ic('layers')],
    [/xung đột/i, ic('git-merge')], [/git|nhánh|pull request|kho trên github/i, ic('git-branch')], [/đặc tả|nghiệm thu|giao việc|đọc lại trước/i, ic('clipboard-list')],
    [/kiểm thử/i, ic('test-tube')], [/json/i, ic('braces')], [/csv|excel|bốn dạng/i, ic('sheet')], [/phím tắt/i, ic('keyboard')],
    [/mật khẩu/i, ic('key-round')], [/khóa api/i, ic('key-round')], [/chèn mã/i, ic('syringe')], [/dns|tên miền/i, ic('globe')],
    [/f12|đồ nghề/i, ic('wrench')], [/vs code/i, ic('monitor')], [/thống kê|gom nhóm/i, ic('chart-column')], [/dây chuyền/i, ic('filter')],
    [/trang web|trang đầu|bảng ô sàn/i, ic('globe')], [/github pages|đưa lên|gửi đường dẫn/i, ic('rocket')], [/trí nhớ/i, ic('brain')],
    [/dữ liệu cá nhân/i, ic('scale')], [/claude code/i, ic('square-terminal')], [/ngôn ngữ|biên dịch/i, ic('languages')], [/tốc độ/i, ic('gauge')],
    [/thế nào|là gì/i, ic('brain')], [/khuôn|mẫu/i, ic('layout-list')], [/vòng làm việc|quy trình/i, ic('refresh-cw')],
    [/để học/i, ic('graduation-cap')], [/bắt lỗi|lỗi/i, ic('bug')], [/không đưa|an toàn|bảo mật/i, ic('shield-alert')],
    [/cài/i, ic('download')], [/nhóm/i, ic('users')], [/bảng lệnh/i, ic('table-2')], [/claude\.md|ghi nhớ/i, ic('file-text')],
    [/phiên/i, ic('messages-square')], [/mảng/i, ic('brackets')], [/ghép điều kiện/i, ic('git-merge')], [/điều kiện/i, ic('git-fork')],
    [/vòng lặp/i, ic('repeat')], [/biến/i, ic('box')], [/kiểu dữ liệu/i, ic('shapes')], [/phép tính/i, ic('calculator')],
    [/python/i, ic('file-code')], [/tệp|thư mục/i, ic('folder-tree')], [/máy tính/i, ic('cpu')], [/ba lớp/i, ic('layers')],
    [/kiểm tra/i, ic('scan-search')], [/hàm/i, ic('function-square')], [/ghép lại|chọn thép/i, ic('puzzle')], [/chạy/i, ic('play')]
  ];
  const GIU_ICON = ['Mục tiêu', 'Tóm tắt', 'Bài tập', 'Giới thiệu', 'Xem trước', 'Kiểm tra chặng', 'Kéo thả'];
  const docBuoc = () => doc('hlt-buoc', {});
  const SO_BUOC = {};   // số bước của mỗi bài
  const chiaBuoc = (b) => {
    const trang = document.getElementById('bai-' + b.so);
    const hep = trang && trang.querySelector('.than-bai .hep');
    if (!hep) return;
    trang.querySelector('nav.muc')?.remove();   // mục lục cũ không cần nữa
    const dau = trang.querySelector('.bai-dau .hep');
    const gioiThieu = dau.querySelector(':scope > p:not(.chang-ten)');
    // Gom các phần tử thành nhóm: mỗi nhóm bắt đầu ở một h2, ở khung mục tiêu, hoặc ở phần tóm tắt
    const nhom = [];
    for (const el of [...hep.children]) {
      if (el.matches('.danh-dau, .dieu-huong')) continue;
      const moi = el.matches('h2, .muc-tieu, .tom-tat');
      if (moi || !nhom.length) nhom.push({ kieu: el.matches('.muc-tieu') ? 'muc-tieu' : '', el: [] });
      nhom.at(-1).el.push(el);
    }
    if (gioiThieu && nhom.length) nhom[0].el.unshift(gioiThieu);
    // Thẻ tình huống ở đầu bài
    if (CANH[b.so]) {
      const th = document.createElement('div');
      th.className = 'tinh-huong';
      th.innerHTML = `<span class="th-icon">${ic('messages-square')}</span><p><small>Tình huống</small><span></span></p>`;
      th.querySelector('p span').textContent = CANH[b.so];
      dau.querySelector('h1').after(th);
    }
    const tien = document.createElement('div');
    tien.className = 'tien-bai';
    dau.append(tien);
    // Dựng chuỗi bước và các khung nội dung
    const duong = document.createElement('ol');
    duong.className = 'duong duong-bai';
    duong.setAttribute('aria-label', 'Các bước của bài ' + b.so);
    const khoiBuoc = [];
    nhom.forEach((g, i) => {
      const k = document.createElement('div');
      k.className = 'buoc';
      k.dataset.so = i + 1;
      k.hidden = true;
      for (const el of g.el) k.append(el);
      const h2 = k.querySelector(':scope > h2');
      const ten = g.kieu === 'muc-tieu' ? 'Mục tiêu bài học'
        : h2 ? h2.textContent.trim() : (k.querySelector('.tom-tat') ? 'Tóm tắt bài ' + b.so : 'Giới thiệu');
      const [, nhan, iconLoai, mau] = LOAI.find(([f]) => f(k, ten));
      const theoTu = GIU_ICON.includes(nhan) ? null : ICON_TU.find(([re]) => re.test(ten));
      const icon = theoTu ? theoTu[1] : iconLoai;
      const dem = [
        [k.querySelectorAll('.o-code').length, 'ô code'],
        [k.querySelectorAll('.o-web').length, 'trang thử'],
        [k.querySelectorAll('.hinh, .man-hinh').length, 'hình'],
        [k.querySelectorAll('.quiz').length, 'câu hỏi'],
        [k.querySelectorAll('.xep').length, 'bài xếp'],
        [k.querySelectorAll('.video').length, 'video']
      ].filter(([n]) => n).map(([n, t]) => n + ' ' + t).join(' · ');
      // Thanh trên của bước: quay lại, tên, số thứ tự
      const tren = document.createElement('div');
      tren.className = 'buoc-tren';
      tren.innerHTML = `<a class="buoc-ve" href="#bai-${b.so}" aria-label="Về các bước của bài ${b.so}">${ic('arrow-left')}</a>
        <span><small>${nhan} · Bước ${i + 1}/${nhom.length}</small><b></b></span>`;
      tren.querySelector('b').textContent = 'Bài ' + b.so + '. ' + b.ten;
      k.prepend(tren);
      if (h2) h2.classList.add('buoc-ten'); else {
        const h = document.createElement('h2'); h.className = 'buoc-ten'; h.textContent = ten; tren.after(h);
      }
      const cuoi = document.createElement('div');
      cuoi.className = 'buoc-cuoi';
      cuoi.innerHTML = (i ? `<a class="nut nhat" href="#bai-${b.so}/${i}">${ic('arrow-left')}<span>Bước trước</span></a>` : '<span></span>') +
        `<button type="button" class="nut chinh buoc-xong">${i === nhom.length - 1 ? 'Xong bài này' : 'Xong, bước tiếp'}${ic(i === nhom.length - 1 ? 'party-popper' : 'arrow-right')}</button>`;
      k.append(cuoi);
      cuoi.querySelector('.buoc-xong').addEventListener('click', () => xongBuoc(b, i + 1));
      khoiBuoc.push(k);
      const li = document.createElement('li');
      li.innerHTML = `<a href="#bai-${b.so}/${i + 1}"><span class="nut-tron" style="--mau:${mau}">${icon}</span>
        <span class="nd-chu"><small>${nhan}</small><b></b>${dem ? `<span class="nd-co">${dem}</span>` : ''}</span>
        <span class="nd-dau" aria-hidden="true">${ic('check')}</span></a>`;
      li.querySelector('b').textContent = ten;
      duong.append(li);
    });
    hep.prepend(duong);
    duong.after(...khoiBuoc);
    SO_BUOC[b.so] = nhom.length;
  };
  // Vẽ dấu tích cho các bước đã xong và thanh tiến độ của bài
  const veDauBuoc = (so) => {
    const trang = document.getElementById('bai-' + so);
    if (!trang || !SO_BUOC[so]) return;
    const xong = docBuoc()[so] || [];
    trang.querySelectorAll('.duong-bai li').forEach((li, i) => li.classList.toggle('xong', xong.includes(i + 1)));
    const n = xong.length, tong = SO_BUOC[so];
    trang.querySelector('.tien-bai').innerHTML = `<span style="--p:${Math.round(n / tong * 100)}"></span><small>${n}/${tong} bước</small>`;
  };
  const capNhatDanhDau = {};
  const xongBuoc = (b, i) => {
    const tat = docBuoc();
    const ds = new Set(tat[b.so] || []);
    ds.add(i);
    tat[b.so] = [...ds];
    ghi('hlt-buoc', tat);
    veDauBuoc(b.so);
    if (ds.size === SO_BUOC[b.so]) {   // xong mọi bước: tự đánh dấu đã học cả bài
      const daHoc = docDaHoc();
      if (!daHoc.includes(b.so)) ghi('hlt-da-hoc', [...daHoc, b.so]);
      capNhatDanhDau[b.so]?.();
    }
    veLoTrinh();
    location.hash = i < SO_BUOC[b.so] ? `#bai-${b.so}/${i + 1}` : `#bai-${b.so}`;
  };
  for (const b of BAI) chiaBuoc(b);

  // ---------- 3c. Từ tiếng Anh, viết tắt: ghi nghĩa tiếng Việt ngay bên cạnh ----------
  const NGHIA = {
    LLM: 'mô hình ngôn ngữ lớn', AI: 'trí tuệ nhân tạo', API: 'cổng để phần mềm gọi nhau', HTML: 'khung nội dung trang web',
    CSS: 'phần trang trí trang web', UI: 'giao diện', CLI: 'giao diện dòng lệnh', PR: 'đề nghị gộp code',
    URL: 'địa chỉ web', HTTPS: 'kết nối web có mã hóa', HTTP: 'cách trình duyệt hỏi trang web', CSV: 'bảng số dạng chữ',
    JSON: 'dữ liệu dạng chữ có cấu trúc', RAM: 'bộ nhớ tạm', CPU: 'bộ xử lý', IDE: 'phần mềm soạn code', DXF: 'tệp bản vẽ CAD',
    NaN: 'không phải là số', DOM: 'cây phần tử của trang', SQL: 'ngôn ngữ hỏi cơ sở dữ liệu', PIN: 'mã số bí mật',
    prompt: 'lời nhắc', commit: 'lần chốt thay đổi', branch: 'nhánh', repo: 'kho code', terminal: 'cửa sổ dòng lệnh',
    server: 'máy chủ', hosting: 'chỗ đặt trang web', deploy: 'đưa lên mạng', debug: 'tìm và sửa lỗi', bug: 'lỗi',
    frontend: 'phần giao diện', backend: 'phần chạy trên máy chủ', framework: 'bộ khung dựng sẵn', token: 'mẩu chữ AI đọc',
    DNS: 'danh bạ đổi tên miền ra địa chỉ máy chủ', XSS: 'lỗi chèn mã vào trang', VPS: 'máy chủ ảo thuê theo tháng',
    OWASP: 'tổ chức về bảo mật web', cache: 'bộ nhớ đệm', 'SHA-256': 'một hàm băm', TypeScript: 'JavaScript có ghi kiểu',
    'pull request': 'đề nghị gộp code', localStorage: 'ngăn lưu trong trình duyệt', 'console.log': 'lệnh in ra màn hình'
  };
  const khoaNghia = Object.keys(NGHIA).sort((a, b) => b.length - a.length);
  const reNghia = new RegExp('(?<![\\p{L}\\p{N}_.])(' + khoaNghia.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}_])', 'gu');
  const ghiNghia = (vung) => {
    const daGhi = new Set();
    const di = document.createTreeWalker(vung, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest('code, pre, textarea, script, style, button, svg, h1, h2, h3, .vt, .nd-chu, .buoc-tren, .tu-dien, .the-bai, .chang-the, label, select, option, output')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const ds = [];
    while (di.nextNode()) ds.push(di.currentNode);
    for (const n of ds) {
      const chu = n.nodeValue;
      reNghia.lastIndex = 0;
      let m, cuoi = 0;
      const manh = document.createDocumentFragment();
      while ((m = reNghia.exec(chu))) {
        const tu = m[1];
        const nghia = NGHIA[tu], khoa = tu;   // so khớp đúng chữ hoa, chữ thường
        if (!nghia || daGhi.has(khoa)) continue;
        const sau = chu.slice(m.index + tu.length, m.index + tu.length + 3);
        if (/^\s*\(/.test(sau) || chu[m.index - 1] === '(') { daGhi.add(khoa); continue; }   // câu đã tự giải thích
        daGhi.add(khoa);
        manh.append(chu.slice(cuoi, m.index));
        const s = document.createElement('span');
        s.className = 'vt';
        s.innerHTML = '<span></span><span class="vt-nghia"></span>';
        s.firstChild.textContent = tu;
        s.lastChild.textContent = nghia;
        manh.append(s);
        cuoi = m.index + tu.length;
      }
      if (cuoi) { manh.append(chu.slice(cuoi)); n.replaceWith(manh); }
    }
  };
  for (const v of document.querySelectorAll('.bai')) ghiNghia(v);   // mỗi từ chỉ ghi nghĩa lần đầu trong một bài

  // ---------- 4. Trang chủ: thẻ bài theo chặng, thẻ "Học tiếp", vòng tiến độ ----------
  const nhanBai = (b, da) => da ? 'Đã học'
    : b.viet ? (b.gio ? b.gio : 'Đã viết') : 'Đang soạn';
  const veLoTrinh = () => {
    const daHoc = docDaHoc();
    const buoc = docBuoc();
    document.getElementById('lo-trinh-the').innerHTML = CHANG.map((c, i) => {
      const ds = BAI.filter(b => b.chang === i);
      const xongChang = ds.filter(b => daHoc.includes(b.so)).length;
      return `<div class="chang-khoi">
        <div class="chang-the" style="--mau:${c.mau}">
          <span class="chang-so">${i + 1}</span>
          <span><small>Chặng ${i + 1} · ${ds.length} bài</small><b>${c.ten}</b><span>${c.mo}</span></span>
          <span class="chang-dem">${xongChang}/${ds.length}</span>
        </div>
        <ol class="duong">${ds.map(b => {
          const da = daHoc.includes(b.so);
          const nb = (buoc[b.so] || []).length, tong = SO_BUOC[b.so] || 0;
          const co = da ? '' : nb && tong ? `<span class="nd-co">${nb}/${tong} bước</span>` : '';
          return `<li class="${da ? 'xong' : ''}${b.viet ? '' : ' soan'}"><a href="#bai-${b.so}">
            <span class="nut-tron" style="--mau:${c.mau}">${b.icon}</span>
            <span class="nd-chu"><small>Bài ${b.so} · ${nhanBai(b, da)}${b.ai ? ' · AI' : ''}</small><b>${b.ten}</b>${co}</span>
            <span class="nd-dau" aria-hidden="true">${da ? ic('check') : b.viet ? ic('chevron-right') : ic('pencil-ruler')}</span></a></li>`;
        }).join('')}</ol></div>`;
    }).join('');
    const n = daHoc.length;
    const pt = Math.round(n / BAI.length * 100);
    document.getElementById('so-da-hoc').textContent = `${n}/${BAI.length}`;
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
  const TRANG_CHINH = ['lo-trinh', 'thuc-hanh', 'video', 'tra-nhanh', 'tien-do'];
  const hienTrang = () => {
    let [ma, buoc] = (location.hash || '#lo-trinh').slice(1).split('/');   // ví dụ #bai-2/3: bài 2, bước 3
    if (!document.getElementById(ma) || !document.getElementById(ma).classList.contains('bai')) ma = 'lo-trinh';
    for (const t of document.querySelectorAll('.bai')) t.classList.toggle('hien', t.id === ma);
    const trang = document.getElementById(ma);
    const khoi = buoc ? trang.querySelector(`.buoc[data-so="${buoc}"]`) : null;
    trang.classList.toggle('dang-buoc', !!khoi);
    for (const k of trang.querySelectorAll('.buoc')) k.hidden = k !== khoi;
    const nhom = TRANG_CHINH.includes(ma) ? ma : 'lo-trinh';   // đang ở bài học thì sáng nút Lộ trình
    for (const a of document.querySelectorAll('[data-trang]')) {
      if (a.dataset.trang === nhom) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    const tieuDe = khoi ? khoi.querySelector('.buoc-ten') : document.querySelector('.bai.hien h1');
    document.title = (tieuDe && ma !== 'lo-trinh' ? tieuDe.textContent + ' · ' : '') + 'Học lập trình từ nền tảng';
    window.scrollTo(0, 0);
    capNhatThanhDoc();
    if (ma === 'tien-do') veTienDo();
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
      capNhatDanhDau[b.so] = capNhat;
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
  // Code được bọc trong một hàm async nên dùng được await (ví dụ băm mật khẩu ở bài 13).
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
    '(async () => { try {'
  ].join('\n');
  const DOI_DONG = MO_DAU.split('\n').length; // số dòng phải trừ đi để ra đúng số dòng code của bạn
  const KET_THUC = '\n__gui("xong");\n} catch (e) {\n  const m = /blob:[^\\n]*?:(\\d+):(\\d+)/.exec(e.stack || "");\n  __gui("loi", { ten: e.name, tin: e.message, dong: m ? +m[1] : 0 });\n}\n})();';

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

  // ---------- 9b. Ô tự làm trang web: vẽ HTML vào khung cách ly (sandbox, không đụng tới trang này) ----------
  for (const hop of document.querySelectorAll('.o-web')) {
    const ta = hop.querySelector('textarea');
    const khung = hop.querySelector('iframe');
    const goc = ta.value;
    const ve = () => { khung.srcdoc = ta.value; };
    hop.querySelector('.xem-web').addEventListener('click', ve);
    hop.querySelector('.lai').addEventListener('click', () => { ta.value = goc; ve(); });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') ve();
    });
    ve();
  }

  // ---------- 10. Câu hỏi nhanh: bấm chọn đáp án, ghi lại đúng sai ----------
  // Mỗi câu có một mã lấy từ nội dung câu hỏi (đổi chữ thành số), để nhớ câu nào bạn từng sai.
  const maCau = (chu) => { let h = 7; for (const c of chu) h = (h * 31 + c.codePointAt(0)) >>> 0; return 'q' + h.toString(36); };
  const docQuiz = () => doc('hlt-quiz', {});
  const ghiQuiz = (q, dung) => {
    const ds = docQuiz();
    const cu = ds[q.dataset.q] || { s: 0 };
    ds[q.dataset.q] = { d: dung ? 1 : 0, s: cu.s + (dung ? 0 : 1) };
    ghi('hlt-quiz', ds);
  };
  for (const q of document.querySelectorAll('.quiz')) {
    q.dataset.q = maCau(q.querySelector('.quiz-hoi').textContent);
    const nut = [...q.querySelectorAll('.quiz-lc button')];
    const giai = q.querySelector('.quiz-giai');
    let lai = null;
    const lamLai = () => {
      for (const x of nut) { x.disabled = false; x.classList.remove('dung', 'sai'); }
      q.classList.remove('lung-lay');
      giai.innerHTML = giai.innerHTML.replace(/^<b>.*?<\/b> /, '');
      giai.hidden = true;
      delete q.dataset.kq;
      if (lai) { lai.remove(); lai = null; }
      q.dispatchEvent(new CustomEvent('da-tra-loi', { bubbles: true }));
    };
    q.lamLai = lamLai;
    for (const n of nut) n.addEventListener('click', () => {
      const dung = n.dataset.dung === '1';
      for (const x of nut) { x.disabled = true; if (x.dataset.dung === '1') x.classList.add('dung'); }
      if (!dung) { n.classList.add('sai'); q.classList.add('lung-lay'); }
      giai.innerHTML = `<b>${dung ? 'Đúng rồi.' : 'Chưa đúng.'}</b> ` + giai.innerHTML;
      giai.hidden = false;
      q.dataset.kq = dung ? '1' : '0';
      ghiQuiz(q, dung);
      lai = document.createElement('button');
      lai.type = 'button'; lai.className = 'nut nhat'; lai.style.marginTop = '10px';
      lai.textContent = 'Làm lại câu này';
      lai.addEventListener('click', lamLai);
      giai.after(lai);
      q.dispatchEvent(new CustomEvent('da-tra-loi', { bubbles: true }));
    });
  }

  // ---------- 10b. Kiểm tra cuối chặng: làm đủ 5 câu thì chấm điểm ----------
  const docKT = () => doc('hlt-kt', {});
  for (const kt of document.querySelectorAll('.kiem-tra-chang')) {
    const cau = [...kt.querySelectorAll('.quiz')];
    const kq = kt.querySelector('.ktc-kq');
    const chang = kt.dataset.chang;
    const ve = () => {
      const xong = cau.filter(q => q.dataset.kq);
      if (xong.length < cau.length) {
        kq.innerHTML = `<span class="ktc-con">Đã làm ${xong.length}/${cau.length} câu</span>`;
        return;
      }
      const diem = cau.filter(q => q.dataset.kq === '1').length;
      const dat = diem >= 4;
      const ds = docKT();
      ds[chang] = Math.max(ds[chang] || 0, diem);
      ghi('hlt-kt', ds);
      kq.innerHTML = `<div class="ktc-diem ${dat ? 'dat' : 'chua'}">${ic(dat ? 'trophy' : 'rotate-ccw')}<div><b>${diem}/${cau.length} câu đúng</b>
        <span>${dat ? 'Đạt chặng ' + chang + '. Sang chặng tiếp được rồi.' : 'Chưa đạt. Xem lại lời giải từng câu rồi làm lại.'}</span></div></div>
        <button type="button" class="nut nhat ktc-lai">${ic('rotate-ccw')}Làm lại cả bài</button>`;
      kq.querySelector('.ktc-lai').addEventListener('click', () => { for (const q of cau) q.lamLai(); ve(); kt.scrollIntoView({ behavior: 'smooth' }); });
    };
    kt.addEventListener('da-tra-loi', ve);
    ve();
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
    ['Xác thực / phân quyền', 'Xác thực: bạn là ai (đăng nhập). Phân quyền: bạn được làm gì.', 13],
    ['DevTools (F12)', 'Hộp đồ nghề của trình duyệt: xem HTML, đọc lỗi ở thẻ Console.', 9],
    ['DNS', 'Danh bạ của Internet: đổi tên miền thành địa chỉ IP của máy chủ.', 12],
    ['Bộ nhớ đệm (cache)', 'Bản sao tệp trình duyệt giữ lại để tải nhanh. Sửa xong thấy bản cũ là do nó.', 12],
    ['XSS', 'Lỗi chèn mã: chữ người dùng gõ bị trình duyệt chạy như code. Chặn bằng textContent.', 13],
    ['Xung đột (conflict)', 'Hai người sửa cùng một dòng, Git không tự gộp được, phải chọn bằng tay.', 11],
    ['Đặc tả (spec)', 'Tài liệu nói rõ tính năng làm gì, đầu vào, đầu ra, ví dụ nghiệm thu.', 15],
    ['Kiểm thử (test)', 'Đoạn code tự kiểm tra kết quả với số đã biết trước.', 15],
    ['Ngữ cảnh (context)', 'Phần chữ AI đọc được một lúc. Hết chỗ thì phần cũ bị bỏ hoặc tóm tắt.', 15],
    ['map / filter / reduce', 'Biến đổi từng phần tử / lọc / gộp cả mảng thành một giá trị.', 16],
    ['JSON', 'Dữ liệu dạng chữ giống đối tượng JavaScript, dùng để lưu và gửi.', 16],
    ['CSV', 'Bảng dạng chữ, mỗi dòng một hàng, dấu phẩy ngăn cột. Excel mở được.', 16]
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

  // ---------- 20. Trang tiến độ: bài đã học, điểm câu hỏi, câu cần ôn ----------
  const viTriBuoc = (el) => {   // địa chỉ # của bước chứa phần tử này, ví dụ #bai-3/7
    const bai = el.closest('.bai'), buoc = el.closest('.buoc');
    return '#' + bai.id + (buoc ? '/' + buoc.dataset.so : '');
  };
  const veTienDo = () => {
    const daHoc = docDaHoc(), quiz = docQuiz(), kt = docKT(), the = doc('hlt-the', {});
    const tatCaCau = [...document.querySelectorAll('.bai .quiz')];
    const daLam = tatCaCau.filter(q => quiz[q.dataset.q]);
    const dung = daLam.filter(q => quiz[q.dataset.q].d === 1);
    const datChang = Object.values(kt).filter(d => d >= 4).length;
    const nhoThe = Object.values(the).filter(h => h >= 2).length;
    const o = (icon, so, ten, mau) => `<div class="td-o" style="--mau:${mau}">${ic(icon)}<b>${so}</b><span>${ten}</span></div>`;
    document.getElementById('td-so').innerHTML =
      o('book-open', `${daHoc.length}/${BAI.length}`, 'bài đã học', '#e6f5c8') +
      o('circle-help', `${dung.length}/${daLam.length}`, `đúng trên số câu đã làm, cả khóa có ${tatCaCau.length} câu`, '#d9d0ff') +
      o('trophy', `${datChang}/6`, 'chặng đã đạt', '#ffe08a') +
      o('layers-2', `${nhoThe}/${THE.length}`, 'thẻ từ đã nhớ', '#8fe0c4');
    document.getElementById('td-chang').innerHTML = CHANG.map((c, i) => {
      const ds = BAI.filter(b => b.chang === i);
      const xong = ds.filter(b => daHoc.includes(b.so)).length;
      const hop = document.querySelector(`.kiem-tra-chang[data-chang="${i + 1}"]`);
      const diem = kt[i + 1];
      const nhan = !hop ? '' : diem === undefined ? `<a href="${viTriBuoc(hop)}">${ic('trophy')}Làm kiểm tra</a>`
        : `<a href="${viTriBuoc(hop)}" class="${diem >= 4 ? 'dat' : 'chua'}">${ic(diem >= 4 ? 'circle-check-big' : 'rotate-ccw')}Kiểm tra ${diem}/5</a>`;
      return `<div class="td-hang"><span class="chang-so" style="--mau:${c.mau}">${i + 1}</span>
        <div><b>${c.ten}</b><div class="td-vach"><span style="width:${xong / ds.length * 100}%"></span></div><small>${xong}/${ds.length} bài</small></div>${nhan}</div>`;
    }).join('');
    const sai = tatCaCau.filter(q => quiz[q.dataset.q] && quiz[q.dataset.q].d === 0);
    const ol = document.getElementById('td-sai');
    ol.innerHTML = '';
    for (const q of sai) {
      const li = document.createElement('li');
      li.innerHTML = '<span></span><a></a>';
      li.querySelector('span').textContent = q.querySelector('.quiz-hoi').textContent;
      const a = li.querySelector('a');
      a.href = viTriBuoc(q);
      const so = q.closest('.bai').id.replace('bai-', '');
      a.textContent = /^\d+$/.test(so) ? 'Ôn lại ở bài ' + so : 'Ôn lại';
      ol.append(li);
    }
    if (!sai.length) ol.innerHTML = `<li class="td-trong">${ic('party-popper')}<span>${daLam.length ? 'Không còn câu sai nào. Giỏi lắm.' : 'Chưa làm câu hỏi nào. Câu sai sẽ hiện ở đây để ôn.'}</span></li>`;
    const mang = document.getElementById('td-mang');
    if (!('serviceWorker' in navigator)) mang.textContent = 'Trình duyệt này chưa hỗ trợ học không cần mạng.';
    else if (navigator.serviceWorker.controller) mang.textContent = 'Sẵn sàng. Trang đã lưu trên máy, mất mạng vẫn mở được. Ô Python cần mạng ở lần chạy đầu, sau đó cũng dùng được khi mất mạng.';
    else mang.textContent = 'Chưa sẵn sàng. Mở trang một lần khi có mạng rồi tải lại, trang sẽ tự lưu.';
  };
  document.getElementById('td-xoa').addEventListener('click', () => {
    if (!confirm('Xóa hết tiến độ học trên máy này?')) return;
    for (const k of ['hlt-da-hoc', 'hlt-buoc', 'hlt-quiz', 'hlt-kt', 'hlt-the']) { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
    location.hash = '#lo-trinh';
    location.reload();
  });

  // ---------- 21. Thẻ ôn từ: lật thẻ, nhớ rồi thì lâu sau mới hỏi lại ----------
  // Cách ôn "hộp Leitner": mỗi thẻ ở hộp 0 đến 3. Nhớ thì lên hộp, quên thì về hộp 0.
  // Thẻ ở hộp thấp được hỏi trước.
  const THE = [];
  for (const [t, g, so] of TU) THE.push({ k: 'k:' + t, tu: t, nghia: g, bai: so, bo: 'khai-niem' });
  for (const [t, g] of Object.entries(NGHIA)) {
    const trung = TU.find(([x]) => x.toLowerCase().includes(t.toLowerCase()));
    THE.push({ k: 'v:' + t, tu: t, nghia: g, bai: trung ? trung[2] : 0, bo: 'viet-tat' });
  }
  let boThe = 'tat-ca', theNay = null;
  const oThe = document.getElementById('the-lat');
  const chonThe = () => {
    const hop = doc('hlt-the', {});
    const ds = THE.filter(x => boThe === 'tat-ca' || x.bo === boThe);
    const thap = Math.min(...ds.map(x => hop[x.k] || 0));
    let ung = ds.filter(x => (hop[x.k] || 0) === thap && x !== theNay);
    if (!ung.length) ung = ds.filter(x => x !== theNay);
    theNay = ung[Math.floor(Math.random() * ung.length)] || ds[0];
    oThe.classList.remove('lat');
    oThe.setAttribute('aria-label', 'Thẻ ' + theNay.tu + '. Chạm để xem nghĩa');
    document.getElementById('the-nhan').textContent = theNay.bo === 'viet-tat' ? 'Từ viết tắt, tiếng Anh' : 'Khái niệm';
    document.getElementById('the-tu').textContent = theNay.tu;
    document.getElementById('the-nghia').textContent = theNay.nghia;
    const a = document.getElementById('the-bai');
    a.hidden = true;
    a.href = '#bai-' + theNay.bai;
    a.textContent = 'Xem lại ở bài ' + theNay.bai;
    const nho = ds.filter(x => (hop[x.k] || 0) >= 2).length;
    document.getElementById('the-dem').textContent = `Đã nhớ ${nho}/${ds.length}`;
    document.getElementById('vach-nho').style.width = (nho / ds.length * 100) + '%';
  };
  oThe.addEventListener('click', () => {
    const lat = oThe.classList.toggle('lat');
    document.getElementById('the-bai').hidden = !(lat && theNay.bai);
    oThe.setAttribute('aria-label', lat ? theNay.tu + ': ' + theNay.nghia : 'Thẻ ' + theNay.tu + '. Chạm để xem nghĩa');
  });
  const danhGia = (nho) => {
    const hop = doc('hlt-the', {});
    hop[theNay.k] = nho ? Math.min(3, (hop[theNay.k] || 0) + 1) : 0;
    ghi('hlt-the', hop);
    chonThe();
  };
  document.getElementById('the-nho').addEventListener('click', () => danhGia(true));
  document.getElementById('the-chua').addEventListener('click', () => danhGia(false));
  for (const b of document.querySelectorAll('.the-loc button')) b.addEventListener('click', () => {
    boThe = b.dataset.bo;
    for (const x of document.querySelectorAll('.the-loc button')) x.setAttribute('aria-pressed', String(x === b));
    chonThe();
  });
  const moTab = (the) => {
    document.getElementById('tab-tra').setAttribute('aria-selected', String(!the));
    document.getElementById('tab-the').setAttribute('aria-selected', String(the));
    document.getElementById('khung-tra').hidden = the;
    document.getElementById('khung-the').hidden = !the;
    if (the && !theNay) chonThe();
  };
  document.getElementById('tab-tra').addEventListener('click', () => moTab(false));
  document.getElementById('tab-the').addEventListener('click', () => moTab(true));
  for (const a of document.querySelectorAll('[data-mo-the]')) a.addEventListener('click', () => moTab(true));

  // ---------- 22. Ô sàn kéo thả (bài 8) ----------
  const keoSan = document.getElementById('keo-san');
  if (keoSan) {
    const s1 = document.getElementById('ks-l1'), s2 = document.getElementById('ks-l2');
    const svg = keoSan.querySelector('svg');
    const X0 = 30, Y0 = 34, TL = 26, LON = 9;      // góc trên trái, 26 điểm ảnh cho 1 m, cạnh lớn nhất 9 m
    const capNhat = () => {
      const l1 = +s1.value, l2 = +s2.value;
      const w = l2 * TL, h = l1 * TL;                // l2 nằm ngang, l1 đứng, cùng tỉ lệ
      const o = document.getElementById('ks-o');
      o.setAttribute('x', X0); o.setAttribute('y', Y0); o.setAttribute('width', w); o.setAttribute('height', h);
      const goc = document.getElementById('ks-goc');
      goc.setAttribute('cx', X0 + w); goc.setAttribute('cy', Y0 + h);
      const ngan = Math.min(l1, l2), dai = Math.max(l1, l2), ts = dai / ngan;
      const hai = ts <= 2;
      const k = hai ? dai ** 4 / (ngan ** 4 + dai ** 4) : 1;
      // mũi tên theo phương l2 (ngang) và l1 (đứng); dày theo phần tải nhận
      const kNgang = l2 <= l1 ? k : 1 - k, kDung = 1 - kNgang;
      const m1 = document.getElementById('ks-mt1'), m2 = document.getElementById('ks-mt2');
      m1.setAttribute('d', `M${X0 + 10} ${Y0 + h / 2}H${X0 + w - 10}`);
      m2.setAttribute('d', `M${X0 + w / 2} ${Y0 + 10}V${Y0 + h - 10}`);
      m1.style.strokeWidth = (1.5 + kNgang * 5).toFixed(1); m1.style.opacity = kNgang < 0.05 ? 0.15 : 1;
      m2.style.strokeWidth = (1.5 + kDung * 5).toFixed(1); m2.style.opacity = kDung < 0.05 ? 0.15 : 1;
      const c2 = document.getElementById('ks-c2'), c1 = document.getElementById('ks-c1');
      c2.setAttribute('x', X0 + w / 2); c2.setAttribute('y', Y0 - 10); c2.textContent = 'l2 = ' + l2.toFixed(1) + ' m';
      c1.setAttribute('x', X0 + w + 22); c1.setAttribute('y', Y0 + h / 2);
      c1.setAttribute('transform', `rotate(90 ${X0 + w + 22} ${Y0 + h / 2})`); c1.textContent = 'l1 = ' + l1.toFixed(1);
      document.getElementById('ks-v1').textContent = l1.toFixed(1) + ' m';
      document.getElementById('ks-v2').textContent = l2.toFixed(1) + ' m';
      document.getElementById('ks-ts').textContent = ts.toFixed(2);
      const loai = document.getElementById('ks-loai');
      loai.textContent = hai ? 'Hai phương' : 'Bản dầm';
      loai.className = 'ks-loai ' + (hai ? 'hai' : 'mot');
      o.classList.toggle('mot', !hai);
      document.getElementById('ks-tai').textContent = (6.423 * l1 * l2).toFixed(1) + ' kN';
      document.getElementById('ks-ma').textContent = `loaiO(${l1.toFixed(1)}, ${l2.toFixed(1)}) → tiSo ${ts.toFixed(2)}, ${hai ? 'hai phương' : 'bản dầm'}`;
      s1.setAttribute('aria-valuetext', l1.toFixed(1) + ' mét'); s2.setAttribute('aria-valuetext', l2.toFixed(1) + ' mét');
    };
    s1.addEventListener('input', capNhat); s2.addEventListener('input', capNhat);
    // Kéo góc ô bằng ngón tay hoặc chuột
    const goc = document.getElementById('ks-goc');
    const lamTron = (v) => Math.min(9, Math.max(1.5, Math.round(v * 10) / 10));
    const keo = (ev) => {
      const r = svg.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width * 320, y = (ev.clientY - r.top) / r.height * 290;
      s2.value = lamTron((x - X0) / TL);
      s1.value = lamTron((y - Y0) / TL);
      capNhat();
    };
    goc.addEventListener('pointerdown', (ev) => { ev.preventDefault(); goc.setPointerCapture(ev.pointerId); goc.addEventListener('pointermove', keo); });
    goc.addEventListener('pointerup', () => goc.removeEventListener('pointermove', keo));
    goc.addEventListener('pointercancel', () => goc.removeEventListener('pointermove', keo));
    capNhat();
  }

  // ---------- 23. Học không cần mạng: nhờ "service worker" lưu trang vào máy ----------
  // Chỉ bật khi trang chạy trên địa chỉ https thật (ví dụ GitHub Pages).
  if ('serviceWorker' in navigator && location.protocol === 'https:' && /github\.io$/.test(location.hostname)) {
    addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* bỏ qua */ }); });
  }

  // ---------- Khởi động ----------
  veLoTrinh();
  for (const b of BAI) veDauBuoc(b.so);
  ganDieuHuong();
  veTu('');
  hienTrang();
  addEventListener('hashchange', hienTrang);
}

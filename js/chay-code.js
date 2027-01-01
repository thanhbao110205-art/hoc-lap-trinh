/* =========================================================
   chay-code.js — "Hệ thống điện nước" của trang
   Việc của tệp này:
   1. Biết có những bài nào (danh sách CHANG, BAI) và vẽ lộ trình.
   2. Hiện đúng trang theo địa chỉ (#lo-trinh, #bai-1, #video...).
   3. Ghi nhớ bài đã học và giao diện sáng / tối (lưu trong trình duyệt).
   4. Chạy code JavaScript / Python trong các ô code.
   5. Các phần tương tác: câu hỏi nhanh, xếp code, giải thích từng dòng,
      chạy từng bước, thanh trượt, form mẫu, video, sổ tra nhanh,
      các hình kéo thả và hiệu ứng chuyển trang, chạm bấm.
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
    { ten: 'Về đích', mo: 'Dự án cuối: máy tính sàn hoàn chỉnh', mau: '#ffe08a' },
    { ten: 'Khám phá thêm', mo: 'Bên trong máy tính, dòng lệnh, bên trong AI', mau: '#c9f0ff' },
    { ten: 'Kết cấu sống động', mo: 'Dầm cột làm việc thế nào, vẽ bằng code', mau: '#ffd9b3' },
    { ten: 'Hiểu và dùng AI', mo: 'Bức tranh AI, mô hình, công ty, tác tử', mau: '#e9dcff' },
    { ten: 'Quản lý AI', mo: 'Ra đề, duyệt, kiểm, gộp. Không cần viết code', mau: '#cfe3ff' },
    { ten: 'Lập trình cùng AI', mo: 'Nhờ AI viết, tự kiểm, thuật toán tính toán, quản lý code', mau: '#ffe0c2' }
  ];
  const THU_TU_CHANG = [10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const CHANG_CHINH = 10;   // chặng "Quản lý AI" là lộ trình chính, luôn hiện đầu tiên
  // Sáu bài Q1 đến Q6 đứng đầu danh sách vì học trước. Số 28 đến 33 giữ để không đụng tiến độ đã lưu của bài 1 đến 27.
  const BAI = [
    { so: 28, chang: 10, icon: ic('layers'), ten: 'Phần mềm gồm những phần nào', mo: 'Bốn trạm và chỗ lưu', gio: '15 phút', viet: true, ai: true },
    { so: 29, chang: 10, icon: ic('clipboard-list'), ten: 'Viết phiếu giao việc', mo: 'Năm dòng, có số nghiệm thu', gio: '20 phút', viet: true, ai: true },
    { so: 30, chang: 10, icon: ic('list-checks'), ten: 'Duyệt kế hoạch của AI', mo: 'Gạch việc thừa trước khi cho sửa', gio: '15 phút', viet: true, ai: true },
    { so: 31, chang: 10, icon: ic('git-branch'), ten: 'Nhánh và gộp', mo: 'Bản nháp an toàn, sân tập ba nhiệm vụ', gio: '15 phút', viet: true, ai: true },
    { so: 32, chang: 10, icon: ic('scan-search'), ten: 'Kiểm kết quả mà không đọc code', mo: 'Ba phép thử, trả việc kèm bằng chứng', gio: '20 phút', viet: true, ai: true },
    { so: 33, chang: 10, icon: ic('users'), ten: 'Điều phối nhiều AI', mo: 'Hai AI, năm việc, không giẫm chân', gio: '20 phút', viet: true, ai: true },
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
    { so: 17, chang: 6, icon: ic('trophy'), ten: 'Dự án cuối: máy tính sàn hoàn chỉnh', mo: 'Đặc tả, 6 hàm, kiểm chứng, trang chạy thật', gio: '3 đến 4 buổi', viet: true },
    { so: 18, chang: 7, icon: ic('cpu'), ten: 'Bên trong máy tính', mo: 'Bit, CPU chạy lệnh, RAM và ổ đĩa, số thực', gio: '1 buổi', viet: true },
    { so: 19, chang: 7, icon: ic('split'), ten: 'Máy chia việc thế nào', mo: '100 ô sàn trên 8 nhân, luồng, Task Manager', gio: '1 buổi', viet: true },
    { so: 20, chang: 7, icon: ic('square-terminal'), ten: 'Dòng lệnh thú vị', mo: 'Cửa sổ lệnh tập, 6 nhiệm vụ, 10 lệnh Windows', gio: '1 buổi', viet: true },
    { so: 21, chang: 7, icon: ic('brain-circuit'), ten: 'Bên trong AI: token, nơ-ron', mo: 'Cắt token, dạy một nơ-ron, độ sáng tạo', gio: '1 đến 2 buổi', viet: true, ai: true },
    { so: 22, chang: 8, icon: ic('construction'), ten: 'Dầm, cột làm việc thế nào', mo: 'Nứt và võng, biểu đồ nội lực, cột cong vênh', gio: '1 đến 2 buổi', viet: true },
    { so: 23, chang: 8, icon: ic('pen-tool'), ten: 'Vẽ bằng code: hình, biểu đồ, CAD', mo: 'Canvas, matplotlib, tệp DXF, AutoLISP', gio: '1 đến 2 buổi', viet: true },
    { so: 24, chang: 9, icon: ic('orbit'), ten: 'Bức tranh AI', mo: 'AI, học máy, học sâu, các mốc, lời đồn', gio: '1 buổi', viet: true, ai: true },
    { so: 25, chang: 9, icon: ic('factory'), ten: 'Một mô hình AI ra đời thế nào', mo: 'Huấn luyện, máy đoán chữ, embedding, RAG', gio: '1 đến 2 buổi', viet: true, ai: true },
    { so: 26, chang: 9, icon: ic('building-2'), ten: 'Các công ty AI và cách chọn công cụ', mo: 'Hãng, mô hình đóng và mở, chi phí', gio: '1 buổi', viet: true, ai: true },
    { so: 27, chang: 9, icon: ic('waypoints'), ten: 'AI tác tử và tối ưu công việc', mo: 'Tác tử, kết nối, giao việc, lời nhắc mẫu', gio: '1 đến 2 buổi', viet: true, ai: true },
    { so: 34, chang: 11, icon: ic('bot-message-square'), ten: 'Nhờ AI viết code tính toán, rồi tự kiểm', mo: 'Lời nhắc có đơn vị, sửa 3 lỗi AI hay mắc', gio: '1 buổi', viet: true, ai: true },
    { so: 35, chang: 11, icon: ic('spline'), ten: 'Giải phương trình bằng Newton', mo: 'Trục trung hòa bản nứt, so với chia đôi', gio: '1 buổi', viet: true },
    { so: 36, chang: 11, icon: ic('chart-area'), ten: 'Tích phân số', mo: 'Hình thang, Simpson, diện tích biểu đồ', gio: '1 buổi', viet: true },
    { so: 37, chang: 11, icon: ic('grid-3x3'), ten: 'Hệ phương trình: khử Gauss', mo: 'Moment gối dầm liên tục ba nhịp', gio: '1 buổi', viet: true },
    { so: 38, chang: 11, icon: ic('scissors'), ten: 'Tối ưu cắt thép', mo: 'Tham lam dài trước, giới hạn dưới', gio: '1 buổi', viet: true },
    { so: 39, chang: 11, icon: ic('folder-tree'), ten: 'Quản lý code cơ bản', mo: 'Hàm nhỏ, xếp tệp, bộ kiểm, commit', gio: '30 phút', viet: true }
  ];

  // Tên ngắn của bài: 28 đến 33 gọi là Q1 đến Q6
  const maBai = (so) => (so > 33 ? 'A' + (so - 33) : so > 27 ? 'Q' + (so - 27) : String(so));
  const tenBai = window.tenBai = (so) => 'Bài ' + maBai(so);

  // ---------- 2. Ghi nhớ trong trình duyệt (có thể bị chặn, nên bọc try/catch) ----------
  const doc = (khoa, macDinh) => { try { return JSON.parse(localStorage.getItem(khoa)) ?? macDinh; } catch (e) { return macDinh; } };
  const ghi = (khoa, gt) => { try { localStorage.setItem(khoa, JSON.stringify(gt)); } catch (e) { /* bỏ qua */ } };
  const docDaHoc = () => doc('hlt-da-hoc', []);

  // ---------- 3. Giao diện sáng / tối ----------
  const MAU = [
    { ma: '', ten: 'theo máy (latte hoặc tối)', icon: ic('sun-moon') },
    { ma: 'light', ten: 'latte', icon: ic('coffee') },
    { ma: 'trang', ten: 'trắng', icon: ic('sun') },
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
    17: 'Thầy giao tính thép sàn cho cả tầng, mười mấy ô. Bạn muốn một trang nhập ô, bấm Tính là ra bảng thép và kg.',
    18: 'Bạn bấm Lưu thuyết minh, tắt máy, mai mở lại vẫn còn. Nhưng code tính sàn thì mất số khi tắt trang. Máy cất số ở đâu?',
    19: 'Tính 12 ô sàn thì nhanh, nhưng 1000 ô thì máy quay mãi. Máy bạn có 8 nhân, sao không chia việc cho cả 8?',
    20: 'Hướng dẫn trên mạng toàn bảo “mở terminal gõ lệnh này”. Bạn muốn hiểu mình đang gõ gì, và lệnh nào an toàn.',
    21: 'Hỏi AI cùng một câu hai lần, ra hai câu trả lời khác nhau, có lúc còn bịa số. Bên trong AI đang làm gì?',
    22: 'Học Sức bền, Bê tông, bạn thuộc công thức nhưng chưa từng thấy dầm nứt, võng, hay cột cong vênh trước mắt. Giờ thì thấy được.',
    23: 'Bạn vẽ tay mặt cắt dầm trong AutoCAD cả chục lần, mỗi lần đổi kích thước lại vẽ lại. Có cách nào để code vẽ thay?',
    24: 'Ai cũng nói về AI, nhưng máy đánh cờ năm 1997, bộ lọc thư rác và trợ lý viết code có phải cùng một thứ không?',
    25: 'Bạn dùng AI mỗi ngày. Nhưng ai dạy nó, dạy bằng gì, và vì sao nó biết cả quy chuẩn lẫn công thức nấu ăn?',
    26: 'Claude, ChatGPT, Gemini, Llama, DeepSeek... Mỗi tuần một cái tên mới. Ai làm ra chúng, và bạn nên dùng cái nào?',
    27: 'Bạn muốn AI không chỉ trả lời, mà tự làm hẳn một việc: đọc tài liệu, sửa code, chạy thử. Giao bao nhiêu là vừa?',
    28: 'Phần mềm tính sàn ra số sai. Bạn muốn nhờ AI sửa mà chỉ biết nói “nó bị lỗi”.',
    29: 'Bạn bảo AI “làm giúp cái bảng thép”. Nó làm rất nhanh, rất đẹp, và sai ý hoàn toàn.',
    30: 'AI trình một kế hoạch bảy bước. Bạn không biết code, vậy duyệt bằng cách nào?',
    31: 'Tuần sau báo cáo. Bạn muốn AI thêm tính năng mà lỡ hỏng thì bản đang chạy vẫn còn nguyên.',
    32: 'AI báo “đã kiểm tra, tất cả đều đạt”. Bạn sẽ ký tên vào thuyết minh dựa trên con số đó.',
    33: 'Còn năm việc, hai tài khoản AI, một buổi chiều. Giao thế nào để không phải ngồi gỡ rối?',
    34: 'AI viết cho bạn hàm tính thép dầm trong mười giây. Chạy được, không báo lỗi. Nhưng số có đúng không?',
    35: 'Tính độ võng cần chiều cao vùng nén của tiết diện đã nứt, mà phương trình không giải tay nhanh được.',
    36: 'Cần diện tích biểu đồ moment, hợp lực áp lực nước, khối lượng đất đào. Tất cả đều là tích phân.',
    37: 'Dầm liên tục ba nhịp có hai moment gối chưa biết. Phần mềm kết cấu giải chuyện này thế nào?',
    38: 'Bảng thống kê có mấy chục đoạn thép. Cắt từ cây 11,7 m sao cho mua ít cây, thừa ít nhất?',
    39: 'Tệp code tính sàn đã dài nghìn dòng, sửa chỗ này hỏng chỗ kia. Xếp lại thế nào cho gọn?'
  };

  // ---------- 3b. Chia mỗi bài thành các bước nhỏ, giống lộ trình trong app học ----------
  // Mỗi tiêu đề lớn (h2) trong bài thành một bước. Bước chỉ mở ra khi bấm vào,
  // nên màn hình bài học gọn: chỉ thấy chuỗi bước có icon.
  const LOAI = [ // [kiểm tra, nhãn, icon, màu nền]
    [(k, t) => k.querySelector('.muc-tieu'), 'Mục tiêu', ic('target'), '#e6f5c8'],
    [(k, t) => k.querySelector('.tom-tat'), 'Tóm tắt', ic('bookmark-check'), '#e6f5c8'],
    [(k, t) => k.querySelector('.kiem-tra-chang'), 'Kiểm tra chặng', ic('trophy'), '#ffe08a'],
    [(k, t) => k.querySelector('.phim'), 'Xem phim', ic('clapperboard'), '#ffb3a6'],
    [(k, t) => k.querySelector('.ql'), 'Bài tập trực quan', ic('mouse-pointer-click'), '#c9f0ff'],
    [(k, t) => /bài tập/i.test(t), 'Bài tập', ic('dumbbell'), '#ffd38a'],
    [(k, t) => /xem trước/i.test(t), 'Xem trước', ic('eye'), '#8fe0c4'],
    [(k, t) => k.querySelector('.sap-viet'), 'Giới thiệu', ic('pencil-ruler'), '#ffd38a'],
    [(k, t) => k.querySelector('.prompt'), 'Học cùng AI', ic('bot'), '#d9d0ff'],
    [(k, t) => k.querySelector('form'), 'Thực hành form', ic('form-input'), '#8fe0c4'],
    [(k, t) => k.querySelector('.keo-thep, .keo-san, .kp.keo'), 'Kéo thả', ic('hand-grab'), '#8fe0c4'],
    [(k, t) => k.querySelector('.kp'), 'Bấm thử', ic('mouse-pointer-click'), '#c9f0ff'],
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
    [/vòng lồng/i, ic('circle-dot')], [/viết luật hay học/i, ic('git-compare-arrows')], [/mốc đáng nhớ/i, ic('milestone')],
    [/ai tạo sinh/i, ic('wand-sparkles')], [/lời đồn/i, ic('badge-help')], [/năm bước từ dữ liệu/i, ic('footprints')],
    [/máy đoán chữ/i, ic('text-cursor')], [/quy mô/i, ic('rocket')], [/embedding/i, ic('compass')], [/^rag/i, ic('book-search')],
    [/chuỗi ai/i, ic('link-2')], [/các hãng/i, ic('building-2')], [/đóng và mô hình mở/i, ic('lock-keyhole-open')],
    [/theo token/i, ic('coins')], [/công cụ theo việc/i, ic('wrench')], [/trò chuyện đến tác tử/i, ic('bot')],
    [/kết nối: cho ai/i, ic('plug')], [/giao việc nào/i, ic('hand-helping')], [/bộ lời nhắc/i, ic('notebook-pen')],
    [/liêm chính/i, ic('scale')], [/biến sống ở đâu/i, ic('box-select')], [/try\/catch|đón lỗi/i, ic('shield-check')],
    [/công trường/i, ic('hard-hat')], [/\bbit\b/i, ic('binary')], [/cpu chạy/i, ic('cpu')], [/tốc độ: gần/i, ic('gauge')], [/số thực/i, ic('hash')],
    [/nhân, tiến trình/i, ic('users')], [/100 ô sàn/i, ic('grid-3x3')], [/thêm nhân/i, ic('chart-line')], [/lần lượt và làm cùng lúc/i, ic('timer')],
    [/task manager/i, ic('activity')], [/câu lệnh gồm/i, ic('text-cursor-input')], [/dòng lệnh giả/i, ic('square-terminal')], [/lệnh windows/i, ic('monitor')],
    [/lệnh nguy hiểm/i, ic('shield-alert')], [/token/i, ic('scissors')], [/nơ-ron/i, ic('brain-circuit')], [/độ sáng tạo/i, ic('dices')], [/cửa sổ ngữ cảnh/i, ic('scan')],
    [/nứt, võng/i, ic('construction')], [/moment và lực cắt/i, ic('chart-area')], [/cột: vì sao/i, ic('align-vertical-space-around')],
    [/lệch tâm/i, ic('crosshair')], [/điều thú vị/i, ic('sparkles')], [/tọa độ/i, ic('axis-3d')], [/canvas/i, ic('brush')],
    [/matplotlib|biểu đồ bằng python/i, ic('chart-line')], [/dxf/i, ic('file-down')], [/autolisp/i, ic('pen-tool')], [/chọn công cụ/i, ic('table-2')],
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
  const GIU_ICON = ['Xem phim', 'Mục tiêu', 'Tóm tắt', 'Bài tập', 'Giới thiệu', 'Xem trước', 'Kiểm tra chặng', 'Kéo thả'];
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
    duong.setAttribute('aria-label', 'Các bước của ' + tenBai(b.so));
    const khoiBuoc = [];
    nhom.forEach((g, i) => {
      const k = document.createElement('div');
      k.className = 'buoc';
      k.dataset.so = i + 1;
      k.hidden = true;
      for (const el of g.el) k.append(el);
      const h2 = k.querySelector(':scope > h2');
      const ten = g.kieu === 'muc-tieu' ? 'Mục tiêu bài học'
        : h2 ? h2.textContent.trim() : (k.querySelector('.tom-tat') ? 'Tóm tắt bài ' + maBai(b.so) : 'Giới thiệu');
      const [, nhan, iconLoai, mau] = LOAI.find(([f]) => f(k, ten));
      const theoTu = GIU_ICON.includes(nhan) ? null : ICON_TU.find(([re]) => re.test(ten));
      const icon = theoTu ? theoTu[1] : iconLoai;
      const dem = [
        [k.querySelectorAll('.phim').length, 'phim'],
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
      tren.innerHTML = `<a class="buoc-ve" href="#bai-${b.so}" aria-label="Về các bước của bài ${maBai(b.so)}">${ic('arrow-left')}</a>
        <span><small>${nhan} · Bước ${i + 1}/${nhom.length}</small><b></b></span>`;
      tren.querySelector('b').textContent = tenBai(b.so) + '. ' + b.ten;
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
    'pull request': 'đề nghị gộp code', localStorage: 'ngăn lưu trong trình duyệt', 'console.log': 'lệnh in ra màn hình',
    SSD: 'ổ đĩa thể rắn', HDD: 'ổ cứng đĩa quay', GPU: 'bộ xử lý đồ họa', ASCII: 'bảng mã chữ cơ bản', GHz: 'tỉ nhịp mỗi giây'
  };
  const khoaNghia = Object.keys(NGHIA).sort((a, b) => b.length - a.length);
  const reNghia = new RegExp('(?<![\\p{L}\\p{N}_.])(' + khoaNghia.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}_])', 'gu');
  const ghiNghia = (vung) => {
    const daGhi = new Set();
    const di = document.createTreeWalker(vung, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest('code, pre, textarea, script, style, button, svg, h1, h2, h3, .vt, .chang-ten, .phim, .ql, .nd-chu, .buoc-tren, .tu-dien, .the-bai, .chang-the, label, select, option, output, small')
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
  // Ghi nghĩa cho bài đang mở ngay, các bài khác làm dần lúc máy rảnh, để trang mở nhanh hơn trên điện thoại
  const daNghia = new WeakSet();
  const nghiaMot = (v) => { if (v && !daNghia.has(v)) { daNghia.add(v); ghiNghia(v); } };
  const baiMo = () => document.getElementById((location.hash || '#lo-trinh').slice(1).split('/')[0]);
  nghiaMot(baiMo()?.classList.contains('bai') ? baiMo() : null);
  const conNghia = [...document.querySelectorAll('.bai')];
  const choRanh = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 60));
  const nghiaDan = (dl) => { do nghiaMot(conNghia.shift()); while (conNghia.length && dl.timeRemaining() > 4); if (conNghia.length) choRanh(nghiaDan); };
  choRanh(nghiaDan);
  addEventListener('hashchange', () => { const v = baiMo(); if (v?.classList.contains('bai')) nghiaMot(v); });

  // ---------- 4. Trang chủ: thẻ bài theo chặng, thẻ "Học tiếp", vòng tiến độ ----------
  const nhanBai = (b, da) => da ? 'Đã học'
    : b.viet ? (b.gio ? b.gio : 'Đã viết') : 'Đang soạn';
  const veLoTrinh = () => {
    const daHoc = docDaHoc();
    const buoc = docBuoc();
    const hop = document.getElementById('lo-trinh-the');
    const baiTiep = BAI.find(b => !daHoc.includes(b.so));
    // Lần đầu: mở lộ trình chính và chặng đang học. Vẽ lại thì giữ chặng nào bạn đang mở.
    const dangMo = hop.children.length ? new Set([...hop.querySelectorAll('details[open]')].map(d => +d.dataset.chang)) : new Set([CHANG_CHINH, baiTiep?.chang]);
    hop.innerHTML = THU_TU_CHANG.map((i) => {
      const c = CHANG[i], chinh = i === CHANG_CHINH;
      const ds = BAI.filter(b => b.chang === i);
      const xongChang = ds.filter(b => daHoc.includes(b.so)).length;
      return `${i === 0 ? '<h3 class="doc-them">Đọc thêm: hiểu sâu bên trong</h3>' : ''}<details class="chang-khoi${chinh ? ' chinh' : ''}" data-chang="${i}"${dangMo.has(i) ? ' open' : ''}>
        <summary class="chang-the" style="--mau:${c.mau}">
          <span class="chang-so">${chinh ? ic('users') : i + 1}</span>
          <span><small>${chinh ? 'Lộ trình chính' : 'Chặng ' + (i + 1)} · ${ds.length} bài</small><b>${c.ten}</b><span>${c.mo}</span></span>
          <span class="chang-dem">${xongChang}/${ds.length}${ic('chevron-down')}</span>
        </summary>
        <ol class="duong">${ds.map(b => {
          const da = daHoc.includes(b.so);
          const nb = (buoc[b.so] || []).length, tong = SO_BUOC[b.so] || 0;
          const co = da ? '' : nb && tong ? `<span class="nd-co">${nb}/${tong} bước</span>` : '';
          return `<li class="${da ? 'xong' : ''}${b.viet ? '' : ' soan'}"><a href="#bai-${b.so}">
            <span class="nut-tron" style="--mau:${c.mau}">${b.icon}</span>
            <span class="nd-chu"><small>${tenBai(b.so)} · ${nhanBai(b, da)}${b.ai && !chinh ? ' · AI' : ''}</small><b>${b.ten}</b>${co}</span>
            <span class="nd-dau" aria-hidden="true">${da ? ic('check') : b.viet ? ic('chevron-right') : ic('pencil-ruler')}</span></a></li>`;
        }).join('')}</ol></details>`;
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
      document.getElementById('tiep-ten').textContent = `${tenBai(tiep.so)}. ${tiep.ten}`;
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
    chuyenCanh(trang, khoi);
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
      const truoc = BAI[BAI.indexOf(b) - 1], sau = BAI[BAI.indexOf(b) + 1];   // theo thứ tự học, không theo số
      if (cho) cho.innerHTML =
        (truoc ? `<a href="#bai-${truoc.so}"><small>← Bài trước</small><b>${tenBai(truoc.so)}. ${truoc.ten}</b></a>` : '<a href="#lo-trinh"><small>← Quay lại</small><b>Lộ trình</b></a>') +
        (sau ? `<a class="sau" href="#bai-${sau.so}"><small>Bài tiếp →</small><b>${tenBai(sau.so)}. ${sau.ten}</b></a>` : '<a class="sau" href="#thuc-hanh"><small>Tiếp →</small><b>6 dự án thực hành</b></a>');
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
    const coVe = /\bmatplotlib\b/.test(code);
    try {
      if (/^\s*(import|from)\s+(matplotlib|numpy)/m.test(code)) {
        themDong(o, 'Đang tải thư viện vẽ (lần đầu vài MB)...', 'cho');
        await py.loadPackagesFromImports(code);
        o.textContent = '';
      }
      // matplotlib không có màn hình trong trình duyệt: vẽ ra ảnh rồi gắn vào khung kết quả
      if (coVe) await py.runPythonAsync("import matplotlib\nmatplotlib.use('agg')\nmatplotlib.rcParams.update({'font.size': 13})\nimport matplotlib.pyplot as _plt\n_plt.show = lambda *a, **k: None");
      await py.runPythonAsync(code);
      if (coVe) {
        const anh = py.runPython([
          'import io, base64, matplotlib.pyplot as _plt',
          '_ds = []',
          'for _n in _plt.get_fignums():',
          '    _b = io.BytesIO(); _plt.figure(_n).savefig(_b, format="png", dpi=110, bbox_inches="tight")',
          '    _ds.append(base64.b64encode(_b.getvalue()).decode())',
          "_plt.close('all')",
          '"|".join(_ds)'].join('\n'));
        for (const b64 of String(anh || '').split('|').filter(Boolean)) {
          const img = document.createElement('img');
          img.className = 'anh-ve'; img.alt = 'Hình do code Python vẽ';
          img.src = 'data:image/png;base64,' + b64;
          o.append(img); coIn = true;
        }
      }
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
        <span>${dat ? (+chang === CHANG_CHINH + 1 ? 'Đạt lộ trình chính. Giờ bạn điều phối được AI rồi.' : 'Đạt chặng ' + chang + (+chang === 10 ? '. Bạn đã đọc hết phần đọc thêm.' : '. Sang chặng tiếp được rồi.')) : 'Chưa đạt. Xem lại lời giải từng câu rồi làm lại.'}</span></div></div>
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

  // ---------- 16. Video YouTube: máy tính phát ngay trong trang, điện thoại mở YouTube ----------
  for (const v of document.querySelectorAll('.video')) {
    const nut = v.querySelector('.video-xem');
    nut.addEventListener('click', (e) => {
      if (matchMedia('(pointer: coarse)').matches) return;   // điện thoại: để liên kết mở thẳng ứng dụng YouTube
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&rel=0`;
      f.title = v.querySelector('.video-chu b').textContent;
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';   // YouTube cần biết trang nào nhúng, thiếu thì báo lỗi 153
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
    ['CSV', 'Bảng dạng chữ, mỗi dòng một hàng, dấu phẩy ngăn cột. Excel mở được.', 16],
    ['Bit và byte', 'Bit là một công tắc 0 hoặc 1. Tám bit là một byte, ghi được một số từ 0 đến 255.', 18],
    ['ASCII', 'Bảng quy ước đổi chữ thành số: A là 65, a là 97, chữ số 0 là 48.', 18],
    ['Thanh ghi (register)', 'Vài ô nhớ nằm ngay trong CPU, nhanh nhất máy nhưng rất ít.', 18],
    ['Số thực (floating point)', 'Cách máy cất số có phần lẻ. Bị làm tròn nên 0.1 + 0.2 không đúng bằng 0.3.', 18],
    ['Nhân CPU (core)', 'Một bộ xử lý con. Máy 8 nhân làm được 8 việc cùng lúc thật sự.', 19],
    ['Tiến trình (process)', 'Một chương trình đang chạy, có vùng nhớ riêng. Mỗi tab Chrome thường là một tiến trình.', 19],
    ['Luồng (thread)', 'Một dòng việc trong tiến trình, dùng chung vùng nhớ của tiến trình đó.', 19],
    ['Định luật Amdahl', 'Phần việc phải làm lần lượt giới hạn mức nhanh lên tối đa khi thêm nhân.', 19],
    ['Thư mục cha (..)', 'Thư mục chứa thư mục đang đứng. Gõ cd .. để lùi lên một cấp.', 20],
    ['PowerShell', 'Cửa sổ dòng lệnh có sẵn trên Windows, hiểu cả lệnh cũ lẫn lệnh mới.', 20],
    ['Token', 'Mẩu chữ AI đọc: cả từ, một phần từ hoặc dấu câu. AI tính giá và giới hạn theo token.', 21],
    ['Nơ-ron, trọng số', 'Nơ-ron nhân đầu vào với trọng số, cộng độ lệch rồi quyết định. Huấn luyện là chỉnh trọng số.', 21],
    ['Độ sáng tạo (temperature)', 'Núm chỉnh AI chọn chữ tiếp theo liều cỡ nào. Thấp thì ổn định, cao thì đa dạng.', 21],
    ['Ảo giác (hallucination)', 'Khi AI tự tin đưa ra thông tin sai hoặc bịa. Luôn kiểm tra lại nguồn gốc.', 21],
    ['Hỏng dẻo, hỏng giòn', 'Dẻo: thép chảy trước, dầm võng nhiều, có báo trước. Giòn: bê tông vỡ đột ngột, như khi đặt quá nhiều thép.', 22],
    ['Mất ổn định (uốn dọc)', 'Cột mảnh bị nén đột ngột cong sang một bên khi lực đạt Ncr = π²EI/(μL)², dù ứng suất còn thấp.', 22],
    ['Lõi tiết diện', 'Vùng quanh tâm mặt cắt: lực nén đặt trong đó thì cả mặt cắt chịu nén. Mặt cắt chữ nhật: cách tâm b/6.', 22],
    ['Canvas', 'Thẻ HTML để vẽ bằng JavaScript: đường, hình chữ nhật, hình tròn, chữ, theo tọa độ điểm ảnh.', 23],
    ['matplotlib', 'Thư viện Python vẽ biểu đồ: đường, cột, tròn. Lưu ra ảnh PNG hoặc PDF cho thuyết minh.', 23],
    ['DXF', 'Định dạng tệp bản vẽ dạng chữ của AutoCAD. Code ghi được DXF thì AutoCAD mở được.', 23],
    ['AutoLISP', 'Ngôn ngữ viết lệnh riêng chạy bên trong AutoCAD. Nạp bằng APPLOAD rồi gõ tên lệnh.', 23],
    ['Phạm vi biến (scope)', 'Nơi một biến còn dùng được. Biến tạo trong hàm chỉ sống trong hàm đó; muốn đưa ra ngoài thì return.', 2],
    ['try/catch', 'Bọc đoạn code có thể hỏng vì lý do bên ngoài. Lỗi xảy ra thì nhảy vào catch thay vì làm sập cả trang.', 14],
    ['Học máy', 'Cách làm phần mềm bằng cách cho máy xem nhiều ví dụ để tự tìm quy luật, thay vì người viết từng luật.', 24],
    ['Học sâu', 'Học máy dùng mạng nơ-ron nhiều lớp. Nền của nhận dạng ảnh, giọng nói và các mô hình ngôn ngữ.', 24],
    ['LLM (mô hình ngôn ngữ lớn)', 'Mô hình học sâu học từ rất nhiều chữ, giỏi đoán token tiếp theo. Claude, ChatGPT, Gemini đều là LLM.', 24],
    ['Transformer', 'Kiểu mạng nơ-ron ra đời năm 2017, cho mỗi chữ “nhìn” mọi chữ khác trong câu. Nền của hầu hết LLM hiện nay.', 24],
    ['Mốc kiến thức', 'Thời điểm dữ liệu huấn luyện dừng lại. Chuyện xảy ra sau mốc này mô hình không biết, trừ khi được tra cứu.', 24],
    ['Tham số', 'Các con số bên trong mô hình được chỉnh trong lúc học. Mô hình lớn có hàng tỉ tới hàng nghìn tỉ tham số.', 25],
    ['RLHF', 'Học từ đánh giá của con người: người chấm câu trả lời tốt hay dở, mô hình được chỉnh để trả lời giống câu tốt.', 25],
    ['Embedding', 'Biến một câu thành dãy số chỉ nghĩa. Hai câu nghĩa gần nhau thì hai dãy số nằm gần nhau.', 25],
    ['RAG', 'Cho AI tìm đoạn tài liệu liên quan trước, rồi trả lời dựa trên đoạn đó. Giảm bịa, trích được nguồn.', 25],
    ['Mô hình mở trọng số', 'Mô hình mà hãng cho tải cả tham số về, chạy được trên máy riêng. Ví dụ Llama, Gemma, Qwen, DeepSeek.', 26],
    ['API', 'Cửa để chương trình gọi dịch vụ khác. Gọi AI qua API thì trả tiền theo số token đọc vào và viết ra.', 26],
    ['AI tác tử', 'AI tự lập kế hoạch, dùng công cụ (đọc tệp, chạy lệnh, tìm web), xem kết quả rồi làm bước tiếp cho tới xong việc.', 27],
    ['MCP', 'Chuẩn chung để nối AI với ứng dụng và dữ liệu như lịch, thư, thư mục. Anthropic đề xuất cuối năm 2024.', 27],
    ['Chèn lệnh (prompt injection)', 'Lệnh giấu trong tài liệu hay trang web mà AI đọc, nhằm sai AI làm việc người dùng không muốn.', 27],
    ['Phiếu giao việc', 'Năm dòng giao cho AI: mục tiêu, phạm vi, không đụng, nghiệm thu, dừng lại hỏi.', 29],
    ['Nghiệm thu', 'Điều kiện để coi là xong, nên có con số đã giải tay để so.', 29],
    ['Kế hoạch (plan)', 'Danh sách bước AI trình trước khi sửa. Bạn gạch việc thừa rồi mới duyệt.', 30],
    ['Gộp (merge)', 'Đưa thay đổi trong nhánh vào bản chính. Chỉ làm sau khi đã mở thử.', 31],
    ['Số mong đợi', 'Kết quả đúng đã biết trước, dùng làm thước đo. Không cho AI sửa.', 32],
    ['Chạy song song', 'Hai việc làm cùng lúc. Được khi khác tệp và không phải chờ nhau.', 33]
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
      a.textContent = 'Xem bài ' + maBai(so);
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
      o('trophy', `${datChang}/${document.querySelectorAll('.kiem-tra-chang').length}`, 'bài kiểm tra chặng đã đạt', '#ffe08a') +
      o('layers-2', `${nhoThe}/${THE.length}`, 'thẻ từ đã nhớ', '#8fe0c4');
    document.getElementById('td-chang').innerHTML = THU_TU_CHANG.map((i) => {
      const c = CHANG[i];
      const ds = BAI.filter(b => b.chang === i);
      const xong = ds.filter(b => daHoc.includes(b.so)).length;
      const hop = document.querySelector(`.kiem-tra-chang[data-chang="${i + 1}"]`);
      const diem = kt[i + 1];
      const nhan = !hop ? '' : diem === undefined ? `<a href="${viTriBuoc(hop)}">${ic('trophy')}Làm kiểm tra</a>`
        : `<a href="${viTriBuoc(hop)}" class="${diem >= 4 ? 'dat' : 'chua'}">${ic(diem >= 4 ? 'circle-check-big' : 'rotate-ccw')}Kiểm tra ${diem}/5</a>`;
      return `<div class="td-hang"><span class="chang-so" style="--mau:${c.mau}">${i === CHANG_CHINH ? ic('users') : i + 1}</span>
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
      a.textContent = /^\d+$/.test(so) ? 'Ôn lại ở bài ' + maBai(+so) : 'Ôn lại';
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
    for (const k of ['hlt-da-hoc', 'hlt-buoc', 'hlt-quiz', 'hlt-kt', 'hlt-the', 'hlt-thoi-gian', 'hlt-huy-hieu', 'hlt-cap', 'hlt-muc-tieu']) { try { localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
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
    a.textContent = 'Xem lại ở bài ' + maBai(theNay.bai);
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
      keoSan.dispatchEvent(new CustomEvent('doi', { detail: { l1, l2, k, hai } }));   // dải bản 1 m ở mục 25e vẽ theo
    };
    keoSan.capNhat = capNhat;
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

  // ---------- 24. Khám phá thêm (bài 18 đến 21): các hình bấm thử ----------
  const theoId = (id) => document.getElementById(id);

  // 24a. Tám bit bật tắt (bài 18)
  const kBit = theoId('kp-bit');
  if (kBit) {
    const hang = kBit.querySelector('.kp-bit-hang');
    const GT = [128, 64, 32, 16, 8, 4, 2, 1];
    const DE = [65, 66, 83, 90, 97, 48, 55, 255, 128, 42, 100, 77];
    let so = 0, de = 65, iDe = 0;
    hang.innerHTML = GT.map(g => `<button type="button" class="kp-bit-nut" data-g="${g}" aria-pressed="false"><b>0</b><small>${g}</small></button>`).join('');
    const chuCua = (n) => n >= 33 && n <= 126 ? '“' + String.fromCharCode(n) + '”' : n === 32 ? 'dấu cách' : '';
    const ve = () => {
      for (const b of hang.children) {
        const bat = (so & +b.dataset.g) !== 0;
        b.setAttribute('aria-pressed', String(bat));
        b.querySelector('b').textContent = bat ? '1' : '0';
        b.setAttribute('aria-label', `Bit giá trị ${b.dataset.g}, đang ${bat ? 'bật' : 'tắt'}`);
      }
      theoId('kb-so').textContent = so;
      theoId('kb-nhi').textContent = so.toString(2).padStart(8, '0');
      theoId('kb-chu').textContent = chuCua(so) || 'không in được';
      theoId('kb-mau').style.background = `rgb(${so},${so},${so})`;
      theoId('kb-mau').title = `Mức xám ${so} trên 255`;
      const deEl = theoId('kb-de'), dat = so === de;
      deEl.textContent = dat ? `Đúng rồi! ${de} là ${chuCua(de) || 'một số không in thành chữ'}. Bấm Đề khác để chơi tiếp.`
        : `Thử thách: bật bit để ra số ${de}${chuCua(de) ? ', là chữ ' + chuCua(de) : ''}.`;
      deEl.classList.toggle('dat', dat);
    };
    hang.addEventListener('click', (ev) => {
      const b = ev.target.closest('.kp-bit-nut');
      if (!b) return;
      so ^= +b.dataset.g;
      ve();
    });
    theoId('kb-moi').addEventListener('click', () => { iDe = (iDe + 1) % DE.length; de = DE[iDe]; so = 0; ve(); });
    ve();
  }

  // 24b. CPU chạy từng lệnh (bài 18)
  const kCpu = theoId('kp-cpu');
  if (kCpu) {
    const LENH = [
      { ma: 'NẠP A, ô 4', hieu: 'chép số ở ô 4 (tĩnh tải g) vào thanh ghi A', lam: (s) => { s.A = s.ram[4]; return 'A = ' + s.A; } },
      { ma: 'NẠP B, ô 5', hieu: 'chép số ở ô 5 (hoạt tải p) vào thanh ghi B', lam: (s) => { s.B = s.ram[5]; return 'B = ' + s.B; } },
      { ma: 'CỘNG A, B', hieu: 'cộng A với B, cất kết quả lại vào A', lam: (s) => { s.A = +(s.A + s.B).toFixed(2); return 'A = ' + s.A; } },
      { ma: 'GHI A, ô 6', hieu: 'chép số trong A về ô 6 của RAM', lam: (s) => { s.ram[6] = s.A; return 'ô 6 = ' + s.A; } }
    ];
    const PHA = ['1. Lấy lệnh', '2. Hiểu lệnh', '3. Làm lệnh'];
    const NS = 'http://www.w3.org/2000/svg';
    const tao = (ten, thuoc, chu) => {
      const e = document.createElementNS(NS, ten);
      for (const [k, v] of Object.entries(thuoc)) e.setAttribute(k, v);
      if (chu !== undefined) e.textContent = chu;
      return e;
    };
    const gRam = theoId('kc-ram'), gPha = theoId('kc-pha');
    const oRam = [], oPha = [], chuRam = [];
    for (let i = 0; i < 7; i++) {
      const y = 46 + i * 27;
      const r = tao('rect', { x: 18, y, width: 206, height: 23, rx: 5, class: 'kp-o' });
      oRam.push(r);
      gRam.append(r, tao('text', { x: 26, y: y + 16, class: 'kp-nho' }, 'ô ' + i));
      const t = tao('text', { x: 64, y: y + 16, class: 'kp-ma' });
      chuRam.push(t);
      gRam.append(t);
    }
    PHA.forEach((p, k) => {
      const r = tao('rect', { x: 268, y: 46 + k * 32, width: 192, height: 26, rx: 6, class: 'kp-o' });
      oPha.push(r);
      gPha.append(r, tao('text', { x: 280, y: 64 + k * 32, class: 'kp-chu' }, p));
    });
    let s, buoc, hen = null;
    const datLai = () => { s = { A: '?', B: '?', ram: [0, 0, 0, 0, 4.5, 1.95, '?'] }; buoc = -1; };
    const ve = (loi) => {
      LENH.forEach((l, i) => { chuRam[i].textContent = l.ma; });
      chuRam[4].textContent = 'g = ' + s.ram[4];
      chuRam[5].textContent = 'p = ' + s.ram[5];
      chuRam[6].textContent = 'q = ' + s.ram[6];
      const lenh = buoc < 0 ? -1 : Math.floor(buoc / 3), pha = buoc < 0 ? -1 : buoc % 3;
      oRam.forEach((r, i) => r.classList.toggle('kp-dang', i === lenh || (lenh === 3 && pha === 2 && i === 6)));
      oPha.forEach((r, k) => r.classList.toggle('kp-dang', k === pha));
      theoId('kc-a').textContent = s.A;
      theoId('kc-b').textContent = s.B;
      theoId('kc-loi').textContent = loi;
    };
    const tien = () => {
      if (buoc >= LENH.length * 3 - 1) { datLai(); ve('Chạy lại từ đầu. Bấm Bước tiếp để CPU lấy lệnh đầu tiên.'); return false; }
      buoc++;
      const l = LENH[Math.floor(buoc / 3)], pha = buoc % 3;
      let loi;
      if (pha === 0) loi = `Lấy lệnh ở ô ${Math.floor(buoc / 3)}: “${l.ma}”.`;
      else if (pha === 1) loi = `Hiểu lệnh: ${l.hieu}.`;
      else loi = 'Làm lệnh: ' + l.lam(s) + '.';
      if (buoc === LENH.length * 3 - 1) loi += ' Xong chương trình: q = g + p = 6.45 kN/m² đã nằm ở ô 6.';
      ve(loi);
      return buoc < LENH.length * 3 - 1;
    };
    const dungTu = () => { clearInterval(hen); hen = null; theoId('kc-tu').innerHTML = ic('play') + 'Tự chạy'; };
    theoId('kc-toi').addEventListener('click', () => { dungTu(); tien(); });
    theoId('kc-tu').addEventListener('click', () => {
      if (hen) { dungTu(); return; }
      if (buoc >= LENH.length * 3 - 1) { datLai(); }
      theoId('kc-tu').innerHTML = ic('pause') + 'Dừng';
      hen = setInterval(() => { if (!tien()) dungTu(); }, 1100);
    });
    datLai();
    ve('Bấm Bước tiếp để CPU lấy lệnh đầu tiên.');
  }

  // 24c. 100 ô sàn chia cho nhiều nhân (bài 19)
  const kLoi = theoId('kp-loi');
  if (kLoi) {
    const luoi = theoId('kl-luoi');
    const SO_O = 100;
    const THOI = Array.from({ length: SO_O }, (_, i) => 30 + (i * 37) % 41);   // mỗi ô mất 30 đến 70 phần nghìn giây
    luoi.innerHTML = '<span></span>'.repeat(SO_O);
    const oNho = [...luoi.children];
    let n = 1, lanChay = 0, dangChay = false;
    const ketQua = {};
    const nutChon = [...kLoi.querySelectorAll('.kp-chon button')];
    for (const b of nutChon) b.addEventListener('click', () => {
      if (dangChay) return;
      n = +b.dataset.n;
      for (const x of nutChon) x.setAttribute('aria-pressed', String(x === b));
    });
    const lamSach = () => { for (const o of oNho) o.className = ''; theoId('kl-xong').textContent = '0/' + SO_O; theoId('kl-gio').textContent = '0.0 s'; };
    const xongLuot = (giay) => {
      dangChay = false;
      for (const x of nutChon) x.disabled = false;
      theoId('kl-chay').disabled = false;
      ketQua[n] = giay;
      theoId('kl-truoc').innerHTML = `${giay.toFixed(1)} s<small>${n} nhân</small>`;
      let loi = `${n} nhân tính xong 100 ô trong ${giay.toFixed(1)} giây.`;
      if (n > 1 && ketQua[1]) loi += ` Nhanh gấp ${(ketQua[1] / giay).toFixed(1)} lần so với 1 nhân.`;
      else if (n === 1) loi += ' Giờ chọn 8 nhân rồi bấm Chạy để so.';
      else loi += ' Thử chạy 1 nhân để có số so sánh.';
      theoId('kl-loi').textContent = loi;
    };
    theoId('kl-chay').addEventListener('click', () => {
      if (dangChay) return;
      dangChay = true;
      const luot = ++lanChay;
      for (const x of nutChon) x.disabled = true;
      theoId('kl-chay').disabled = true;
      lamSach();
      theoId('kl-loi').textContent = `Đang chạy trên ${n} nhân…`;
      let ke = 0, xong = 0;
      const batDau = performance.now();
      const dongHo = setInterval(() => {
        if (luot !== lanChay) { clearInterval(dongHo); return; }
        theoId('kl-gio').textContent = ((performance.now() - batDau) / 1000).toFixed(1) + ' s';
      }, 100);
      const lam = (k) => {
        if (luot !== lanChay || ke >= SO_O) return;
        const i = ke++;
        oNho[i].className = 'l' + k + ' dang';
        setTimeout(() => {
          if (luot !== lanChay) return;
          oNho[i].className = 'l' + k;
          xong++;
          theoId('kl-xong').textContent = xong + '/' + SO_O;
          if (xong === SO_O) {
            clearInterval(dongHo);
            const giay = (performance.now() - batDau) / 1000;
            theoId('kl-gio').textContent = giay.toFixed(1) + ' s';
            xongLuot(giay);
          } else lam(k);
        }, THOI[i]);
      };
      for (let k = 0; k < n; k++) lam(k);
    });
    theoId('kl-lai').addEventListener('click', () => {
      lanChay++;
      dangChay = false;
      for (const x of nutChon) x.disabled = false;
      theoId('kl-chay').disabled = false;
      lamSach();
      theoId('kl-loi').textContent = 'Đã làm lại. Chọn số nhân rồi bấm Chạy.';
    });
  }

  // 24d. Định luật Amdahl (bài 19)
  const kAm = theoId('kp-amdahl');
  if (kAm) {
    const W = 380, X = 86;
    const capNhat = () => {
      const p = +theoId('ka-p').value / 100, n = +theoId('ka-n').value;
      const nhanh = 1 / ((1 - p) + p / n);
      theoId('ka-pv').textContent = Math.round(p * 100) + '%';
      theoId('ka-nv').textContent = n;
      theoId('ka-nhan').textContent = n + ' nhân';
      const dat = (id, x, w) => { const r = theoId(id); r.setAttribute('x', x); r.setAttribute('width', Math.max(0, w)); };
      dat('ka-t1', X, (1 - p) * W); dat('ka-s1', X + (1 - p) * W, p * W);
      dat('ka-t2', X, (1 - p) * W); dat('ka-s2', X + (1 - p) * W, p * W / n);
      theoId('ka-kq').textContent = nhanh.toFixed(1);
      theoId('ka-max').textContent = p >= 1 ? 'vô số' : (1 / (1 - p)).toFixed(1);
      theoId('ka-p').setAttribute('aria-valuetext', Math.round(p * 100) + ' phần trăm');
    };
    theoId('ka-p').addEventListener('input', capNhat);
    theoId('ka-n').addEventListener('input', capNhat);
    capNhat();
  }

  // 24e. Cửa sổ dòng lệnh giả (bài 20)
  const kTerm = theoId('kp-term');
  if (kTerm) {
    const GOC = {
      'do-an-san': {
        'README.md': '# Đồ án sàn tầng 3\nTính thép cho 12 ô sàn, xuất bảng thống kê.\nChạy: node code/tinh-san.js',
        'du-lieu': {
          'o-san.csv': 'ten,l1,l2,lienKet\nS1,3.3,3.6,ngam\nS2,4.2,5.4,ngam\nS3,2.4,6.0,ngam',
          'tai-trong.txt': 'Tĩnh tải g = 4.5 kN/m²\nHoạt tải p = 1.95 kN/m²'
        },
        'code': {
          'tinh-san.js': '// Đọc o-san.csv, tính moment, As, chọn thép\nconst q = 6.423; // kN/m², đã nhân hệ số\nconsole.log("Đang tính...");',
          'kiem-chung.js': '// So kết quả với số tính tay, lệch quá 0.5% thì báo'
        },
        'ket-qua': { 'thong-ke.txt': 'Ø6: 156.6 kg\nØ8: 38.1 kg\nØ10: 36.8 kg\nTổng: 231.5 kg' }
      },
      'tai-lieu': { 'de-cuong-on-thi.txt': 'Kết cấu thép, cấp thoát nước, kỹ thuật thi công.' }
    };
    const NHA = ['do-an-san'];
    let cwd = [...NHA];
    const lichSu = [];
    let viTriLS = 0;
    const NV = [
      ['Xem mình đang ở đâu', 'pwd'],
      ['Xem trong thư mục có gì', 'ls'],
      ['Đi vào thư mục du-lieu', 'cd du-lieu'],
      ['Đọc tệp o-san.csv', 'cat o-san.csv'],
      ['Quay ra rồi vẽ cây cả đồ án', 'cd ..  rồi  tree'],
      ['Tạo tệp ghi-chu.txt bằng echo', 'echo On thi 24/12 > ghi-chu.txt']
    ];
    const daXong = NV.map(() => false);
    const ra = theoId('kt-ra'), go = theoId('kt-go');
    const veNV = () => {
      theoId('kt-nv').innerHTML = NV.map(([ten, goiY], i) => {
        const hienTai = !daXong[i] && daXong.indexOf(false) === i;
        return `<li class="${daXong[i] ? 'xong' : hienTai ? 'dang' : ''}">${ic(daXong[i] ? 'circle-check-big' : 'circle')}<span>${ten}${hienTai ? `<small>Gợi ý: <code>${goiY}</code></small>` : ''}</span></li>`;
      }).join('');
    };
    const xongNV = (i) => {
      if (daXong[i]) return;
      daXong[i] = true;
      veNV();
      if (daXong.every(Boolean)) in1('Xong cả 6 nhiệm vụ! Bạn đã đi lại, đọc và tạo tệp chỉ bằng bàn phím.', 'kp-dat');
    };
    const in1 = (chu, lop) => {
      const d = document.createElement('div');
      if (lop) d.className = lop;
      d.textContent = chu;
      ra.append(d);
    };
    const inTen = (ds) => {   // in danh sách tên, thư mục tô màu khác
      const d = document.createElement('div');
      for (const [ten, laTM] of ds) {
        const s = document.createElement('span');
        s.className = laTM ? 'kp-tm' : 'kp-tep';
        s.textContent = ten + (laTM ? '/' : '');
        d.append(s);
      }
      ra.append(d);
    };
    const nhac = () => '~/' + cwd.join('/') + ' $';
    const theoDuong = (duong) => {   // đổi chuỗi đường dẫn thành mảng thư mục, trả null nếu sai
      let p = duong.startsWith('~') || duong.startsWith('/') ? [] : [...cwd];
      for (const phan of duong.replace(/^~\/?|^\//, '').split('/')) {
        if (!phan || phan === '.') continue;
        if (phan === '..') { p.pop(); continue; }
        p.push(phan);
      }
      return p;
    };
    const lay = (p) => { let o = GOC; for (const x of p) { if (!o || typeof o !== 'object' || !(x in o)) return undefined; o = o[x]; } return o; };
    const veCay = (o, dau) => {
      const ten = Object.keys(o);
      ten.forEach((t, i) => {
        const cuoi = i === ten.length - 1;
        in1(dau + (cuoi ? '└── ' : '├── ') + t + (typeof o[t] === 'object' ? '/' : ''));
        if (typeof o[t] === 'object') veCay(o[t], dau + (cuoi ? '    ' : '│   '));
      });
    };
    const LENH_GIUP = [
      ['pwd', 'in thư mục đang đứng'], ['ls (hoặc dir)', 'liệt kê tệp và thư mục'], ['cd tên', 'đi vào thư mục, cd .. để lùi ra'],
      ['cat tên (hoặc type)', 'đọc nội dung tệp, thêm -n để đánh số dòng'], ['tree', 'vẽ cây thư mục'], ['mkdir tên', 'tạo thư mục'],
      ['echo chữ > tên', 'ghi chữ vào tệp mới'], ['clear (hoặc cls)', 'xóa màn hình'], ['history', 'các lệnh đã gõ'],
      ['date, whoami', 'ngày giờ, tên người dùng'], ['ping, ipconfig, systeminfo', 'lệnh mạng và máy, kết quả mẫu']
    ];
    const chay = (dong) => {
      const tu = dong.trim().split(/\s+/);
      const lenh = (tu[0] || '').toLowerCase(), thamSo = tu.slice(1);
      switch (lenh) {
        case '': return;
        case 'help': case '?':
          in1('Các lệnh dùng được:');
          for (const [l, g] of LENH_GIUP) in1('  ' + l + ': ' + g);
          return;
        case 'pwd': in1('/home/ban/' + cwd.join('/')); xongNV(0); return;
        case 'ls': case 'dir': {
          const dich = thamSo.find(x => !x.startsWith('-'));
          const p = dich ? theoDuong(dich) : cwd, o = lay(p);
          if (o === undefined) { in1(`ls: không có thư mục "${dich}"`, 'kp-sai'); return; }
          if (typeof o === 'string') { in1(dich); return; }
          const ds = Object.keys(o).map(t => [t, typeof o[t] === 'object']);
          if (!ds.length) in1('(thư mục trống)'); else inTen(ds);
          if (!dich) xongNV(1);
          return;
        }
        case 'cd': {
          const dich = thamSo[0] || '~';
          const p = theoDuong(dich), o = lay(p);
          if (o === undefined) { in1(`cd: không có thư mục "${dich}". Gõ ls để xem tên đúng.`, 'kp-sai'); return; }
          if (typeof o === 'string') { in1(`cd: "${dich}" là tệp, không phải thư mục. Đọc tệp thì dùng cat.`, 'kp-sai'); return; }
          cwd = p;
          if (cwd.join('/') === 'do-an-san/du-lieu') xongNV(2);
          return;
        }
        case 'cat': case 'type': {
          const soDong = thamSo.includes('-n');
          const dich = thamSo.find(x => !x.startsWith('-'));
          if (!dich) { in1('cat: cần tên tệp, ví dụ cat README.md', 'kp-sai'); return; }
          const p = theoDuong(dich), o = lay(p);
          if (o === undefined) { in1(`cat: không có tệp "${dich}"`, 'kp-sai'); return; }
          if (typeof o === 'object') { in1(`cat: "${dich}" là thư mục. Vào trong bằng cd ${dich}`, 'kp-sai'); return; }
          o.split('\n').forEach((d, i) => in1((soDong ? String(i + 1).padStart(3) + '  ' : '') + d));
          if (p[p.length - 1] === 'o-san.csv') xongNV(3);
          return;
        }
        case 'tree': {
          in1('.');
          veCay(lay(cwd), '');
          if (cwd.join('/') === 'do-an-san') xongNV(4);
          return;
        }
        case 'mkdir': {
          if (!thamSo[0]) { in1('mkdir: cần tên thư mục', 'kp-sai'); return; }
          const o = lay(cwd);
          if (thamSo[0] in o) { in1(`mkdir: "${thamSo[0]}" đã có rồi`, 'kp-sai'); return; }
          o[thamSo[0]] = {};
          return;
        }
        case 'echo': {
          const m = /^echo\s*(.*?)\s*>\s*(\S+)\s*$/i.exec(dong.trim());
          if (m) {
            const o = lay(cwd);
            if (typeof o[m[2]] === 'object') { in1(`echo: "${m[2]}" là thư mục`, 'kp-sai'); return; }
            o[m[2]] = m[1].replace(/^["']|["']$/g, '');
            in1(`Đã ghi vào ${m[2]}. Đọc lại bằng cat ${m[2]}`);
            if (m[2] === 'ghi-chu.txt') xongNV(5);
          } else in1(dong.trim().slice(4).trim());
          return;
        }
        case 'clear': case 'cls': ra.textContent = ''; return;
        case 'history': lichSu.forEach((l, i) => in1(String(i + 1).padStart(3) + '  ' + l)); return;
        case 'date': in1(new Date().toLocaleString('vi-VN')); return;
        case 'whoami': in1('ban'); return;
        case 'ping': {
          const may = thamSo[0] || 'github.com';
          in1(`Đang ping ${may} (kết quả mẫu):`);
          [24, 22, 27, 23].forEach(ms => in1(`  Trả lời từ ${may}: time=${ms}ms`));
          in1('  Gửi 4, nhận 4, mất 0 (0%). Trung bình 24ms.');
          return;
        }
        case 'ipconfig':
          in1('Wireless LAN adapter Wi-Fi (kết quả mẫu):');
          in1('  IPv4 Address . . . . : 192.168.1.23');
          in1('  Default Gateway . . . : 192.168.1.1');
          return;
        case 'systeminfo':
          in1('OS Name:            Microsoft Windows 11 (kết quả mẫu)');
          in1('Processor(s):       ' + (navigator.hardwareConcurrency || 8) + ' luồng');
          in1('Total Memory:       16 GB');
          return;
        case 'rm': case 'del': case 'rmdir': case 'format':
          in1(`${lenh}: lệnh xóa bị tắt trong cửa sổ tập này. Trên máy thật, ${lenh} xóa thẳng, không vào Thùng rác.`, 'kp-sai');
          return;
        case 'sudo': in1('sudo: ở đây bạn đã là chủ rồi, không cần quyền cao hơn.'); return;
        default:
          in1(`Không biết lệnh "${tu[0]}". Gõ help để xem danh sách.`, 'kp-sai');
      }
    };
    go.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        const dong = go.value;
        in1(nhac() + ' ' + dong, 'kp-lenh');
        if (dong.trim()) { lichSu.push(dong.trim()); viTriLS = lichSu.length; }
        go.value = '';
        chay(dong);
        theoId('kt-nhac').textContent = nhac();
        ra.scrollTop = ra.scrollHeight;
      } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
        if (!lichSu.length) return;
        ev.preventDefault();
        viTriLS = Math.max(0, Math.min(lichSu.length, viTriLS + (ev.key === 'ArrowUp' ? -1 : 1)));
        go.value = lichSu[viTriLS] || '';
      } else if (ev.key === 'Tab') {
        const tu = go.value.split(' '), cuoi = tu[tu.length - 1];
        if (!cuoi || tu.length < 2) return;
        ev.preventDefault();
        const cat = cuoi.lastIndexOf('/');
        const thuMuc = cat >= 0 ? theoDuong(cuoi.slice(0, cat + 1)) : cwd, dau = cuoi.slice(cat + 1);
        const o = lay(thuMuc);
        if (!o || typeof o !== 'object') return;
        const hop = Object.keys(o).filter(t => t.startsWith(dau));
        if (hop.length === 1) { tu[tu.length - 1] = cuoi.slice(0, cat + 1) + hop[0] + (typeof o[hop[0]] === 'object' ? '/' : ''); go.value = tu.join(' '); }
        else if (hop.length > 1) inTen(hop.map(t => [t, typeof o[t] === 'object']));
      }
    });
    theoId('kt-man').addEventListener('click', (ev) => { if (!ev.target.closest('code')) go.focus({ preventScroll: true }); });
    in1('Chào bạn. Đây là cửa sổ dòng lệnh tập, gõ gì cũng không hỏng máy.');
    in1('Gõ help rồi bấm Enter để xem lệnh.');
    veNV();
  }

  // 24f. Cắt câu thành token (bài 21)
  const kTok = theoId('kp-token');
  if (kTok) {
    const PHO_BIEN = new Set(('the a an of to and in for is on with this that it be are by as at from or not use code calculate slab steel beam column load ' +
      'design concrete check area moment reinforcement span width height length table result value number').split(' '));
    const catTu = (w) => {
      if (/^[A-Za-z]+$/.test(w)) {
        if (w.length <= 5 || PHO_BIEN.has(w.toLowerCase())) return [w];
        return w.match(/.{1,4}/g);
      }
      if (/^\d+$/.test(w)) return w.match(/\d{1,3}/g);
      return w.match(/[A-Za-z]*[^\x00-\x7F]+|[A-Za-z]+/g) || [w];
    };
    const maSo = (t) => { let h = 7; for (const c of t) h = (h * 31 + c.codePointAt(0)) % 99991; return h; };
    const capNhat = () => {
      const chu = theoId('kk-vao').value;
      const tok = [];
      for (const m of chu.matchAll(/(\s*)(\p{L}+|\d+|[^\s\p{L}\d])/gu)) {
        catTu(m[2]).forEach((p, i) => tok.push((i === 0 ? m[1] : '') + p));
      }
      const ra = theoId('kk-ra');
      ra.textContent = '';
      tok.forEach((t, i) => {
        const s = document.createElement('span');
        s.className = 'kp-tok m' + (i % 5);
        const b = document.createElement('b');
        b.textContent = t.replace(/ /g, '·');
        const sm = document.createElement('small');
        sm.textContent = maSo(t);
        s.append(b, sm);
        ra.append(s);
      });
      theoId('kk-so').textContent = tok.length;
      theoId('kk-chu').textContent = [...chu].length;
    };
    theoId('kk-vao').addEventListener('input', capNhat);
    capNhat();
  }

  // 24g. Một nơ-ron phân loại ô sàn (bài 21)
  const kNo = theoId('kp-noron');
  if (kNo) {
    const MAU_O = [
      [2, 3, 1], [2.5, 4, 1], [3, 4.2, 1], [3.5, 5, 1], [4, 6, 1], [4.5, 7.5, 1], [5, 6, 1], [6, 8, 1],
      [2, 5, 0], [2.5, 6, 0], [3, 7, 0], [3.5, 8, 0], [2, 7, 0], [4, 9, 0], [2.4, 6.5, 0], [3, 8.5, 0]
    ];   // [l1, l2, 1 nếu hai phương]
    const NS = 'http://www.w3.org/2000/svg';
    const px = (v) => 40 + v * 25, py = (v) => 260 - v * 25;
    const truc = theoId('kn-truc');
    for (let v = 0; v <= 10; v += 2) {
      for (const [x, y, chu] of [[px(v), 274, v], [32, py(v) + 5, v]]) {
        const t = document.createElementNS(NS, 'text');
        t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', 'kp-nho');
        t.setAttribute('text-anchor', x === 32 ? 'end' : 'middle');
        t.textContent = chu;
        truc.append(t);
      }
    }
    const gDiem = theoId('kn-diem');
    const diem = MAU_O.map(([l1, l2, hai]) => {
      const e = document.createElementNS(NS, hai ? 'circle' : 'rect');
      if (hai) { e.setAttribute('cx', px(l1)); e.setAttribute('cy', py(l2)); e.setAttribute('r', 7); }
      else { e.setAttribute('x', px(l1) - 6.5); e.setAttribute('y', py(l2) - 6.5); e.setAttribute('width', 13); e.setAttribute('height', 13); e.setAttribute('rx', 2); }
      gDiem.append(e);
      return e;
    });
    const w = { w1: 0.5, w2: 0.5, b: -3 };
    let hen = null;
    const z = (l1, l2) => w.w1 * l1 + w.w2 * l2 + w.b;
    const catMien = () => {   // phần hình vuông 0..10 nơi z > 0
      const goc = [[0, 0], [10, 0], [10, 10], [0, 10]], ra = [];
      for (let i = 0; i < 4; i++) {
        const a = goc[i], c = goc[(i + 1) % 4], za = z(...a), zc = z(...c);
        if (za > 0) ra.push(a);
        if ((za > 0) !== (zc > 0)) { const t = za / (za - zc); ra.push([a[0] + t * (c[0] - a[0]), a[1] + t * (c[1] - a[1])]); }
      }
      return ra;
    };
    const ve = () => {
      const mien = catMien();
      theoId('kn-mien').setAttribute('d', mien.length ? 'M' + mien.map(([a, c]) => px(a).toFixed(1) + ' ' + py(c).toFixed(1)).join('L') + 'Z' : '');
      const doan = mien.filter(([a, c]) => Math.abs(z(a, c)) < 1e-9);
      theoId('kn-duong').setAttribute('d', doan.length >= 2 ? `M${px(doan[0][0])} ${py(doan[0][1])}L${px(doan[1][0])} ${py(doan[1][1])}` : '');
      let dung = 0;
      MAU_O.forEach(([l1, l2, hai], i) => {
        const doanHai = z(l1, l2) > 0, ok = doanHai === (hai === 1);
        if (ok) dung++;
        diem[i].setAttribute('class', (hai ? 'kp-hai' : 'kp-dam') + (ok ? '' : ' kp-sai-o'));
      });
      const so = (v) => (v < 0 ? '− ' + (-v).toFixed(2) : '+ ' + v.toFixed(2));
      theoId('kn-cong').textContent = `z = ${w.w1.toFixed(2)}·l1 ${so(w.w2)}·l2 ${so(w.b)}`;
      theoId('kn-v1').textContent = w.w1.toFixed(2);
      theoId('kn-v2').textContent = w.w2.toFixed(2);
      theoId('kn-vb').textContent = w.b.toFixed(2);
      theoId('kn-dung').textContent = dung + '/' + MAU_O.length;
      kNo.classList.toggle('dat', dung === MAU_O.length);
      return dung;
    };
    const tuThanh = () => { w.w1 = +theoId('kn-w1').value; w.w2 = +theoId('kn-w2').value; w.b = +theoId('kn-b').value; };
    const raThanh = () => { theoId('kn-w1').value = w.w1; theoId('kn-w2').value = w.w2; theoId('kn-b').value = w.b; };
    const dungHoc = () => { clearInterval(hen); hen = null; theoId('kn-hoc').innerHTML = ic('wand-sparkles') + 'Cho máy tự học'; };
    for (const id of ['kn-w1', 'kn-w2', 'kn-b']) theoId(id).addEventListener('input', () => {
      dungHoc(); tuThanh();
      const d = ve();
      theoId('kn-loi').textContent = d === MAU_O.length ? 'Tách đúng hết 16 ô. Bạn vừa làm việc của thuật toán huấn luyện.' : `Còn ${MAU_O.length - d} ô đoán sai, có viền đỏ.`;
    });
    // Huấn luyện kiểu perceptron: mỗi lượt đi qua 16 ô, ô nào đoán sai thì nhích trọng số
    const hocMotLuot = () => {
      let sua = 0;
      for (const [l1, l2, hai] of MAU_O) {
        if ((z(l1, l2) > 0) !== (hai === 1)) {
          const h = hai ? 1 : -1, toc = 0.05;
          w.w1 += toc * h * l1; w.w2 += toc * h * l2; w.b += toc * h;
          sua++;
        }
      }
      const lon = Math.max(Math.abs(w.w1) / 3, Math.abs(w.w2) / 3, Math.abs(w.b) / 6, 1);
      w.w1 /= lon; w.w2 /= lon; w.b /= lon;   // thu nhỏ cả ba cùng tỉ lệ: đường thẳng không đổi
      return sua;
    };
    theoId('kn-hoc').addEventListener('click', () => {
      if (hen) { dungHoc(); return; }
      let luot = 0, tongSua = 0;
      theoId('kn-hoc').innerHTML = ic('pause') + 'Dừng';
      hen = setInterval(() => {
        luot++;
        const sua = hocMotLuot();
        tongSua += sua;
        raThanh();
        const d = ve();
        if (d === MAU_O.length) {
          dungHoc();
          theoId('kn-loi').textContent = `Học xong sau ${luot} lượt, sửa trọng số ${tongSua} lần. Đúng 16/16.`;
        } else if (luot >= 400) {
          dungHoc();
          theoId('kn-loi').textContent = 'Chưa học xong sau 400 lượt. Bấm lần nữa để học tiếp.';
        } else theoId('kn-loi').textContent = `Lượt ${luot}: còn ${MAU_O.length - d} ô sai, đang nhích trọng số…`;
      }, 120);
    });
    theoId('kn-lai').addEventListener('click', () => {
      dungHoc();
      Object.assign(w, { w1: 0.5, w2: 0.5, b: -3 });
      raThanh(); ve();
      theoId('kn-loi').textContent = 'Đã đặt lại. Kéo thanh trượt, hoặc cho máy tự học.';
    });
    raThanh(); ve();
  }

  // 24h. Độ sáng tạo và bốc thăm token tiếp theo (bài 21)
  const kNh = theoId('kp-nhiet');
  if (kNh) {
    const UNG = [['8', 2.3], ['6', 2.0], ['10', 1.4], ['12', 0.6], ['16', -0.4], ['“con mèo”', -3.0]];
    const cot = theoId('kd-cot');
    cot.innerHTML = UNG.map(([t]) => `<div class="kp-hang"><span class="kp-ten"></span><span class="kp-vach"><i></i></span><b></b></div>`).join('');
    const hang = [...cot.children];
    hang.forEach((h, i) => { h.querySelector('.kp-ten').textContent = UNG[i][0]; });
    let xs = [];
    const capNhat = () => {
      const T = +theoId('kd-t').value;
      theoId('kd-tv').textContent = T.toFixed(1);
      const e = UNG.map(([, d]) => Math.exp(d / T)), tong = e.reduce((a, b) => a + b, 0);
      xs = e.map(x => x / tong);
      hang.forEach((h, i) => {
        h.querySelector('i').style.width = (xs[i] * 100).toFixed(1) + '%';
        h.querySelector('b').textContent = xs[i] < 0.001 ? '< 0.1%' : (xs[i] * 100).toFixed(1) + '%';
        h.classList.remove('chon');
      });
    };
    theoId('kd-t').addEventListener('input', capNhat);
    theoId('kd-boc').addEventListener('click', () => {
      const dem = UNG.map(() => 0);
      for (let k = 0; k < 20; k++) {
        let r = Math.random(), i = 0;
        while (i < xs.length - 1 && r >= xs[i]) { r -= xs[i]; i++; }
        dem[i]++;
      }
      hang.forEach((h, i) => h.classList.toggle('chon', dem[i] > 0));
      const ds = UNG.map(([t], i) => [t, dem[i]]).filter(([, d]) => d).sort((a, b) => b[1] - a[1]);
      theoId('kd-kq').textContent = '20 lần bốc ra: ' + ds.map(([t, d]) => `${t} (${d} lần)`).join(', ') + '.' +
        (dem[5] ? ' Có cả “con mèo”: đó là lúc AI nói nhảm.' : '');
    });
    capNhat();
  }

  // ---------- 26. Hiệu ứng: chuyển trang trượt, gợn sóng khi chạm, pháo giấy khi làm đúng ----------
  // Người dùng chọn "giảm chuyển động" trong máy thì bỏ hết các hiệu ứng này.
  const itDong = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let viTriCu = -1;
  const chuyenCanh = (trang, khoi) => {
    const el = khoi || trang;
    for (const x of document.querySelectorAll('.vao-tien, .vao-lui')) x.classList.remove('vao-tien', 'vao-lui');
    const so = /^bai-(\d+)$/.exec(trang.id);
    const viTri = so ? +so[1] * 100 + (khoi ? +khoi.dataset.so : 0) : 0;   // trang chủ là 0, bài 3 bước 2 là 302
    const huong = viTri >= viTriCu ? 'vao-tien' : 'vao-lui';
    const dauTien = viTriCu === -1;   // lần mở trang đầu: hiện ngay, không ép vẽ lại
    viTriCu = viTri;
    if (dauTien || itDong()) return;
    [...el.querySelectorAll('.duong > li')].forEach((li, i) => li.style.setProperty('--i', Math.min(i, 12)));
    void el.offsetWidth;                                  // ép trình duyệt vẽ lại để hiệu ứng chạy lại từ đầu
    el.classList.add(huong);
  };
  // Gợn sóng tại chỗ ngón tay chạm vào nút
  document.addEventListener('pointerdown', (e) => {
    const n = e.target.closest('.nut, .quiz-lc button, .kp-chon button, .kg-lop, .tt-chip button');
    if (!n || n.disabled || itDong()) return;
    const r = n.getBoundingClientRect(), co = Math.max(r.width, r.height) * 2;
    const g = document.createElement('span');
    g.className = 'gon';
    g.style.cssText = `width:${co}px;height:${co}px;left:${e.clientX - r.left - co / 2}px;top:${e.clientY - r.top - co / 2}px`;
    n.append(g);
    setTimeout(() => g.remove(), 650);
  });
  // Pháo giấy: vài chục mảnh màu bay ra từ chỗ vừa làm đúng
  const MAU_GIAY = ['#2f9e7a', '#e0892b', '#7c5cff', '#ffd38a', '#d94f3d', '#2b86d9', '#8fe0c4'];
  const mungVui = (tu, lon) => {
    if (navigator.vibrate) try { navigator.vibrate(lon ? [20, 40, 20] : 15); } catch (e) { /* bỏ qua */ }
    if (itDong() || !tu) return;
    const r = tu.getBoundingClientRect();
    const lop = document.createElement('div');
    lop.className = 'phao-giay';
    lop.setAttribute('aria-hidden', 'true');
    const x = r.left + r.width / 2, y = r.top + Math.min(r.height, 60) / 2;
    const n = lon ? 46 : 22;
    for (let i = 0; i < n; i++) {
      const m = document.createElement('i');
      const goc = Math.random() * Math.PI * 2, xa = (lon ? 120 : 70) + Math.random() * (lon ? 140 : 80);
      m.style.cssText = `left:${x}px;top:${y}px;background:${MAU_GIAY[i % MAU_GIAY.length]};` +
        `--dx:${(Math.cos(goc) * xa).toFixed(0)}px;--dy:${(Math.sin(goc) * xa * 0.7 - 60).toFixed(0)}px;--q:${(Math.random() * 720 - 360).toFixed(0)}deg;` +
        `animation-delay:${(Math.random() * 80).toFixed(0)}ms`;
      lop.append(m);
    }
    document.body.append(lop);
    setTimeout(() => lop.remove(), 1400);
  };
  window.mungVui = mungVui;   // cho quan-ly.js dùng chung
  // Trả lời đúng câu hỏi nhanh
  document.addEventListener('da-tra-loi', (e) => {
    const q = e.target;
    if (!q.classList?.contains('quiz') || q.dataset.kq !== '1') return;
    const dat = q.closest('.kiem-tra-chang')?.querySelector('.ktc-diem.dat');
    mungVui(dat || q.querySelector('.quiz-lc button.dung'), !!dat);
  });
  // Xếp code đúng thứ tự
  document.addEventListener('click', (e) => {
    const kt = e.target.closest('.xep .kiem-tra');
    if (kt) { const kq = kt.closest('.xep').querySelector('.xep-kq'); if (kq.classList.contains('dung')) mungVui(kq); }
    const xong = e.target.closest('.buoc-xong');
    if (xong && /Xong bài/.test(xong.textContent)) mungVui(xong, true);
  });

  // ---------- 25. Kéo thả: lực trên dầm, thép vào dầm, xếp code, ghép trang ----------
  // Dụng cụ chung: điểm đang chạm có nằm trong khung không; kéo một "bóng" đi theo ngón tay.
  const trongKhung = (el, e) => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
  const toaDo = (svg, e, rong, cao) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * rong, (e.clientY - r.top) / r.height * cao]; };
  // Kéo "bóng": dịch dưới 8 điểm ảnh thì coi như bấm, để nút vẫn bấm được như cũ.
  const keoBong = (nguon, ev, baoTin, taoBong) => {
    const x0 = ev.clientX, y0 = ev.clientY;
    let bong = null;
    const di = (e) => {
      if (!bong && Math.hypot(e.clientX - x0, e.clientY - y0) < 8) return;
      if (!bong) {
        bong = taoBong ? taoBong() : nguon.cloneNode(true);
        bong.classList.add('bong-keo');
        bong.removeAttribute('id');
        if (!taoBong) bong.style.width = nguon.getBoundingClientRect().width + 'px';
        document.body.append(bong);
        nguon.classList.add('dang-keo');
      }
      bong.style.transform = `translate(${e.clientX - 18}px, ${e.clientY - 18}px)`;
      baoTin('di', e);
    };
    const xong = (e, huy) => {
      removeEventListener('pointermove', di);
      removeEventListener('pointerup', len);
      removeEventListener('pointercancel', thoi);
      if (!bong) return;
      bong.remove();
      nguon.classList.remove('dang-keo');
      nguon.dataset.vuaKeo = '1';                  // chặn cú "click" trình duyệt gửi ngay sau khi thả
      setTimeout(() => { delete nguon.dataset.vuaKeo; }, 0);
      baoTin(huy ? 'huy' : 'tha', e);
    };
    const len = (e) => xong(e, false), thoi = (e) => xong(e, true);
    addEventListener('pointermove', di);
    addEventListener('pointerup', len);
    addEventListener('pointercancel', thoi);
  };
  const vuaKeo = (el) => !!el.dataset.vuaKeo;

  // 25a. Kéo lực trên dầm (bài 2)
  const kDam = theoId('kp-dam');
  if (kDam) {
    const L = 6, X0 = 40, TL = 320 / L;
    let a = 3;
    const pr = theoId('ld-pr'), nam = theoId('ld-nam'), svg = kDam.querySelector('svg');
    const ve = () => {
      const P = +pr.value, b = L - a, VA = P * b / L, VB = P * a / L, M = P * a * b / L;
      const x = X0 + a * TL;
      nam.setAttribute('cx', x);
      theoId('ld-luc').setAttribute('d', `M${x} 34V66`);
      const tp = theoId('ld-p');
      tp.setAttribute('x', Math.min(330, Math.max(70, x)));
      tp.textContent = 'P = ' + P + ' kN';
      theoId('ld-pa').setAttribute('d', `M40 ${112 + VA / 100 * 32}V106`);
      theoId('ld-pb').setAttribute('d', `M360 ${112 + VB / 100 * 32}V106`);
      theoId('ld-ta').textContent = 'VA'; theoId('ld-tb').textContent = 'VB';
      const sau = M / 150 * 60;                         // 150 kN·m là lớn nhất có thể (P 100 ở giữa)
      theoId('ld-m').setAttribute('d', `M40 150L${x} ${150 + sau}L360 150Z`);
      const tm = theoId('ld-tm');
      tm.setAttribute('x', Math.min(320, Math.max(80, x)));
      tm.setAttribute('y', 150 + sau + 22);
      tm.textContent = M.toFixed(1) + ' kN·m';
      theoId('ld-pv').textContent = P + ' kN';
      theoId('ld-va').textContent = VA.toFixed(1) + ' kN';
      theoId('ld-vb').textContent = VB.toFixed(1) + ' kN';
      theoId('ld-mm').textContent = M.toFixed(1) + ' kN·m';
      theoId('ld-ma').textContent = `momentDam(${P}, ${a.toFixed(1)}, 6) → ${M.toFixed(1)}`;
      nam.setAttribute('aria-valuenow', a.toFixed(1));
      nam.setAttribute('aria-valuetext', `a = ${a.toFixed(1)} mét, moment lớn nhất ${M.toFixed(1)} kN·m`);
    };
    const datA = (v) => { a = Math.min(5.5, Math.max(0.5, Math.round(v * 10) / 10)); ve(); };
    const keo = (e) => { const [x] = toaDo(svg, e, 400, 250); datA((x - X0) / TL); };
    nam.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      nam.setPointerCapture?.(e.pointerId);
      nam.classList.add('dang');
      nam.addEventListener('pointermove', keo);
    });
    const tha = () => { nam.classList.remove('dang'); nam.removeEventListener('pointermove', keo); };
    nam.addEventListener('pointerup', tha);
    nam.addEventListener('pointercancel', tha);
    nam.addEventListener('keydown', (e) => {
      const buoc = { ArrowLeft: -0.1, ArrowDown: -0.1, ArrowRight: 0.1, ArrowUp: 0.1, PageDown: -0.5, PageUp: 0.5 }[e.key];
      if (buoc) { e.preventDefault(); datA(a + buoc); }
      if (e.key === 'Home') { e.preventDefault(); datA(0.5); }
      if (e.key === 'End') { e.preventDefault(); datA(5.5); }
    });
    pr.addEventListener('input', ve);
    ve();
  }

  // 25b. Thả thép vào mặt cắt dầm 220 (bài 3)
  const kTha = theoId('kp-tha');
  if (kTha) {
    const CO = [14, 16, 18, 20, 22, 25], DE = [750, 1000, 1200, 1400];
    const RONG = 220 - 2 * 33;                       // 154 mm cho thép: trừ 25 bảo vệ và 8 đai mỗi bên
    let de = 1, thanh = [], soId = 0;
    const A1 = (d) => Math.PI * d * d / 4;
    const chip = theoId('tt-chip'), g = theoId('tt-thanh'), svg = theoId('tt-hinh');
    chip.innerHTML = CO.map(d => `<button type="button" data-d="${d}" aria-label="Thêm một thanh Ø${d}"><span class="tt-tron" style="--d:${d}px"></span><b>Ø${d}</b></button>`).join('');
    const xep = () => {                              // thanh to nhất ra hai góc, thanh nhỏ ở giữa
      const s = [...thanh].sort((x, y) => y.d - x.d);
      return s.length < 2 ? s : [s[0], ...s.slice(2), s[1]];
    };
    const khe = (ds) => ds.length < 2 ? Infinity : (RONG - ds.reduce((t, x) => t + x.d, 0)) / (ds.length - 1);
    const ve = () => {
      const ds = xep(), n = ds.length, k = khe(ds);
      const tong = ds.reduce((t, x) => t + A1(x.d), 0);
      const dmax = Math.max(0, ...ds.map(x => x.d)), kMin = Math.max(25, dmax);
      let x = 73;
      g.innerHTML = ds.map((t, i) => {
        const cx = n === 1 ? 150 : x + t.d / 2;
        x += t.d + (n > 1 ? k : 0);
        return `<circle class="tt-cay" data-id="${t.id}" cx="${cx.toFixed(1)}" cy="${217 - t.d / 2}" r="${t.d / 2}"><title>Ø${t.d}, bấm để bỏ</title></circle>`;
      }).join('');
      const can = DE[de];
      theoId('tt-de').innerHTML = `Đề: As cần = <b>${can}</b> mm²`;
      theoId('tt-as').textContent = tong.toFixed(0) + ' mm²';
      theoId('tt-n').textContent = n;
      theoId('tt-khe').textContent = n < 2 ? '–' : k.toFixed(1) + ' mm';
      theoId('tt-min').textContent = kMin + ' mm';
      let loi, dat = false;
      if (!n) loi = 'Chưa có thanh nào. Kéo một cỡ thép vào mặt cắt.';
      else if (n < 2) loi = 'Dầm cần ít nhất 2 thanh để buộc vào hai góc cốt đai.';
      else if (k < kMin) loi = `Khe hở ${k.toFixed(1)} mm nhỏ hơn ${kMin} mm: đá trong bê tông khó lọt qua. Thử thanh to hơn và ít thanh hơn.`;
      else if (tong < can) loi = `Còn thiếu ${(can - tong).toFixed(0)} mm². Thêm thanh hoặc đổi cỡ to hơn.`;
      else {
        dat = true;
        const du = (tong - can) / can * 100;
        loi = `Đạt: As = ${tong.toFixed(0)} mm², dư ${du.toFixed(1)}%, khe hở ${k.toFixed(1)} mm.` + (du > 25 ? ' Dư khá nhiều, thử bớt thanh hoặc dùng cỡ nhỏ hơn.' : '');
      }
      const kq = theoId('tt-kq');
      const vuaDat = dat && !kTha.classList.contains('dat');
      kTha.classList.toggle('dat', dat);
      kq.textContent = loi;
      if (vuaDat) mungVui(kq);
    };
    const them = (d) => {
      const thu = [...thanh, { d, id: ++soId }];
      if (thu.length > 1 && khe(thu) < 0) { theoId('tt-kq').textContent = `Hết chỗ: thêm Ø${d} thì các thanh chồng lên nhau.`; return; }
      thanh = thu; ve();
    };
    const bo = (id) => { thanh = thanh.filter(t => t.id !== +id); ve(); };
    chip.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !vuaKeo(b)) them(+b.dataset.d); });
    chip.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('button');
      if (!b || e.button) return;
      keoBong(b, e, (loai, ev) => {
        svg.classList.toggle('nhan', loai === 'di' && trongKhung(svg, ev));
        if (loai === 'tha' && trongKhung(svg, ev)) them(+b.dataset.d);
        if (loai !== 'di') svg.classList.remove('nhan');
      });
    });
    g.addEventListener('click', (e) => { const c = e.target.closest('circle'); if (c && !vuaKeo(c)) bo(c.dataset.id); });
    g.addEventListener('pointerdown', (e) => {
      const c = e.target.closest('circle');
      if (!c || e.button) return;
      e.preventDefault();
      const d = +c.getAttribute('r') * 2;
      keoBong(c, e, (loai, ev) => { if (loai === 'tha' && !trongKhung(svg, ev)) bo(c.dataset.id); }, () => {
        const s = document.createElement('span'); s.className = 'tt-tron'; s.style.setProperty('--d', d + 'px'); return s;
      });
    });
    theoId('tt-xoa').addEventListener('click', () => { thanh = []; ve(); });
    theoId('tt-moi').addEventListener('click', () => { de = (de + 1) % DE.length; thanh = []; ve(); });
    ve();
  }

  // 25c. Xếp dòng code: kéo dòng bằng chuột, hoặc giữ tay cầm ⋮⋮ trên điện thoại
  for (const x of document.querySelectorAll('.xep')) {
    const kho = x.querySelector('.xep-kho'), dap = x.querySelector('.xep-dap'), kq = x.querySelector('.xep-kq');
    for (const b of x.querySelectorAll('button[data-so]')) {
      b.insertAdjacentHTML('afterbegin', `<span class="xep-cam" aria-hidden="true">${ic('grip-vertical')}</span>`);
      // bấm thường vẫn chạy theo mục 11; cú bấm ngay sau khi kéo thì bỏ qua
      b.addEventListener('click', (e) => { if (vuaKeo(b)) e.stopImmediatePropagation(); }, true);
      b.addEventListener('pointerdown', (e) => {
        if (e.button || (e.pointerType !== 'mouse' && !e.target.closest('.xep-cam'))) return;
        e.preventDefault();
        keoBong(b, e, (loai, ev) => {
          dap.classList.toggle('nhan', loai === 'di' && trongKhung(dap, ev));
          if (loai !== 'tha') { if (loai === 'huy') dap.classList.remove('nhan'); return; }
          dap.classList.remove('nhan');
          kq.textContent = ''; kq.className = 'xep-kq';
          const liCu = b.parentElement.tagName === 'LI' ? b.parentElement : null;
          if (trongKhung(dap, ev)) {
            const truoc = [...dap.children].filter(li => li !== liCu).find(li => { const r = li.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; });
            const li = liCu || document.createElement('li');
            li.append(b);
            dap.insertBefore(li, truoc || null);
          } else if (liCu) { kho.append(b); liCu.remove(); }
        });
      });
    }
  }

  // 25d. Ghép ba lớp của một trang web (bài 9)
  const kGhep = theoId('kp-ghep');
  if (kGhep) {
    const LOP = [
      { k: 'html', ten: 'HTML', mo: 'kết cấu: chữ, ô nhập, nút', icon: ic('brick-wall'),
        ma: '<h2>Tính thép sàn</h2>\n<label>M (kN·m) <input id="m" type="number" value="8" step="0.5"></label>\n<button id="tinh">Tính As</button>\n<p id="kq">As = ? mm²</p>' },
      { k: 'css', ten: 'CSS', mo: 'hoàn thiện: màu, cỡ chữ', icon: ic('paint-roller'),
        ma: 'body { font-family: system-ui, sans-serif; background: #eef8e0; color: #10201c; padding: 12px; }\nh2 { color: #00634f; margin: 0 0 10px; }\ninput { font-size: 18px; width: 90px; padding: 6px; border: 2px solid #00634f; border-radius: 8px; }\nbutton { font-size: 17px; padding: 8px 16px; margin-left: 8px; background: #00463c; color: #fff; border: 0; border-radius: 10px; }\n#kq { font-size: 20px; font-weight: 700; }' },
      { k: 'js', ten: 'JavaScript', mo: 'điện nước: bấm nút thì tính', icon: ic('plug-zap'),
        ma: 'document.getElementById("tinh").onclick = () => {\n  const M = +document.getElementById("m").value;   // kN·m\n  const As = M * 1e6 / (0.9 * 260 * 100);          // mm², gần đúng: z ≈ 0.9 h0, h0 = 100\n  document.getElementById("kq").textContent = "As ≈ " + As.toFixed(1) + " mm²";\n};' }
    ];
    const kho = theoId('kg-kho'), khung = theoId('kg-khung'), xem = theoId('kg-xem');
    const co = new Set();
    kho.innerHTML = LOP.map(l => `<button type="button" class="kg-lop kg-${l.k}" data-k="${l.k}">${l.icon}<span><b>${l.ten}</b><small>${l.mo}</small></span></button>`).join('');
    const nut = Object.fromEntries([...kho.children].map(b => [b.dataset.k, b]));
    const ve = () => {
      for (const l of LOP) (co.has(l.k) ? khung : kho).append(nut[l.k]);   // trong khung luôn xếp HTML, CSS, JS
      khung.classList.toggle('trong', !co.size);
      const lay = (k) => co.has(k) ? LOP.find(l => l.k === k).ma : '';
      let trang, loi;
      if (!co.has('html')) {
        trang = '<p style="font:16px system-ui,sans-serif;color:#667;padding:12px">(trang trắng)</p>';
        loi = co.size ? 'Có ' + [...co].map(k => LOP.find(l => l.k === k).ten).join(' và ') + ' nhưng chưa có HTML: không có gì để hiện ra.' : 'Chưa có lớp nào. Thả HTML vào trước.';
      } else {
        trang = `<style>${lay('css')}</style>\n${lay('html')}\n` + (co.has('js') ? `<script>\n${lay('js')}\n<\/script>` : '');
        loi = !co.has('css') && !co.has('js') ? 'Có khung HTML: chữ và nút hiện ra nhưng trơn, bấm nút chưa có gì xảy ra.'
          : !co.has('js') ? 'Đã đẹp hơn nhờ CSS, nhưng bấm Tính As vẫn chưa có gì: thiếu JavaScript.'
          : !co.has('css') ? 'Bấm Tính As đã chạy, nhưng trang còn trơn: thiếu CSS.'
          : 'Đủ ba lớp. Đổi M rồi bấm Tính As thử.';
      }
      xem.srcdoc = '<!doctype html><meta charset="utf-8">' + trang;
      theoId('kg-loi').textContent = loi;
      theoId('kg-ma').textContent = co.size ? trang : '(chưa có gì)';
      const du = co.size === 3 && !kGhep.classList.contains('du');
      kGhep.classList.toggle('du', co.size === 3);
      if (du) mungVui(khung);
    };
    const doi = (k, vao) => { if (vao) co.add(k); else co.delete(k); ve(); };
    kGhep.addEventListener('click', (e) => { const b = e.target.closest('.kg-lop'); if (b && !vuaKeo(b)) doi(b.dataset.k, !co.has(b.dataset.k)); });
    kGhep.addEventListener('pointerdown', (e) => {
      const b = e.target.closest('.kg-lop');
      if (!b || e.button) return;
      keoBong(b, e, (loai, ev) => {
        const vao = trongKhung(khung, ev) || trongKhung(xem, ev);
        khung.classList.toggle('nhan', loai === 'di' && vao);
        if (loai === 'tha') doi(b.dataset.k, vao);
        if (loai !== 'di') khung.classList.remove('nhan');
      });
    });
    ve();
  }

  // 25e. Dải bản 1 m theo phương ngắn của ô sàn kéo thả (bài 8)
  if (keoSan && keoSan.capNhat) {
    let lk = 'ngam';
    const chon = theoId('ks-lk');
    keoSan.addEventListener('doi', (e) => {
      const { l1, l2, k } = e.detail;
      const l = Math.min(l1, l2), q1 = k * 6.423, TL = 70 / 65;   // 65 kN·m ứng với 70 điểm ảnh
      const M = (x) => lk === 'khop' ? q1 * x * (l - x) / 2 : q1 * x * (l - x) / 2 - q1 * l * l / 12;
      let d = 'M40 70';
      for (let i = 0; i <= 40; i++) { const x = l * i / 40; d += `L${(40 + i * 8).toFixed(1)} ${(70 + M(x) * TL).toFixed(1)}`; }
      theoId('ks-mm').setAttribute('d', d + 'L360 70Z');
      const mn = lk === 'khop' ? q1 * l * l / 8 : q1 * l * l / 24, mg = q1 * l * l / 12;
      const tn = theoId('ks-tn');
      tn.setAttribute('y', 70 + mn * TL + 20);
      tn.textContent = 'nhịp ' + mn.toFixed(2) + ' kN·m';
      const tg = theoId('ks-tg');
      tg.setAttribute('y', Math.max(18, 70 - mg * TL - 8));
      tg.textContent = lk === 'khop' ? '' : 'gối −' + mg.toFixed(2) + ' kN·m';
      theoId('ks-tl').textContent = `Dải 1 m dài ${l.toFixed(1)} m, nhận q1 = ${q1.toFixed(2)} kN/m (${Math.round(k * 100)}% tải)`;
    });
    chon.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      lk = b.dataset.lk;
      for (const x of chon.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
      keoSan.capNhat();
    });
    keoSan.capNhat();
  }

  // ---------- 27. Kết cấu sống động (bài 22): dầm BTCT, biểu đồ nội lực, cột, lệch tâm ----------
  const chonMot = (nhom, ham) => nhom.addEventListener('click', (e) => {   // nhóm nút chọn một trong nhiều
    const b = e.target.closest('button');
    if (!b) return;
    for (const x of nhom.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
    ham(b);
  });

  // 27a. Dầm bê tông cốt thép qua ba giai đoạn (số liệu minh họa)
  const kBt = theoId('kp-btct');
  if (kBt) {
    const KIEU = {   // tải gây nứt, tải làm thép chảy, tải phá hoại, trục trung hòa giai đoạn II và III, độ võng sau khi chảy
      vua: { nut: 6, chay: 34, pha: 40, na2: 204, na3: 186, deo: 2.2 },
      nhieu: { nut: 7, chay: null, pha: 58, na2: 236, na3: 236, deo: 0 },
      it: { nut: 6, chay: 6.5, pha: 9, na2: 180, na3: 172, deo: 8 }
    };
    let kieu = 'vua';
    const q = theoId('bt-q');
    const vong = (k, t) => {                       // độ võng theo tải, đơn vị tương đối
      const fNut = k.nut * 0.12;
      if (t < k.nut) return t * 0.12;
      const den = k.chay ?? k.pha;
      if (t < den) return fNut + (t - k.nut) * 0.45;
      return fNut + (den - k.nut) * 0.45 + (Math.min(t, k.pha) - den) * k.deo;
    };
    const ve = () => {
      const k = KIEU[kieu], t = +q.value;
      const hong = t >= k.pha, den = k.chay ?? k.pha;
      const gd = t < k.nut ? 1 : t < den ? 2 : hong ? 4 : 3;
      const f = vong(k, t), fp = Math.min(32, f * 1.2);   // độ võng vẽ phóng to, chặn để không đè chữ
      const y = (x) => fp * 4 * ((x - 30) / 340) * (1 - (x - 30) / 340);
      let tren = '', duoi = '';
      for (let i = 0; i <= 34; i++) { const x = 30 + i * 10; tren += (i ? 'L' : 'M') + x + ' ' + (80 + y(x)).toFixed(1); }
      for (let i = 34; i >= 0; i--) { const x = 30 + i * 10; duoi += 'L' + x + ' ' + (104 + y(x)).toFixed(1); }
      theoId('bt-dam').setAttribute('d', tren + duoi + 'Z');
      let thep = '';
      for (let i = 0; i <= 34; i++) { const x = 30 + i * 10; thep += (i ? 'L' : 'M') + x + ' ' + (99 + y(x)).toFixed(1); }
      theoId('bt-thepd').setAttribute('d', thep);
      // mũi tên tải
      let tai = '';
      if (t > 0) for (let x = 40; x <= 360; x += 32) { const yc = 78 + y(x), dai = 8 + t / 60 * 24; tai += `<path class="bt-mt" d="M${x} ${yc - dai}V${yc}M${x - 4} ${yc - 6}L${x} ${yc}L${x + 4} ${yc - 6}"/>`; }
      theoId('bt-tai').innerHTML = tai;
      // vết nứt: số vết và độ cao tăng theo tải
      let n = 0, cao = 0, rong = 1.5;
      if (gd >= 2) {
        const tienDo = Math.min(1, (t - k.nut) / (den - k.nut));
        n = kieu === 'it' ? 3 : 1 + Math.floor(tienDo * 8);
        cao = 8 + 6 * tienDo;
      }
      if (gd >= 3) { n = kieu === 'it' ? 3 : 9; cao = 18; rong = 2.5; }
      let nut = '';
      for (let i = 0; i < n; i++) {
        const lech = Math.ceil(i / 2) * 26 * (i % 2 ? -1 : 1), x = 200 + lech, yd = 104 + y(x);
        const h = cao * (1 - Math.abs(lech) / 260), w = i === 0 && gd >= 3 ? rong + 1 : rong;
        nut += `<path class="bt-vn" style="stroke-width:${w}" d="M${x} ${yd.toFixed(1)}l-2 ${(-h * 0.4).toFixed(1)}l3 ${(-h * 0.3).toFixed(1)}l-1 ${(-h * 0.3).toFixed(1)}"/>`;
      }
      if (hong && kieu === 'it') nut += `<path class="bt-vo" d="M197 ${(104 + fp).toFixed(1)}l-3 -10l5 -8l-4 -6"/>`;
      if (hong && kieu !== 'it') nut += `<path class="bt-vo" d="M184 ${(80 + fp).toFixed(1)}l6 6l5 -6l5 6l5 -6l5 6l6 -6"/>`;
      theoId('bt-nut').innerHTML = nut;
      // mặt cắt và biểu đồ ứng suất
      const tron = { vua: [[78, 271, 5], [95, 271, 5], [112, 271, 5]],
        nhieu: [[74, 272, 6], [88, 272, 6], [102, 272, 6], [116, 272, 6], [74, 256, 6], [88, 256, 6], [102, 256, 6], [116, 256, 6]],
        it: [[76, 272, 3], [114, 272, 3]] }[kieu];
      theoId('bt-tron').innerHTML = tron.map(([cx, cy, r]) => `<circle class="bt-cay" cx="${cx}" cy="${cy}" r="${r}"/>`).join('');
      const na = gd === 1 ? 224 : gd === 2 ? k.na2 : k.na3;
      theoId('bt-trung').setAttribute('d', `M50 ${na}H140`);
      theoId('bt-ttr').setAttribute('y', na + 4);
      const ss = gd === 1 ? t / k.nut * 8 : gd === 2 ? 8 + (t - k.nut) / (den - k.nut) * (k.chay ? 92 : 62) : k.chay ? 100 : 70;
      const nen = Math.min(90, 12 + t * 1.6), X = 280;
      theoId('bt-nen').setAttribute('d', gd >= 3 && kieu !== 'nhieu'
        ? `M${X} 164H${X + nen}V${(164 + (na - 164) * 0.8).toFixed(1)}H${X}Z`
        : `M${X} 164H${X + nen}L${X} ${na}Z`);
      theoId('bt-keo').setAttribute('d', gd === 1 ? `M${X} ${na}L${X - t * 5} 284H${X}Z` : '');
      const yt = kieu === 'nhieu' ? 264 : 271;
      theoId('bt-ft').setAttribute('d', gd === 1 ? '' : `M${X} ${yt}H${X - ss * 0.8}M${X - ss * 0.8 + 8} ${yt - 5}L${X - ss * 0.8} ${yt}L${X - ss * 0.8 + 8} ${yt + 5}`);
      kBt.classList.toggle('hong', hong);
      theoId('bt-qv').textContent = t + ' kN/m';
      theoId('bt-gd').textContent = ['', 'I, chưa nứt', 'II, đã nứt', 'III, thép chảy', 'Đã hỏng'][gd];
      const fNut = k.nut * 0.12;
      theoId('bt-f').textContent = t < k.nut ? 'nhỏ' : '×' + (f / fNut).toFixed(1) + ' lúc nứt';
      theoId('bt-s').textContent = Math.round(Math.min(100, ss)) + '%';
      theoId('bt-sn').textContent = n;
      const GHI = {
        vua: ['Chưa nứt: bê tông và thép cùng chịu. Tăng tải tới khoảng ' + k.nut + ' để thấy vết nứt đầu tiên.',
          'Đã nứt: thép gánh lực kéo, bê tông phía trên chịu nén. Dầm thật trong nhà làm việc ở đây.',
          'Thép chảy dẻo: võng tăng nhanh, nứt mở rộng. Dầm đang báo trước rất rõ.',
          'Dầm hỏng: thép chảy dẻo lâu, võng lớn, rồi bê tông vùng nén vỡ. Kiểu hỏng dẻo, có báo trước.'],
        nhieu: ['Chưa nứt. Dầm này nhiều thép nên cứng hơn, nhưng xem nó hỏng thế nào.',
          'Đã nứt, nhưng nứt ít và nhỏ. Thép còn lâu mới chảy, vùng nén bê tông thì rất sâu.',
          '', 'Dầm hỏng đột ngột: bê tông vùng nén vỡ khi thép mới dùng khoảng 70% sức. Gần như không báo trước. Thép thừa là lãng phí, lại nguy hiểm.'],
        it: ['Chưa nứt. Dầm này rất ít thép.',
          'Vừa nứt là thép đã gần hết sức.',
          'Thép chảy ngay sau khi nứt, dầm võng nhanh.',
          'Dầm gãy ngay sau khi nứt: tải phá hoại chỉ hơn tải gây nứt một chút. Vì vậy có hàm lượng thép tối thiểu.']
      };
      theoId('bt-ghi').textContent = GHI[kieu][gd - 1];
      q.setAttribute('aria-valuetext', `${t} kN/m, giai đoạn ${theoId('bt-gd').textContent}`);
    };
    chonMot(theoId('bt-kieu'), (b) => { kieu = b.dataset.k; ve(); });
    q.addEventListener('input', ve);
    ve();
  }

  // 27b. Biểu đồ moment, lực cắt cho ba loại dầm
  const kBd = theoId('kp-bd');
  if (kBd) {
    let loai = 'don';
    const sq = theoId('bd-q'), sl = theoId('bd-l');
    const noiLuc = (x, q, L) => {                  // trả [M, V] tại x (m)
      if (loai === 'don') return [q * x * (L - x) / 2, q * (L / 2 - x)];
      if (loai === 'cx') return [-q * (L - x) ** 2 / 2, q * (L - x)];
      const xx = x <= L ? x : 2 * L - x, s = x <= L ? 1 : -1;
      return [3 * q * L * xx / 8 - q * xx * xx / 2, s * (3 * q * L / 8 - q * xx)];
    };
    const ve = () => {
      const q = +sq.value, L = +sl.value, T = loai === 'lt' ? 2 * L : L, px = (x) => 30 + x / T * 360;
      const diem = [];
      for (let i = 0; i <= 240; i++) {
        const x = T * i / 240;
        if (loai === 'lt' && i === 120) { diem.push([x - 1e-9, ...noiLuc(x - 1e-9, q, L)]); diem.push([x + 1e-9, ...noiLuc(x + 1e-9, q, L)]); }
        else diem.push([x, ...noiLuc(x, q, L)]);
      }
      const mMax = Math.max(...diem.map(d => Math.abs(d[1]))), vMax = Math.max(...diem.map(d => Math.abs(d[2])));
      const tm = 58 / mMax, tv = 36 / vMax;
      theoId('bd-m').setAttribute('d', 'M30 160' + diem.map(([x, m]) => `L${px(x).toFixed(1)} ${(160 + m * tm).toFixed(1)}`).join('') + 'L390 160Z');
      theoId('bd-v').setAttribute('d', 'M30 280' + diem.map(([x, , v]) => `L${px(x).toFixed(1)} ${(280 - v * tv).toFixed(1)}`).join('') + 'L390 280Z');
      // thớ chịu kéo: dưới khi M dương, trên khi M âm
      let keo = '';
      for (let i = 1; i < diem.length; i++) {
        const [x0, m0] = diem[i - 1], [x1] = diem[i];
        if (Math.abs(m0) < mMax * 0.02) continue;
        const yk = m0 > 0 ? 71 : 53;
        keo += `M${px(x0).toFixed(1)} ${yk}L${px(x1).toFixed(1)} ${yk}`;
      }
      theoId('bd-keo').setAttribute('d', keo);
      // cốt đai: khoảng cách nhỏ ở nơi lực cắt lớn
      let dai = '', x = 0.02 * T;
      while (x < T) {
        dai += `M${px(x).toFixed(1)} 56V68`;
        const v = Math.abs(noiLuc(x, q, L)[1]);
        x += T * (0.022 + 0.05 * (1 - v / vMax));
      }
      theoId('bd-dai').innerHTML = `<path class="bd-dai" d="${dai}"/>`;
      // tải phân bố
      let mt = '<path class="bd-ql" d="M30 18H390"/>';
      for (let i = 0; i <= 18; i++) { const xx = 30 + i * 20; mt += `<path class="bd-qm" d="M${xx} 18V52M${xx - 4} 46L${xx} 52L${xx + 4} 46"/>`; }
      theoId('bd-q-mt').innerHTML = mt + `<text class="kp-nho" x="390" y="12" text-anchor="end">q = ${q} kN/m</text>`;
      // gối
      const khop = (xx) => `<path class="ld-goi" d="M${xx} 68l-9 15h18z"/>`, lan = (xx) => `<circle class="ld-goi" cx="${xx}" cy="76" r="7"/>`;
      theoId('bd-goi').innerHTML = loai === 'don' ? khop(30) + lan(390)
        : loai === 'cx' ? '<rect class="bd-ngam" x="16" y="38" width="14" height="48"/><path class="bd-gach" d="M16 46l-6 6M16 58l-6 6M16 70l-6 6M16 82l-6 6"/>'
        : khop(30) + khop(210) + lan(390);
      // giá trị
      const nhan = (x, y, t, cls = '') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
      const so = (v) => (Math.round(v * 10) / 10).toString().replace('-', '−');
      let mt2 = '', vt = '', kq, ma;
      if (loai === 'don') {
        const M = q * L * L / 8, V = q * L / 2;
        mt2 = nhan(210, 160 + M * tm + 20, so(M));
        vt = nhan(56, 280 - V * tv - 6, so(V)) + nhan(364, 280 + V * tv + 18, so(-V));
        kq = `Moment lớn nhất ${so(M)} kN·m ở giữa nhịp, thớ dưới chịu kéo. Lực cắt lớn nhất ${so(V)} kN ở hai gối.`;
        ma = `q·L²/8 = ${q}·${L}²/8 → ${so(M)}`;
      } else if (loai === 'cx') {
        const M = q * L * L / 2, V = q * L;
        mt2 = `<text x="36" y="${160 - M * tm - 8}">${so(-M)}</text>`;
        vt = `<text x="36" y="${280 - V * tv - 6}">${so(V)}</text>`;
        kq = `Moment lớn nhất ${so(-M)} kN·m ở ngàm, thớ trên chịu kéo: thép chịu lực đặt ở trên. Lực cắt lớn nhất ${so(V)} kN ở ngàm.`;
        ma = `−q·L²/2 = −${q}·${L}²/2 → ${so(-M)}`;
      } else {
        const Mg = q * L * L / 8, Mn = 9 * q * L * L / 128, Vg = 5 * q * L / 8;
        mt2 = `<text x="222" y="${160 - Mg * tm - 2}">${so(-Mg)}</text>` + nhan(px(3 * L / 8), 160 + Mn * tm + 20, so(Mn)) + nhan(px(2 * L - 3 * L / 8), 160 + Mn * tm + 20, so(Mn));
        vt = nhan(196, 280 + Vg * tv + 18, so(-Vg)) + nhan(224, 280 - Vg * tv - 6, so(Vg));
        kq = `Gối giữa ${so(-Mg)} kN·m: thớ trên kéo, cần thép mũ. Trong nhịp ${so(Mn)} kN·m. Lực cắt lớn nhất ${so(Vg)} kN ở hai bên gối giữa.`;
        ma = `gối −q·L²/8 → ${so(-Mg)}; nhịp 9·q·L²/128 → ${so(Mn)}`;
      }
      theoId('bd-mt').innerHTML = mt2;
      theoId('bd-vt').innerHTML = vt;
      theoId('bd-kq').textContent = kq;
      theoId('bd-ma').textContent = ma;
      theoId('bd-qv').textContent = q + ' kN/m';
      theoId('bd-lv').textContent = L + ' m';
    };
    chonMot(theoId('bd-loai'), (b) => { loai = b.dataset.k; ve(); });
    sq.addEventListener('input', ve); sl.addEventListener('input', ve);
    ve();
  }

  // 27c. Cột thép chịu nén: mất ổn định hay thép chảy
  const kCot = theoId('kp-cot');
  if (kCot) {
    const EI = 21000 * 1600, A = 63.53, I_ = 5.02, NY = A * 23.5;   // kN·cm², cm², cm, kN
    let mu = 1;
    const sl = theoId('co-l'), sn = theoId('co-n');
    const ncr = (L) => Math.PI ** 2 * EI / (mu * L * 100) ** 2;
    const kL = 4.4934;                              // ngàm chân, khớp đầu: tan(kL) = kL
    const dangCong = (xi) => mu === 1 ? Math.sin(Math.PI * xi)
      : mu === 2 ? 1 - Math.cos(Math.PI * xi / 2)
      : mu === 0.5 ? (1 - Math.cos(2 * Math.PI * xi)) / 2
      : (Math.sin(kL * xi) - kL * Math.cos(kL * xi) - kL * xi + kL) / 6.283;
    const gx = (L) => 200 + (L - 2) * 20.5, gy = (N) => 250 - Math.min(3000, N) / 3000 * 220;
    const ve = () => {
      const L = +sl.value, N = +sn.value, Ncr = ncr(L), cap = Math.min(Ncr, NY);
      const r = N / Ncr, hong = N >= cap;
      const bien = hong ? 50 : Math.min(46, 3 / (1 - r));
      let d = '';
      for (let i = 0; i <= 40; i++) { const xi = i / 40; d += (i ? 'L' : 'M') + (90 + bien * dangCong(xi)).toFixed(1) + ' ' + (260 - xi * 220).toFixed(1); }
      const cot = theoId('co-cot');
      cot.setAttribute('d', d);
      kCot.classList.toggle('hong', hong);
      const dinh = 90 + bien * dangCong(1);
      theoId('co-mt').setAttribute('d', `M${dinh.toFixed(1)} 6V34`);
      const khopDau = (x, y, len) => `<path class="ld-goi" d="M${x} ${y}l-9 ${len ? -15 : 15}h18z"/>`;
      const ngam = (y) => `<rect class="bd-ngam" x="66" y="${y}" width="48" height="10"/>`;
      const day = mu === 1 ? khopDau(90, 260, 0) : ngam(260);
      const dau = mu === 2 ? '' : mu === 0.5 ? ngam(30) : khopDau(dinh, 40, 1);
      theoId('co-dau').innerHTML = day + dau;
      theoId('co-tl').textContent = `L = ${L} m, μL = ${(mu * L).toFixed(2).replace(/\.?0+$/, '')} m`;
      // đồ thị: đường Euler, đường thép chảy, lực đang đặt
      let cr = '';
      for (let i = 0; i <= 50; i++) { const LL = 2 + i * 0.2; cr += (i ? 'L' : 'M') + gx(LL).toFixed(1) + ' ' + gy(ncr(LL)).toFixed(1); }
      theoId('co-cr').setAttribute('d', cr);
      theoId('co-ny').setAttribute('d', `M200 ${gy(NY).toFixed(1)}H405`);
      theoId('co-nn').setAttribute('d', `M200 ${gy(N).toFixed(1)}H405`);
      const dm = theoId('co-diem');
      dm.setAttribute('cx', gx(L)); dm.setAttribute('cy', gy(N));
      const tny = theoId('co-tny'); tny.setAttribute('y', gy(NY) - 6);
      const Lnhan = Math.sqrt(Math.PI ** 2 * EI / 2600) / (mu * 100);
      const tcr = theoId('co-tcr');
      if (Lnhan >= 2) { tcr.setAttribute('x', gx(Lnhan) + 8); tcr.setAttribute('y', 62); }
      else { tcr.setAttribute('x', 208); tcr.setAttribute('y', gy(ncr(2)) - 8); }
      theoId('co-lv').textContent = L + ' m';
      theoId('co-nv').textContent = N + ' kN';
      theoId('co-la').textContent = Math.round(mu * L * 100 / I_);
      theoId('co-cr-v').textContent = Math.round(Ncr) + ' kN';
      theoId('co-ny-v').textContent = Math.round(NY) + ' kN';
      theoId('co-ti').textContent = Math.round(N / cap * 100) + '%';
      const sigma = (Math.min(N, Ncr) / A * 10).toFixed(0);   // ứng suất lúc cột bắt đầu cong
      theoId('co-ghi').textContent = hong
        ? (Ncr <= NY ? `Cột mất ổn định: cong đột ngột sang một bên, khi ứng suất mới ${sigma} MPa, còn thấp hơn 235 MPa của thép.`
          : 'Thép bị nén tới chảy: cột ngắn nên hỏng do vật liệu, chưa kịp cong.')
        : (Ncr < NY ? 'Cột mảnh: giới hạn là mất ổn định (đường Euler nằm dưới đường thép chảy).' : 'Cột ngắn: giới hạn là thép chảy.') +
          ' Độ cong trên hình được phóng to để dễ thấy, nó tăng vọt khi N gần lực tới hạn.';
    };
    chonMot(theoId('co-lk'), (b) => { mu = +b.dataset.mu; ve(); });
    sl.addEventListener('input', ve); sn.addEventListener('input', ve);
    ve();
  }

  // 27d. Kéo điểm đặt lực trên mặt cắt cột 400×400
  const kLt = theoId('kp-lt');
  if (kLt) {
    const B = 400, N_A = 1000 * 1000 / (B * B), TL = 0.6;   // N/A = 6.25 MPa; 0.6 điểm ảnh cho 1 mm
    let ex = 0, ey = 0;
    const svg = theoId('lt-hinh'), diem = theoId('lt-diem');
    const sig = (x, y) => N_A * (1 + 12 * ex * x / (B * B) + 12 * ey * y / (B * B));
    const mau = (s) => s >= 0 ? `hsl(165 55% ${(86 - Math.min(1, s / 25) * 54).toFixed(0)}%)` : `hsl(6 78% ${(84 - Math.min(1, -s / 12) * 38).toFixed(0)}%)`;
    const ve = () => {
      let o = '';
      for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
        const x = -B / 2 + (i + 0.5) * B / 12, y = B / 2 - (j + 0.5) * B / 12;
        o += `<rect x="${60 + i * 20}" y="${20 + j * 20}" width="20" height="20" fill="${mau(sig(x, y))}"/>`;
      }
      theoId('lt-luoi').innerHTML = o;
      // đường trung hòa: 1 + a·x + c·y = 0, cắt với khung mặt cắt
      const a = 12 * ex / (B * B), c = 12 * ey / (B * B), h = B / 2, cat = [];
      if (Math.abs(c) > 1e-12) for (const x of [-h, h]) { const y = -(1 + a * x) / c; if (Math.abs(y) <= h) cat.push([x, y]); }
      if (Math.abs(a) > 1e-12) for (const y of [-h, h]) { const x = -(1 + c * y) / a; if (Math.abs(x) <= h) cat.push([x, y]); }
      theoId('lt-tt').setAttribute('d', cat.length >= 2 ? `M${180 + cat[0][0] * TL} ${140 - cat[0][1] * TL}L${180 + cat[1][0] * TL} ${140 - cat[1][1] * TL}` : '');
      diem.setAttribute('cx', 180 + ex * TL); diem.setAttribute('cy', 140 - ey * TL);
      const goc = [[h, h], [h, -h], [-h, h], [-h, -h]].map(([x, y]) => sig(x, y));
      const lon = Math.max(...goc), nho = Math.min(...goc);
      theoId('lt-max').textContent = lon.toFixed(2) + ' MPa';
      theoId('lt-min').textContent = (nho < 0 ? 'kéo ' + (-nho).toFixed(2) : 'nén ' + nho.toFixed(2)) + ' MPa';
      theoId('lt-tex').textContent = `ex = ${ex} mm, ey = ${ey} mm`;
      const trongLoi = Math.abs(ex) / B + Math.abs(ey) / B <= 1 / 6 + 1e-9;
      kLt.classList.toggle('keo-co', nho < 0);
      theoId('lt-ghi').textContent = trongLoi
        ? 'Điểm đặt lực trong lõi: cả mặt cắt chịu nén.'
        : `Ra ngoài lõi: một góc mặt cắt bị kéo ${(-nho).toFixed(2)} MPa. Bê tông chỉ chịu kéo cỡ 1 MPa nên dễ nứt ở mép đó.`;
      diem.setAttribute('aria-valuenow', ex);
      diem.setAttribute('aria-valuetext', `ex ${ex} mm, ey ${ey} mm, ${trongLoi ? 'trong lõi' : 'ngoài lõi, có kéo'}`);
    };
    const dat = (x, y) => {
      ex = Math.max(-200, Math.min(200, Math.round(x / 10) * 10));
      ey = Math.max(-200, Math.min(200, Math.round(y / 10) * 10));
      ve();
    };
    const keo = (e) => { const [x, y] = toaDo(svg, e, 360, 320); dat((x - 180) / TL, (140 - y) / TL); };
    svg.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      e.preventDefault();
      svg.setPointerCapture?.(e.pointerId);
      keo(e);
      svg.addEventListener('pointermove', keo);
    });
    const tha = () => svg.removeEventListener('pointermove', keo);
    svg.addEventListener('pointerup', tha); svg.addEventListener('pointercancel', tha);
    diem.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }[e.key];
      if (d) { e.preventDefault(); dat(ex + d[0], ey + d[1]); }
      if (e.key === 'Home') { e.preventDefault(); dat(0, 0); }
    });
    ve();
  }

  // ---------- 28. Bài 23: xuất mặt cắt dầm ra tệp DXF ----------
  (() => {
    const hop = document.getElementById('kp-dxf');
    if (!hop) return;
    const $ = id => document.getElementById(id);
    const SVGNS = 'http://www.w3.org/2000/svg';
    const o = { b: $('dx-b'), h: $('dx-h'), n: $('dx-n'), d: $('dx-d'), c: $('dx-c') };
    const hinh = $('dx-hinh');
    let tep = '';
    const kep = (v, a, z, md) => { const x = Number(v); return String(v).trim() !== '' && Number.isFinite(x) ? Math.min(z, Math.max(a, x)) : md; };
    const so = x => String(Math.round(x * 100) / 100);
    const tao = () => {
      const b = kep(o.b.value, 150, 600, 220), h = kep(o.h.value, 200, 1200, 400);
      const n = Math.round(kep(o.n.value, 2, 8, 3)), d = kep(o.d.value, 10, 32, 18), c = kep(o.c.value, 15, 50, 25);
      const DAI = 8, TR = 12;
      const lop = c + DAI;                           // từ mép bê tông tới mép thép dọc
      const kc = (b - 2 * lop - d) / (n - 1);         // khoảng cách tâm
      const khe = kc - d;
      const hinhVe = [];                              // {loai, lop, ...} theo tọa độ CAD (mm, y lên)
      const L = (x1, y1, x2, y2, l) => hinhVe.push({ k: 'L', l, x1, y1, x2, y2 });
      const C = (x, y, r, l) => hinhVe.push({ k: 'C', l, x, y, r });
      const T = (x, y, ch, s, l) => hinhVe.push({ k: 'T', l, x, y, ch, s });
      const chuNhat = (x1, y1, x2, y2, l) => { L(x1, y1, x2, y1, l); L(x2, y1, x2, y2, l); L(x2, y2, x1, y2, l); L(x1, y2, x1, y1, l); };
      chuNhat(0, 0, b, h, 'BT');
      chuNhat(c + DAI / 2, c + DAI / 2, b - c - DAI / 2, h - c - DAI / 2, 'DAI');
      for (let i = 0; i < n; i++) C(lop + d / 2 + i * kc, lop + d / 2, d / 2, 'THEP');
      for (const x of [lop + TR / 2, b - lop - TR / 2]) C(x, h - lop - TR / 2, TR / 2, 'THEP');
      const cao = Math.max(20, Math.round(b / 9));
      T(0, h + cao * 0.6, `${so(b)}x${so(h)}`, cao, 'CHU');
      T(0, -cao * 1.6, `${n}D${so(d)} + 2D12, dai D8`, cao, 'CHU');
      // Ghép tệp DXF R12: chỉ cần phần ENTITIES
      const MAU = { BT: 7, DAI: 3, THEP: 1, CHU: 2 };
      const r = ['0', 'SECTION', '2', 'ENTITIES'];
      for (const e of hinhVe) {
        if (e.k === 'L') r.push('0', 'LINE', '8', e.l, '62', MAU[e.l], '10', so(e.x1), '20', so(e.y1), '30', '0', '11', so(e.x2), '21', so(e.y2), '31', '0');
        if (e.k === 'C') r.push('0', 'CIRCLE', '8', e.l, '62', MAU[e.l], '10', so(e.x), '20', so(e.y), '30', '0', '40', so(e.r));
        if (e.k === 'T') r.push('0', 'TEXT', '8', e.l, '62', MAU[e.l], '10', so(e.x), '20', so(e.y), '30', '0', '40', so(e.s), '1', e.ch);
      }
      r.push('0', 'ENDSEC', '0', 'EOF');
      tep = r.join('\r\n') + '\r\n';
      // Xem trước bằng SVG: lật trục y như bài vừa học
      const W = 300, vungX = [-10, b + 10], vungY = [-cao * 2.4, h + cao * 1.4];
      const tl = Math.min(260 / (vungX[1] - vungX[0]), 270 / (vungY[1] - vungY[0]));
      const X = x => (W - (vungX[1] - vungX[0]) * tl) / 2 + (x - vungX[0]) * tl;
      const Y = y => 290 - (y - vungY[0]) * tl;
      hinh.replaceChildren();
      const them = (ten, thuocTinh, chu) => {
        const e = document.createElementNS(SVGNS, ten);
        for (const [k, v] of Object.entries(thuocTinh)) e.setAttribute(k, v);
        if (chu) e.textContent = chu;
        hinh.append(e); return e;
      };
      for (const e of hinhVe) {
        if (e.k === 'L') them('line', { x1: X(e.x1), y1: Y(e.y1), x2: X(e.x2), y2: Y(e.y2), class: 'dx-' + e.l.toLowerCase() });
        if (e.k === 'C') them('circle', { cx: X(e.x), cy: Y(e.y), r: Math.max(2, e.r * tl), class: 'dx-thep' });
        if (e.k === 'T') them('text', { x: X(b / 2), y: Y(e.y), class: 'dx-chu', 'text-anchor': 'middle' }, e.ch.replace(/D/g, 'Ø').replace('x', '×').replace('dai', 'đai'));
      }
      const dem = k => hinhVe.filter(e => e.k === k).length;
      $('dx-sl').textContent = dem('L'); $('dx-st').textContent = dem('C'); $('dx-sc').textContent = dem('T');
      $('dx-khe').textContent = so(khe) + ' mm';
      const kMin = Math.max(25, d);
      const loi = $('dx-loi');
      loi.textContent = khe < kMin
        ? `Khe ${so(khe)} mm nhỏ hơn ${kMin} mm: không đủ chỗ đổ bê tông. Bớt thanh hoặc tăng b.`
        : `Khe ${so(khe)} mm, đủ chỗ (tối thiểu ${kMin} mm). Tệp có ${r.length / 2} cặp mã nhóm.`;
      loi.classList.toggle('dx-sai', khe < kMin);
      const dongDau = tep.split('\r\n').slice(0, 44).join('\n');
      $('dx-ma').textContent = dongDau + '\n... (còn ' + Math.max(0, r.length - 44) + ' dòng)';
    };
    for (const i of Object.values(o)) { i.addEventListener('input', tao); i.addEventListener('change', tao); }
    $('dx-tai').addEventListener('click', () => {
      tao();
      if (!window.URL || !URL.createObjectURL) { $('dx-loi').textContent = 'Trình duyệt này không cho tải tệp. Mở nội dung tệp bên dưới và chép ra Notepad, lưu đuôi .dxf.'; return; }
      const url = URL.createObjectURL(new Blob([tep], { type: 'application/dxf' }));
      const a = document.createElement('a');
      a.href = url; a.download = `mat-cat-dam-${o.b.value}x${o.h.value}.dxf`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (typeof mungVui === 'function') mungVui(document.getElementById('dx-tai'));
    });
    hop.layTep = () => tep;
    tao();
  })();

  // ---------- 29. Chặng 10 (bài 24 đến 27): hiểu và dùng AI ----------
  // 29a. Bốn vòng lồng nhau: bấm ví dụ, tô vòng chứa nó
  (() => {
    const hop = document.getElementById('kp-vong');
    if (!hop) return;
    const vong = [...hop.querySelectorAll('.kv-vong')];
    const giai = document.getElementById('kv-giai');
    const TEN = ['phần mềm thường', 'AI', 'học máy', 'học sâu', 'mô hình ngôn ngữ lớn'];
    for (const nut of hop.querySelectorAll('.kv-chon button')) {
      nut.addEventListener('click', () => {
        const v = nut.dataset.vong;
        for (const b of hop.querySelectorAll('.kv-chon button')) b.setAttribute('aria-pressed', b === nut);
        for (const e of vong) e.classList.toggle('kv-dang', e.dataset.vong === v);
        giai.innerHTML = `<b>${v === '0' ? 'Nằm ở ô dưới' : 'Nằm ở vòng'}: ${TEN[v]}.</b> `;
        giai.append(nut.dataset.giai);
      });
    }
  })();

  // 29b. Bản đồ nghĩa: câu hỏi nối tới 3 thuật ngữ gần nhất
  (() => {
    const hop = document.getElementById('kp-nghia');
    if (!hop) return;
    const SVGNS = 'http://www.w3.org/2000/svg';
    const TU2 = [ // [chữ, x, y, nhóm] trên lưới 0..100; chữ nằm bên phải chấm
      ['cột', 0, 4, 0], ['moment', 24, 4, 0], ['dầm', 0, 20, 0], ['cốt thép', 24, 20, 0],
      ['sàn', 0, 36, 0], ['bê tông', 24, 36, 0], ['móng', 0, 52, 0], ['nền đất', 24, 52, 0],
      ['ống nước', 58, 4, 1], ['van', 58, 20, 1], ['rò rỉ', 76, 20, 1], ['máy bơm', 76, 36, 1], ['bể nước', 62, 52, 1],
      ['quạt', 40, 66, 2], ['thông gió', 62, 66, 2], ['điều hòa', 46, 80, 2], ['dàn nóng', 28, 94, 2], ['gas lạnh', 64, 94, 2]
    ];
    const X = x => 22 + x * 3.16, Y = y => 22 + y * 2.56;
    const gDiem = document.getElementById('kn2-diem'), gNoi = document.getElementById('kn2-noi');
    const kq = document.getElementById('kn2-kq');
    const tao = (cha, ten, tt, chu) => {
      const e = document.createElementNS(SVGNS, ten);
      for (const [k, v] of Object.entries(tt)) e.setAttribute(k, v);
      if (chu) e.textContent = chu;
      cha.append(e); return e;
    };
    const nutDiem = [];
    for (const [chu, x, y, nh] of TU2) {
      const g = tao(gDiem, 'g', { class: 'kn2-tu kn2-n' + nh, tabindex: 0, role: 'button', 'aria-label': 'Thuật ngữ ' + chu });
      tao(g, 'circle', { cx: X(x), cy: Y(y), r: 6 });
      tao(g, 'text', { x: X(x) + 10, y: Y(y) + 5, class: 'kp-chu' }, chu);
      const chon = () => hien(x, y, chu);
      g.addEventListener('click', chon);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); chon(); } });
      nutDiem.push(g);
    }
    const hien = (x, y, cau, laCau) => {
      gNoi.replaceChildren();
      const gan = TU2.filter(t => t[0] !== cau).map(t => ({ t, d: Math.hypot(t[1] - x, t[2] - y) })).sort((a, b) => a.d - b.d).slice(0, 3);
      for (const { t } of gan) tao(gNoi, 'line', { x1: X(x), y1: Y(y), x2: X(t[1]), y2: Y(t[2]), class: 'kn2-noi' });
      if (laCau) {
        tao(gNoi, 'circle', { cx: X(x), cy: Y(y), r: 9, class: 'kn2-cau' });
      }
      for (const g of nutDiem) g.classList.toggle('kn2-gan', gan.some(({ t }) => g.getAttribute('aria-label') === 'Thuật ngữ ' + t[0]));
      kq.innerHTML = '';
      const b = document.createElement('b'); b.textContent = '“' + cau + '”';
      kq.append(b, ' gần nhất với: ' + gan.map(({ t, d }) => `${t[0]} (cách ${Math.round(d)})`).join(', ') + '.');
    };
    for (const nut of hop.querySelectorAll('.kp-chon button')) {
      nut.addEventListener('click', () => {
        for (const b of hop.querySelectorAll('.kp-chon button')) b.setAttribute('aria-pressed', b === nut);
        hien(+nut.dataset.x, +nut.dataset.y, nut.textContent, true);
      });
    }
  })();

  // 29c. Máy tính chi phí theo token
  (() => {
    const hop = document.getElementById('kp-phi');
    if (!hop) return;
    const $ = id => document.getElementById(id);
    const o = ['ph-cau', 'ph-vao', 'ph-ra', 'ph-gv', 'ph-gr', 'ph-goi'].map($);
    const so = (v, md) => { const x = Number(v); return String(v).trim() !== '' && Number.isFinite(x) && x >= 0 ? x : md; };
    const usd = x => x < 0.01 ? x.toFixed(4) + ' USD' : x < 10 ? x.toFixed(2) + ' USD' : Math.round(x).toLocaleString('vi-VN') + ' USD';
    const TI_GIA = 26000;
    const tinh = () => {
      const [cau, vao, ra, gv, gr, goi] = o.map((e, i) => so(e.value, [30, 4000, 800, 3, 15, 20][i]));
      const mot = (vao * gv + ra * gr) / 1e6;
      const thang = mot * cau * 30;
      $('ph-1').textContent = usd(mot);
      $('ph-th').textContent = usd(thang);
      const vnd = Math.round(thang * TI_GIA / 1000) * 1000;
      $('ph-vnd').textContent = vnd.toLocaleString('vi-VN') + ' đ';
      let ss = '';
      if (goi > 0 && thang < goi) ss = `Với cách dùng này, trả theo token rẻ hơn gói ${goi} USD/tháng. Trả theo token cũng không bị giới hạn lượt như gói.`;
      if (goi > 0 && thang >= goi) ss = `Với cách dùng này, trả theo token tốn gấp khoảng ${(thang / goi).toFixed(1)} lần gói ${goi} USD/tháng. Gói tháng có lợi hơn, nếu giới hạn của gói đủ cho bạn.`;
      $('ph-ss').textContent = ss;
    };
    for (const e of o) { e.addEventListener('input', tinh); e.addEventListener('change', tinh); }
    tinh();
  })();

  // 29d. Một AI tác tử làm việc: bấm qua từng bước
  (() => {
    const hop = document.getElementById('kp-tactu');
    if (!hop) return;
    const BUOC = [
      [ic('list-todo'), 'Lập kế hoạch', 'Đọc mục lục, tìm chương Sàn, rồi soạn câu theo các dạng bài chính.'],
      [ic('file-search'), 'Dùng công cụ đọc tệp', 'Đọc chương 3, trang 45 đến 62. Thấy 4 dạng: phân loại ô, tải, moment, chọn thép.'],
      [ic('code-xml'), 'Dùng công cụ chạy code', 'Tính lại 3 ví dụ mẫu bằng code để chắc chắn đáp số trước khi ra đề.'],
      [ic('triangle-alert'), 'Thấy chỗ lạ thì báo', 'Ví dụ 3.2 trong sách ghi h0 = 85 cm, có lẽ là 85 mm. Ghi chú để bạn kiểm, không tự sửa.'],
      [ic('search-check'), 'Tự kiểm tra', 'Soạn 10 câu, đủ 4 dạng, mỗi câu ghi số trang. Đối chiếu đáp số với code: khớp cả 10.'],
      [ic('user-check'), 'Hỏi người duyệt', 'Xong bộ câu hỏi. Hỏi bạn: “Có gửi bộ này vào nhóm ôn thi không?” Tác tử chờ bạn trả lời, không tự gửi.']
    ];
    const ds = document.getElementById('tt2-ds');
    const toi = document.getElementById('tt2-toi');
    let dang = 0;
    ds.innerHTML = BUOC.map(([i, t, m]) => `<li>${i}<span><b>${t}</b><small>${m}</small></span></li>`).join('');
    const ve = () => {
      [...ds.children].forEach((li, i) => { li.hidden = i >= dang; li.classList.toggle('dang', i === dang - 1); });
      toi.disabled = dang >= BUOC.length;
      if (dang >= BUOC.length && typeof mungVui === 'function') mungVui(toi);
    };
    toi.addEventListener('click', () => { dang = Math.min(BUOC.length, dang + 1); ve(); });
    document.getElementById('tt2-lai').addEventListener('click', () => { dang = 1; ve(); });
    dang = 1; ve();
  })();

  // 29e. Giao việc nào cho AI: xếp 7 việc vào 3 mức
  (() => {
    const hop = document.getElementById('kp-giao');
    if (!hop) return;
    const MUC = ['Tự làm', 'AI nháp, mình duyệt', 'Giao hẳn'];
    const VIEC = [
      ['Tính As để nộp trong đồ án', 1, 'Nhờ AI viết hàm hoặc công thức, nhưng bạn chạy, so với ví dụ giải tay và chịu trách nhiệm số nộp.'],
      ['Tóm tắt một chương giáo trình để ôn', 1, 'AI nháp nhanh, bạn đối chiếu với sách theo số trang. Bỏ bước kiểm thì dễ học nhầm.'],
      ['Đổi bảng số liệu từ cm sang mm', 2, 'Việc máy móc, dễ kiểm bằng vài ô. Giao hẳn, rồi nhìn lướt một hai dòng.'],
      ['Tự giải đề ôn thi kết cấu thép', 0, 'Bạn cần học cách giải, nên tự làm trước. AI chấm và chỉ bước sai sau.'],
      ['Gửi email xin thầy góp ý đồ án', 1, 'AI nháp lời lẽ, bạn đọc lại, sửa giọng của mình rồi tự bấm gửi.'],
      ['Tra hệ số trong tiêu chuẩn TCVN', 0, 'AI có thể bịa số điều, hệ số. Tự mở văn bản gốc; AI chỉ giúp gợi ý tìm ở mục nào.'],
      ['Xếp lịch ôn 7 ngày từ danh sách môn', 2, 'Sai thì sửa trong một phút và không ai bị ảnh hưởng. Giao hẳn, chỉnh lại nếu chưa hợp.']
    ];
    const ds = document.getElementById('gv-ds'), diem = document.getElementById('gv-diem');
    const da = {};
    ds.innerHTML = VIEC.map(([t], i) => `<li data-i="${i}"><b>${t}</b><div class="gv-nut" role="group" aria-label="Chọn mức cho: ${t}">${MUC.map((m, j) => `<button type="button" data-j="${j}">${m}</button>`).join('')}</div><p class="gv-giai" hidden></p></li>`).join('');
    const veDiem = () => {
      const n = Object.keys(da).length, dung = Object.values(da).filter(Boolean).length;
      diem.textContent = n < VIEC.length ? `Đã xếp ${n}/${VIEC.length} việc` : `Xong: ${dung}/${VIEC.length} việc khớp với gợi ý. Lệch vài việc không sao, miễn bạn nêu được lý do.`;
      if (n === VIEC.length && dung >= 5 && typeof mungVui === 'function') mungVui(diem);
    };
    for (const li of ds.children) {
      const i = +li.dataset.i, [, goiY, ly] = VIEC[i];
      for (const nut of li.querySelectorAll('button')) {
        nut.addEventListener('click', () => {
          const j = +nut.dataset.j;
          da[i] = j === goiY;
          for (const b of li.querySelectorAll('button')) {
            b.setAttribute('aria-pressed', b === nut);
            b.classList.toggle('gv-goi-y', +b.dataset.j === goiY);
          }
          const p = li.querySelector('.gv-giai');
          p.hidden = false;
          p.className = 'gv-giai ' + (j === goiY ? 'dung' : 'lech');
          p.textContent = (j === goiY ? 'Khớp gợi ý. ' : `Gợi ý: ${MUC[goiY]}. `) + ly;
          veDiem();
        });
      }
    }
    veDiem();
  })();

  // ---------- 30. Danh hiệu, huy hiệu, chuỗi ngày học, thời gian học ----------
  // Mọi số lưu trong trình duyệt (localStorage), không gửi đi đâu.
  (() => {
    const $ = id => document.getElementById(id);
    const ngayCua = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const homNay = () => ngayCua(new Date());
    const lui = (k, n) => { const [y, m, d] = k.split('-').map(Number); return ngayCua(new Date(y, m - 1, d - n)); };
    const NGUONG = 120; // giây: học từ 2 phút trở lên thì ngày đó tính vào chuỗi
    const BUOC_GIAY = 15;
    const mucTieu = () => doc('hlt-muc-tieu', 15);

    // Danh hiệu theo điểm, đi từ công trường lên
    const DANH = [
      [0, 'Người mới vào công trường', ic('hard-hat')],
      [300, 'Thợ phụ code', ic('hammer')],
      [900, 'Thợ chính', ic('wrench')],
      [1800, 'Kỹ sư tập sự', ic('ruler')],
      [3000, 'Kỹ sư code', ic('code-xml')],
      [4500, 'Chỉ huy trưởng', ic('clipboard-check')],
      [6500, 'Tổng công trình sư', ic('crown')]
    ];
    // Huy hiệu: [mã, tên, cách có, icon, số hiện có, số cần]
    const HUY = [
      ['b1', 'Dòng code đầu tiên', 'Học xong bài 1', ic('code-xml'), s => +s.daHoc.includes(1), 1],
      ['c3', 'Ba ngày liền', 'Học 3 ngày liên tiếp', ic('flame'), s => s.dai, 3],
      ['c7', 'Một tuần bền bỉ', 'Học 7 ngày liên tiếp', ic('zap'), s => s.dai, 7],
      ['c30', 'Một tháng không nghỉ', 'Học 30 ngày liên tiếp', ic('calendar-check'), s => s.dai, 30],
      ['g1', 'Giờ học đầu tiên', 'Học tổng cộng 60 phút', ic('clock'), s => s.phut, 60],
      ['g10', 'Mười giờ miệt mài', 'Học tổng cộng 10 giờ', ic('hourglass'), s => s.phut, 600],
      ['m5', 'Giữ lời hứa', 'Đạt mục tiêu ngày 5 lần', ic('target'), s => s.ngayDat, 5],
      ['q50', 'Tay giải đề', 'Trả lời đúng 50 câu hỏi', ic('circle-check-big'), s => s.dung, 50],
      ['k1', 'Qua chặng đầu', 'Đạt bài kiểm tra chặng 1', ic('trophy'), s => +s.datChang.includes(1), 1],
      ['ql', 'Người điều phối', 'Đạt bài kiểm tra Quản lý AI', ic('users'), s => +s.datChang.includes(11), 1],
      ['nua', 'Nửa chặng đường', 'Học xong 14 bài', ic('milestone'), s => s.daHoc.length, 14],
      ['t30', 'Thợ nhớ từ', 'Nhớ 30 thẻ từ', ic('layers-2'), s => s.nhoThe, 30],
      ['ai', 'Hiểu về AI', 'Đạt bài kiểm tra chặng 10', ic('brain-circuit'), s => +s.datChang.includes(10), 1],
      ['dich', 'Về đích', 'Học xong cả ' + BAI.length + ' bài', ic('flag'), s => s.daHoc.length, BAI.length]
    ];

    const coNgay = (tg, k) => (tg[k] || 0) >= NGUONG;
    const chuoiNay = tg => {
      let k = homNay(); if (!coNgay(tg, k)) k = lui(k, 1);
      let n = 0; while (coNgay(tg, k)) { n++; k = lui(k, 1); }
      return n;
    };
    const chuoiDai = tg => {
      let dai = 0, n = 0, truoc = '';
      for (const k of Object.keys(tg).filter(x => coNgay(tg, x)).sort()) {
        n = truoc && lui(k, 1) === truoc ? n + 1 : 1; truoc = k; dai = Math.max(dai, n);
      }
      return dai;
    };
    const soLieu = () => {
      const tg = doc('hlt-thoi-gian', {}), quiz = docQuiz(), kt = docKT(), the = doc('hlt-the', {});
      const daHoc = docDaHoc(), muc = mucTieu();
      const dung = Object.values(quiz).filter(x => x && x.d === 1).length;
      const datChang = Object.entries(kt).filter(([, d]) => d >= 4).map(([c]) => +c);
      const nhoThe = Object.values(the).filter(h => h >= 2).length;
      const giay = Object.values(tg).reduce((a, b) => a + b, 0);
      const phut = Math.floor(giay / 60);
      const s = {
        tg, daHoc, dung, datChang, nhoThe, phut, muc,
        chuoi: chuoiNay(tg), dai: chuoiDai(tg), homNay: Math.floor((tg[homNay()] || 0) / 60),
        ngayDat: Object.values(tg).filter(x => x >= muc * 60).length,
        diem: daHoc.length * 100 + dung * 10 + datChang.length * 200 + nhoThe * 5 + phut
      };
      s.cap = DANH.reduce((c, d, i) => (s.diem >= d[0] ? i : c), 0);
      return s;
    };

    // Thông báo nhỏ ở cuối màn hình, lần lượt từng cái
    const hang = [];
    let dangBao = false;
    const bao = (icon, nhan, ten) => { hang.push([icon, nhan, ten]); if (!dangBao) baoTiep(); };
    const baoTiep = () => {
      const hop = $('bao-moi');
      if (!hop || !hang.length) { dangBao = false; return; }
      dangBao = true;
      const [icon, nhan, ten] = hang.shift();
      hop.innerHTML = `<span class="bm-ic">${icon}</span><span><small></small><b></b></span>`;
      hop.querySelector('small').textContent = nhan;
      hop.querySelector('b').textContent = ten;
      hop.hidden = false;
      requestAnimationFrame(() => hop.classList.add('hien'));
      if (typeof mungVui === 'function') mungVui(hop);
      setTimeout(() => { hop.classList.remove('hien'); setTimeout(() => { hop.hidden = true; baoTiep(); }, 300); }, 4200);
    };

    const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const ve = (s) => {
      const danh = DANH[s.cap], sau = DANH[s.cap + 1];
      const chay = coNgay(s.tg, homNay());
      if ($('chuoi-so')) {
        $('chuoi-so').textContent = s.chuoi;
        $('chuoi-nho').classList.toggle('chay', chay);
        $('chuoi-nho').title = s.chuoi ? `Chuỗi ${s.chuoi} ngày học liên tiếp` + (chay ? '' : '. Học 2 phút hôm nay để giữ chuỗi') : 'Học 2 phút mỗi ngày để bắt đầu chuỗi';
      }
      if ($('tt-chuoi')) {
        $('tt-chuoi').textContent = s.chuoi;
        $('the-thanh-tich').classList.toggle('chay', chay);
        $('tt-phut').textContent = `${s.homNay}/${s.muc}`;
        $('tt-vach').style.width = Math.min(100, s.homNay / s.muc * 100) + '%';
        $('tt-danh-ic').innerHTML = danh[2];
        $('tt-danh').textContent = danh[1];
        $('tt-diem').textContent = s.diem.toLocaleString('vi-VN') + ' điểm';
      }
      if (!$('dh-the')) return;
      const phan = sau ? (s.diem - danh[0]) / (sau[0] - danh[0]) * 100 : 100;
      $('dh-the').innerHTML = `<span class="dh-ic">${danh[2]}</span><div><small>Danh hiệu hiện tại · bậc ${s.cap + 1}/${DANH.length}</small><b></b>
        <div class="td-vach"><span style="width:${Math.min(100, phan)}%"></span></div><small class="dh-sau"></small></div><span class="dh-diem"></span>`;
      $('dh-the').querySelector('b').textContent = danh[1];
      $('dh-the').querySelector('.dh-diem').textContent = s.diem.toLocaleString('vi-VN') + ' điểm';
      $('dh-the').querySelector('.dh-sau').textContent = sau ? `Còn ${(sau[0] - s.diem).toLocaleString('vi-VN')} điểm để lên ${sau[1]}` : 'Bậc cao nhất. Bạn đã đi hết công trường.';
      const o = (icon, so, ten) => `<div class="td-o">${icon}<b>${so}</b><span>${ten}</span></div>`;
      $('tg-tom').innerHTML = o(ic('flame'), s.chuoi, 'ngày liền, hiện tại') + o(ic('medal'), s.dai, 'ngày liền, dài nhất')
        + o(ic('clock'), `${s.homNay}/${s.muc}`, 'phút hôm nay') + o(ic('hourglass'), s.phut >= 60 ? (s.phut / 60).toFixed(1).replace('.', ',') + ' giờ' : s.phut + ' phút', 'tổng thời gian học');
      const ngay = [...Array(7)].map((_, i) => lui(homNay(), 6 - i));
      const phutNgay = ngay.map(k => Math.floor((s.tg[k] || 0) / 60));
      const tran = Math.max(s.muc, ...phutNgay) * 1.25;
      $('tg-tuan').innerHTML = ngay.map((k, i) => {
        const [y, m, d] = k.split('-').map(Number);
        const p = phutNgay[i];
        return `<div class="${p >= s.muc ? 'dat' : ''}${i === 6 ? ' nay' : ''}"><span><small>${p}</small><i style="height:${Math.max(p ? 4 : 0, p / tran * 100)}%"></i></span><b>${i === 6 ? 'Nay' : THU[new Date(y, m - 1, d).getDay()]}</b></div>`;
      }).join('') + `<em style="bottom:calc(${s.muc / tran} * var(--cao-cot))" aria-hidden="true"></em><p class="tg-chu" aria-hidden="true"><s></s>Đường nét đứt: mục tiêu ${s.muc} phút mỗi ngày</p>`;
      $('tg-tuan').setAttribute('aria-label', 'Số phút học 7 ngày gần nhất: ' + phutNgay.join(', ') + `. Mục tiêu ${s.muc} phút mỗi ngày.`);
      for (const b of $('tg-muc').querySelectorAll('button')) b.setAttribute('aria-pressed', String(+b.dataset.p === s.muc));
      const co = doc('hlt-huy-hieu', {});
      $('hh-dem').textContent = `Đã có ${Object.keys(co).length}/${HUY.length} huy hiệu.`;
      $('hh-luoi').innerHTML = HUY.map(([ma, ten, mo, icon, f, can]) => {
        const da = co[ma], hien = Math.min(can, f(s));
        const chu = da ? 'Có ngày ' + da.split('-').reverse().join('/') : can > 1 ? `${hien}/${can}` : 'Chưa có';
        return `<li class="${da ? 'co' : ''}"><span class="hh-ic">${icon}</span><b>${ten}</b><small>${mo}</small><em>${chu}</em></li>`;
      }).join('');
    };

    const capNhat = () => {
      const s = soLieu();
      // huy hiệu mới
      const co = doc('hlt-huy-hieu', null), lanDau = co === null, ds = { ...(co || {}) };
      for (const [ma, ten, , icon, f, can] of HUY) {
        if (!ds[ma] && f(s) >= can) { ds[ma] = homNay(); if (!lanDau) bao(icon, 'Huy hiệu mới', ten); }
      }
      if (lanDau || Object.keys(ds).length !== Object.keys(co || {}).length) ghi('hlt-huy-hieu', ds);
      // danh hiệu mới
      const capCu = doc('hlt-cap', null);
      if (capCu !== null && s.cap > capCu) bao(DANH[s.cap][2], 'Danh hiệu mới', DANH[s.cap][1]);
      if (capCu !== s.cap) ghi('hlt-cap', s.cap);
      ve(s);
    };

    // Đếm thời gian học: chỉ khi trang đang mở và có thao tác trong 90 giây gần nhất
    let lanCuoi = Date.now();
    for (const ev of ['pointerdown', 'keydown', 'scroll', 'input', 'touchstart']) {
      addEventListener(ev, () => { lanCuoi = Date.now(); }, { passive: true, capture: true });
    }
    setInterval(() => {
      if (document.visibilityState !== 'visible' || Date.now() - lanCuoi > 90000) return;
      const tg = doc('hlt-thoi-gian', {}), k = homNay();
      tg[k] = (tg[k] || 0) + BUOC_GIAY;
      ghi('hlt-thoi-gian', tg);
      capNhat();
    }, BUOC_GIAY * 1000);
    // Sau mỗi lần bấm (xong bài, trả lời câu hỏi, nhớ thẻ), tính lại huy hiệu
    let hen = 0;
    document.addEventListener('click', () => { clearTimeout(hen); hen = setTimeout(capNhat, 300); }, true);
    $('tg-muc')?.addEventListener('click', e => {
      const b = e.target.closest('button[data-p]');
      if (b) { ghi('hlt-muc-tieu', +b.dataset.p); capNhat(); }
    });
    capNhat();
  })();

  // ---------- 23. Học không cần mạng: nhờ "service worker" lưu trang vào máy ----------
  // Chỉ bật khi trang chạy trên địa chỉ https thật (ví dụ GitHub Pages).
  if ('serviceWorker' in navigator && location.protocol === 'https:' && /github\.io$/.test(location.hostname)) {
    addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* bỏ qua */ }); });
  }

  // ---------- 24b. Hình tĩnh trên điện thoại: giữ chữ đủ đọc, hình rộng hơn màn thì vuốt ngang ----------
  // Tính sẵn bề rộng để chữ nhỏ nhất trong hình còn khoảng 11 điểm ảnh; CSS chỉ dùng số này trên màn hẹp.
  for (const svg of document.querySelectorAll('.hinh svg:not(.ic), .man-hinh svg:not(.ic)')) {
    if (svg.closest('.kp, .phim') || svg.classList.contains('sd') || !svg.viewBox.baseVal.width) continue;  // hình sd đã vẽ vừa màn
    const co = [...svg.querySelectorAll('text')].map(t => parseFloat(getComputedStyle(t).fontSize)).filter(Boolean);
    if (!co.length) continue;
    const rong = Math.min(640, Math.round(11.2 / Math.min(...co) * svg.viewBox.baseVal.width));
    const cuon = document.createElement('div');
    cuon.className = 'hinh-cuon'; cuon.style.setProperty('--rong', rong + 'px');
    svg.before(cuon); cuon.append(svg);
    if (rong > 330) { const p = document.createElement('p'); p.className = 'hinh-vuot'; p.innerHTML = ic('arrow-right') + 'Vuốt ngang để xem hết hình'; cuon.after(p); }
  }

  // ---------- Khởi động ----------
  veLoTrinh();
  for (const b of BAI) veDauBuoc(b.so);
  ganDieuHuong();
  veTu('');
  hienTrang();
  addEventListener('hashchange', hienTrang);
}

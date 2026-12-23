// Vẽ lại các sơ đồ tĩnh trong index.html. Chạy ở thư mục gốc của kho: node cong-cu/so-do.mjs
// Mỗi hình rộng 360 đơn vị để vừa màn điện thoại, không phải vuốt ngang. Màu lấy từ css/giao-dien.css mục 30.
// Quy tắc vẽ (theo Diagram Design): mỗi hình chỉ tô nổi 1–2 chỗ, đường nối vuông góc bo góc, mỗi mũi tên là một nét riêng.
import fs from 'fs';

// ---------- dụng cụ vẽ ----------
let khoa = '';                                   // tên hình đang vẽ, để id mũi tên không trùng nhau
const E = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const chu = (x, y, s, c = '', neo = '') => `<text x="${x}" y="${y}"${neo ? ` text-anchor="${neo}"` : ''}${c ? ` class="${c}"` : ''}>${E(s)}</text>`;
const G = 'middle', P = 'end';
const hop = (x, y, w, h, c = '', rx = 7) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="hop${c ? ' ' + c : ''}"/>`;
// nút: hộp có 1–3 dòng chữ canh giữa. Dòng viết [chữ, lớp]; dòng đầu mặc định là tên (th), các dòng sau là chữ nhỏ
function nut(x, y, w, h, dong, c = '') {
  const cao = dong.map((d, i) => (i ? 19 : 18)), tong = cao.reduce((a, b) => a + b, 0); let yy = y + (h - tong) / 2 + 14;
  return hop(x, y, w, h, c) + dong.map((d, i) => { const [s, l] = Array.isArray(d) ? d : [d, i ? 'nho' : 'th']; const t = chu(x + w / 2, yy, s, l, G); yy += cao[i + 1] || 0; return t; }).join('');
}
const noi = (d, c = '', dau = 'cuoi') => `<path d="${d}" class="noi${c ? ' ' + c : ''}"${dau !== 'khong' ? ` marker-end="url(#${khoa}-${/nhan/.test(c) ? 'n' : 'm'})"` : ''}${dau === 'hai' ? ` marker-start="url(#${khoa}-${/nhan/.test(c) ? 'n' : 'm'})"` : ''}/>`;
const vung = (x, y, w, h, ten) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="vung"/>${ten ? chu(x + 14, y + 23, ten, 'ten-vung') : ''}`;
const so = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10.5" class="so"/>${chu(x, y + 5, n, 'so-chu', G)}`;
const sang = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="mh-sang"/>`;
const o = (x, y, w, h, c, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} class="${c}"/>`;
const may = (x, y, s, c = '') => chu(x, y, s, 'mh-ma' + (c ? ' ' + c : ''));
const nhieu = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const cham = (x, y, c = '', r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" class="hop${c ? ' ' + c : ''}"/>`;

// ---------- 35 hình, đúng thứ tự xuất hiện trong trang. Trả về [chiều cao, nội dung, chú thích mới nếu đổi, mô tả mới nếu đổi] ----------
const HINH = [
  ['neu-thi', () => [312, hop(105, 8, 150, 40, '', 20) + chu(180, 33, 'Tính AsChon', 'th', G) + noi('M180 48V80')
    + '<path d="M180 82L292 134L180 186L68 134Z" class="hop nen"/>' + chu(180, 132, 'AsChon >= AsCan', 'ma', G) + chu(180, 152, 'đúng hay sai?', 'nho', G)
    + noi('M68 134H48Q40 134 40 142V246') + noi('M292 134H312Q320 134 320 142V246') + chu(50, 218, 'sai (else)', 'nho') + chu(310, 218, 'đúng (if)', 'nho', P)
    + nut(8, 250, 160, 50, ['In “Không đạt”'], 'nhan') + nut(192, 250, 160, 50, ['In “Đạt, dư …%”'], 'dung')]],

  ['nhanh-1', () => [178, noi('M12 122H348', 'day', 'khong') + noi('M84 122C120 122 108 56 146 56H214C252 56 240 122 276 122', 'day nhan', 'khong')
    + cham(38, 122) + cham(84, 122) + cham(152, 56, 'nhan') + cham(208, 56, 'nhan') + cham(276, 122, '', 11) + cham(326, 122)
    + chu(180, 20, 'nhánh them-nut-in', 'th nhan-chu', G) + chu(180, 38, 'Claude sửa ở đây', 'nho', G) + chu(12, 154, 'main', 'th') + chu(12, 172, 'bản chính', 'nho') + chu(348, 154, 'gộp sau khi', 'nho', P) + chu(348, 172, 'duyệt PR', 'nho', P)]],

  ['noi-suy', () => [246, noi('M44 194H350') + noi('M44 194V12') + noi('M100 154L280 74', '', 'khong') + noi('M280 74L334 60', 'dut mo', 'khong')
    + noi('M190 194V122', 'nhan dut', 'khong') + noi('M182 114H48', 'nhan dut')
    + cham(100, 154, 'nen', 7) + cham(280, 74, 'nen', 7) + cham(190, 114, 'nhan', 8)
    + chu(54, 104, 'y = ?', 'ma nhan-chu') + chu(112, 172, 'dòng trên', 'nho') + chu(280, 58, 'dòng dưới', 'nho', G)
    + chu(100, 214, '1.2', 'nho', G) + chu(190, 214, '1.3 cần tìm', 'th nhan-chu', G) + chu(280, 214, '1.4', 'nho', G) + chu(350, 238, 'l2/l1', 'nho', P)]],

  ['lop-san', () => { const L = [['Gạch', '0.010', 8, 16, ''], ['Vữa lót', '0.030', 24, 34, 'nen'], ['Bản BTCT', '0.100', 58, 108, 'be'], ['Vữa trát', '0.015', 166, 20, 'nen']];
    return [222, L.map(([t, d, y, h, c]) => hop(8, y, 100, h, c, 0) + noi(`M108 ${y + h / 2}H124`, '', 'khong') + chu(128, y + h / 2 + 5, `{ten:"${t}", d:${d}, …}`, 'ma nho-ma')).join('')
      + noi('M14 152H102', 'thep', 'khong') + nhieu(4, i => `<circle cx="${22 + i * 24}" cy="145" r="4.5" class="thep-tron"/>`)
      + chu(58, 212, 'Mặt cắt sàn', 'nho', G) + chu(240, 212, 'Mỗi lớp là một đối tượng', 'nho', G)]; }],

  ['mot-hai-phuong', () => [212, chu(88, 20, 'l2/l1 ≤ 2', 'th', G) + hop(30, 34, 116, 96, 'nen', 2) + noi('M42 82H134', 'nhan', 'hai') + noi('M88 44V120', 'nhan', 'hai')
    + chu(88, 148, 'l2', 'nho', G) + chu(16, 87, 'l1', 'nho', G) + chu(88, 178, 'Bản kê bốn cạnh', 'th', G) + chu(88, 198, 'truyền theo hai phương', 'nho', G)
    + chu(266, 20, 'l2/l1 > 2', 'th', G) + hop(182, 48, 168, 68, 'nen', 2) + [212, 266, 320].map(x => noi(`M${x} 54V110`, 'nhan', 'hai')).join('')
    + chu(266, 134, 'l2', 'nho', G) + chu(170, 87, 'l1', 'nho', G) + chu(266, 178, 'Bản dầm', 'th', G) + chu(266, 198, 'truyền theo cạnh ngắn', 'nho', G)]],

  ['moment-ngam', () => { const nganh = (x, d) => nhieu(6, i => `<path d="M${x} ${46 + i * 8}l${d * 9} -8" class="noi manh"/>`);
    return [286, noi('M40 22H320', '', 'khong') + nhieu(7, i => noi(`M${52 + i * 42.67} 22V56`)) + chu(338, 34, 'q', 'th', G)
      + hop(40, 58, 280, 14, 'be', 0) + noi('M40 38V94', 'day', 'khong') + noi('M320 38V94', 'day', 'khong') + nganh(40, -1) + nganh(320, 1)
      + '<path d="M40 186V130Q180 298 320 130V186Z" class="mo-men"/>' + noi('M40 186H320', '', 'khong')
      + chu(30, 120, '−ql²/12', 'ma nhan-chu') + chu(330, 120, '−ql²/12', 'ma nhan-chu', P) + chu(180, 236, '+ql²/24', 'ma nhan-chu', G)
      + chu(180, 260, 'Vẽ về phía thớ căng:', 'nho', G) + chu(180, 279, 'ở gối căng thớ trên, ở nhịp căng thớ dưới', 'nho', G)]; },
    'Ô bản dầm cắt một dải rộng 1 m, nhịp l là cạnh ngắn, tính như một dầm nhỏ hai đầu ngàm.',
    'Dải bản rộng 1 m hai đầu ngàm chịu tải phân bố q. Biểu đồ moment vẽ về phía thớ căng: ở gối nằm phía trên trục, bằng q l bình phương chia 12; ở nhịp nằm phía dưới trục, bằng q l bình phương chia 24'],

  ['cay-the', () => { const D = [['html', 0, 'cả trang'], ['head', 1, 'phần không hiện ra'], ['style', 2, 'CSS: trông thế nào'], ['body', 1, 'phần nhìn thấy'], ['h2', 2, 'tiêu đề'], ['input', 2, 'ô nhập Ø, a'], ['button', 2, 'nút Tính'], ['p id="kq"', 2, 'hiện As'], ['script', 2, 'JavaScript: tính toán']];
    const Y = i => 8 + i * 42, X = b => 8 + b * 34, cha = [-1, 0, 1, 0, 3, 3, 3, 3, 3];
    const w = i => (i === 7 ? 104 : 74);
    return [426, D.map((_, i) => cha[i] < 0 ? '' : `<path d="M${X(D[cha[i]][1]) + 16} ${Y(cha[i]) + 32}V${Y(i) + 10}q0 6 6 6H${X(D[i][1])}" class="noi"/>`).join('')
      + D.map(([t, b, m], i) => hop(X(b), Y(i), w(i), 32, i === 7 ? 'nhan' : b === 1 ? 'nen' : '') + chu(X(b) + w(i) / 2, Y(i) + 21, t, 'ma', G) + chu(194, Y(i) + 21, m, 'nho')).join('')
      + chu(180, 410, 'JavaScript tìm thẻ theo id: getElementById("kq")', 'nho', G)]; }],

  ['f12', () => [330, o(3, 3, 354, 324, 'mh-khung', 10) + '<path d="M4 38V13Q4 4 13 4H347Q356 4 356 13V38Z" class="mh-thanh"/>' + [20, 34, 48].map(x => `<circle cx="${x}" cy="21" r="4.5" class="hop be"/>`).join('')
    + o(64, 10, 236, 22, 'mh-nut-2', 11) + chu(76, 26, 'ten.github.io/thep-san', 'nho') + so(328, 21, 1)
    + chu(16, 64, 'Thép sàn trên 1 m', 'th') + o(16, 76, 72, 28, 'mh-nut-2', 6) + chu(26, 95, '8', 'nho') + o(96, 76, 72, 28, 'mh-nut-2', 6) + chu(106, 95, '150', 'nho') + o(176, 76, 58, 28, 'mh-nut', 6) + chu(205, 95, 'Tính', 'mh-trang', G) + sang(11, 71, 228, 38) + so(258, 90, 2)
    + '<path d="M4 122H356V317Q356 326 347 326H13Q4 326 4 317Z" class="mh-toi"/>' + o(4, 122, 352, 32, 'mh-toi-2') + may(14, 143, 'Elements') + may(90, 143, 'Console', 'k') + '<path d="M88 152H146" class="gach-xanh"/>' + so(163, 138, 3) + may(184, 143, 'Sources') + may(252, 143, 'Network')
    + may(16, 184, '✖ ReferenceError: tinhAs', 'd') + may(32, 203, 'is not defined dòng 21', 'd') + sang(10, 167, 212, 46) + so(241, 190, 4)
    + may(16, 240, '> Math.PI * 8 * 8 / 4') + may(16, 260, '< 50.26548245743669', 's') + so(202, 250, 5) + may(16, 298, '// gõ code thử ngay tại đây', 'c')]],

  ['tinh-dong', () => [330, vung(4, 4, 352, 152, 'TRANG TĨNH') + nut(16, 38, 116, 46, ['Máy chủ']) + nut(228, 38, 116, 46, ['Điện thoại'], 'nhan') + noi('M132 61H225') + chu(180, 53, 'gửi tệp', 'nho', G)
    + chu(18, 110, 'Mọi phép tính chạy trên điện thoại.', 'nho') + chu(18, 132, 'GitHub Pages: miễn phí, rất ít lỗ hổng.', 'nho')
    + vung(4, 170, 352, 156, 'TRANG ĐỘNG') + nut(14, 204, 92, 50, ['Dữ liệu', 'kho số liệu']) + nut(134, 204, 92, 50, ['Máy chủ', 'chạy code'], 'nhan') + nut(254, 204, 92, 50, ['Điện thoại', 'chỉ hiện']) + noi('M108 229H132', '', 'hai') + noi('M228 229H252', '', 'hai')
    + chu(18, 280, 'Có đăng nhập, lưu dữ liệu nhiều người.', 'nho') + chu(18, 302, 'Node, Python, PHP: tốn phí, phải giữ an toàn.', 'nho')]],

  ['bien-dich', () => [252, chu(8, 22, 'Biên dịch: C, C++', 'th') + nut(8, 36, 88, 54, [['san.c', 'ma'], 'mã nguồn']) + nut(128, 36, 104, 54, ['Trình', ['biên dịch', 'th']], 'nhan') + nut(264, 36, 88, 54, [['san.exe', 'ma'], 'mã máy']) + noi('M96 63H125') + noi('M232 63H261')
    + chu(8, 112, 'Dịch một lần ra mã máy, sau đó chạy rất nhanh.', 'nho')
    + chu(8, 158, 'Thông dịch: Python, JavaScript', 'th') + nut(8, 172, 88, 54, [['san.py', 'ma'], 'mã nguồn']) + nut(128, 172, 224, 54, ['Trình thông dịch', 'đọc và chạy luôn từng dòng'], 'nhan') + noi('M96 199H125')
    + chu(8, 248, 'Sửa xong chạy ngay, hợp để thử và tính toán.', 'nho')]],

  ['viec-ngon-ngu', () => { const D = [['Web, công cụ tính', 'mở bằng điện thoại, không cài', 'JavaScript', 1], ['Tính toán, Excel, đồ thị', 'điều khiển phần mềm qua API', 'Python', 1], ['Plugin Revit, AutoCAD', 'chạy bên trong phần mềm', 'C#'], ['Lõi tính phần tử hữu hạn', 'ma trận lớn, cần thật nhanh', 'C++'], ['Tự động lệnh vẽ AutoCAD', 'vẽ lưới thép, đánh số ô', 'AutoLISP']];
    return [308, D.map(([a, b, c, n], i) => { const y = 6 + i * 61; return hop(6, y, 218, 50) + chu(18, y + 21, a, 'th') + chu(18, y + 40, b, 'nho') + noi(`M224 ${y + 25}H251`) + hop(254, y + 6, 100, 38, n ? 'nhan' : 'nen', 19) + chu(304, y + 30, c, 'ma', G); }).join('')]; },
    'Hai ngôn ngữ tô nổi: nên học trước. Ba ngôn ngữ còn lại: học khi có việc cụ thể cần tới.'],

  ['git-bon-cho', () => [328, vung(4, 4, 352, 206, 'TRÊN MÁY BẠN') + nut(16, 40, 120, 60, ['Thư mục', 'đang sửa']) + nut(222, 40, 122, 60, ['Vùng chờ', 'chọn để lưu'], 'dut') + nut(222, 138, 122, 60, ['Kho máy', 'lịch sử'], 'nen') + nut(222, 260, 122, 60, ['GitHub', 'kho chung'], 'nhan')
    + noi('M136 70H219') + chu(178, 60, 'git add', 'ma', G) + noi('M283 100V135') + chu(273, 123, 'git commit', 'ma', P) + noi('M283 198V257', 'nhan') + chu(273, 236, 'git push', 'ma nhan-chu', P) + noi('M222 290H84Q76 290 76 282V104', 'dut') + chu(148, 280, 'git pull', 'ma', G)],
    'Như đổ bê tông: chọn khối đổ (add), đổ và ghi nhật ký (commit), báo về ban chỉ huy (push). Lệnh pull kéo bản mới của bạn bè về.'],

  ['nhanh-2', () => [218, noi('M12 72H348', 'day', 'khong') + noi('M88 72C122 72 108 146 146 146H216C254 146 240 72 292 72', 'day nhan', 'khong')
    + cham(36, 72) + cham(88, 72) + cham(178, 72) + cham(292, 72, '', 11) + cham(152, 146, 'nhan') + cham(210, 146, 'nhan')
    + chu(12, 22, 'main', 'ma') + chu(12, 42, 'bản chính, luôn chạy được', 'nho') + chu(178, 100, 'bạn bè', 'nho', G) + chu(178, 118, 'sửa lỗi nhỏ', 'nho', G) + chu(348, 42, 'gộp qua PR', 'nho', P) + chu(181, 182, 'them-bang-thep', 'ma nhan-chu', G) + chu(181, 202, 'nhánh thử tính năng mới', 'nho', G)],
    'Nhánh thử hỏng cũng không sao: main vẫn chạy. Chỉ khi đã kiểm tra mới gộp vào.'],

  ['trang-kho', () => [338, o(3, 3, 354, 332, 'mh-khung', 10) + '<path d="M4 44V13Q4 4 13 4H347Q356 4 356 13V44Z" class="mh-thanh"/>' + chu(16, 30, 'ten-ban / thep-san', 'th') + o(286, 13, 58, 22, 'mh-nut-2', 11) + chu(315, 29, 'Public', 'nho', G)
    + chu(16, 72, 'Code', 'nho') + chu(62, 72, 'Issues', 'nho') + chu(120, 72, 'Pull requests 1', 'nho') + chu(286, 72, 'Settings', 'nho') + '<path d="M14 81H50" class="gach-cam"/>' + sang(113, 56, 112, 25) + so(244, 68, 1)
    + o(16, 98, 104, 32, 'mh-nut-2', 6) + chu(28, 119, 'main ▾', 'ma') + sang(11, 93, 114, 42) + so(144, 114, 2) + so(242, 114, 3) + o(262, 98, 82, 32, 'mh-nut', 6) + chu(303, 119, 'Code ▾', 'mh-trang', G)
    + o(16, 148, 328, 34, 'mh-thanh', 6) + chu(26, 170, 'Sửa As sàn: đổi đơn vị', 'nho') + so(238, 165, 4) + chu(264, 170, '24 commits', 'nho') + sang(256, 152, 86, 26)
    + o(16, 182, 328, 142, 'mh-nut-2') + ['css/', 'js/', 'index.html', 'README.md', '.gitignore'].map((t, i) => chu(30, 206 + i * 26, t, 'ma')).join('') + chu(332, 258, 'Thêm ô nhập h', 'nho', P)]],

  ['trang-pr', () => [322, o(3, 3, 354, 316, 'mh-khung', 10) + chu(16, 32, 'Sửa đơn vị trong tinhAsSan #7', 'th') + o(16, 44, 56, 24, 'mh-nut', 12) + chu(44, 61, 'Open', 'mh-trang', G) + chu(82, 61, 'muốn gộp 1 commit vào main', 'nho')
    + chu(16, 96, 'Conversation', 'nho') + chu(112, 96, 'Commits', 'nho') + chu(184, 96, 'Files changed 1', 'nho') + '<path d="M182 105H284" class="gach-cam"/>' + so(302, 91, 1)
    + o(16, 118, 328, 28, 'mh-thanh') + chu(26, 137, 'js/san.js', 'ma') + '<rect x="16" y="150" width="328" height="28" fill="#ffebe9"/><rect x="16" y="178" width="328" height="28" fill="#dafbe1"/>'
    + '<text x="24" y="169" class="ma nho-ma" style="fill:#82071e">- const am = M / (Rb*b*h0*h0);</text><text x="24" y="197" class="ma nho-ma" style="fill:#116329">+ const am = M*1e6 / (Rb*b*h0*h0);</text>' + sang(11, 146, 338, 64) + so(330, 146, 2)
    + o(16, 224, 328, 36, 'mh-nut-2', 8) + chu(28, 247, '✔ Kiểm chứng: 12 ví dụ đạt', 'nho') + so(232, 242, 3) + o(16, 272, 172, 36, 'mh-nut', 8) + chu(102, 295, 'Merge pull request', 'mh-trang', G) + so(208, 290, 4)]],

  ['trang-pages', () => [330, o(3, 3, 354, 324, 'mh-khung', 10) + '<path d="M4 40V13Q4 4 13 4H347Q356 4 356 13V40Z" class="mh-thanh"/>' + chu(14, 28, 'Code', 'nho') + chu(58, 28, 'Issues', 'nho') + chu(110, 28, 'Pull requests', 'nho') + chu(262, 28, 'Settings', 'ma') + sang(255, 10, 82, 26) + so(238, 23, 1)
    + '<path d="M4 40H100V326H13Q4 326 4 317Z" class="mh-thanh"/>' + chu(14, 70, 'General', 'nho') + chu(14, 98, 'Branches', 'nho') + chu(14, 126, 'Secrets', 'nho') + o(10, 140, 82, 30, 'mh-nut-2', 6) + chu(20, 160, 'Pages', 'ma') + sang(6, 136, 90, 38) + so(51, 190, 2)
    + chu(114, 70, 'GitHub Pages', 'th') + so(232, 65, 5) + '<rect x="114" y="82" width="230" height="34" rx="8" fill="#dafbe1"/><text x="124" y="104" class="nho" style="fill:#116329">✔ ten-ban.github.io/thep-san</text>'
    + chu(114, 146, 'Source', 'nho') + so(176, 141, 3) + o(118, 160, 182, 30, 'mh-nut-2', 6) + chu(128, 180, 'Deploy from a branch ▾', 'nho') + sang(113, 155, 192, 40)
    + chu(114, 220, 'Branch', 'nho') + so(176, 215, 4) + o(118, 234, 74, 30, 'mh-nut-2', 6) + chu(126, 254, 'main ▾', 'ma nho-ma') + o(198, 234, 88, 30, 'mh-nut-2', 6) + chu(205, 254, '/ (root) ▾', 'ma nho-ma') + o(292, 234, 50, 30, 'mh-nut', 6) + chu(317, 254, 'Save', 'mh-trang', G) + sang(113, 229, 234, 40)
    + chu(114, 296, 'Custom domain (không bắt buộc)', 'nho') + o(114, 302, 182, 18, 'mh-nut-2', 5)]],

  ['dns', () => [248, nut(8, 94, 108, 60, ['Điện thoại'], 'nen') + nut(232, 8, 120, 58, ['DNS', 'danh bạ tên miền']) + nut(232, 180, 120, 58, ['Máy chủ', '185.199.…'], 'nhan')
    + noi('M42 94V32Q42 24 50 24H229') + chu(54, 16, '1. thepsan.vn ở đâu?', 'nho') + noi('M232 52H90Q82 52 82 60V91', 'dut') + chu(94, 70, '2. ở 185.199.…', 'nho')
    + noi('M62 154V201Q62 209 70 209H229', 'nhan') + chu(76, 199, '3. kết nối HTTPS', 'nho') + chu(76, 229, 'đường đã mã hóa', 'nho')
    + '<path d="M196 190v-6a6.500 6.500 0 0 1 13 0v6" class="noi nhan"/><rect x="192" y="190" width="21" height="14" rx="3" class="hop nhan"/>'],
    'DNS chỉ trả lời địa chỉ, sau đó điện thoại tự nối thẳng tới máy chủ. Tên miền riêng là tùy chọn, địa chỉ .github.io đã có sẵn HTTPS.'],

  ['bam-mat-khau', () => [262, chu(8, 22, 'Đăng ký', 'th') + nut(8, 34, 106, 56, [['matkhau123', 'ma nho-ma'], '+ chuỗi muối']) + nut(140, 34, 86, 56, ['Hàm băm', 'bcrypt'], 'nen') + nut(252, 34, 100, 56, [['$2b$12$Xk9…', 'ma nho-ma'], 'chỉ lưu cái này'], 'nhan') + noi('M114 62H137') + noi('M226 62H249')
    + chu(8, 172, 'Đăng nhập', 'th') + nut(8, 184, 106, 56, ['Gõ mật khẩu', '+ muối đã lưu']) + nut(140, 184, 86, 56, ['Băm lại', 'bcrypt'], 'nen') + nut(252, 184, 100, 56, ['So sánh', 'trùng: cho vào']) + noi('M114 212H137') + noi('M226 212H249') + noi('M302 90V181', 'nhan') + chu(292, 140, 'bản đã lưu', 'nho', P)],
    'Lộ cơ sở dữ liệu thì kẻ gian chỉ có chuỗi băm, không đọc ngược ra mật khẩu. Mật khẩu quá dễ vẫn bị dò, nên đặt mật khẩu dài.'],

  ['khoa-api', () => [330, vung(4, 4, 352, 136, 'SAI') + o(16, 38, 142, 88, 'mh-toi', 8) + may(28, 66, 'const KEY =', 'k') + may(28, 90, '"sk-abc123…"', 's') + chu(172, 56, 'Khóa nằm trong code', 'th') + chu(172, 80, 'Code chạy trên điện thoại,', 'nho') + chu(172, 99, 'ai bấm F12 cũng chép', 'nho') + chu(172, 118, 'được, dùng tiền của bạn.', 'nho')
    + vung(4, 154, 352, 172, 'ĐÚNG') + nut(14, 190, 110, 56, ['Trình duyệt', 'không có khóa']) + nut(150, 190, 84, 56, ['Máy chủ', ['.env: KEY', 'ma nho-ma']], 'nhan') + nut(260, 190, 86, 56, ['Dịch vụ', 'AI, bản đồ']) + noi('M124 218H147') + noi('M234 218H257')
    + chu(18, 276, 'Khóa chỉ nằm ở máy chủ của bạn.', 'nho') + chu(18, 298, 'Tệp .env ghi trong .gitignore để không lên GitHub.', 'nho')]],

  ['vscode', () => [344, o(3, 3, 354, 338, 'mh-toi', 10) + o(4, 14, 34, 302, 'mh-toi-2') + nhieu(4, i => `<rect x="12" y="${24 + i * 32}" width="18" height="17" rx="3" fill="${i ? '#858585' : '#d4d4d4'}"/>`) + sang(7, 18, 28, 125) + so(21, 160, 1)
    + '<rect x="38" y="4" width="98" height="312" fill="#1b1b1c"/>' + may(46, 26, 'THEP-SAN') + may(48, 54, '▸ css') + may(48, 76, '▾ js') + '<rect x="44" y="84" width="88" height="21" fill="#37373d"/>' + may(62, 99, 'san.js') + may(48, 122, 'index.html') + sang(42, 38, 91, 93) + so(87, 148, 2)
    + may(148, 26, 'san.js') + may(146, 56, '1', 'c') + may(160, 56, 'function', 'k') + may(230, 56, 'asSan(M, h0){') + may(146, 78, '2', 'c') + may(170, 78, 'const', 'k') + may(217, 78, 'am = M / h0;') + may(146, 100, '3', 'c') + may(170, 100, 'return', 'k') + may(225, 100, 'xi * Rb;') + '<path d="M225 105q2 4 4 0t4 0t4 0t4 0" fill="none" stroke="#f14c4c" stroke-width="2"/>' + sang(219, 86, 74, 25) + so(311, 98, 3) + may(146, 122, '4', 'c') + may(160, 122, '}')
    + o(136, 196, 220, 120, 'mh-toi-2') + may(146, 218, 'PROBLEMS') + may(222, 218, 'TERMINAL', 'k') + may(146, 246, '> node js/san.js') + may(146, 267, 'ReferenceError: xi is not', 'd') + may(146, 287, 'defined (san.js:3:10)', 'd') + sang(140, 230, 210, 66) + so(332, 230, 4)
    + '<path d="M4 316H356V331Q356 340 347 340H13Q4 340 4 331Z" fill="#0068ad"/>' + chu(16, 333, 'main', 'mh-trang') + chu(62, 333, '⊗ 1', 'mh-trang') + so(108, 328, 5)]],

  ['doc-loi', () => { const D = [['Loại lỗi', 'TypeError: dùng sai kiểu dữ liệu'], ['Nội dung', 'lấy .As từ một thứ đang rỗng'], ['Vị trí', 'hàm tinhO, tệp san.js, dòng 12, cột 18']];
    return [318, o(4, 4, 352, 122, 'mh-toi', 10) + so(24, 28, 1) + may(44, 33, 'TypeError:', 'd') + so(24, 58, 2) + may(44, 63, 'Cannot read properties of', 'd') + may(44, 83, "undefined (reading 'As')", 'd') + so(24, 108, 3) + may(44, 113, 'at tinhO (san.js:12:18)', 'd')
      + D.map(([a, b], i) => { const y = 142 + i * 59; return hop(4, y, 352, 50, i === 2 ? 'nhan' : '') + so(28, y + 25, i + 1) + chu(50, y + 21, a, 'th') + chu(50, y + 40, b, 'nho'); }).join('')]; },
    'Số trong thông báo khớp với ô giải thích. Đi tới đúng dòng trước, rồi mới nghĩ xem vì sao.'],

  ['chia-doi', () => { const B = ['tải q', 'loại ô', 'moment', 'αm', 'As', 'chọn Ø'], Y = i => 6 + i * 52; return [308, B.map((t, i) => nut(8, Y(i), 112, 34, [t], i < 3 ? 'dung' : i === 3 ? 'nhan' : '')).join('') + nhieu(5, i => noi(`M64 ${Y(i) + 34}V${Y(i + 1) - 3}`))
    + noi(`M72 ${Y(2) + 43}H146`, 'dut', 'khong') + noi(`M72 ${Y(3) + 43}H146`, 'dut nhan', 'khong')
    + chu(154, Y(2) + 34, 'Lần 1: in M = 3.083 ✔', 'th') + chu(154, Y(2) + 54, 'nửa đầu đúng, lỗi ở nửa sau', 'nho') + chu(154, Y(3) + 42, 'Lần 2: in αm, sai ✖', 'th nhan-chu') + chu(154, Y(3) + 62, 'lỗi nằm ở đúng bước này', 'nho')]; }],

  ['ngu-canh', () => [228, vung(4, 4, 352, 126, 'MẶT BÀN CỦA AI (NGỮ CẢNH)') + nut(14, 40, 102, 76, ['Đặc tả', ['.md', 'ma nho-ma']]) + nut(129, 40, 102, 76, ['Tệp code', 'liên quan']) + nut(244, 40, 102, 76, ['Lời nhắc', 'hiện tại'], 'nhan')
    + noi('M65 130V167', 'dut') + nut(14, 170, 102, 50, ['Chat cũ', 'rơi khỏi bàn'], 'dut') + chu(134, 178, 'Bàn có hạn. Trò chuyện quá', 'nho') + chu(134, 197, 'dài thì phần đầu bị bỏ', 'nho') + chu(134, 216, 'hoặc bị tóm tắt lại.', 'nho')],
    'Mỗi việc một cuộc trò chuyện mới, chỉ đưa tệp cần.'],

  ['claude-code', () => [342, o(3, 3, 354, 336, 'mh-toi', 10) + '<path d="M4 34V13Q4 4 13 4H347Q356 4 356 13V34Z" class="mh-toi-2"/>' + may(16, 24, 'Terminal · thep-san')
    + may(16, 62, '> Đọc docs/giao-viec/', 'k') + may(32, 82, 'bang-thong-ke.md, lập kế', 'k') + may(32, 102, 'hoạch, chưa sửa code.', 'k') + sang(9, 44, 300, 68) + so(330, 78, 1)
    + may(16, 138, '● Kế hoạch:') + may(28, 158, '1. Thêm thong-ke.test.js') + may(28, 178, '2. Viết thongKeThep()') + may(28, 198, '3. Chạy kiểm thử, báo kết quả') + sang(9, 121, 300, 86) + so(330, 164, 2)
    + may(16, 234, 'Sửa js/san.js?') + may(28, 254, '+ function thongKeThep(cacO){', 's') + sang(9, 217, 300, 46) + so(330, 240, 3)
    + may(16, 288, '❯ 1. Yes') + may(32, 307, '2. Yes, không hỏi lại') + may(32, 326, '3. No, bảo Claude làm khác') + sang(9, 272, 300, 61) + so(330, 302, 4)]],

  ['bon-dang', () => { const H = [[4, 96, 'Excel', 'bảng tính'], [108, 88, 'Mảng', 'trong code'], [204, 88, 'JSON', 'lưu dự án'], [300, 88, 'CSV', 'trao đổi Excel']];
    const M = (y, a) => a.map((t, i) => chu(116, y + i * 21, t, 'ma nho-ma')).join('');
    return [392, H.map(([y, h, a, b], i) => hop(4, y, 352, h, i === 1 ? 'nen' : '') + chu(16, y + h / 2 - 2, a, 'th') + chu(16, y + h / 2 + 17, b, 'nho')).join('')
      + o(118, 14, 224, 76, 'ke') + noi('M118 39H342', 'manh', 'khong') + noi('M118 64H342', 'manh', 'khong') + noi('M186 14V90', 'manh', 'khong') + noi('M264 14V90', 'manh', 'khong')
      + [['ô', 'l1', 'l2'], ['S1', '2.4', '6.0'], ['S2', '4.2', '5.4']].map((r, i) => r.map((t, j) => chu([152, 225, 303][j], 32 + i * 25, t, i ? 'ma nho-ma' : 'nho', G)).join('')).join('')
      + M(146, ['[{ten:"S1", l1:2.4, l2:6},', '\u00a0{ten:"S2", l1:4.2, l2:5.4}]']) + M(242, ['[{"ten":"S1","l1":2.4,…},', '\u00a0{"ten":"S2","l1":4.2,…}]']) + M(328, ['ten,l1,l2', 'S1,2.4,6.0', 'S2,4.2,5.4'])]; },
    'Mỗi hàng Excel là một đối tượng, mỗi cột là một thuộc tính. JSON giống hệt mảng trong code, chỉ khác tên phải nằm trong ngoặc kép.'],

  ['map-filter', () => { const O = (y, n) => nhieu(n, i => hop(140 - n * 15 + i * 30, y, 24, 24, 'nen', 3)); const F = (y, a, b, c) => nut(52, y, 176, 46, [[a, 'ma'], b], c);
    return [394, O(4, 4) + chu(240, 21, '4 ô sàn', 'nho') + noi('M140 30V49') + F(52, 'map', 'thêm tỉ số l2/l1') + noi('M140 98V117') + O(120, 4) + chu(240, 137, '4 vào, 4 ra', 'nho') + noi('M140 146V165') + F(168, 'filter', 'giữ ô hai phương') + noi('M140 214V233') + O(236, 2) + chu(240, 253, '4 vào, 2 ra', 'nho') + noi('M140 262V281') + F(284, 'reduce', 'cộng diện tích', 'nhan') + noi('M140 330V349') + chu(140, 371, '1 con số', 'th', G) + chu(240, 371, '2 vào, 1 số ra', 'nho')]; },
    'Viết liền một dòng: cacO.map(…).filter(…).reduce(…)'],

  ['day-chuyen-san', () => { const D = [['1. Dữ liệu', 'duAn', 'lớp, tải, ô sàn'], ['2. Kiểm tra', 'kiemTra()', 'số âm, ô trống'], ['3. Tải, loại ô', 'taiQ()', 'phanLoai()'], ['4. Moment', 'chiaTai()', 'mNgam()'], ['5. Thép', 'tinhAsSan()', 'chonThep()'], ['6. Kết quả', 'bảng, thống kê', 'tệp CSV']];
    const m = s => /\(|duAn/.test(s) ? 'ma nho-ma' : 'nho';
    return [350, D.map(([a, b, c], i) => { const y = 4 + i * 58; return hop(4, y, 352, 42, i === 5 ? 'nhan' : i % 2 ? 'nen' : '') + chu(16, y + 27, a, 'th') + chu(138, y + 26, b, m(b)) + chu(254, y + 26, c, m(c)) + (i < 5 ? noi(`M60 ${y + 42}V${y + 55}`) : ''); }).join('')]; },
    'Dây chuyền 6 bước. Sửa một hàm chỉ ảnh hưởng một ô, dễ tìm lỗi. Hàm ở bước 3 và 5 lấy lại từ bài 8.'],

  ['chia-tai', () => [300, chu(106, 18, 'l2 = 5.4 m', 'nho', G) + hop(8, 28, 196, 152, '', 2) + hop(8, 90, 196, 28, 'nen', 0) + hop(92, 28, 28, 152, 'nhan', 0) + chu(18, 109, 'dải q2', 'ma nho-ma') + chu(106, 48, 'q1', 'ma nho-ma', G) + chu(214, 108, 'l1 = 4.2 m', 'nho')
    + chu(214, 44, 'q1 = q · k', 'ma nhan-chu') + chu(214, 156, 'q2 = q · (1 − k)', 'ma nho-ma') + chu(8, 214, 'k = l2⁴ / (l1⁴ + l2⁴) = 0.73', 'ma')
    + hop(8, 230, 251, 26, 'nhan', 3) + hop(259, 230, 93, 26, 'nen', 3) + chu(133, 248, 'q1: 73 %', 'nho', G) + chu(305, 248, 'q2: 27 %', 'nho', G) + chu(180, 284, 'Dải ngắn cứng hơn nên nhận phần lớn tải.', 'nho', G)]],

  ['may-tinh', () => { const B = (y, a, b, c, n) => hop(50, y, 260, 72, n) + chu(180, y + 21, a, 'th', G) + chu(180, y + 41, b, '', G) + chu(180, y + 60, c, 'nho', G);
    return [316, B(4, 'CPU', 'Đội thợ', 'tính, so sánh, rẽ nhánh', 'nhan') + noi('M180 78V120', '', 'hai') + chu(192, 104, 'lấy và trả vật liệu', 'nho') + B(122, 'RAM', 'Bãi vật liệu cạnh nhà', 'nhanh, mất khi tắt máy', 'nen') + noi('M180 196V238', '', 'hai') + chu(192, 222, 'mở tệp, lưu tệp', 'nho') + B(240, 'Ổ đĩa SSD', 'Kho xa', 'chậm hơn, giữ khi tắt máy', '')]; },
    'Mở tệp: kho xa chở lên bãi (RAM), đội thợ (CPU) lấy từ bãi để làm. Bấm Lưu: chở kết quả về kho. Máy “chậm” thường là bãi RAM đầy, phải chạy ra kho xa liên tục.'],

  ['toc-do', () => [232, [['Thanh ghi', 8, '1 giây'], ['RAM', 46, 'khoảng 2 phút'], ['SSD', 92, 'khoảng 1 ngày'], ['HDD', 134, 'khoảng 4 tháng'], ['Qua mạng', 178, '5 năm', 'nhan']].map(([a, w, b, c], i) => { const y = 6 + i * 46; return chu(8, y + 22, a, 'th') + hop(96, y + 3, w, 26, c || 'nen', 3) + chu(104 + w, y + 21, b, 'nho'); }).join('')]],

  ['tien-trinh', () => [326, vung(4, 4, 352, 62) + chu(16, 28, 'Nhân CPU (core)', 'th') + chu(16, 50, 'Một tổ thợ. Máy 8 nhân là 8 tổ làm cùng lúc.', 'nho')
    + vung(4, 78, 352, 122) + chu(16, 102, 'Tiến trình', 'th') + chu(16, 122, 'Một công trình, có kho riêng. Excel hỏng', 'nho') + chu(16, 140, 'không kéo Chrome hỏng theo.', 'nho') + ['Chrome', 'Excel', 'AutoCAD'].map((t, i) => nut(16 + i * 112, 152, 104, 36, [t], i === 1 ? 'nhan' : '')).join('')
    + noi('M180 188V221', 'nhan') + '<rect x="4" y="224" width="352" height="98" rx="10" class="vung"/>' + chu(16, 248, 'Luồng (thread)', 'th') + chu(16, 268, 'Các việc trong Excel, dùng chung kho của nó.', 'nho') + ['tính công thức', 'vẽ biểu đồ', 'tự lưu'].map((t, i) => nut(16 + i * 112, 278, 104, 34, [[t, 'nho']])).join('')]],

  ['task-manager', () => [282, o(3, 3, 354, 276, 'mh-khung', 10) + '<path d="M4 40V13Q4 4 13 4H347Q356 4 356 13V40Z" class="mh-thanh"/>' + chu(16, 28, 'Task Manager', 'th') + chu(16, 66, 'Name', 'nho') + chu(236, 66, 'CPU', 'nho', P) + chu(340, 66, 'Memory', 'nho', P)
    + [['AutoCAD', '78%', '3.1 GB'], ['Google Chrome (24)', '6%', '2.4 GB'], ['Microsoft Excel', '2%', '410 MB'], ['Zalo', '1%', '350 MB']].map(([a, b, c], i) => chu(16, 98 + i * 34, a, 'th') + chu(236, 98 + i * 34, b, 'ma', P) + chu(340, 98 + i * 34, c, 'ma', P)).join('') + sang(9, 77, 342, 31)
    + chu(16, 236, 'Bấm tên cột CPU để xếp, cái ngốn nhất lên đầu.', 'nho') + chu(16, 258, 'Chuột phải, End task để tắt chương trình bị treo.', 'nho')]],

  ['cau-lenh', () => [204, o(4, 4, 352, 46, 'mh-toi', 8) + may(18, 32, '$', 's') + may(38, 32, 'cat', 'k') + may(76, 32, '-n', 'c') + may(106, 32, 'du-lieu/o-san.csv', 's')
    + noi('M180 52V73Q180 81 185 81H189') + noi('M84 52V121Q84 129 92 129H99') + noi('M50 52V169Q50 177 58 177H65')
    + nut(192, 62, 160, 38, [['đối tượng: tệp ở đâu', 'nho']], 'nhan') + nut(102, 110, 172, 38, [['tùy chọn: hiện số dòng', 'nho']]) + nut(68, 158, 154, 38, [['lệnh: đọc tệp', 'nho']], 'nen')]],

  ['cua-so-tin', () => { const T = ['tin 1', 'tin 2', 'tin 3', 'tin 4', 'tin 5', 'tin 6', 'câu hỏi'], X = i => 6 + i * 48 + (i > 1 ? 4 : 0); return [150, chu(230, 20, 'Cửa sổ ngữ cảnh', 'th nhan-chu', G) + `<rect x="${X(2) - 6}" y="32" width="${360 - X(2) + 2}" height="60" rx="8" class="vung nhan"/>`
    + T.map((t, i) => nut(X(i), 40, i === 6 ? 56 : 42, 44, [[t, 'nho']], i < 2 ? 'dut mo' : i === 6 ? 'nhan' : '')).join('') + chu(50, 116, 'AI không', 'nho', G) + chu(50, 135, 'còn thấy', 'nho', G) + chu(230, 116, 'AI đọc lại toàn bộ phần này', 'nho', G) + chu(230, 135, 'mỗi lần trả lời', 'nho', G)]; },
    'Thông số sàn bạn đưa ở tin 1 có thể đã nằm ngoài khung. Cửa sổ của AI ngày nay rất lớn, nhưng một dự án dài vẫn có thể vượt quá.'],

  ['bon-tang', () => [330, [['4. Ứng dụng', 'Claude, ChatGPT, Gemini,', 'Copilot, Cursor, Claude Code', 'nhan'], ['3. Phòng làm mô hình', 'Anthropic, OpenAI, Google,', 'Meta, xAI, Mistral, DeepSeek…', ''], ['2. Trung tâm dữ liệu', 'Amazon, Microsoft, Google cho', 'thuê máy chủ GPU qua đám mây', ''], ['1. Chip', 'Nvidia, AMD, chip riêng của Google;', 'TSMC sản xuất chip', 'nen']]
    .map(([a, b, c, n], i) => { const y = 4 + i * 82; return hop(20, y, 320, 74, n) + chu(36, y + 23, a, 'th') + chu(36, y + 44, b, 'nho') + chu(36, y + 62, c, 'nho'); }).join('')]],
];

// ---------- thay vào index.html ----------
const tep = new URL('../index.html', import.meta.url); let s = fs.readFileSync(tep, 'utf8'), i = 0;
s = s.replace(/(<figure class="hinh">\s*)<svg ([^>]*)>[\s\S]*?<\/svg>([\s\S]*?)(<\/figure>)/g, (het, dau, tt, sau, cuoi) => {
  const h = HINH[i++]; if (!h) throw new Error('Nhiều hình hơn danh sách'); khoa = 'sd-' + h[0];
  const [cao, ve] = h[1](), moTa = h[3] || tt.match(/aria-label="([^"]*)"/)[1], id = tt.match(/id="([^"]*)"/);
  if (h[2]) sau = /<figcaption>/.test(sau) ? sau.replace(/<figcaption>[\s\S]*?<\/figcaption>/, `<figcaption>${E(h[2])}</figcaption>`) : `\n      <figcaption>${E(h[2])}</figcaption>` + sau;
  const m = (k, c) => ve.includes(`#${khoa}-${k})`) ? `<marker id="${khoa}-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" class="${c}"/></marker>` : '';
  const defs = m('m', 'dau-noi') + m('n', 'dau-noi nhan');
  return `${dau}<svg class="sd"${id ? ` id="${id[1]}"` : ''} viewBox="0 0 360 ${cao}" role="img" aria-label="${moTa}">${defs ? `<defs>${defs}</defs>` : ''}${ve}</svg>${sau}${cuoi}`;
});
if (i !== HINH.length) throw new Error(`Trang có ${i} hình, danh sách có ${HINH.length}`);
fs.writeFileSync(tep, s); console.log(`Đã vẽ ${i} hình`);

/* =========================================================
   phim.js — Bộ phát phim tự làm của trang
   Mỗi phim có hai bản:
   - Bản video có lời giảng: phim/<mã>.mp4, ảnh bìa phim/<mã>.jpg, mốc cảnh và lời trong
     js/phim-video.js (tệp này do bộ dựng phim ghi ra, đừng sửa tay).
   - Bản hình vẽ bằng code (SVG) ở dưới đây, rất nhẹ. Khi video không tải được
     (mất mạng, tệp hỏng) thì trang tự chuyển sang bản này.

   Muốn thêm phim mới:
   1. Thêm một mục vào PHIM: { ten, bai, canh: [ { ten, dai, loi, hinh } ] }
      - dai: cảnh dài mấy giây
      - loi: các câu phụ đề [giây bắt đầu, câu]
      - hinh: các hình { v: giây hiện, r: giây tắt, h: mã SVG,
              ve: true nếu là nét vẽ dần, di: [từ giây, tới giây, dx, dy] nếu di chuyển }
      Khung vẽ rộng 640, cao 360.
   2. Đặt <div class="phim" data-phim="ma-phim"></div> vào bài học.
   ========================================================= */
{
  // ---------- 1. Bộ hình có sẵn ----------
  const chu = (x, y, s, lop = '', mau = '') => `<text x="${x}" y="${y}" class="${lop}"${mau ? ` style="fill:var(--p-${mau})"` : ''}>${s}</text>`;
  const hop = (x, y, w, h, nen = 'nen', vien = 'vien') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:var(--p-${nen});stroke:var(--p-${vien});stroke-width:2.5"/>`;
  const hopChu = (x, y, w, h, s, nen, vien, mau) => hop(x, y, w, h, nen, vien) + chu(x + w / 2, y + h / 2 + 7, s, 'd g', mau);
  const nguoi = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="46" style="fill:var(--p-nen)"/><circle cy="4" r="20" fill="#e8b98c"/><path d="M-26 0a26 24 0 0 1 52 0z" fill="#f0b429"/><rect x="-33" y="-3" width="66" height="7" rx="3.5" fill="#d99a12"/><rect x="-5" y="-25" width="10" height="22" rx="4" fill="#d99a12"/><circle cx="-7" cy="11" r="2.6" fill="#3a2b20"/><circle cx="7" cy="11" r="2.6" fill="#3a2b20"/></g>`;
  const may = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="46" style="fill:var(--p-tim-nen)"/><path d="M0-32v12" stroke="#5b3fd6" stroke-width="4"/><circle cy="-33" r="5" fill="#5b3fd6"/><rect x="-28" y="-20" width="56" height="42" rx="12" fill="#5b3fd6"/><circle cx="-11" cy="-1" r="6" fill="#fff"/><circle cx="11" cy="-1" r="6" fill="#fff"/><path d="M-9 13h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  const cham = (x, y, mau = 'nau', r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--p-${mau})"/>`;
  const net = (d, mau = 'nau') => `<path d="${d}" pathLength="1" stroke-dasharray="1" style="fill:none;stroke:var(--p-${mau});stroke-width:6;stroke-linecap:round"/>`;
  const tich = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="20" style="fill:var(--p-la)"/><path d="M-9 0l7 7 12-14" fill="none" style="stroke:var(--p-mat);stroke-width:4"/></g>`;
  const cheo = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="20" style="fill:var(--p-do)"/><path d="M-7-7l14 14M7-7l-14 14" fill="none" style="stroke:var(--p-mat);stroke-width:4"/></g>`;
  const muiTen = (x1, y, x2, mau = 'nau') => `<path d="M${x1} ${y}H${x2 - 10}" style="stroke:var(--p-${mau});stroke-width:4"/><path d="M${x2 - 14} ${y - 8}L${x2} ${y}L${x2 - 14} ${y + 8}z" style="fill:var(--p-${mau})"/>`;
  const dienThoai = (x, y, trong = '') => `<rect x="${x}" y="${y}" width="150" height="260" rx="22" style="fill:var(--p-mat);stroke:var(--p-chu);stroke-width:5"/>${trong}`;
  const TRAM = ['Giao diện', 'Kiểm số', 'Hàm tính', 'Kết quả'];
  const tram = (i, nen, vien) => hopChu(14 + i * 156, 120, 144, 84, TRAM[i], nen, vien);
  const dongPhieu = (i, a, b) => ({ v: .6 + i * 1.5, h: hop(60, 26 + i * 62, 520, 52) + chu(80, 59 + i * 62, a, 'd', 'tim') + chu(222, 59 + i * 62, b) });

  // ---------- 2. Danh sách phim ----------
  const PHIM = {
    'mot-lan-bam': { ten: 'Một lần bấm nút đi qua đâu', bai: 28, canh: [
      { ten: 'Bấm nút', dai: 9, loi: [[0, 'Bạn nhập nhịp và tải của một dải sàn, rồi bấm Tính.'], [4.5, 'Một giây sau có kết quả. Chuyện gì xảy ra phía sau?']], hinh: [
        { v: 0, h: hop(150, 30, 340, 290, 'mat') + chu(320, 74, 'Tính moment sàn', 'd g') },
        { v: .8, h: hop(180, 98, 280, 50) + chu(200, 130, 'Nhịp L') + chu(440, 130, '2,4 m', 'd c') },
        { v: 1.8, h: hop(180, 160, 280, 50) + chu(200, 192, 'Tải q') + chu(440, 192, '6,5 kN/m²', 'd c') },
        { v: 2.8, h: hopChu(180, 236, 280, 56, 'Tính', 'nau-dam', 'nau-dam', 'trang') },
        { v: 4, r: 5.4, h: '<circle cx="320" cy="264" r="38" style="fill:none;stroke:var(--p-tim);stroke-width:6"/>' }] },
      { ten: 'Bốn trạm', dai: 15, loi: [[0, 'Số của bạn đi qua bốn trạm, giống vật tư đi qua công trường.'], [4.5, 'Trạm kiểm số chặn số vô lý, ví dụ nhịp âm.'], [8, 'Hàm tính áp công thức, ra 4,68. Rồi trạm cuối hiện lên màn hình.']], hinh: [
        ...[0, 1, 2, 3].map(i => ({ v: .4 + i * .7, h: tram(i) + (i < 3 ? `<path d="M${160 + i * 156} 162h9" style="stroke:var(--p-nau);stroke-width:5"/>` : '') })),
        { v: 4.5, r: 7.8, h: tram(1, 'la-nen', 'la') + chu(242, 244, 'L = −3: chặn', 'd g', 'do') },
        { v: 8, r: 11.6, h: tram(2, 'tim-nen', 'tim') + chu(398, 244, 'q × L² ÷ 8', 'd g', 'tim') },
        { v: 11.8, h: tram(3, 'la-nen', 'la') + chu(554, 244, '4,68', 'd g', 'la') },
        { v: 3.4, di: [4, 12, 468, 0], h: cham(86, 88, 'tim', 15) }] },
      { ten: 'Chỗ lưu', dai: 9, loi: [[0, 'Tắt máy, mai mở lại vẫn còn số? Phải có thêm chỗ lưu.'], [4.8, 'Chỗ lưu có thể là một tệp trên máy, hoặc kho dữ liệu trên mạng.']], hinh: [
        { v: .3, h: hopChu(60, 130, 170, 90, 'Phần mềm') }, { v: 1.4, ve: true, h: net('M236 175H390') },
        { v: 2, h: '<path d="M400 120v110a80 26 0 0 0 160 0v-110" style="fill:var(--p-nen);stroke:var(--p-nau);stroke-width:4"/><ellipse cx="480" cy="120" rx="80" ry="26" style="fill:var(--p-mat);stroke:var(--p-nau);stroke-width:4"/>' + chu(480, 194, 'Chỗ lưu', 'd g') },
        { v: 5, h: chu(480, 300, 'tệp hoặc kho dữ liệu', 'p g') }] },
      { ten: 'Để làm gì', dai: 9, loi: [[0, 'Bạn không cần viết code cho từng trạm.'], [3.6, 'Bạn cần chỉ đúng trạm nào hỏng. Chỉ đúng chỗ thì AI sửa nhanh và ít phá chỗ khác.']], hinh: [
        ...[0, 1, 2, 3].map(i => ({ v: 0, h: tram(i) })), { v: 3.8, h: tram(2, 'do-nen', 'do') + cheo(398, 120) },
        { v: 5, h: nguoi(150, 286, .8) + chu(210, 294, '“Hàm tính ra số sai, sửa giúp mình”', 'd') }] }] },

    'phieu': { ten: 'Phiếu giao việc năm dòng', bai: 29, canh: [
      { ten: 'Nói suông', dai: 9, loi: [[0, '“Làm giúp mình cái bảng thép.” Nghe thì rõ, nhưng thiếu rất nhiều.'], [4.8, 'Chỗ nào bạn không nói, AI phải đoán. Và nó đoán rất tự tin.']], hinh: [
        { v: .3, h: nguoi(95, 180, 1.3) }, { v: 1, h: hop(170, 60, 300, 62, 'mat') + chu(320, 98, 'Làm giúp mình bảng thép', 'g') },
        { v: 2.4, h: may(545, 180, 1.3) }, { v: 4.8, h: chu(320, 200, 'Thép nào?', 'd g', 'do') }, { v: 5.6, h: chu(320, 246, 'Sửa ở đâu?', 'd g', 'do') }, { v: 6.4, h: chu(320, 292, 'Bao giờ là đúng?', 'd g', 'do') }] },
      { ten: 'Năm dòng', dai: 13, loi: [[0, 'Phiếu giao việc có năm dòng: làm gì, ở đâu, không đụng gì, thế nào là đúng, khi nào phải hỏi.'], [8.4, 'Quan trọng nhất là Nghiệm thu: một con số bạn đã biết chắc là đúng.']], hinh: [
        dongPhieu(0, 'Mục tiêu', 'Bảng thống kê thép sàn'), dongPhieu(1, 'Phạm vi', 'Chỉ sửa tệp thong-ke.js'), dongPhieu(2, 'Không đụng', 'Các hàm tính đang có'),
        dongPhieu(3, 'Nghiệm thu', 'Thép Ø8 ra 82,6 kg'), dongPhieu(4, 'Dừng hỏi', 'Khi muốn đổi công thức'),
        { v: 8.6, h: '<rect x="55" y="207" width="530" height="62" rx="16" style="fill:none;stroke:var(--p-tim);stroke-width:5"/>' }] },
      { ten: 'Nhận đúng', dai: 9, loi: [[0, 'Có phiếu, AI biết đích đến và tự so trước khi nộp.'], [4.6, 'Viết phiếu mất năm phút, đỡ được cả buổi sửa đi sửa lại.']], hinh: [
        { v: .3, h: may(120, 180, 1.4) }, { v: 1.2, ve: true, h: net('M190 180H290', 'tim') },
        { v: 2, h: hop(300, 80, 290, 200, 'la-nen', 'la') + chu(330, 126, 'Thống kê thép', 'd') + chu(330, 180, 'Ø8') + chu(560, 180, '82,6 kg', 'd c') + chu(330, 230, 'Ø10') + chu(560, 230, '55,5 kg', 'd c') },
        { v: 3.4, h: tich(590, 80, 1.3) }] }] },

    'ke-hoach': { ten: 'Đọc kế hoạch trước khi cho sửa', bai: 30, canh: [
      { ten: 'AI trình', dai: 11, loi: [[0, 'AI đọc phiếu rồi trình kế hoạch. Nó chưa được sửa gì cả.'], [5, 'Bạn đọc, gạch việc thừa, rồi mới duyệt.']], hinh: [
        { v: .3, h: may(95, 170, 1.25) + chu(95, 262, 'AI', 'd g') },
        { v: 1, h: hop(190, 40, 410, 280, 'mat') + chu(214, 82, 'Kế hoạch', 'd') },
        { v: 1.8, h: chu(214, 130, '1. Viết hàm thống kê') }, { v: 2.5, h: chu(214, 176, '2. Đổi luôn màu giao diện') }, { v: 3.2, h: chu(214, 222, '3. Chạy bộ kiểm') },
        { v: 6, ve: true, h: net('M208 169H480', 'do') },
        { v: 7.8, h: `<g transform="rotate(-6 500 278)">${hopChu(415, 250, 170, 52, 'ĐÃ DUYỆT', 'la-nen', 'la', 'la')}</g>` }] },
      { ten: 'Ba câu hỏi', dai: 12, loi: [[0, 'Không biết code vẫn duyệt được, nhờ ba câu hỏi.'], [3, 'Có việc nào mình không nhờ? Có đụng tệp lạ? Có bước kiểm lại không?'], [8.5, 'Một câu chưa rõ thì hỏi lại. AI giải thích không mất tiền công.']], hinh: [
        { v: .6, h: nguoi(90, 180, 1.2) }, ...['Có việc nào thừa không?', 'Có đụng tệp lạ không?', 'Có bước kiểm lại không?'].map((s, i) => ({ v: 3 + i * 1.6, h: hop(180, 50 + i * 90, 420, 70, 'tim-nen', 'tim') + chu(206, 93 + i * 90, (i + 1) + '. ' + s, 'd') }))] },
      { ten: 'Vì sao', dai: 9, loi: [[0, 'Sửa một dòng kế hoạch mất một phút.'], [3.5, 'Sửa lại code đã viết sai hướng có khi mất cả buổi.']], hinh: [
        { v: .4, h: chu(60, 100, 'Sửa kế hoạch', 'd') + hop(60, 118, 46, 48, 'la', 'la') + chu(122, 150, 'một phút') },
        { v: 3.6, h: chu(60, 226, 'Sửa code đã viết', 'd') }, { v: 4.2, h: hop(60, 244, 420, 48, 'do', 'do') + chu(498, 276, 'cả buổi') }] }] },

    'nhanh': { ten: 'Nhánh: bản nháp an toàn', bai: 31, canh: [
      { ten: 'Tách nhánh', dai: 11, loi: [[0, 'Bản chính là bản mọi người đang dùng. Không ai sửa thẳng vào đó.'], [4, 'AI làm trên một nhánh, tức là một bản sao để thử. Mỗi chấm là một lần lưu.']], hinh: [
        { v: .2, ve: true, h: net('M50 260H590') }, { v: .9, h: cham(100, 260) + cham(180, 260) + chu(50, 314, 'Bản chính (main)', 'd') },
        { v: 4, ve: true, h: net('M180 260C240 260 230 120 300 120H560', 'tim') }, { v: 5, h: chu(300, 82, 'Nhánh của AI', 'd', 'tim') },
        { v: 5.8, h: cham(340, 120, 'tim') }, { v: 6.8, h: cham(420, 120, 'tim') }, { v: 7.8, h: cham(500, 120, 'tim') }, { v: 4.6, h: may(565, 120, .72) }] },
      { ten: 'Hỏng thì bỏ', dai: 9, loi: [[0, 'Thử xong mà hỏng thì bỏ nhánh.'], [4, 'Bản chính vẫn y như cũ, không ai bị ảnh hưởng.']], hinh: [
        { v: 0, h: net('M50 260H590') + cham(100, 260) + cham(180, 260) + chu(50, 314, 'Bản chính', 'd') },
        { v: 0, r: 3.6, h: net('M180 260C240 260 230 120 300 120H500', 'tim') + cham(340, 120, 'tim') + cham(420, 120, 'tim') },
        { v: 1.4, r: 3.6, h: cheo(505, 120, 1.3) + chu(505, 80, 'Hỏng', 'd g', 'do') }, { v: 4.4, h: tich(560, 260, 1.1) + chu(590, 314, 'vẫn chạy tốt', 'd c', 'la') }] },
      { ten: 'Ổn thì gộp', dai: 10, loi: [[0, 'Thử thấy ổn thì gộp: thay đổi trong nhánh nhập vào bản chính.'], [5, 'Bước gộp do bạn bấm. Đó là chữ ký nghiệm thu của bạn.']], hinh: [
        { v: 0, h: net('M50 260H590') + cham(100, 260) + cham(180, 260) + chu(50, 314, 'Bản chính', 'd') },
        { v: 0, h: net('M180 260C240 260 230 120 300 120H400', 'tim') + cham(320, 120, 'tim') + cham(390, 120, 'tim') },
        { v: 1.2, ve: true, h: net('M390 120C460 120 450 260 510 260', 'tim') }, { v: 2.4, h: tich(510, 260, 1.2) + chu(510, 314, 'Đã gộp', 'd g', 'la') },
        { v: 5.2, h: nguoi(560, 150, .9) }] }] },

    'kiem': { ten: 'Kiểm kết quả mà không đọc code', bai: 32, canh: [
      { ten: 'So số', dai: 13, loi: [[0, 'AI báo “đã xong”. Đừng tin lời, hãy so số.'], [3.8, 'Lệch 9,4 kg: AI lấy nhầm bước thép ô S1 là 200 thay vì 150. Trả lại kèm bằng chứng.'], [9, 'Lần này khớp. Giờ mới coi là xong.']], hinh: [
        { v: .4, h: hop(40, 40, 260, 170, 'mat') + chu(170, 80, 'Bạn tính tay', 'd g') + chu(170, 155, '82,6', 's g') + chu(170, 190, 'kg thép Ø8', 'p g') },
        { v: 1.4, r: 3.6, h: hop(340, 40, 260, 170, 'mat') }, { v: 3.6, r: 9, h: hop(340, 40, 260, 170, 'do-nen', 'do') }, { v: 9, h: hop(340, 40, 260, 170, 'la-nen', 'la') },
        { v: 1.4, h: chu(470, 80, 'AI tính', 'd g') + chu(470, 190, 'kg thép Ø8', 'p g') },
        { v: 1.4, r: 8.4, h: chu(470, 155, '73,2', 's g') }, { v: 9, h: chu(470, 155, '82,6', 's g', 'la') },
        { v: 4, r: 8.6, h: chu(320, 268, 'Không khớp: trả lại', 'd g', 'do') + chu(320, 302, 'ô S1 là Ø8a150, không phải a200', 'g') },
        { v: 9.4, h: chu(320, 280, 'Khớp: nhận việc', 'd g', 'la') }] },
      { ten: 'Ba phép thử', dai: 13, loi: [[0, 'Kiểm bằng ba phép thử: số đã giải tay, số tròn dễ nhẩm, và số vô lý.'], [8.4, 'Nhập nhịp âm mà phần mềm vẫn ra kết quả đẹp, là phần mềm chưa đạt.']], hinh: [
        ...[['Số giải tay', 'L = 2,4 → 4,68'], ['Số tròn', 'L = 4 → 13'], ['Số vô lý', 'L = −3 → phải báo lỗi']].map(([a, b], i) => ({ v: 1 + i * 2.4, h: hop(50, 40 + i * 94, 540, 74, i < 2 ? 'nen' : 'do-nen', i < 2 ? 'vien' : 'do') + chu(76, 84 + i * 94, a, 'd') + chu(566, 84 + i * 94, b, 'c') }))] },
      { ten: 'Bằng chứng', dai: 8, loi: [[0, 'Khi trả lại, đừng nói “sai rồi”. Đưa số vào, số ra, số đúng.'], [4.4, 'Có bằng chứng, AI tìm ra chỗ sai rất nhanh.']], hinh: [
        { v: .3, h: nguoi(90, 180, 1.2) }, { v: 1, h: hop(170, 60, 300, 56, 'nen') + chu(190, 96, 'Nhập: S1 là Ø8a150') }, { v: 2, h: hop(170, 134, 300, 56, 'do-nen', 'do') + chu(190, 170, 'Ra: 73,2 kg') }, { v: 3, h: hop(170, 208, 300, 56, 'la-nen', 'la') + chu(190, 244, 'Đúng: 82,6 kg') }, { v: 4.6, h: may(550, 180, 1.2) }] }] },

    'nhieu-ai': { ten: 'Hai AI làm song song', bai: 33, canh: [
      { ten: 'Một và hai', dai: 11, loi: [[0, 'Một AI làm bốn việc lần lượt thì mất bốn quãng.'], [4.6, 'Hai AI làm song song, còn hai quãng. Giống hai tổ đội trên công trường.']], hinh: [
        { v: .2, h: may(50, 90, .7) }, ...[0, 1, 2, 3].map(i => ({ v: .8 + i * .8, h: hopChu(100 + i * 130, 62, 120, 56, 'Việc ' + (i + 1)) })),
        { v: 4.8, h: may(50, 210, .7) + may(50, 290, .7) }, ...[0, 1, 2, 3].map(i => ({ v: 5.4 + Math.floor(i / 2) * .9, h: hopChu(100 + Math.floor(i / 2) * 130, 182 + (i % 2) * 80, 120, 56, 'Việc ' + (i + 1), 'tim-nen', 'tim') })),
        { v: 7.6, h: chu(380, 254, 'nhanh gấp đôi', 'd', 'la') }] },
      { ten: 'Giẫm chân', dai: 10, loi: [[0, 'Nhưng hai AI cùng sửa một tệp thì giẫm chân nhau.'], [4.6, 'Lúc gộp, máy không biết giữ bản nào. Đó gọi là xung đột.']], hinh: [
        { v: .3, h: may(90, 170, 1.2) + may(550, 170, 1.2) }, { v: 1, h: hopChu(230, 130, 180, 80, 'giao-dien.js') },
        { v: 2, ve: true, h: net('M150 170H222', 'tim') }, { v: 2, ve: true, h: net('M490 170H418', 'tim') }, { v: 4.6, h: hopChu(230, 130, 180, 80, 'giao-dien.js', 'do-nen', 'do') + cheo(320, 122, 1.2) + chu(320, 262, 'Xung đột', 'd g', 'do') }] },
      { ten: 'Thứ tự', dai: 9, loi: [[0, 'Có việc phải chờ việc khác. Chưa đổ cột thì chưa ghép ván khuôn dầm.'], [5, 'Trong phần mềm cũng vậy: có hàm tính rồi mới làm bảng hiện kết quả.']], hinh: [
        { v: .3, h: hopChu(40, 60, 230, 70, 'Đổ cột') }, { v: 1.4, h: muiTen(280, 95, 360) }, { v: 2, h: hopChu(370, 60, 230, 70, 'Ván khuôn dầm') },
        { v: 5, h: hopChu(40, 210, 230, 70, 'Viết hàm tính', 'tim-nen', 'tim') }, { v: 5.8, h: muiTen(280, 245, 360, 'tim') }, { v: 6.4, h: hopChu(370, 210, 230, 70, 'Làm bảng', 'tim-nen', 'tim') }] },
      { ten: 'Việc của bạn', dai: 9, loi: [[0, 'Người điều phối làm ba việc: chia việc, xếp thứ tự, và gộp lại.'], [5, 'AI càng nhiều, ba việc này càng đáng giá.']], hinh: [
        { v: .2, h: nguoi(320, 90, 1.2) }, ...['Chia việc', 'Xếp thứ tự', 'Gộp lại'].map((s, i) => ({ v: 1 + i * 1.1, h: hopChu(30 + i * 200, 200, 180, 76, s, 'la-nen', 'la') }))] }] },

    'ham': { ten: 'Hàm là cái máy có tên', bai: 2, canh: [
      { ten: 'Bỏ vào, lấy ra', dai: 11, loi: [[0, 'Hàm giống một cái máy: bỏ số vào, lấy kết quả ra.'], [3, 'Bỏ đường kính 16 vào máy diện tích. Máy tính pi nhân d bình phương chia 4.'], [7.4, 'Ra 201,06 milimét vuông.']], hinh: [
        { v: .3, h: hop(210, 100, 220, 140, 'tim-nen', 'tim') + chu(320, 150, 'dienTich', 'd g', 'tim') + chu(320, 192, 'π × d² ÷ 4', 'g') },
        { v: 2.4, r: 5.2, di: [3, 5, 140, 0], h: hopChu(40, 140, 110, 60, 'd = 16') }, { v: 7.2, h: muiTen(438, 170, 480, 'la') + hopChu(490, 140, 130, 60, '201,06', 'la-nen', 'la') }] },
      { ten: 'Dùng lại', dai: 10, loi: [[0, 'Viết một lần, dùng mãi. Đổi số bỏ vào là có kết quả mới.'], [6, 'Công thức sai thì chỉ sửa một chỗ, trong máy.']], hinh: [
        ...[['16', '201,06'], ['18', '254,47'], ['20', '314,16']].flatMap(([d, a], i) => [{ v: .5 + i * 1.6, h: hopChu(50, 50 + i * 92, 130, 64, 'Ø' + d) + muiTen(190, 82 + i * 92, 250) }, { v: 1.2 + i * 1.6, h: muiTen(400, 82 + i * 92, 450) + hopChu(460, 50 + i * 92, 140, 64, a, 'la-nen', 'la') }]),
        { v: .2, h: hopChu(260, 50, 130, 248, 'dienTich', 'tim-nen', 'tim') }] }] },

    'vong-lap': { ten: 'Vòng lặp thêm thép tới khi đủ', bai: 3, canh: [
      { ten: 'Thử dần', dai: 15, loi: [[0, 'Dầm cần 750 milimét vuông thép. Mỗi thanh Ø18 được 254,5. Cần mấy thanh?'], [4, 'Một thanh: chưa đủ, thêm nữa. Hai thanh: 508,9, vẫn thiếu.'], [9.6, 'Ba thanh: 763,4. Đủ rồi, vòng lặp dừng.']], hinh: [
        { v: .2, h: '<rect x="60" y="60" width="220" height="230" rx="6" style="fill:var(--p-nen);stroke:var(--p-nau);stroke-width:4"/>' + chu(170, 326, 'Mặt cắt dầm', 'p g') },
        ...[0, 1, 2].map(i => ({ v: 4 + i * 2.8, h: cham(105 + i * 65, 255, 'nau', 19) })),
        ...[['1 thanh', '254,5', 'thiếu'], ['2 thanh', '508,9', 'thiếu'], ['3 thanh', '763,4', 'đủ']].map(([a, b, c], i) => ({ v: 4.4 + i * 2.8, h: hop(320, 70 + i * 74, 290, 60, i < 2 ? 'do-nen' : 'la-nen', i < 2 ? 'do' : 'la') + chu(338, 107 + i * 74, a) + chu(500, 107 + i * 74, b, 'd c') + chu(592, 107 + i * 74, c, 'c', i < 2 ? 'do' : 'la') }))] },
      { ten: 'Luật dừng', dai: 9, loi: [[0, 'Vòng lặp nào cũng cần hai thứ: việc lặp lại, và điều kiện dừng.'], [4.8, 'Quên điều kiện dừng thì máy lặp mãi không thôi.']], hinh: [
        { v: .4, h: hopChu(60, 130, 220, 80, 'Thêm một thanh', 'tim-nen', 'tim') }, { v: 1.4, h: hopChu(360, 130, 220, 80, 'Đủ 750 chưa?') },
        { v: 2, h: muiTen(286, 170, 354) }, { v: 2.8, ve: true, h: net('M470 216C470 290 170 290 170 218', 'do') }, { v: 3.2, h: chu(320, 312, 'chưa đủ, làm lại', 'g', 'do') }, { v: 4.2, h: chu(470, 108, 'đủ thì dừng', 'd g', 'la') }] }] },

    'doan-chu': { ten: 'AI đoán từng chữ', bai: 4, canh: [
      { ten: 'Đoán chữ', dai: 12, loi: [[0, 'Trợ lý AI viết bằng cách đoán chữ tiếp theo, dựa trên rất nhiều văn bản đã đọc.'], [5, 'Sau “Sàn bê tông cốt”, chữ “thép” có khả năng cao nhất, nên nó chọn.']], hinh: [
        { v: .3, h: hop(60, 40, 520, 70, 'mat') + chu(86, 83, 'Sàn bê tông cốt') }, { v: .8, r: 9, h: '<path d="M246 88h70" style="stroke:var(--p-tim);stroke-width:4"/>' }, { v: 9.2, h: chu(246, 83, 'thép', 'd', 'tim') },
        ...[['thép', 330], ['sợi', 60], ['liệu', 26]].map(([s, w], i) => ({ v: 4 + i * .8, h: chu(150, 176 + i * 58, s, 'd c') + hop(170, 150 + i * 58, w, 38, i ? 'nen' : 'tim-nen', i ? 'vien' : 'tim') })), { v: 6.4, h: chu(320, 336, 'độ dài thanh là minh họa', 'p g') }] },
      { ten: 'Đoán cả số', dai: 11, loi: [[0, 'Với con số cũng vậy: nó có thể đoán ra một số nghe rất hợp lý mà sai.'], [5.4, 'Vì thế số nào AI đưa cũng phải kiểm: bắt nó tính bằng code, hoặc so với số giải tay.']], hinh: [
        { v: .3, h: may(100, 170, 1.3) }, { v: 1.2, h: hop(200, 60, 390, 70, 'mat') + chu(224, 103, '3Ø18 có As = 736 mm²') }, { v: 3.4, h: cheo(590, 60, 1.1) },
        { v: 5.6, h: hop(200, 180, 390, 70, 'la-nen', 'la') + chu(224, 223, 'Tính lại: 763,4 mm²', 'd') + tich(590, 180, 1.1) }] }] },

    'chia-doi': { ten: 'Tìm trong một nghìn số chỉ mười lần', bai: 7, canh: [
      { ten: 'Chia đôi', dai: 16, loi: [[0, 'Mười sáu phương án đã xếp từ nhẹ tới nặng. Tìm phương án 11.'], [3.4, 'Mở ô giữa: 8, nhỏ hơn 11. Bỏ hẳn nửa trái.'], [7, 'Mở ô giữa phần còn lại: 12, lớn hơn. Bỏ nửa phải.'], [10.6, 'Vài lần nữa là trúng ô 11. Không cần mở cả mười sáu ô.']], hinh: [
        ...[...Array(16)].map((_, i) => ({ v: .1 + i * .06, h: hop(8 + i * 39.2, 140, 35, 56, 'mat') + chu(25.5 + i * 39.2, 175, i + 1, 'g') })),
        { v: 3.4, r: 6.6, h: '<rect x="279" y="136" width="42" height="64" rx="12" style="fill:none;stroke:var(--p-tim);stroke-width:5"/>' }, { v: 5, h: '<rect x="4" y="132" width="314" height="72" rx="10" style="fill:var(--p-mat);opacity:.86"/>' },
        { v: 7, r: 10, h: '<rect x="436" y="136" width="42" height="64" rx="12" style="fill:none;stroke:var(--p-tim);stroke-width:5"/>' }, { v: 8.6, h: '<rect x="438" y="132" width="200" height="72" rx="10" style="fill:var(--p-mat);opacity:.86"/>' },
        { v: 10.8, h: hopChu(400, 140, 35, 56, '11', 'la-nen', 'la') + chu(417, 246, 'Trúng', 'd g', 'la') }, { v: 5.2, r: 10.4, h: chu(320, 250, 'mỗi lần bỏ một nửa', 'd g', 'tim') }] },
      { ten: 'So sánh', dai: 9, loi: [[0, 'Một nghìn phương án: dò từng cái có thể mất một nghìn lần.'], [4, 'Chia đôi chỉ mất khoảng mười lần. Đó là sức mạnh của thuật toán.']], hinh: [
        { v: .4, h: chu(50, 90, 'Dò từng cái', 'd') + hop(50, 106, 430, 48, 'do', 'do') + chu(496, 138, '1000 lần') }, { v: 4, h: chu(50, 216, 'Chia đôi', 'd') + hop(50, 232, 28, 48, 'la', 'la') + chu(94, 264, 'khoảng 10 lần') }] }] },

    'mo-trang': { ten: 'Từ địa chỉ tới trang web', bai: 9, canh: [
      { ten: 'Hỏi đường', dai: 10, loi: [[0, 'Bạn gõ địa chỉ. Điện thoại chưa biết máy chủ nằm ở đâu.'], [4, 'Nó hỏi danh bạ của mạng, gọi là DNS, rồi nhận về địa chỉ thật bằng số.']], hinh: [
        { v: .2, h: dienThoai(40, 40, chu(115, 100, 'tính-sàn', 'd g')) }, { v: 1.6, h: hopChu(400, 110, 190, 110, 'Danh bạ DNS') },
        { v: 2.6, h: muiTen(200, 140, 390) + chu(295, 124, 'ở đâu?', 'g') }, { v: 5.4, h: '<path d="M390 196H214" style="stroke:var(--p-la);stroke-width:4"/><path d="M216 188L202 196L216 204z" style="fill:var(--p-la)"/>' + chu(295, 232, 'địa chỉ số', 'g', 'la') }] },
      { ten: 'Tải về', dai: 9, loi: [[0, 'Điện thoại gọi máy chủ. Máy chủ gửi về ba loại tệp.'], [4.6, 'HTML là khung, CSS là sơn sửa, JavaScript là điện nước.']], hinh: [
        { v: 0, h: dienThoai(40, 40) }, { v: .2, h: hop(440, 70, 160, 200) + chu(520, 176, 'Máy chủ', 'd g') },
        ...['HTML', 'CSS', 'JS'].map((s, i) => ({ v: 1.2 + i * .7, di: [1.6 + i * .7, 4.4 + i * .7, -265, 0], h: hopChu(330, 80 + i * 66, 100, 50, s, ['tim-nen', 'la-nen', 'do-nen'][i], ['tim', 'la', 'do'][i]) }))] },
      { ten: 'Dựng trang', dai: 10, loi: [[0, 'Có khung trước: chữ và ô nhập, chưa đẹp.'], [3.4, 'CSS thêm màu, khoảng cách.'], [6.4, 'JavaScript làm cho nút bấm chạy được.']], hinh: [
        { v: 0, h: dienThoai(245, 40) }, { v: .6, h: chu(268, 100, 'Nhịp: 2,4') + chu(268, 140, 'Tải: 6,5') + chu(268, 180, 'Tính') },
        { v: 3.4, h: hop(260, 74, 120, 38, 'nen') + hop(260, 118, 120, 38, 'nen') + chu(272, 100, 'L: 2,4') + chu(272, 144, 'q: 6,5') + hopChu(260, 164, 120, 44, 'Tính', 'nau-dam', 'nau-dam', 'trang') },
        { v: 7, h: chu(320, 256, 'M = 4,68', 'd g', 'la') }, { v: .6, h: chu(210, 130, 'HTML', 'd c', 'tim') }, { v: 3.4, h: chu(210, 180, 'CSS', 'd c', 'la') }, { v: 6.6, h: chu(210, 230, 'JavaScript', 'd c', 'do') }] }] },

    'luu-moc': { ten: 'Lưu mốc để quay lại được', bai: 11, canh: [
      { ten: 'Chụp mốc', dai: 10, loi: [[0, 'Mỗi lần commit là một lần chụp lại cả dự án, kèm một câu ghi chú.'], [5, 'Thứ tư có người sửa, sáng ra phần mềm hỏng.']], hinh: [
        { v: .2, ve: true, h: net('M60 150H590') }, ...[['Thứ hai', 'thêm ô nhập'], ['Thứ ba', 'thêm bảng'], ['Thứ tư', 'đổi công thức']].map(([a, b], i) => ({ v: 1 + i * 1.6, h: cham(120 + i * 190, 150, 'nau', 18) + chu(120 + i * 190, 110, a, 'd g') + chu(120 + i * 190, 206, b, 'p g') })), { v: 5.2, h: cheo(500, 150, 1.1) + chu(500, 254, 'hỏng', 'd g', 'do') }] },
      { ten: 'Quay lại', dai: 10, loi: [[0, 'Mở lại mốc thứ ba: phần mềm chạy như chưa có gì xảy ra.'], [4.8, 'So hai mốc với nhau thì thấy ngay dòng nào gây lỗi, và ai đã sửa.']], hinh: [
        { v: 0, h: net('M60 150H590') + [120, 310].map(x => cham(x, 150, 'nau', 18)).join('') + cheo(500, 150, 1.1) + chu(120, 206, 'Thứ hai', 'g') + chu(310, 206, 'Thứ ba', 'g') + chu(500, 206, 'Thứ tư', 'g') },
        { v: 1, ve: true, h: net('M500 122C480 50 330 50 312 120', 'la') }, { v: 2, h: tich(310, 150, 1.2) }, { v: 5, h: hop(110, 240, 420, 50, 'do-nen', 'do') + chu(130, 272, '− chia 8 đã bị đổi thành chia 10') }] }] },

    'bam': { ten: 'Dấu vân tay của mật khẩu', bai: 13, canh: [
      { ten: 'Băm', dai: 11, loi: [[0, 'Trang web tử tế không lưu mật khẩu của bạn. Nó lưu dấu vân tay của mật khẩu.'], [4.6, 'Máy băm biến chữ thành một dãy lạ. Biết dãy này cũng khó lần ra mật khẩu.']], hinh: [
        { v: .3, h: hopChu(30, 60, 150, 64, 'sangan') }, { v: 1.2, h: muiTen(190, 92, 240) + hopChu(250, 50, 140, 84, 'Máy băm', 'tim-nen', 'tim') }, { v: 2.6, h: muiTen(400, 92, 450) + hopChu(460, 60, 160, 64, 'cac0d870…', 'la-nen', 'la') },
        { v: 5, h: hopChu(30, 210, 150, 64, 'sangam') }, { v: 5.8, h: muiTen(190, 242, 240) + hopChu(250, 200, 140, 84, 'Máy băm', 'tim-nen', 'tim') }, { v: 6.8, h: muiTen(400, 242, 450) + hopChu(460, 210, 160, 64, 'f1fe52fb…', 'do-nen', 'do') }, { v: 7.6, h: chu(320, 326, 'đổi một chữ, dãy ra khác hẳn', 'g') }] },
      { ten: 'Đăng nhập', dai: 9, loi: [[0, 'Khi đăng nhập, máy băm lại chữ bạn gõ rồi so hai dấu vân tay.'], [4.6, 'Kho có bị trộm, kẻ trộm cũng chỉ thấy dấu vân tay.']], hinh: [
        { v: .4, h: chu(170, 90, 'Bạn vừa gõ', 'd g') + hopChu(70, 110, 200, 70, 'cac0d870…') }, { v: 1.4, h: chu(470, 90, 'Trong kho', 'd g') + hopChu(370, 110, 200, 70, 'cac0d870…') }, { v: 2.6, h: tich(320, 145, 1.3) + chu(320, 240, 'Giống nhau: cho vào', 'd g', 'la') }] }] },

    'day-chuyen': { ten: 'Dây chuyền map, filter, reduce', bai: 16, canh: [
      { ten: 'map', dai: 9, loi: [[0, 'Ba ô sàn, mỗi ô có diện tích. Cần khối lượng thép từng ô.'], [3.6, 'Máy map đổi từng món: nhân với 2 kg trên mét vuông. Vào ba, ra ba.']], hinh: [
        ...[10, 20, 30].flatMap((n, i) => [{ v: .4 + i * .5, h: hopChu(40, 50 + i * 88, 150, 64, n + ' m²') }, { v: 4.6 + i * .7, h: muiTen(400, 82 + i * 88, 440) + hopChu(450, 50 + i * 88, 150, 64, n * 2 + ' kg', 'la-nen', 'la') }]), { v: 3.6, h: hopChu(250, 50, 140, 240, 'map', 'tim-nen', 'tim') }] },
      { ten: 'filter', dai: 8, loi: [[0, 'Máy filter là cái sàng: chỉ giữ ô nặng hơn 30 kg.'], [4, 'Vào ba, ra hai.']], hinh: [
        ...[20, 40, 60].flatMap((n, i) => [{ v: 0, h: hopChu(40, 50 + i * 88, 150, 64, n + ' kg') }, { v: 2 + i * .8, h: n > 30 ? muiTen(400, 82 + i * 88, 440) + hopChu(450, 50 + i * 88, 150, 64, n + ' kg', 'la-nen', 'la') : cheo(430, 82, 1) }]), { v: .4, h: hopChu(250, 50, 140, 240, 'filter', 'tim-nen', 'tim') }] },
      { ten: 'reduce', dai: 8, loi: [[0, 'Máy reduce gom tất cả thành một: cộng dồn lại.'], [4, 'Tổng 100 kg. Ba máy nối nhau là xong một bảng thống kê.']], hinh: [
        ...[40, 60].map((n, i) => ({ v: 0, h: hopChu(40, 90 + i * 100, 150, 64, n + ' kg') })), { v: .6, h: hopChu(250, 90, 140, 164, 'reduce', 'tim-nen', 'tim') }, { v: 2.4, h: muiTen(400, 172, 440) + hopChu(450, 132, 150, 80, '100 kg', 'la-nen', 'la') }] }] }
  };

  // ---------- 3. Bộ phát ----------
  const ic = (ten) => `<svg class="ic" aria-hidden="true"><use href="#i-${ten}"/></svg>`;
  const muot = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const phut = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const docLuu = () => { try { return localStorage.getItem('hlt-giong') === '1'; } catch (e) { return false; } };
  const noi = window.speechSynthesis;
  const giongViet = () => noi ? noi.getVoices().find(g => /^vi/i.test(g.lang)) : null;
  // Tìm phần tử cuối thỏa điều kiện; không dùng findLast vì trình duyệt cũ chưa có
  const cuoiCung = (ds, dk) => { for (let i = ds.length - 1; i > 0; i--) if (dk(ds[i])) return i; return 0; };
  const tatCa = [];                      // mọi bộ phát, để phim này chạy thì phim kia dừng

  const dungPhim = (cho, P) => {
    let dau = 0;
    const CANH = P.canh.map(c => { const x = { ...c, dau }; dau += c.dai; return x; }), TONG = dau;
    cho.innerHTML = `<svg class="phim-man" viewBox="0 0 640 360" role="img" aria-label="Phim: ${P.ten}">${CANH.map(c => `<g>${c.hinh.map(x => `<g>${x.h}</g>`).join('')}</g>`).join('')}</svg>
      <button type="button" class="phim-lon" aria-hidden="true" tabindex="-1"><span>${ic('play')}</span></button>
      <p class="phim-loi"></p>
      <div class="phim-dk"><button type="button" class="phim-phat" aria-label="Phát phim">${ic('play')}</button>
        <input type="range" min="0" max="${TONG}" step="0.05" value="0" aria-label="Tua phim ${P.ten}"><output></output>
        <button type="button" class="phim-giong" hidden></button><button type="button" class="phim-to" aria-label="Xem toàn màn hình">${ic('maximize')}</button></div>
      <div class="phim-canh">${CANH.map(c => `<button type="button">${c.ten}</button>`).join('')}</div>`;
    const $ = (s) => cho.querySelector(s);
    const man = $('.phim-man'), loi = $('.phim-loi'), tua = $('input'), gio = $('output'), nutPhat = $('.phim-phat'), nutGiong = $('.phim-giong'), nutTo = $('.phim-to');
    const nutCanh = [...$('.phim-canh').children], nhom = [...man.children];
    let t = 0, dang = false, truoc = 0, cauCu = '', icCu = '', dangNoi = false, hanNoi = 0;

    const ve = () => {
      const k = cuoiCung(CANH, c => t >= c.dau), c = CANH[k], s = t - c.dau;
      nhom.forEach((g, i) => { g.style.display = i === k ? '' : 'none'; });
      [...nhom[k].children].forEach((g, i) => {
        const x = c.hinh[i], hien = x.v ? muot((s - x.v) / (x.ve ? 1 : .45)) : 1, tat = x.r ? 1 - muot((s - x.r) / .3) : 1;
        if (x.ve) { g.style.opacity = hien > 0 ? tat : 0; g.firstChild.style.strokeDashoffset = 1 - hien; return; }
        g.style.opacity = Math.min(hien, tat);
        const d = x.di ? muot((s - x.di[0]) / (x.di[1] - x.di[0])) : 0;
        g.setAttribute('transform', `translate(${x.di ? x.di[2] * d : 0} ${(x.di ? x.di[3] * d : 0) + (1 - hien) * 14})`);
      });
      const cau = c.loi[cuoiCung(c.loi, l => s >= l[0])][1];
      if (cau !== cauCu) { loi.textContent = cauCu = cau; if (dang) docCau(cau); }
      nutCanh.forEach((b, i) => { b.setAttribute('aria-current', i === k); });
      tua.value = t; gio.textContent = phut(t) + ' / ' + phut(TONG);
      const icon = dang ? 'pause' : t >= TONG ? 'rotate-ccw' : 'play';
      if (icon !== icCu) { icCu = icon; nutPhat.innerHTML = ic(icon); nutPhat.setAttribute('aria-label', { pause: 'Tạm dừng', play: 'Phát phim', 'rotate-ccw': 'Xem lại' }[icon]); }
    };
    // Giọng đọc của máy. Câu chưa đọc xong thì phim chờ, không nhảy sang câu sau.
    const docCau = (cau) => {
      if (!noi || !docLuu() || !giongViet()) return;
      noi.cancel();
      const u = new SpeechSynthesisUtterance(cau);
      u.voice = giongViet(); u.lang = 'vi-VN';
      dangNoi = u; u.onend = u.onerror = () => { if (dangNoi === u) dangNoi = false; };
      hanNoi = performance.now() + 1500;               // 1,5 giây mà chưa cất tiếng thì thôi chờ
      u.onstart = () => { hanNoi = performance.now() + 2500 + cau.length * 110; };
      noi.speak(u);
    };
    const mocSau = () => { for (const c of CANH) for (const l of c.loi) if (c.dau + l[0] > t + 1e-6) return c.dau + l[0]; return TONG; };
    const khung = (luc) => {
      if (!dang) return;
      if (!cho.isConnected || !cho.offsetParent && !document.fullscreenElement) { dung(); return; }   // rời trang thì dừng
      // Trên điện thoại, mốc giờ của khung hình đầu có thể sớm hơn lúc bấm vài phần nghìn giây.
      // Không chặn số âm thì phim lùi về trước giây 0, báo lỗi và đứng hình.
      const buoc = Math.max(0, Math.min(.25, (luc - truoc) / 1000));
      if (dangNoi && luc > hanNoi) dangNoi = false;    // máy không báo đã đọc xong thì phim vẫn chạy tiếp
      const moi = Math.min(TONG, t + buoc), moc = mocSau();
      truoc = luc;
      t = dangNoi && moi >= moc ? moc - .001 : moi;
      if (t >= TONG) dang = false;
      ve(); requestAnimationFrame(khung);
    };
    const dung = () => { dang = false; if (dangNoi) { noi.cancel(); dangNoi = false; } ve(); };
    const phat = () => {
      for (const d of tatCa) if (d !== dung) d();
      if (t >= TONG) t = 0;
      $('.phim-lon').hidden = true;                  // nút to chỉ hiện trước lần phát đầu
      dang = true; cauCu = ''; truoc = performance.now(); ve(); requestAnimationFrame(khung);
    };
    tatCa.push(dung);
    cho.phatPhim = phat;                 // danh sách phim ở trang Video gọi vào đây
    nutPhat.addEventListener('click', () => (dang ? dung() : phat()));
    $('.phim-lon').addEventListener('click', phat);
    man.addEventListener('click', () => (dang ? dung() : phat()));
    tua.addEventListener('input', () => { $('.phim-lon').hidden = true; t = +tua.value; dung(); });
    nutCanh.forEach((b, i) => b.addEventListener('click', () => { dung(); t = CANH[i].dau; phat(); }));

    const veGiong = () => {
      nutGiong.hidden = !giongViet();
      nutGiong.innerHTML = ic(docLuu() ? 'volume-2' : 'volume-x');
      nutGiong.setAttribute('aria-label', docLuu() ? 'Tắt giọng đọc' : 'Bật giọng đọc');
    };
    nutGiong.addEventListener('click', () => {
      try { localStorage.setItem('hlt-giong', docLuu() ? '0' : '1'); } catch (e) { /* bỏ qua */ }
      if (!docLuu() && noi) { noi.cancel(); dangNoi = false; } else if (dang) docCau(cauCu);
      for (const f of veLaiGiong) f();
    });
    veLaiGiong.push(veGiong); veGiong();

    // Toàn màn hình: trên điện thoại thì xoay ngang cho chữ to
    nutTo.hidden = !document.fullscreenEnabled;
    nutTo.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement) { await document.exitFullscreen(); return; }
        await cho.requestFullscreen();
        await screen.orientation?.lock?.('landscape');
      } catch (e) { /* máy không cho xoay thì thôi */ }
    });

    // Ảnh chờ: cho thấy cuối cảnh đầu thay vì khung trống
    t = CANH[0].dai - .6; ve(); t = 0; tua.value = 0; gio.textContent = phut(TONG); loi.textContent = 'Bấm nút phát để xem. ' + P.ten + '.';
    cauCu = '';
  };
  const veLaiGiong = [];

  // Bản video: trình phát có sẵn của trình duyệt, thêm nút theo cảnh và lời phim
  const dungVideo = (cho, P, ma, V) => {
    const tep = `phim/${ma}`;
    cho.innerHTML = `<video class="phim-video" controls playsinline preload="none" width="1280" height="720" poster="${tep}.jpg" src="${tep}.mp4" aria-label="Phim: ${P.ten}"></video>
      <button type="button" class="phim-lon" aria-label="Phát phim: ${P.ten}, ${phut(V.giay)}"><span>${ic('play')}</span></button>
      <div class="phim-canh">${V.chuong.map(([t, ten]) => `<button type="button" aria-label="Xem từ cảnh ${ten}, phút ${phut(t)}">${ten} <small>${phut(t)}</small></button>`).join('')}</div>
      <details class="phim-chu"><summary>Đọc lời phim</summary>${V.chuong.map(([t, ten], i) => `<p><b>${ten}.</b> ${V.loi.filter(([g]) => g >= t - .05 && !(g >= V.chuong[i + 1]?.[0] - .05)).map(l => l[1]).join(' ')}</p>`).join('')}</details>`;
    const video = cho.querySelector('video'), nutLon = cho.querySelector('.phim-lon'), nutCanh = [...cho.querySelector('.phim-canh').children];
    const dung = () => video.pause();
    const phat = () => { nutLon.hidden = true; const p = video.play(); p?.catch(() => { if (!video.error && video.currentTime === 0) nutLon.hidden = false; }); };   // máy chặn tự phát thì hiện lại nút to
    tatCa.push(dung);
    cho.phatPhim = phat;
    nutLon.addEventListener('click', phat);
    video.addEventListener('play', () => { nutLon.hidden = true; for (const d of tatCa) if (d !== dung) d(); });
    video.addEventListener('timeupdate', () => {
      const k = cuoiCung(V.chuong, c => video.currentTime >= c[0] - .05);
      nutCanh.forEach((b, i) => b.setAttribute('aria-current', i === k));
    });
    nutCanh.forEach((b, i) => b.addEventListener('click', () => { video.currentTime = V.chuong[i][0]; phat(); }));
    // Sang bài khác hoặc bước khác thì dừng, khỏi còn tiếng khi hình đã khuất
    if (window.IntersectionObserver) new IntersectionObserver(() => { if (!cho.offsetParent && !document.fullscreenElement) dung(); }).observe(cho);
    // Không tải được video: dùng bản hình vẽ
    video.addEventListener('error', () => {
      const dangXem = nutLon.hidden;
      if (!P.canh) {                       // phim không có bản hình vẽ
        nutLon.hidden = true;
        if (!cho.querySelector('.phim-hong')) cho.insertAdjacentHTML('beforeend', '<p class="phim-hong">Chưa tải được phim. Kiểm tra mạng rồi tải lại trang; trong lúc chờ, mở “Đọc lời phim” ở trên.</p>');
        return;
      }
      tatCa.splice(tatCa.indexOf(dung), 1);
      dungPhim(cho, P);
      cho.insertAdjacentHTML('beforeend', '<p class="phim-bao">Chưa tải được bản video, đây là bản hình vẽ xem khi mất mạng.</p>');
      if (dangXem) cho.phatPhim();
    }, { once: true });
  };
  noi?.addEventListener?.('voiceschanged', () => { for (const f of veLaiGiong) f(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) for (const d of tatCa) d(); });

  for (const cho of document.querySelectorAll('.phim[data-phim]')) {
    const V = window.PHIM_VIDEO?.[cho.dataset.phim], ma = cho.dataset.phim, P = PHIM[ma] || V?.ten && V;   // phim Vật lý chỉ có bản video, tên nằm trong tệp phim-vat-ly.js
    if (P) V ? dungVideo(cho, P, ma, V) : dungPhim(cho, P);
  }

  // ---------- 4. Danh sách phim ở trang Video ----------
  const ds = document.getElementById('ds-phim');
  if (ds) ds.innerHTML = Object.entries(PHIM).map(([ma, P]) => {
    const cho = document.querySelector(`.phim[data-phim="${ma}"]`), buoc = cho?.closest('.buoc');
    const V = window.PHIM_VIDEO?.[ma], giay = V ? V.giay : P.canh.reduce((s, c) => s + c.dai, 0);
    return `<li><a data-ma="${ma}" href="#bai-${P.bai}${buoc ? '/' + buoc.dataset.so : ''}">${V ? `<span class="phim-bia"><img loading="lazy" src="phim/${ma}.jpg" width="960" height="540" alt=""><span class="phim-ic">${ic('play')}</span></span>` : `<span class="phim-ic">${ic('play')}</span>`}<span><b>${P.ten}</b><small>${window.tenBai ? window.tenBai(P.bai) : 'Bài ' + P.bai} · ${phut(giay)}</small></span></a></li>`;
  }).join('');
  // Bấm một phim trong danh sách: sang đúng bước học rồi phát luôn, khỏi bấm lần nữa
  ds?.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-ma]'); if (!a) return;
    const cho = document.querySelector(`.phim[data-phim="${a.dataset.ma}"]`);
    addEventListener('hashchange', () => setTimeout(() => cho?.phatPhim(), 250), { once: true });
  });
  const dem = document.getElementById('so-phim');
  if (dem) dem.textContent = Object.keys(PHIM).length;
}

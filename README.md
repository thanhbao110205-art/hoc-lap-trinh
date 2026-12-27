# Học lập trình từ nền tảng

Trang tự học bằng tiếng Việt cho người học kỹ thuật xây dựng. **Lộ trình chính là 6 bài Quản lý AI** (Q1 đến Q6): phần mềm gồm những phần nào, viết phiếu giao việc, duyệt kế hoạch, nhánh và gộp, kiểm kết quả, điều phối nhiều AI. Mỗi bài có một phim ngắn tự làm và một bài tập trực quan, không cần viết code.

Phần đọc thêm: 27 bài chia 10 chặng, từ máy tính và dòng lệnh tới hàm, vòng lặp, cách dùng AI và Claude Code, thuật toán, web, Git, bảo mật, gỡ lỗi, dữ liệu JSON, CSV, dự án cuối là một máy tính sàn hoàn chỉnh, và chặng khám phá thêm: bên trong máy tính, chia việc cho nhiều nhân CPU, dòng lệnh, bên trong AI, và chặng kết cấu sống động: dầm, cột làm việc thế nào, vẽ biểu đồ và bản vẽ CAD (DXF, AutoLISP) bằng code, và chặng hiểu và dùng AI: bức tranh AI, mô hình học thế nào, các công ty AI, tác tử AI. Ví dụ là bài toán sàn: tải sàn, ô bản, chọn thép. Mỗi bài có ô chạy code ngay trên trình duyệt, câu hỏi nhanh, bài xếp code, phần chạy code từng bước và các hình bấm thử, kéo thả. Hầu hết các chặng có bài kiểm tra 5 câu; trang Tiến độ lưu điểm và câu cần ôn; có thẻ từ để ôn từ viết tắt và khái niệm. Có chuỗi ngày học, phút học mỗi ngày, danh hiệu và huy hiệu để giữ nhịp học. Giao diện có 4 chế độ: theo máy, latte (mặc định), trắng và tối; 6 dự án thực hành và video gợi ý.

**Hướng Vật lý** ở trang riêng `vat-ly.html`: mỗi bài một câu hỏi đời thường, có phim ngắn, công thức giải từng bước (chép được sang Word để đổi bằng MathType), mô phỏng, biểu đồ bấm thử và một thử thách nhỏ. Đợt đầu 6 bài: rơi tự do, ba định luật Newton, năng lượng, con lắc và cộng hưởng, vì sao trời xanh, thời gian chậm lại. Công thức và số liệu ghi nguồn ở cuối mỗi bài.

**Hướng Kinh tế** ở trang riêng `kinh-te.html`: 12 bài theo 3 chặng (tiền trong đời sống, doanh nghiệp vận hành, công nghệ và thế giới), mỗi bài một câu hỏi đời thường, có tranh vui, mô phỏng bấm thử, câu hỏi nhanh và số liệu ghi ngày, nguồn. Có từ điển kinh tế.

**Hướng Điện ảnh** ở trang riêng `dien-anh.html`: dàn ý 12 bài (ngôn ngữ khung hình, dựng phim và âm thanh, tự quay video). Bài 1 có máy quay ảo (cỡ cảnh, góc máy, tỷ lệ khung) và trò xếp cảnh; các bài còn lại đang soạn.

**Chuyển môn**: mọi trang có bảng chọn môn (bấm tên trang hoặc nút Môn học), vuốt ngang trong bài để sang bài trước hoặc sau, ở lộ trình thì vuốt để đổi môn.

## Cấu trúc

- `index.html`: nội dung các bài (phần khung).
- `css/giao-dien.css`: màu, chữ, bố cục (phần hoàn thiện).
- `js/chay-code.js`: chuyển bài, ghi nhớ bài đã học, chạy code thử, các bài tương tác (phần điện nước).
- `phim/`: 14 phim có giọng giảng (mp4) và ảnh bìa. Nguồn dựng phim ở `cong-cu/phim/`.
- `js/phim-video.js`: độ dài, mốc cảnh và lời của từng phim, do bộ dựng phim ghi ra.
- `js/phim.js`: bộ phát phim. Có thêm bản vẽ bằng SVG của mỗi phim, dùng khi mất mạng hoặc không tải được video.
- `js/quan-ly.js`: sáu bài tập của lộ trình Quản lý AI.
- `vat-ly.html`, `css/vat-ly.css`, `js/vat-ly.js`: trang Vật lý. Công thức viết bằng mã TeX trong thẻ có lớp `ct`; sáu mô phỏng nằm trong `js/vat-ly.js`, công thức tính ghi ở đầu mỗi khối.
- `kinh-te.html`, `css/kinh-te.css`, `js/kinh-te.js`: trang Kinh tế. Phần chung (chuyển bài, câu hỏi, biểu đồ) chép từ `js/vat-ly.js`; mỗi mô phỏng là một khối, công thức tính ghi ở đầu khối.
- `dien-anh.html`, `css/dien-anh.css`, `js/dien-anh.js`: trang Điện ảnh, dùng chung khung với trang Kinh tế.
- `css/mon-hoc.css`, `js/mon-hoc.js`: phần dùng chung cho mọi môn: bảng chọn môn, vuốt ngang, chuyển trang mượt, nhớ bài đang học. Thêm môn mới: thêm một dòng vào danh sách `MON`.
- `js/phim-vat-ly.js`: độ dài, mốc cảnh và lời của 6 phim Vật lý, do bộ dựng phim ghi ra.
- `cong-cu/so-do.mjs`: vẽ các sơ đồ tĩnh trong bài. Sửa hình thì sửa ở tệp này rồi chạy `node cong-cu/so-do.mjs`, không sửa tay phần `<svg class="sd">` trong `index.html`.

## Mở trên máy

Mở thẳng tệp `index.html` bằng trình duyệt là đọc được. Ô chạy Python cần có mạng để tải Python lần đầu. Trên trang GitHub Pages, sau lần mở đầu tiên có mạng, trang học được cả khi không có mạng (nhờ tệp `sw.js`).

Icon lấy từ bộ Lucide (giấy phép ISC). Phim dựng bằng Lemo-Opuscar (MIT), giọng giảng là giọng máy VieNeu-TTS (Apache-2.0). Các ví dụ kỹ thuật dùng để học lập trình; khi làm đồ án, đối chiếu TCVN và giáo trình.

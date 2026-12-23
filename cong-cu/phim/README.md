# Bộ dựng phim

Nguồn của 14 phim trong thư mục `phim/`. Trang học không cần tệp nào ở đây; chỉ mở khi muốn sửa hoặc thêm phim.

1. `loi.py`: lời của từng phim (phụ đề và chữ để đọc). Chạy để ghi ra `du-lieu/<mã>/phim.json`.
2. `doc.py <mã>`: đọc lời bằng VieNeu-TTS, giọng Ngọc Huyền. Mỗi câu đọc tối đa ba lần, máy nghe lại và giữ lần đúng chữ nhất.
3. `canh/<mã>.js`: hình của từng cảnh. Mốc thời gian tính theo câu nói, nên đổi giọng không phải chỉnh lại hình.
4. `chup.mjs <mã> <thư mục>`: chụp khung ở cuối mỗi câu để soát chữ tràn, hình đè nhau.
5. `lam.sh <mã>`: ghép nhạc, tiếng động, lời và hình thành `ra/<mã>.mp4`.
6. `xuat.py <thư mục trang>`: chép phim sang `phim/` và ghi `js/phim-video.js`.

Cần có: Node, Playwright, ffmpeg, bộ [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) (biến `LEMO` trỏ tới thư mục đó) và Python với `vieneu "tokenizers<1" sherpa-onnx librosa soundfile scipy`. Đường dẫn trong `doc.py` là của máy đã dựng, đổi lại cho khớp máy bạn.

## Nguồn
- `engine/`: bộ vẽ nét mực của Lemo-Opuscar, kiểu midcentury-toon, giấy phép MIT (xem `engine/LICENSE`).
- Giọng đọc: VieNeu-TTS, giấy phép Apache-2.0. Đây là giọng máy, không phải người thật.
- `fonts/`: Alfa Slab One, Be Vietnam Pro, Lobster, giấy phép OFL.
- Lời, nhân vật, cảnh, nhạc và tiếng động: tự làm.

Phim "Phiếu giao việc năm dòng" dựng trước bằng bản riêng, nguồn ở `phieu/`.

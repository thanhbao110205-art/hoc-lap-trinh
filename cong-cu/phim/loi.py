# Lời của 13 phim: mã phim → [tên cảnh, [câu hoặc (chữ hiện, chữ đọc)]]
import json
L={
'mot-lan-bam':('Một lần bấm nút đi qua đâu',[
 ('Bấm nút',["Các bạn nhập nhịp và tải của một dải sàn, rồi bấm nút Tính.","Một giây sau, kết quả hiện ra. Vậy phía sau đã xảy ra chuyện gì?"]),
 ('Bốn trạm',["Con số của bạn đi qua bốn trạm, giống như vật tư đi qua công trường.","Trạm thứ nhất, giao diện: nơi nhận số.","Trạm thứ hai, kiểm số: nhịp âm, hay ô còn trống, đều bị chặn lại.",("Trạm thứ ba, hàm tính: áp công thức, ra 4,68.","Trạm thứ ba, hàm tính: áp công thức, ra bốn phẩy sáu tám."),"Trạm thứ tư, hiện kết quả."]),
 ('Chỗ lưu',["Nhưng nếu tắt máy, mai mở lại, số có còn không? Muốn còn, phải có thêm chỗ lưu.","Đó có thể là một tệp trên máy, hoặc một kho dữ liệu trên mạng."]),
 ('Để làm gì',["Bạn không cần viết được từng trạm. Điều quan trọng là chỉ đúng trạm nào đang hỏng.","Chỉ đúng chỗ, trợ lý sửa nhanh, và ít làm hỏng chỗ khác."])]),
'ke-hoach':('Đọc kế hoạch trước khi cho sửa',[
 ('Trợ lý trình',["Nhận được phiếu, trợ lý chưa được sửa ngay. Trước hết, nó phải trình kế hoạch.","Bạn đọc từng dòng. Việc nào không nhờ, thì gạch đi. Xong xuôi mới duyệt."]),
 ('Ba câu hỏi',["Không biết viết code, vẫn duyệt được, nhờ ba câu hỏi.","Một: có việc nào mình không nhờ hay không?","Hai: có đụng vào tệp lạ hay không?","Ba: có bước kiểm lại hay không?","Chỉ cần một câu chưa rõ, bạn cứ hỏi lại."]),
 ('Vì sao',["Vì sao phải làm kỹ như vậy? Sửa một dòng kế hoạch, chỉ mất một phút.","Còn sửa lại code đã viết sai hướng, có khi mất cả buổi."])]),
'nhanh':('Nhánh: bản nháp an toàn',[
 ('Tách nhánh',["Bản chính là bản mọi người đang dùng. Nguyên tắc là: không ai sửa thẳng vào đó.","Trợ lý làm việc trên một nhánh, tức là một bản sao để thử. Mỗi chấm tròn là một lần lưu."]),
 ('Hỏng thì bỏ',["Thử xong mà hỏng thì sao? Rất đơn giản: bỏ nhánh đó đi.","Bản chính vẫn y như cũ, không ai bị ảnh hưởng."]),
 ('Ổn thì gộp',["Còn nếu thử thấy ổn, ta gộp: phần thay đổi được nhập vào bản chính.","Nút gộp do chính bạn bấm. Đó là chữ ký nghiệm thu của bạn."])]),
'kiem':('Kiểm kết quả mà không đọc code',[
 ('So số',["Trợ lý báo: đã xong. Xin các bạn đừng vội tin lời, hãy so số.",("Bạn tính tay ra 82,6 kg. Trợ lý ra 73,2. Lệch 9,4 kg.","Bạn tính tay ra tám mươi hai phẩy sáu ki lô gam. Trợ lý ra bảy mươi ba phẩy hai. Lệch chín phẩy tư ki lô gam."),"Lý do: trợ lý lấy nhầm bước thép của một ô sàn. Trả lại, kèm bằng chứng.","Lần này hai số khớp nhau. Đến lúc đó, mới gọi là xong."]),
 ('Ba phép thử',["Vậy kiểm bằng gì? Bằng ba phép thử.","Một, con số bạn đã giải tay.","Hai, con số tròn, dễ nhẩm.","Ba, con số vô lý. Nhập nhịp âm mà vẫn ra kết quả đẹp, là chưa đạt."]),
 ('Bằng chứng',["Khi trả lại, đừng chỉ nói là sai. Hãy đưa đủ ba thứ: số vào, số ra, và số đúng.","Có bằng chứng, trợ lý tìm ra chỗ sai rất nhanh."])]),
'nhieu-ai':('Hai AI làm song song',[
 ('Một và hai',["Một trợ lý làm bốn việc, lần lượt từng việc, thì mất bốn quãng.","Hai trợ lý làm song song, chỉ còn hai quãng. Giống như hai tổ đội trên công trường."]),
 ('Giẫm chân',["Nhưng hãy cẩn thận. Hai trợ lý cùng sửa một tệp, là giẫm chân nhau.","Đến lúc gộp, máy không biết giữ bản nào. Người ta gọi đó là xung đột."]),
 ('Thứ tự',["Lại có việc phải chờ việc khác. Chưa đổ cột, thì chưa thể ghép ván khuôn dầm.","Phần mềm cũng vậy: có hàm tính rồi, mới làm được bảng kết quả."]),
 ('Việc của bạn',["Cho nên người điều phối có ba việc: chia việc, xếp thứ tự, và gộp lại.","Càng nhiều trợ lý, ba việc ấy càng đáng giá."])]),
'ham':('Hàm là cái máy có tên',[
 ('Bỏ vào, lấy ra',["Hàm là gì? Hãy hình dung một cái máy có tên: bỏ số vào, lấy kết quả ra.","Ta bỏ đường kính mười sáu vào máy diện tích. Máy lấy pi, nhân đường kính bình phương, rồi chia bốn.",("Kết quả: 201,06 milimét vuông.","Kết quả: hai trăm lẻ một phẩy không sáu mi li mét vuông.")]),
 ('Dùng lại',["Cái hay nằm ở đây: viết một lần, dùng mãi mãi. Đổi số bỏ vào, là có kết quả mới.","Nếu công thức sai, ta chỉ phải sửa một chỗ duy nhất, ở trong máy."])]),
'vong-lap':('Vòng lặp thêm thép tới khi đủ',[
 ('Thử dần',[("Một dầm cần 750 milimét vuông thép. Dùng thanh Ø18, hỏi cần mấy thanh?","Một dầm cần bảy trăm năm mươi mi li mét vuông thép. Dùng thanh phi mười tám, hỏi cần mấy thanh?"),"Máy thử dần. Một thanh: chưa đủ, thêm nữa.",("Hai thanh: 508,9, vẫn còn thiếu.","Hai thanh: năm trăm lẻ tám phẩy chín, vẫn còn thiếu."),("Ba thanh: 763,4. Đủ rồi, vòng lặp dừng.","Ba thanh: bảy trăm sáu mươi ba phẩy bốn. Đủ rồi, vòng lặp dừng.")]),
 ('Luật dừng',["Hãy nhớ: vòng lặp nào cũng cần hai thứ. Việc lặp lại, và điều kiện dừng.","Quên điều kiện dừng, máy sẽ lặp mãi, không bao giờ thôi."])]),
'doan-chu':('AI đoán từng chữ',[
 ('Đoán chữ',["Trợ lý viết câu trả lời bằng cách nào? Nó đoán chữ tiếp theo, dựa trên rất nhiều văn bản đã học.","Sau cụm từ sàn bê tông cốt, chữ thép có khả năng cao nhất, nên nó chọn chữ ấy."]),
 ('Đoán cả số',["Với con số cũng vậy. Nó có thể đưa ra một số nghe rất hợp lý, mà lại sai.","Vì thế, số nào trợ lý đưa ra cũng phải kiểm: bắt nó tính bằng code, hoặc so với số đã giải tay."])]),
'chia-doi':('Tìm trong một nghìn số chỉ mười lần',[
 ('Chia đôi',["Có mười sáu phương án, đã xếp từ nhẹ tới nặng. Ta cần tìm phương án số mười một.","Mở ô ở giữa: số tám, nhỏ hơn mười một. Vậy bỏ hẳn nửa bên trái.","Phần còn lại, mở ô giữa: số mười hai, lớn hơn. Bỏ nửa bên phải.","Thêm hai lần mở nữa là trúng. Bốn lần, thay vì mười sáu."]),
 ('So sánh',["Nếu có một nghìn phương án, dò từng cái có thể mất một nghìn lần.","Chia đôi chỉ mất khoảng mười lần. Đó chính là sức mạnh của thuật toán."])]),
'mo-trang':('Từ địa chỉ tới trang web',[
 ('Hỏi đường',["Bạn gõ một địa chỉ. Điện thoại chưa hề biết máy chủ nằm ở đâu.",("Nó hỏi danh bạ của mạng, gọi là DNS, rồi nhận về một địa chỉ bằng số.","Nó hỏi danh bạ của mạng, gọi là đi en ét, rồi nhận về một địa chỉ bằng số.")]),
 ('Tải về',["Có địa chỉ, điện thoại gọi thẳng tới máy chủ. Máy chủ gửi về ba loại tệp.",("HTML là khung nhà. CSS là lớp sơn. Còn JavaScript là điện nước.","Hát tê em eo là khung nhà. Xê ét ét là lớp sơn. Còn gia va xờ cờ ríp là điện nước.")]),
 ('Dựng trang',["Trình duyệt dựng khung trước: có chữ, có ô nhập, nhưng chưa đẹp.",("CSS thêm màu sắc và khoảng cách.","Xê ét ét thêm màu sắc và khoảng cách."),("Cuối cùng, JavaScript làm cho nút bấm chạy được.","Cuối cùng, gia va xờ cờ ríp làm cho nút bấm chạy được.")])]),
'luu-moc':('Lưu mốc để quay lại được',[
 ('Chụp mốc',[("Mỗi lần commit là một lần chụp lại cả dự án, kèm một câu ghi chú.","Mỗi lần com mít là một lần chụp lại cả dự án, kèm một câu ghi chú."),"Đến thứ tư, có người đổi công thức. Sáng hôm sau, phần mềm hỏng."]),
 ('Quay lại',["Không sao cả. Ta mở lại mốc thứ ba, phần mềm chạy như chưa có gì xảy ra.","Đem hai mốc ra so với nhau, thấy ngay dòng nào gây lỗi, và ai đã sửa."])]),
'bam':('Dấu vân tay của mật khẩu',[
 ('Băm',["Trang web tử tế không bao giờ lưu mật khẩu của bạn. Nó chỉ lưu dấu vân tay của mật khẩu.","Máy băm biến chữ thành một dãy lạ. Đổi một chữ, dãy ra khác hẳn.","Cầm dãy ấy trong tay, cũng rất khó lần ngược ra mật khẩu."]),
 ('Đăng nhập',["Khi đăng nhập, máy băm lại chữ bạn vừa gõ, rồi so hai dấu vân tay.","Nếu kho bị trộm, kẻ trộm cũng chỉ thấy dấu vân tay mà thôi."])]),
'day-chuyen':('Dây chuyền map, filter, reduce',[
 ('map',["Ba ô sàn, mỗi ô một diện tích. Ta cần khối lượng thép của từng ô.",("Máy map đổi từng món: nhân với 2 kg trên mét vuông. Vào ba, ra ba.","Máy máp đổi từng món: nhân với hai ki lô gam trên mét vuông. Vào ba, ra ba.")]),
 ('filter',[("Máy filter là một cái sàng: chỉ giữ lại ô nặng hơn 30 kg. Vào ba, ra hai.","Máy phin tơ là một cái sàng: chỉ giữ lại ô nặng hơn ba mươi ki lô gam. Vào ba, ra hai.")]),
 ('reduce',[("Máy reduce gom tất cả thành một: cộng dồn lại. Tổng là 100 kg.","Máy ri điu gom tất cả thành một: cộng dồn lại. Tổng là một trăm ki lô gam."),"Ba máy nối nhau, là xong một bảng thống kê."])]),
}
import os
for ma,(ten,canh) in L.items():
    os.makedirs(f'du-lieu/{ma}',exist_ok=True); n=0; ds=[]; C=[]
    for tc,cau in canh:
        ids=[]
        for x in cau:
            n+=1; h,d=(x,x) if isinstance(x,str) else x; ds.append([f'v{n}',h,d]); ids.append(f'v{n}')
        C.append({'ten':tc,'loi':ids})
    json.dump({'ma':ma,'ten':ten,'canh':C,'loi':ds},open(f'du-lieu/{ma}/phim.json','w'),ensure_ascii=False,indent=1)
print(sum(len(c) for _,cs in L.values() for _,c in cs),'câu',len(L),'phim')

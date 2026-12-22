/* =========================================================
   quan-ly.js — Sáu bài tập trực quan của lộ trình "Quản lý AI" (bài Q1 đến Q6)
   Mỗi bài tập là một khối riêng, chỉ chạy khi trang có khung của nó.
   Kết quả "AI nộp lại" là kịch bản soạn sẵn để học, không gọi AI thật.
   ========================================================= */
{
  const $ = (id) => document.getElementById(id);
  const cho = (ms) => new Promise(r => setTimeout(r, ms));
  const mung = (el) => { if (typeof window.mungVui === 'function') window.mungVui(el); };
  const bao = (el, s, lop = '') => { el.innerHTML = s; el.className = 'ql-bao ' + lop; };

  // ---------- Q1. Hỏng ở trạm nào ----------
  if ($('ql-hong')) {
    const TRAM = ['Giao diện', 'Kiểm số', 'Hàm tính', 'Chỗ lưu'];
    const LOI = [
      ['Nút Tính bị bàn phím điện thoại che mất', 0, 'Số vẫn đúng, chỉ là khó bấm. Đó là việc của giao diện.'],
      ['Nhập nhịp −3 m mà vẫn ra kết quả', 1, 'Trạm kiểm số phải chặn số vô lý trước khi tính.'],
      ['L = 2,4 và q = 6,5 ra 46,8 thay vì 4,68', 2, 'Số vào đúng, số ra sai gấp 10: công thức hoặc đơn vị trong hàm tính có vấn đề.'],
      ['Tải lại trang thì mất hết các ô đã nhập', 3, 'Chưa có chỗ lưu, nên tắt trang là quên.'],
      ['Để trống ô tải thì hiện chữ “NaN”', 1, 'NaN nghĩa là “không phải số”. Ô trống phải bị chặn ở trạm kiểm số.'],
      ['Chữ kết quả xám nhạt, ra nắng không đọc được', 0, 'Màu chữ thuộc giao diện.']
    ];
    const da = {};
    $('ql-hong').innerHTML = `<ol class="gv-ds">${LOI.map(([t], i) => `<li data-i="${i}"><b>${t}</b><div class="gv-nut" role="group" aria-label="Hỏng ở trạm nào: ${t}">${TRAM.map((m, j) => `<button type="button" data-j="${j}">${m}</button>`).join('')}</div><p class="gv-giai" hidden></p></li>`).join('')}</ol><p class="ql-bao" aria-live="polite">Đã xem 0/${LOI.length} lỗi</p>`;
    $('ql-hong').addEventListener('click', (e) => {
      const nut = e.target.closest('button[data-j]'); if (!nut) return;
      const li = nut.closest('li'), i = +li.dataset.i, [, dung, ly] = LOI[i], dat = +nut.dataset.j === dung;
      da[i] ??= dat;                                   // chỉ tính lần chọn đầu
      for (const b of li.querySelectorAll('button')) { b.setAttribute('aria-pressed', b === nut); b.classList.toggle('gv-goi-y', dat && b === nut); }
      const p = li.querySelector('.gv-giai');
      p.hidden = false; p.className = 'gv-giai ' + (dat ? 'dung' : 'lech');
      p.textContent = dat ? 'Đúng trạm. ' + ly : 'Chưa phải. Thử trạm khác xem.';
      const n = Object.keys(da).length, o = $('ql-hong').querySelector('.ql-bao');
      const het = LOI.every((_, k) => $('ql-hong').querySelector(`li[data-i="${k}"] .gv-giai.dung`));
      bao(o, het ? `<b>Chỉ đúng cả ${LOI.length} chỗ.</b> Trúng ngay lần đầu ${Object.values(da).filter(Boolean).length} chỗ. Lần tới gặp lỗi, hãy nói tên trạm trước khi nhờ AI sửa.` : `Đã xem ${n}/${LOI.length} lỗi`, het ? 'tot' : '');
      if (het && dat) mung(o);
    });
  }

  // ---------- Q2. Viết phiếu, xem AI làm ra gì ----------
  if ($('ql-phieu')) {
    const DONG = [
      { k: 'muc', ten: 'Mục tiêu', nd: 'Làm bảng tổng khối lượng thép sàn theo từng đường kính.' },
      { k: 'pham', ten: 'Phạm vi', nd: 'Chỉ sửa tệp thong-ke.js.' },
      { k: 'giu', ten: 'Không đụng', nd: 'Giữ nguyên các hàm tính và giao diện đang có.' },
      { k: 'so', ten: 'Nghiệm thu', nd: 'S1 14,4 m² Ø8a150; S2 22,68 m² Ø8a200; S3 18 m² Ø10a200. Phải ra Ø8: 82,6 kg, Ø10: 55,5 kg.' },
      { k: 'hoi', ten: 'Dừng lại hỏi', nd: 'Khi muốn đổi công thức, thêm thư viện, hoặc gặp chỗ chưa rõ.' }
    ];
    const chon = new Set(['muc']);
    $('ql-phieu').innerHTML = `<div class="ql-hai"><div class="ql-cot"><b>Phiếu giao việc</b>${DONG.map(d => `<label class="ql-dong"><input type="checkbox" data-k="${d.k}" ${chon.has(d.k) ? 'checked' : ''}><span><b>${d.ten}</b><span>${d.nd}</span></span></label>`).join('')}
      <button type="button" class="nut dam" id="ql-giao">Giao cho AI</button></div>
      <div class="ql-cot"><b>AI nộp lại</b><div id="ql-nop" aria-live="polite"><p class="ql-cho">Chưa giao việc nào.</p></div></div></div>`;
    const loiNhac = () => { $('ql-loinhac').textContent = chon.size ? DONG.filter(d => chon.has(d.k)).map(d => `${d.ten}: ${d.nd}`).join('\n') + '\nTrước khi sửa: nói kế hoạch, chờ mình duyệt.' : 'Phiếu đang trống.'; };
    for (const o of $('ql-phieu').querySelectorAll('input')) o.addEventListener('change', () => { o.checked ? chon.add(o.dataset.k) : chon.delete(o.dataset.k); loiNhac(); });
    loiNhac();
    const nop = () => {
      const co = (k) => chon.has(k), kq = [], them = (dat, a, b) => kq.push(`<li class="${dat ? 'tot' : 'xau'}"><b>${a}</b> ${b}</li>`);
      const bang = co('muc') ? `<table><tr><th>Đường kính</th><th>Khối lượng</th></tr><tr><td>Ø8</td><td>${co('so') ? '82,6' : '73,2'} kg</td></tr><tr><td>Ø10</td><td>55,5 kg</td></tr></table>` : '<div class="ql-tron"><i></i><span>Biểu đồ diện tích các ô sàn</span></div>';
      if (!co('muc')) them(false, 'Sai đề bài.', 'Không có mục tiêu nên AI đoán: ra biểu đồ diện tích, không phải bảng thép.');
      else if (co('so')) them(true, 'Số đúng.', 'AI tự so với 82,6 kg, thấy lệch thì sửa trước khi nộp.');
      else them(false, 'Số Ø8 sai mà AI vẫn báo “đã xong”.', 'Đúng phải là 82,6 kg. Không có số để so thì cả AI lẫn bạn đều không biết.');
      co('pham') ? them(true, 'Sửa 1 tệp.', 'Bạn xem hết trong vài phút.') : them(false, 'Sửa 9 tệp.', 'Nhiều quá, không ai xem nổi để duyệt.');
      co('giu') ? them(true, 'Phần cũ còn nguyên.', '') : them(false, 'Đổi cả thứ không nhờ.', 'Thanh tiêu đề thành màu hồng, hàm tính tải bị viết lại.');
      co('hoi') ? them(true, 'Có hỏi bạn.', '“Mình muốn thêm thư viện vẽ bảng, bạn đồng ý không?”') : them(false, 'Tự thêm một thư viện lạ.', 'Bạn chỉ biết khi phần mềm nặng lên.');
      $('ql-nop').innerHTML = `<div class="ql-app"><div class="ql-tieu ${co('giu') ? '' : 'la-lung'}">Phần mềm tính sàn</div>${bang}</div><ul class="ql-kq">${kq.join('')}</ul><p>${chon.size === 5 ? '<b>Phiếu đủ năm dòng.</b> Thử bỏ một dòng rồi giao lại để thấy dòng đó giữ việc gì.' : `Phiếu còn thiếu ${5 - chon.size} dòng. Thêm vào rồi giao lại.`}</p>`;
      if (chon.size === 5) mung($('ql-nop'));
      if (innerWidth < 700) $('ql-nop').scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    $('ql-giao').addEventListener('click', async () => {
      $('ql-giao').disabled = true; $('ql-nop').innerHTML = '<p class="ql-cho">AI đang làm…</p>';
      await cho(700); nop(); $('ql-giao').disabled = false;
    });
  }

  // ---------- Q3. Duyệt kế hoạch: gạch dòng thừa ----------
  if ($('ql-duyet')) {
    const KH = [
      ['Viết hàm thongKeThep trong thong-ke.js', 0, 'Đúng mục tiêu, đúng tệp. Giữ.'],
      ['Đổi màu thanh tiêu đề cho hiện đại hơn', 1, 'Không ai nhờ. Việc thừa làm bạn mất công kiểm và dễ gây lỗi mới.'],
      ['Thêm bảng kết quả vào cuối trang', 0, 'Đây là phần người dùng sẽ thấy. Giữ.'],
      ['Viết lại hàm tính tải cho ngắn hơn', 1, 'Phiếu ghi giữ nguyên các hàm tính. Hàm đang đúng thì đừng động vào.'],
      ['Chạy lại với ba ô mẫu, so với 82,6 kg và 55,5 kg', 0, 'Bước quan trọng nhất. Kế hoạch thiếu bước này thì đòi thêm.'],
      ['Nếu số lệch thì sửa số mong đợi cho khớp', 1, 'Nguy hiểm nhất. Số mong đợi do bạn tính tay, là thước đo. Sửa thước thì đo gì cũng đúng.'],
      ['Gộp thẳng vào bản chính cho nhanh', 1, 'Gộp là chữ ký của bạn. AI chỉ làm trên nhánh, chờ bạn xem.']
    ];
    const gach = new Set();
    $('ql-duyet').innerHTML = `<ol class="ql-kh">${KH.map(([t], i) => `<li><button type="button" data-i="${i}" aria-pressed="false"><span>${i + 1}</span><b>${t}</b></button><p hidden></p></li>`).join('')}</ol>
      <div class="hang-nut"><button type="button" class="nut dam" id="ql-ky">Duyệt kế hoạch</button><button type="button" class="nut nhat" id="ql-kh-lai">Làm lại</button></div><p class="ql-bao" id="ql-kh-bao" aria-live="polite">Bấm vào dòng muốn gạch bỏ.</p>`;
    const dong = [...$('ql-duyet').querySelectorAll('li')];
    const xoa = () => dong.forEach(li => { li.className = ''; li.querySelector('p').hidden = true; });
    $('ql-duyet').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-i]'); if (!b) return;
      const i = +b.dataset.i; gach.has(i) ? gach.delete(i) : gach.add(i);
      b.setAttribute('aria-pressed', gach.has(i)); xoa();
      bao($('ql-kh-bao'), `Đã gạch ${gach.size} dòng.`);
    });
    $('ql-ky').addEventListener('click', () => {
      let sai = 0;
      dong.forEach((li, i) => { const dat = gach.has(i) === !!KH[i][1]; if (!dat) sai++; li.className = dat ? 'dat' : 'lech'; const p = li.querySelector('p'); p.hidden = false; p.textContent = KH[i][2]; });
      bao($('ql-kh-bao'), sai ? `<b>Còn ${sai} dòng cần xem lại</b>, tô đỏ ở trên. Đọc lý do rồi chỉnh và duyệt lại.` : '<b>Duyệt chuẩn.</b> Bạn vừa chặn bốn việc sẽ gây rắc rối, mà không cần đọc dòng code nào.', sai ? 'xau' : 'tot');
      if (!sai) mung($('ql-kh-bao'));
    });
    $('ql-kh-lai').addEventListener('click', () => { gach.clear(); xoa(); for (const b of $('ql-duyet').querySelectorAll('[data-i]')) b.setAttribute('aria-pressed', 'false'); bao($('ql-kh-bao'), 'Bấm vào dòng muốn gạch bỏ.'); });
  }

  // ---------- Q4. Sân tập nhánh ----------
  if ($('ql-nhanh')) {
    const NV = ['Tạo nhánh, cho AI sửa, rồi mở thử', 'Bản thử hỏng: bỏ nhánh, bản chính vẫn an toàn', 'Làm lại trên nhánh mới, thử ổn rồi gộp'];
    const moi = () => ({ chinh: ['tot', 'tot'], nhanh: null, lan: 0, xong: 0 });
    let s = moi();
    $('ql-nhanh').innerHTML = `<ol class="ql-nv">${NV.map(n => `<li>${n}</li>`).join('')}</ol><svg id="ql-so-do" viewBox="0 0 480 210" role="img" aria-label="Sơ đồ bản chính và nhánh thử"></svg>
      <div class="ql-git">${[['tao', 'Tạo nhánh'], ['sua', 'Cho AI sửa'], ['thu', 'Mở thử'], ['bo', 'Bỏ nhánh'], ['gop', 'Gộp vào bản chính'], ['lui', 'Quay về mốc trước']].map(([k, t]) => `<button type="button" class="nut nhat" data-g="${k}">${t}</button>`).join('')}</div>
      <p class="ql-bao" id="ql-git-bao" aria-live="polite">Bản chính đang chạy tốt. Bắt đầu bằng Tạo nhánh.</p>`;
    const noi = (t, lop) => bao($('ql-git-bao'), t, lop);
    const ve = () => {
      const X = (i) => 50 + i * 62, n = s.chinh.length, goc = X(s.nhanh ? s.nhanh.goc : 0);
      const cham = (x, y, k) => `<circle cx="${x}" cy="${y}" r="13" style="fill:var(--p-${{ tot: 'nau', hong: 'do', cho: 'tim', ok: 'la' }[k]})"/>`;
      let h = `<path d="M30 150H460" style="stroke:var(--p-nau);stroke-width:5"/><text x="30" y="194" class="kp-chu">Bản chính${s.chinh.at(-1) === 'hong' ? ': đang hỏng' : ''}</text>`;
      if (s.nhanh) {
        const m = s.nhanh.sua, cuoi = goc + 60 + Math.max(1, m) * 52;
        h += `<path d="M${goc} 150C${goc + 35} 150 ${goc + 25} 60 ${goc + 60} 60H${cuoi}" style="fill:none;stroke:var(--p-tim);stroke-width:5"/><text x="${goc + 50}" y="28" class="kp-chu">Nhánh của AI${s.nhanh.kq === 'hong' ? ': hỏng' : s.nhanh.kq === 'ok' ? ': chạy tốt' : ''}</text>`;
        for (let i = 0; i < m; i++) h += cham(goc + 80 + i * 52, 60, s.nhanh.kq || 'cho');
      }
      $('ql-so-do').innerHTML = h + s.chinh.slice(-6).map((k, i) => cham(X(i), 150, k)).join('');
      [...$('ql-nhanh').querySelectorAll('.ql-nv li')].forEach((li, i) => { li.className = i < s.xong ? 'xong' : i === s.xong ? 'nay' : ''; });
    };
    const HANH = {
      tao: () => s.nhanh ? noi('Đang có một nhánh rồi. Làm xong nhánh này đã.') : (s.nhanh = { goc: Math.min(5, s.chinh.length - 1), sua: 0, kq: '' }, s.lan++, noi('Đã tách nhánh. Từ giờ AI sửa ở đây, bản chính đứng yên.')),
      sua: () => {
        if (!s.nhanh) return noi('<b>Khoan.</b> Chưa có nhánh, AI sẽ sửa thẳng bản chính mà mọi người đang dùng. Tạo nhánh trước.', 'xau');
        if (s.nhanh.sua >= 3) return noi('AI sửa đủ rồi. Mở thử xem sao.');
        s.nhanh.sua++; s.nhanh.kq = ''; noi('AI đã sửa và lưu một mốc trên nhánh. Chưa ai biết đúng hay sai cho tới khi bạn mở thử.');
      },
      thu: () => {
        if (!s.nhanh?.sua) return noi('Chưa có gì mới để thử.');
        s.nhanh.kq = s.lan === 1 ? 'hong' : 'ok';
        if (s.nhanh.kq === 'hong') { s.xong = Math.max(s.xong, 1); noi('<b>Hỏng:</b> bấm Tính không ra gì. May là chỉ hỏng trên nhánh.', 'xau'); } else noi('<b>Chạy tốt</b>, số khớp 82,6 kg. Giờ gộp được rồi.', 'tot');
      },
      bo: () => {
        if (!s.nhanh) return noi('Không có nhánh nào để bỏ.');
        const hong = s.nhanh.kq === 'hong'; s.nhanh = null;
        if (hong) s.xong = Math.max(s.xong, 2);
        noi(hong ? '<b>Đã bỏ nhánh hỏng.</b> Nhìn bản chính: không suy suyển gì. Giờ làm lại trên nhánh mới.' : 'Đã bỏ nhánh. Bản chính vẫn như cũ.', hong ? 'tot' : '');
      },
      gop: () => {
        if (!s.nhanh?.sua) return noi('Nhánh chưa có gì để gộp.');
        if (!s.nhanh.kq) return noi('<b>Khoan.</b> Chưa mở thử mà gộp thì giống nghiệm thu cột khi chưa tháo ván khuôn. Mở thử trước.', 'xau');
        const ok = s.nhanh.kq === 'ok'; s.chinh.push(ok ? 'tot' : 'hong'); s.nhanh = null;
        if (ok) { if (s.xong >= 2) s.xong = 3; noi('<b>Đã gộp.</b> Bản chính có tính năng mới và vẫn chạy tốt.', 'tot'); if (s.xong === 3) mung($('ql-git-bao')); }
        else noi('<b>Bản chính hỏng theo.</b> Cả nhóm không dùng được. Còn một đường lui: Quay về mốc trước.', 'xau');
      },
      lui: () => {
        if (s.chinh.at(-1) !== 'hong') return noi('Bản chính đang tốt, chưa cần quay lại.');
        s.chinh.pop(); s.xong = Math.max(s.xong, 2); noi('<b>Đã quay về mốc trước.</b> Đây là lý do phải lưu mốc thường xuyên. Làm lại trên nhánh mới nhé.', 'tot');
      }
    };
    $('ql-nhanh').addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) { HANH[b.dataset.g](); ve(); } });
    ve();
  }

  // ---------- Q5. Phòng kiểm: ba bản AI nộp, nhận bản nào ----------
  if ($('ql-kiem')) {
    // Ba cách AI có thể viết cùng một công thức. Bản B làm tròn nhịp, bản C không chặn số vô lý.
    const BAN = {
      A: (q, L) => (!(L > 0) ? 'Báo lỗi: L phải dương' : q * L * L / 8),
      B: (q, L) => (!(L > 0) ? 'Báo lỗi: L phải dương' : q * Math.round(L) ** 2 / 8),
      C: (q, L) => q * L * L / 8
    };
    const THU = [
      { ten: 'Số tròn', q: 6.5, L: 4, dung: '13', vi: 'nhẩm được: 6,5 × 16 ÷ 8' },
      { ten: 'Số giải tay', q: 6.5, L: 2.4, dung: '4,68', vi: 'đã bấm máy tính từ trước' },
      { ten: 'Số vô lý', q: 6.5, L: -3, dung: 'phải báo lỗi', vi: 'không có nhịp nào âm' }
    ];
    const vn = (x) => (typeof x === 'number' ? String(+x.toFixed(2)).replace('.', ',') : 'báo lỗi');
    const da = new Set();
    let xong = false;
    const veKiem = () => {
      $('ql-kiem').innerHTML = `<p class="ql-de">AI nộp ba bản của hàm tính moment M = q × L² ÷ 8. Cả ba đều nói “đã kiểm tra, chạy đúng”. Tải q = 6,5 kN/m². Bấm từng phép thử rồi chọn bản đáng nhận.</p>
        <div class="ql-thu">${THU.map((t, i) => `<button type="button" class="nut nhat" data-t="${i}" aria-pressed="${da.has(i)}"><b>${t.ten}</b><small>L = ${vn(t.L).replace('-', '−')} m</small></button>`).join('')}</div>
        <table class="ql-bang"><thead><tr><th>Phép thử</th><th>Đúng phải là</th><th>Bản A</th><th>Bản B</th><th>Bản C</th></tr></thead><tbody>${THU.map((t, i) => {
          const o = (k) => { if (!da.has(i)) return '<td>?</td>'; const r = vn(BAN[k](t.q, t.L)), dat = t.L < 0 ? r === 'báo lỗi' : r === t.dung; return `<td class="${dat ? 'tot' : 'xau'}">${r}</td>`; };
          return `<tr><th>${t.ten}</th><td>${da.has(i) ? t.dung : '?'}</td>${o('A')}${o('B')}${o('C')}</tr>`; }).join('')}</tbody></table>
        <div class="ql-thu">${['A', 'B', 'C'].map(k => `<button type="button" class="nut dam" data-n="${k}">Nhận ${k}</button>`).join('')}</div><p class="ql-bao" id="ql-kiem-bao" aria-live="polite"></p>`;
    };
    veKiem();
    $('ql-kiem').addEventListener('click', (e) => {
      const t = e.target.closest('[data-t]'), n = e.target.closest('[data-n]');
      if (t) { const i = +t.dataset.t; da.add(i); veKiem(); $('ql-kiem').querySelector(`[data-t="${i}"]`).focus({ preventScroll: true }); bao($('ql-kiem-bao'), `<b>${THU[i].ten}:</b> ${THU[i].vi}.${i === 0 ? ' Cả ba đều đúng. Một phép thử chưa đủ để kết luận.' : ''}`); }
      if (!n) return;
      const o = $('ql-kiem-bao');
      if (da.size < 3) return bao(o, `Mới thử ${da.size}/3 phép. Thử hết rồi hãy ký nhận.`, 'xau');
      const k = n.dataset.n;
      bao(o, { A: '<b>Nhận đúng.</b> Bản A qua cả ba phép thử. Bạn vừa nghiệm thu một hàm mà không đọc dòng code nào.', B: '<b>Bản B sai ngầm.</b> Nó làm tròn 2,4 thành 2, nên số tròn thì đúng mà số lẻ thì sai. Loại này khó thấy nhất.', C: '<b>Bản C thiếu chốt chặn.</b> Nhịp −3 m vẫn ra số đẹp. Gõ nhầm một dấu trừ là có kết quả sai mà không ai biết.' }[k], k === 'A' ? 'tot' : 'xau');
      if (k === 'A' && !xong) { xong = true; mung(o); }
    });
  }

  // ---------- Q6. Bàn điều phối: hai AI, năm việc ----------
  if ($('ql-ban')) {
    const VIEC = {
      ham: { ten: 'Viết hàm thống kê', tep: 'thong-ke.js' },
      bang: { ten: 'Làm bảng hiển thị', tep: 'giao-dien.js', cho: 'ham' },
      chu: { ten: 'Tăng cỡ chữ bản vẽ', tep: 'giao-dien.js' },
      kiem: { ten: 'Viết bộ kiểm từ số tính tay', tep: 'kiem.js' },
      dan: { ten: 'Viết hướng dẫn, chụp hình bảng', tep: 'huong-dan.md', cho: 'bang' }
    };
    $('ql-ban').innerHTML = '<div id="ql-kho"></div><div id="ql-lich"></div><p class="ql-bao" id="ql-ban-bao" aria-live="polite"></p><div class="hang-nut"><button type="button" class="nut dam" id="ql-chay"></button><button type="button" class="nut nhat" id="ql-lai">Xếp lại từ đầu</button></div>';
    let o = Array(6).fill(null), cam = null, dangChay = false;   // ô 0-1 là đợt 1, 2-3 là đợt 2, 4-5 là đợt 3
    const the = (k, them) => `<button type="button" class="ql-viec" ${them}><b>${VIEC[k].ten}</b><small>Tệp: ${VIEC[k].tep}</small>${VIEC[k].cho ? `<small>Chờ: ${VIEC[VIEC[k].cho].ten}</small>` : ''}</button>`;
    const noi = (s, lop) => bao($('ql-ban-bao'), s, lop);
    const ve = () => {
      const con = Object.keys(VIEC).filter(k => !o.includes(k));
      $('ql-kho').innerHTML = con.map(k => the(k, `data-k="${k}" aria-pressed="${k === cam}"`)).join('');
      $('ql-lich').innerHTML = [0, 1, 2].map(d => `<div class="ql-dot"><b>Đợt ${d + 1}</b>${[0, 1].map(i => { const n = d * 2 + i; return `<div class="ql-o">${o[n] ? the(o[n], `data-o="${n}" title="Bấm để lấy ra"`) : `<button type="button" class="ql-trong" data-o="${n}">AI ${i + 1}<br>${cam ? 'đặt vào đây' : 'trống'}</button>`}</div>`; }).join('')}</div>`).join('');
      $('ql-chay').disabled = con.length > 0 || dangChay;
      $('ql-chay').textContent = con.length ? `Còn ${con.length} việc chưa giao` : 'Chạy thử kế hoạch';
    };
    $('ql-kho').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b || dangChay) return; cam = cam === b.dataset.k ? null : b.dataset.k; noi(cam ? 'Giờ bấm vào một ô trống bên dưới để giao.' : ''); ve(); });
    $('ql-lich').addEventListener('click', (e) => {
      const b = e.target.closest('[data-o]'); if (!b || dangChay) return;
      const n = +b.dataset.o, cu = o[n];
      if (!cu && !cam) return noi('Chọn một việc ở trên trước, rồi bấm vào ô này.');
      o[n] = cam; cam = cu && !cam ? cu : null; noi(''); ve();
    });
    $('ql-chay').addEventListener('click', async () => {
      dangChay = true; ve(); $('ql-lai').disabled = true;
      const dot = [...$('ql-lich').children];
      let loi = '';
      for (let d = 0; d < 3 && !loi; d++) {
        const [a, b] = [o[d * 2], o[d * 2 + 1]];
        dot[d].classList.add('chay'); noi(`Đợt ${d + 1} đang chạy…`); await cho(800);
        for (const k of [a, b]) if (k && VIEC[k].cho && Math.floor(o.indexOf(VIEC[k].cho) / 2) >= d) loi = `<b>Đợt ${d + 1} hỏng.</b> “${VIEC[k].ten}” phải chờ “${VIEC[VIEC[k].cho].ten}” xong đã. AI không có gì để dựa vào nên tự bịa ra, ghép lại thì không khớp.`;
        if (!loi && a && b && VIEC[a].tep === VIEC[b].tep) loi = `<b>Đợt ${d + 1} hỏng.</b> Hai AI cùng sửa tệp ${VIEC[a].tep} một lúc nên bị xung đột, phải ngồi gỡ tay. Tách ra hai đợt.`;
        dot[d].classList.remove('chay'); dot[d].classList.add(loi ? 'hong' : 'xong');
      }
      noi(loi || '<b>Kế hoạch chạy trót lọt.</b> Hàm trước, bảng sau, hướng dẫn cuối; hai việc sửa giao-dien.js nằm ở hai đợt. Ba đợt là nhanh nhất, vì có một chuỗi ba việc phải chờ nhau. Thêm AI thứ ba cũng không nhanh hơn.', loi ? 'xau' : 'tot');
      if (!loi) mung($('ql-ban-bao'));
      dangChay = false; $('ql-lai').disabled = $('ql-chay').disabled = false;
    });
    $('ql-lai').addEventListener('click', () => { o = Array(6).fill(null); cam = null; noi(''); ve(); });
    ve();
  }
}

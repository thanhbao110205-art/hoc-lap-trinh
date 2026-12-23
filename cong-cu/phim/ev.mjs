// Lấy mốc tiếng, phụ đề, chương của từng phim: node ev.mjs <mã phim…>  → du-lieu/<mã>/moc.json và bia.jpg
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire('/opt/')('playwright'), G = path.dirname(new URL(import.meta.url).pathname) + '/';
const s = http.createServer((q, r) => { try { const p = decodeURIComponent(q.url.split('?')[0]), b = fs.readFileSync(G + (p === '/' ? 'index.html' : p)); r.setHeader('content-type', { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', woff2: 'font/woff2' }[p.split('.').pop()] || 'text/html'); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const b = await chromium.launch();
for (const ma of process.argv.slice(2)) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); let loi = 0; p.on('pageerror', e => { loi++; console.log(ma, 'LỖI', e.message); });
  await p.goto(`http://localhost:${s.address().port}/?ma=${ma}`); await p.waitForFunction('window.READY', null, { timeout: 15000 });
  const d = await p.evaluate(() => ({ dur: DUR, ev: EV, srt: SRT, chuong: CHUONG, cau: CAU })); fs.writeFileSync(`${G}du-lieu/${ma}/moc.json`, JSON.stringify(d));
  const u = await p.evaluate(async () => { await render(1.9); const c = document.createElement('canvas'); c.width = 960; c.height = 540; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(document.getElementById('c'), 0, 0, 960, 540); return c.toDataURL('image/jpeg', .82); }); fs.writeFileSync(`${G}du-lieu/${ma}/bia.jpg`, Buffer.from(u.split(',')[1], 'base64'));
  console.log(ma, d.dur, 'giây', d.ev.length, 'tiếng', d.chuong.length, 'chương'); await p.close();
}
await b.close(); s.close();

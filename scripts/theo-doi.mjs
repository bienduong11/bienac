#!/usr/bin/env node
/* =====================================================================
 * Theo dõi bienac.com (GitHub Actions chạy 30 phút một lần).
 * Kiểm mọi đường dẫn đã ghi vào mô tả YouTube: còn chạy, chuyển đúng chỗ,
 * trang ủng hộ còn đúng số tài khoản. Có lỗi thì thoát mã 1 và ghi báo cáo
 * vào theo-doi.md để workflow mở issue.
 * Chạy tay: node scripts/theo-doi.mjs [https://bienac.com]
 * ===================================================================== */
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LINKS } from '../lib/links.js';
import { SHOP } from '../lib/shop-links.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.argv[2] || 'https://bienac.com').replace(/\/$/, '');
const SLOW_MS = 8000;

// Thông tin thanh toán phải luôn có trên /support. Đổi tài khoản thì sửa cả ở đây.
const PAY = { number: '4506285887', holder: 'DUONG VAN BIEN', bank: "bank: 'bidv'" };
const QR_SHA256 = '7607d4807acab56190ebaff7d89bf904fdc9086f202334b657c612762fb3c74b'; // assets/qr-bidv.png

const fails = [];
const notes = [];
async function hit(p, { redirect = 'manual', expect, contains = [], header, sha } = {}) {
  const url = SITE + p;
  const t0 = Date.now();
  let res, body = '';
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      res = await fetch(url, { redirect, headers: { 'user-agent': 'bienac-theo-doi/1.0 (+https://github.com/bienduong11/bienac)' }, signal: AbortSignal.timeout(15000) });
      if (res.status < 500) break;
    } catch (e) { res = { status: 0, error: e.message, headers: new Headers() }; }
    await new Promise((r) => setTimeout(r, 3000));       // thử lại một lần cho chắc, tránh báo động nhầm
  }
  const ms = Date.now() - t0;
  const bad = (why) => fails.push(`- \`${p}\`: ${why}`);
  if (!res.status) return bad(`không kết nối được (${res.error})`);
  if (expect && !expect(res.status)) bad(`mã ${res.status}`);
  if (header) for (const [k, v] of Object.entries(header)) {
    const got = res.headers.get(k) || '';
    if (v instanceof RegExp ? !v.test(got) : got !== v) bad(`header ${k} = "${got}"`);
  }
  if (contains.length || sha) {
    const buf = Buffer.from(await res.arrayBuffer());
    if (sha && createHash('sha256').update(buf).digest('hex') !== sha) bad('nội dung file khác bản gốc');
    body = buf.toString('utf8');
    for (const c of contains) if (!body.includes(c)) bad(`thiếu "${c}"`);
  }
  if (ms > SLOW_MS) bad(`chậm ${ms} ms`);
  return res;
}
const ok200 = (s) => s === 200;
const redir = (s) => s === 301 || s === 302 || s === 308;

// 1. Trang chính
await hit('/', { expect: ok200, contains: ['Bienac'] });
await hit('/support/', { expect: ok200, contains: [PAY.number, PAY.holder, PAY.bank, '/assets/qr-bidv.svg', 'me.momo.vn/bienac', 'paypal.me/bienac'], header: { 'strict-transport-security': /max-age=\d{7,}/, 'x-frame-options': 'SAMEORIGIN' } });
await hit('/assets/qr-bidv.png', { expect: ok200, sha: QR_SHA256 });
await hit('/assets/qr-bidv.svg', { expect: ok200 });
await hit('/email/', { expect: ok200, contains: ['bienacvn@gmail.com'] });
// Trang thêm từ 28/11/2026: ứng dụng mới, thư viện, cộng đồng, cửa hàng, và các API đi kèm.
for (const s of ['pendulum-wave', 'orbits', 'fourier', 'mandelbrot', 'ripple', 'turing', 'gas', 'pi', 'light-speed']) await hit(`/${s}/`, { expect: ok200, contains: ['id="cv"', '/js/sim.js'] });
await hit('/cipher/', { expect: ok200, contains: ['id="brute"'] });
await hit('/glossary/', { expect: ok200, contains: ['/data/glossary.json'] });
await hit('/today/', { expect: ok200, contains: ['/data/today.json'] });
await hit('/community/', { expect: ok200, contains: ['id="board"', '/api/vote'] });
await hit('/shop/', { expect: ok200, contains: ['/data/products.json', '4506285887', 'DUONG VAN BIEN'] });
await hit('/privacy/', { expect: ok200, contains: ['không lưu địa chỉ IP', 'Metricool'] });
await hit('/data/glossary.json', { expect: ok200, contains: ['Entropy'] });
await hit('/data/today.json', { expect: ok200, contains: ['Sputnik'] });
await hit('/data/products.json', { expect: ok200, contains: ['['] });
await hit('/api/vote?g=video', { expect: ok200, contains: ['"ok":true'] });
await hit('/api/vote?g=shop', { expect: ok200, contains: ['"ok":true'] });
await hit('/api/score?game=do-vui', { expect: ok200, contains: ['"dist"'] });
// Bình luận (từ 11/12/2026) và trang sách, dụng cụ + link sản phẩm Shopee.
await hit('/api/comments?p=home', { expect: ok200, contains: ['"ok":true'] });
await hit('/picks/', { expect: ok200, contains: ['/go/borax-paper'] });
for (const [name, to] of Object.entries(SHOP)) {
  const r = await hit('/go/' + name, { expect: (s) => s === 302 });
  if (r && r.headers && r.headers.get('location') !== to) fails.push(`- \`/go/${name}\`: chuyển tới "${r.headers.get('location')}" thay vì ${to}`);
}
await hit('/support', { expect: redir });
await hit('/email', { expect: redir });
await hit('/api/stats', { expect: ok200 });

// 2. Link mạng xã hội: phải chuyển đúng địa chỉ
for (const [name, to] of Object.entries(LINKS)) {
  const r = await hit('/' + name, { expect: (s) => s === 302 });
  if (r && r.headers && r.headers.get('location') !== to) fails.push(`- \`/${name}\`: chuyển tới "${r.headers.get('location')}" thay vì ${to}`);
}

// 3. Trang từng video (mọi file content/videos/*.json) và link cũ /v/<tên Việt>
let slugs = [];
try { slugs = (await readdir(path.join(ROOT, 'content', 'videos'))).filter((f) => f.endsWith('.json') && !f.startsWith('_')).map((f) => f.slice(0, -5)); } catch {}
let members = {};
try { members = JSON.parse(await readFile(path.join(ROOT, 'data', 'members.json'), 'utf8')); } catch {}
// Video hội viên: không nhúng khung YouTube, thay bằng hộp "Video hội viên" + nút tham gia.
for (const s of slugs) await hit(`/v/${s}/`, { expect: ok200, contains: members[s] ? ['class="post-members"', '@bienac/join'] : ['id="player-box"'] });
for (const f of (await readdir(path.join(ROOT, 'posts'))).filter((f) => f.endsWith('.md') && !f.startsWith('_'))) {
  const raw = await readFile(path.join(ROOT, 'posts', f), 'utf8');
  if (/^draft:\s*true/m.test(raw)) continue;
  const link = (raw.match(/^link:\s*(\S+)/m) || [])[1] || f.slice(0, -3);
  await hit(`/v/${link}`, { expect: redir });
}
// 4. Tên miền: còn khóa chuyển nhượng, máy chủ tên miền vẫn là Cloudflare, chưa sắp hết hạn.
try {
  const r = await fetch('https://rdap.verisign.com/com/v1/domain/bienac.com', { signal: AbortSignal.timeout(15000) });
  const d = await r.json();
  const st = (d.status || []).join(', ');
  const ns = (d.nameservers || []).map((n) => n.ldhName.toLowerCase()).sort().join(', ');
  const exp = (d.events || []).find((e) => e.eventAction === 'expiration');
  const changed = (d.events || []).find((e) => e.eventAction === 'last changed');
  if (!/client transfer prohibited/.test(st)) fails.push(`- Tên miền: MẤT khóa chuyển nhượng (trạng thái: ${st})`);
  if (ns !== 'pedro.ns.cloudflare.com, thea.ns.cloudflare.com') fails.push(`- Tên miền: máy chủ tên miền bị đổi thành ${ns}`);
  if (exp && new Date(exp.eventDate) - Date.now() < 45 * 86400000) fails.push(`- Tên miền: sắp hết hạn (${exp.eventDate.slice(0, 10)})`);
  // Lần sửa gần nhất ở nhà đăng ký đã biết: 24/10/2026 (đổi sang Cloudflare). Mới hơn thì báo để Bien xác nhận.
  if (changed && changed.eventDate > '2026-10-24T23:59:59Z' && changed.eventDate !== (process.env.DOMAIN_LAST_CHANGED_OK || ''))
    fails.push(`- Tên miền: có thay đổi ở nhà đăng ký lúc ${changed.eventDate} (nếu không phải bạn làm, kiểm tra tài khoản PA Vietnam ngay)`);
} catch (e) { notes.push(`(không tra được thông tin tên miền: ${e.message})`); }

notes.push(`${slugs.length} trang video, ${Object.keys(LINKS).length} link mạng xã hội.`);

const stamp = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
if (fails.length) {
  const report = `Kiểm tra lúc ${stamp} (giờ Việt Nam) thấy ${fails.length} lỗi trên ${SITE}:\n\n${fails.join('\n')}\n\n${notes.join(' ')}\n`;
  await writeFile(path.join(ROOT, 'theo-doi.md'), report);
  console.error(report);
  process.exit(1);
}
console.log(`Ổn cả (${stamp}). ${notes.join(' ')}`);

#!/usr/bin/env node
/* =====================================================================
 * Video nào đang để "chỉ dành cho hội viên" trên YouTube?
 * Đọc từng trang video (watch?v=…) của các video có trang tài liệu
 * (content/videos/*.json) và ghi data/members.json: { slug: "Iron" | "Gold" | … }.
 * Video công khai không có trong file.
 *
 * Trang /v/<slug> dùng file này để báo trước cho người xem (khung YouTube
 * của video hội viên không phát được với người chưa tham gia).
 *
 * Chạy trong GitHub Actions (cap-nhat-video, 6 tiếng/lần). Trang nào đọc
 * không ra trạng thái (YouTube chặn, trang đồng ý cookie…) thì giữ giá trị cũ.
 * ===================================================================== */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'content', 'videos');
const OUT = path.join(ROOT, 'data', 'members.json');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const old = JSON.parse(await readFile(OUT, 'utf8').catch(() => '{}'));
const out = {};
let read = 0, kept = 0;

for (const f of (await readdir(DIR)).filter((f) => f.endsWith('.json') && !f.startsWith('_')).sort()) {
  const d = JSON.parse(await readFile(path.join(DIR, f), 'utf8'));
  if (!d.youtube_id) continue;
  let status = null, level = null;
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${d.youtube_id}`, { headers: { 'user-agent': UA, 'accept-language': 'en' } });
    const html = await res.text();
    const m = html.match(/"playabilityStatus":\{"status":"([A-Z_]+)"(?:,"reason":"([^"]*)")?/);
    if (m) {
      status = m[1];
      const lv = (m[2] || '').match(/members on level: ([^ (]+)/);
      if (lv) level = lv[1];
      else if (/members/i.test(m[2] || '')) level = 'member';
    }
  } catch {}
  if (status === 'OK') { read++; continue; }
  if (level) { out[d.slug] = level; read++; continue; }
  // Không rõ (bị chặn, lỗi mạng, video riêng tư…): giữ nguyên như lần trước.
  if (old[d.slug]) out[d.slug] = old[d.slug];
  kept++;
  console.warn(`? ${d.slug} (${d.youtube_id}): ${status || 'không đọc được'}`);
}

await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');
console.log(`Hội viên: ${Object.keys(out).length} video · đọc được ${read} · giữ cũ ${kept}`);

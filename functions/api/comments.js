// Bình luận của bienac.com (thay giscus từ 11/12/2026). Không cần tài khoản: tên + hình đại diện + lời bình.
//   GET  /api/comments?p=<trang>           → bình luận đã hiện của trang (kèm bình luận đang chờ duyệt của chính người xem).
//   GET  /api/comments?admin=1             → (header x-admin-key) 300 bình luận gần nhất mọi trạng thái, cho trang /admin/comments/.
//   POST {p, parent, name, avatar, body}   → kiểm duyệt tự động (lib/moderate.js) rồi hiện ngay / giữ chờ duyệt / chặn.
//   POST {act: hide|show|delete, id, key}  → Bien ẩn, hiện lại, xóa.
//   POST {..., key}                        → Bien trả lời dưới tên Bienac (có huy hiệu, không qua kiểm duyệt).
// Bảng D1 comments: status 1 = đang hiện, 0 = chờ duyệt, 2 = bị chặn, 3 = Bien ẩn. reason = lý do giữ/chặn.
// Khóa quản trị: settings.k = 'comment_admin' lưu SHA-256 (hex) của khóa; khóa thật chỉ Bien giữ.
import { sameSite, human, who, json, clean } from '../../lib/guard.js';
import { moderate } from '../../lib/moderate.js';

const AVATARS = ['atom', 'dna', 'orbit', 'moon', 'sun', 'rocket', 'telescope', 'microscope', 'flask', 'magnet', 'zap', 'gem',
  'flame', 'leaf', 'flower', 'sprout', 'fish', 'bird', 'cat', 'dog', 'rabbit', 'turtle', 'squirrel', 'panda',
  'shell', 'feather', 'book', 'scroll', 'compass', 'hourglass', 'landmark', 'globe', 'mountain', 'waves', 'snowflake', 'sparkles'];
const AV = new Set(AVATARS);
const PAGE = /^(home|v\/[a-z0-9-]{1,60}|post\/[\p{L}\p{N}_-]{1,80})$/u;
const RESERVED = /^(bienac|bi[eê]n|admin|qu[aả]n tr[iị]|moderator|ban qu[aả]n tr[iị])\b/i;
const MSG = { 1: 'published', 0: 'pending', 2: 'blocked' };

const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((x) => x.toString(16).padStart(2, '0')).join('');
async function isAdmin(env, key) {
  if (!key || String(key).length < 16) return false;
  const row = await env.DB.prepare("SELECT v FROM settings WHERE k = 'comment_admin'").first().catch(() => null);
  return !!row && row.v === (await sha(String(key)));
}
const pageUrl = (p) => p === 'home' ? 'https://bienac.com/#request' : p.startsWith('v/') ? `https://bienac.com/${p}/#comments` : `https://bienac.com/bai-viet/${p.slice(5)}/#comments`;
const out = (r, me) => ({ id: r.id, parent: r.parent, name: r.name, avatar: r.avatar, body: r.body, ts: r.ts, admin: !!r.admin, ...(r.status === 0 ? { pending: true } : {}), ...(me && r.who === me ? { mine: true } : {}) });

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ ok: false, items: [] }, 503);
  const u = new URL(request.url);
  if (u.searchParams.get('admin')) {
    if (!(await isAdmin(env, request.headers.get('x-admin-key')))) return json({ ok: false }, 403);
    const rows = await env.DB.prepare('SELECT * FROM comments ORDER BY id DESC LIMIT 300').all();
    return json({ ok: true, items: rows.results.map((r) => ({ ...out(r), page: r.page, status: r.status, reason: r.reason, country: r.country, url: pageUrl(r.page) })) });
  }
  const p = u.searchParams.get('p') || '';
  if (!PAGE.test(p)) return json({ ok: false, items: [] }, 400);
  const me = await who(request, 'cmt');
  const rows = await env.DB.prepare('SELECT * FROM comments WHERE page = ?1 AND (status = 1 OR (status = 0 AND who = ?2)) ORDER BY ts ASC LIMIT 500').bind(p, me).all().catch(() => null);
  return json({ ok: !!rows, items: rows ? rows.results.map((r) => out(r, me)) : [] });
}

export async function onRequestPost({ request, env }) {
  if (!env.DB || !sameSite(request) || !human(request)) return json({ ok: false }, 403);
  let f; try { f = await request.json(); } catch { return json({ ok: false }, 400); }

  // Bien quản lý bình luận.
  if (f.act) {
    if (!(await isAdmin(env, f.key))) return json({ ok: false }, 403);
    const id = Number(f.id);
    if (f.act === 'delete') await env.DB.prepare('DELETE FROM comments WHERE id = ?1 OR parent = ?1').bind(id).run();
    else if (f.act === 'hide') await env.DB.prepare('UPDATE comments SET status = 3 WHERE id = ?').bind(id).run();
    else if (f.act === 'show') await env.DB.prepare('UPDATE comments SET status = 1 WHERE id = ?').bind(id).run();
    else return json({ ok: false }, 400);
    return json({ ok: true });
  }

  if (f.website) return json({ ok: true, status: 'published', item: null });   // ô bẫy: máy spam điền vào
  const p = String(f.p || '');
  if (!PAGE.test(p)) return json({ ok: false, error: 'page' }, 400);
  const body = String(f.body || '').replace(/\r/g, '').replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').replace(/\n{3,}/g, '\n\n').trim().slice(0, 2000);
  if (body.length < 2) return json({ ok: false, error: 'empty' }, 400);
  const admin = f.key ? await isAdmin(env, f.key) : false;
  if (f.key && !admin) return json({ ok: false, error: 'key' }, 403);
  let name = admin ? 'Bienac' : clean(f.name, 40) || 'Người xem';
  if (!admin && RESERVED.test(name)) return json({ ok: false, error: 'name' }, 400);
  const avatar = admin ? 'bienac' : AV.has(f.avatar) ? f.avatar : AVATARS[0];
  const me = await who(request, 'cmt'), now = Date.now();

  // Trả lời: chỉ một tầng (trả lời một câu trả lời thì gắn vào bình luận gốc).
  let parent = 0;
  if (f.parent) {
    const par = await env.DB.prepare('SELECT id, parent FROM comments WHERE id = ? AND page = ? AND status IN (0, 1)').bind(Number(f.parent), p).first().catch(() => null);
    if (!par) return json({ ok: false, error: 'parent' }, 404);
    parent = par.parent || par.id;
  }

  if (!admin) {
    // Giới hạn: mỗi người 4 bình luận / 5 phút và 30 / ngày; cả trang 300 / giờ. Không gửi trùng y hệt trong ngày.
    const lim = await env.DB.prepare(`SELECT SUM(who = ?1 AND ts > ?2) AS m5, SUM(who = ?1) AS d1, SUM(ts > ?4) AS h1, SUM(who = ?1 AND body = ?5) AS dup
        FROM comments WHERE ts > ?3`).bind(me, now - 300000, now - 86400000, now - 3600000, body).first().catch(() => null);
    if (lim && lim.dup) return json({ ok: false, error: 'dup' }, 409);
    if (lim && (lim.m5 >= 4 || lim.d1 >= 30 || lim.h1 >= 300)) return json({ ok: false, error: 'rate' }, 429);
  }

  const mod = admin ? { verdict: 'ok', reason: '' } : await moderate(env, name, body);
  const status = mod.verdict === 'ok' ? 1 : mod.verdict === 'hold' ? 0 : 2;
  const country = (request.cf && request.cf.country) || '';
  const r = await env.DB.prepare('INSERT INTO comments (page, parent, name, avatar, body, status, reason, admin, ts, who, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(p, parent, name, avatar, body, status, mod.reason, admin ? 1 : 0, now, me, country).run();
  if (status === 2) return json({ ok: false, error: 'blocked' }, 422);
  const item = out({ id: r.meta.last_row_id, parent, name, avatar, body, ts: now, admin, status, who: me }, me);
  // Trình duyệt người gửi chuyển thông báo tới hộp thư Bienac (FormSubmit chặn yêu cầu từ máy chủ Cloudflare).
  const payload = admin ? null : {
    _subject: `${status === 0 ? 'Bình luận chờ duyệt' : 'Bình luận mới'} · ${name}`, _template: 'box', _captcha: 'false',
    'Tên': name, 'Bình luận': body, 'Trang': pageUrl(p), 'Trạng thái': status === 0 ? `Chờ duyệt (${mod.reason}) · duyệt tại https://bienac.com/admin/comments/` : 'Đã hiện', 'Quốc gia': country,
  };
  return json({ ok: true, status: MSG[status], item, payload });
}

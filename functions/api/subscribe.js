// Đăng ký nhận tin: POST {email, src}. Lưu địa chỉ vào D1 (bảng subscribers).
// Địa chỉ mới: trả về payload FormSubmit để trình duyệt người đăng ký gửi đi (như /api/order):
// Bien nhận thư báo, người đăng ký nhận thư cảm ơn tự động (_autoresponse).
// Bien xuất danh sách khi cần báo tin (mở cửa hàng, video mới).
import { sameSite, human, who, json, clean } from '../../lib/guard.js';

const WELCOME = `Chào bạn,

Cảm ơn bạn đã đăng ký nhận tin từ Bienac. Khi có video mới hoặc khi cửa hàng mở, mình sẽ gửi thư báo. Ngoài ra không gửi gì khác, và địa chỉ của bạn không được chia sẻ cho ai.

Trong lúc chờ, bạn có thể xem video trên kênh: https://youtube.com/@bienac
hoặc thử các ứng dụng khoa học trên https://bienac.com

Không muốn nhận thư nữa thì bạn nhắn một dòng qua https://bienac.com/email là xong.

Biên, kênh Bienac`;

export async function onRequestPost({ request, env }) {
  if (!env.DB || !sameSite(request) || !human(request)) return json({ ok: false }, 403);
  let f; try { f = await request.json(); } catch { return json({ ok: false }, 400); }
  if (f.website) return json({ ok: true });                       // ô bẫy
  const email = String(f.email || '').trim().toLowerCase().slice(0, 160);
  if (!/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/.test(email)) return json({ ok: false, error: 'email' }, 400);
  const me = await who(request, 'sub'), now = Date.now();
  const lim = await env.DB.prepare('SELECT SUM(who = ?1 AND ts > ?2) AS mine, SUM(ts > ?3) AS all1h FROM subscribers').bind(me, now - 86400000, now - 3600000).first().catch(() => null);
  if (lim && (lim.mine >= 5 || lim.all1h >= 200)) return json({ ok: false, error: 'rate' }, 429);
  const src = clean(f.src, 30);
  const r = await env.DB.prepare('INSERT OR IGNORE INTO subscribers (email, ts, src, country, who) VALUES (?, ?, ?, ?, ?)')
    .bind(email, now, src, (request.cf && request.cf.country) || '', me).run();
  if (!(r && r.meta && r.meta.changes)) return json({ ok: true });   // đã đăng ký từ trước: không gửi thư lần nữa
  return json({ ok: true, payload: {
    email,
    'Nguồn': src || 'web',
    _subject: `Bienac: có người đăng ký nhận tin (${src || 'web'})`,
    _template: 'table',
    _captcha: 'false',
    _autoresponse: WELCOME,
  } });
}

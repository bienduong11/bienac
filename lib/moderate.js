// Kiểm duyệt tự động cho bình luận (functions/api/comments.js).
// Hai lớp: (1) danh sách từ tục/xúc phạm tiếng Việt + tiếng Anh, bắt cả kiểu viết tắt, cách chữ, lặp chữ;
// (2) Workers AI (binding AI trong wrangler.toml) đọc cả câu để bắt xúc phạm, thù ghét, tình dục, đe dọa, quảng cáo rác.
// Kết quả: { verdict: 'ok' | 'hold' | 'block', reason }.

// Từ có dấu: so trên chữ giữ nguyên dấu (bỏ dấu thì "lồn" trùng "lớn", "đĩ" trùng "đi", "buồi" trùng "buổi"…).
const VI_WORDS = new Set(['lồn', 'buồi', 'cặc', 'cặk', 'đĩ', 'địt', 'đụ', 'đéo', 'lìn', 'đjt', 'đkm', 'đcm', 'đmm', 'đm']);
// Cụm trùng nghĩa bình thường ("ba que tính", "con bò đỏ", "cây chó đẻ răng cưa", "óc bò") không để ở đây: AI đọc ngữ cảnh.
const VI_PHRASES = [
  'óc chó', 'não chó', 'não lợn', 'não bò', 'mặt lồn', 'ngu như chó', 'ngu như bò', 'ngu như lợn',
  'đồ chó', 'thằng chó', 'con chó cái', 'đồ súc vật', 'con mẹ mày', 'đồ ngu', 'thằng ngu', 'con ngu', 'mày ngu', 'ngu vãi',
  'đồ khốn', 'thằng khốn', 'cút mẹ', 'vãi lồn', 'vãi cả lồn', 'đầu buồi', 'con đĩ', 'đồ đĩ', 'đồ chó đẻ', 'thằng chó đẻ', 'đồ rác rưởi', 'đồ mất dạy', 'thằng mất dạy',
  'đi chết đi', 'chết cha mày', 'dốt như bò', 'dốt như chó', 'bọn mọi', 'lũ mọi',
];
// Viết tắt / tiếng Anh: so trên chữ đã bỏ dấu và gộp chữ lặp. Chỉ những dạng KHÔNG trùng chữ thường gặp
// (bỏ "lon" = lớn, "cac" = các, "deo" = đeo, "buoi" = buổi, "dm" = đề-xi-mét, "vl" = vật lý, "cc"…: để AI đọc ngữ cảnh).
const ASCII_TOKENS = new Set([
  'dmm', 'dcm', 'dkm', 'dmcs', 'dcmm', 'vcl', 'vkl', 'vcc', 'clm', 'clgt', 'cmm', 'loz', 'djt', 'ditme', 'dume', 'duma', 'dmvl',
  'ncl', 'occho', 'oclon',
  'fuck', 'fck', 'fuk', 'fucking', 'fucker', 'motherfucker', 'shit', 'bitch', 'cunt', 'asshole', 'bastard', 'whore', 'slut',
  'nigger', 'nigga', 'faggot', 'retard', 'retarded', 'stfu', 'dickhead', 'pussy',
]);

const strip = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const squeeze = (s) => s.replace(/(.)\1+/gu, '$1');
const LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', '*': 'o' };

// Trả về từ vi phạm đầu tiên (rỗng nếu sạch).
export function wordFilter(text) {
  const low = String(text || '').normalize('NFC').toLowerCase();
  const spaced = ' ' + low.replace(/[^\p{L}\p{N}]+/gu, ' ').replace(/\s+/g, ' ').trim() + ' ';
  for (const p of VI_PHRASES) if (spaced.includes(' ' + p + ' ')) return p;
  // Chữ số/ký hiệu thay chữ cái; ghép các chữ cái lẻ đứng cạnh nhau ("đ m", "v.c.l", "l*n" → "lon"/"lồn").
  const leet = low.replace(/[013457@$*]/g, (c) => LEET[c]);
  const toks = leet.replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean);
  const joined = []; let run = '';
  for (const t of toks) { if ([...t].length === 1) run += t; else { if (run) joined.push(run); run = ''; joined.push(t); } }
  if (run) joined.push(run);
  for (const t of joined) {
    const sq = squeeze(t);
    if (VI_WORDS.has(t) || VI_WORDS.has(sq)) return t;
    if (/^đ+[ck]?m+$/.test(t)) return t;                 // đm, đmm, đcm, đkm (có chữ đ thì chắc chắn là chửi)
    if (ASCII_TOKENS.has(squeeze(strip(t))) || ASCII_TOKENS.has(strip(t))) return t;
  }
  return '';
}

// Link, số điện thoại, email: thường là quảng cáo/lừa đảo → giữ lại chờ Bien duyệt.
const LINK_RE = /(https?:\/\/|www\.|\b[\w-]+\.(com|net|org|vn|io|xyz|top|info|me|link|ly|gg|co|shop|site|online|club|app)\b|t\.me\/|zalo\.me)/i;
export const hasLink = (s) => LINK_RE.test(String(s).replace(/(https?:\/\/)?(www\.)?bienac\.com[^\s]*/gi, ' '));
export const hasContact = (s) => /(\b0\d{9}\b|\+84\s?\d{9}|\b\d{3}[ .-]\d{3}[ .-]\d{4}\b|[\w.+-]+@[\w-]+\.[\w.]+)/.test(s);

const PROMPT = `Bạn là bộ kiểm duyệt bình luận cho kênh YouTube khoa học và lịch sử tiếng Việt "Bienac" (trang bienac.com).
Đọc tên người viết và bình luận, rồi quyết định có được hiện công khai không.

CHO PHÉP (ok): khen, chê, tranh luận, phản biện gay gắt nhưng lịch sự; câu hỏi; góp ý sai sót; nói về chiến tranh, bom nguyên tử, chất độc, bệnh tật, cái chết, tôn giáo, chính trị như một chủ đề khoa học/lịch sử; từ lóng nhẹ, đùa vui; viết sai chính tả, không dấu; tiếng nước ngoài.
CHẶN (block):
- chửi tục, văng tục (kể cả viết tắt, viết lách luật như "đ.m", "vkl", "dkm", "l*n"), lời lẽ thô bỉ;
- xúc phạm, lăng mạ, miệt thị cá nhân (gồm Bienac, người xem khác, người nổi tiếng): "ngu", "óc chó", "đồ rác"…;
- kỳ thị, thù ghét theo dân tộc, vùng miền, tôn giáo, giới tính, xu hướng tính dục, khuyết tật; từ miệt thị nhóm người;
- nội dung tình dục, gạ gẫm;
- đe dọa, kích động bạo lực, cổ xúy tự hại;
- quảng cáo rác, lừa đảo, cờ bạc, cho vay, kiếm tiền online, mời vào nhóm.
Không chắc chắn thì chọn ok.

Trả lời DUY NHẤT một dòng JSON: {"ok": true} hoặc {"ok": false, "reason": "<một trong: profanity, insult, hate, sexual, threat, spam>"}`;

const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast'];
const timeout = (ms) => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));

export async function aiCheck(env, name, body) {
  if (!env.AI) return null;
  const user = `Tên: ${name}\nBình luận:\n"""\n${body}\n"""`;
  for (const model of MODELS) {
    try {
      const r = await Promise.race([
        env.AI.run(model, { messages: [{ role: 'system', content: PROMPT }, { role: 'user', content: user }], max_tokens: 40, temperature: 0 }),
        timeout(8000),
      ]);
      const txt = typeof r === 'string' ? r : r && (typeof r.response === 'string' ? r.response : JSON.stringify(r.response || ''));
      const m = String(txt || '').match(/\{[^{}]*\}/);
      if (!m) continue;
      const j = JSON.parse(m[0]);
      if (typeof j.ok !== 'boolean') continue;
      return { ok: j.ok, reason: j.ok ? '' : String(j.reason || 'ai').slice(0, 20), model };
    } catch (e) { /* thử mô hình kế */ }
  }
  return null;
}

export async function moderate(env, name, body) {
  const hit = wordFilter(name + ' \n ' + body);
  if (hit) return { verdict: 'block', reason: 'word:' + hit.slice(0, 20) };
  if (hasLink(body) || hasLink(name)) return { verdict: 'hold', reason: 'link' };
  if (hasContact(body)) return { verdict: 'hold', reason: 'contact' };
  // Link về chính bienac.com là hợp lệ: bỏ trước khi đưa AI đọc, kẻo AI tưởng là quảng cáo.
  const text = body.replace(/(https?:\/\/)?(www\.)?bienac\.com[^\s]*/gi, ' ').trim();
  if (!text) return { verdict: 'ok', reason: '' };
  const ai = await aiCheck(env, name, text);
  if (!ai) return { verdict: 'hold', reason: 'ai-unavailable' };
  return ai.ok ? { verdict: 'ok', reason: '' } : { verdict: 'block', reason: 'ai:' + ai.reason };
}

// Bình luận bienac.com (thay giscus từ 11/12/2026). Không cần tài khoản.
// Dùng: <div class="cmt" id="comments" data-page="v/<slug>"></div> + <script src="/js/comments.js" defer></script>
// Máy chủ: functions/api/comments.js (kiểm duyệt tự động ở lib/moderate.js).
// Biểu tượng hình đại diện: Lucide (lucide.dev), giấy phép ISC.
(function () {
  'use strict';
  var AV = {"atom":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><path d=\"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5\"/><path d=\"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5\"/>","dna":"<path d=\"m10 16 1.5 1.5\"/><path d=\"m14 8-1.5-1.5\"/><path d=\"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993\"/><path d=\"m16.5 10.5 1 1\"/><path d=\"m17 6-2.891-2.891\"/><path d=\"M2 15c6.667-6 13.333 0 20-6\"/><path d=\"m20 9 .891.891\"/><path d=\"M3.109 14.109 4 15\"/><path d=\"m6.5 12.5 1 1\"/><path d=\"m7 18 2.891 2.891\"/><path d=\"M9 22c1.798-1.998 2.518-3.995 2.807-5.993\"/>","orbit":"<path d=\"M20.341 6.484A10 10 0 0 1 10.266 21.85\"/><path d=\"M3.659 17.516A10 10 0 0 1 13.74 2.152\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","rocket":"<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"/><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"/>","telescope":"<path d=\"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44\"/><path d=\"m13.56 11.747 4.332-.924\"/><path d=\"m16 21-3.105-6.21\"/><path d=\"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z\"/><path d=\"m6.158 8.633 1.114 4.456\"/><path d=\"m8 21 3.105-6.21\"/><circle cx=\"12\" cy=\"13\" r=\"2\"/>","microscope":"<path d=\"M6 18h8\"/><path d=\"M3 22h18\"/><path d=\"M14 22a7 7 0 1 0 0-14h-1\"/><path d=\"M9 14h2\"/><path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\"/><path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\"/>","flask":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","magnet":"<path d=\"m12 15 4 4\"/><path d=\"M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z\"/><path d=\"m5 8 4 4\"/>","zap":"<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\"/>","gem":"<path d=\"M10.5 3 8 9l4 13 4-13-2.5-6\"/><path d=\"M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z\"/><path d=\"M2 9h20\"/>","flame":"<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\"/>","leaf":"<path d=\"M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20\"/><path d=\"M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13\"/>","flower":"<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><path d=\"M12 10v12\"/><path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5\"/><path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5\"/>","sprout":"<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\"/><path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\"/><path d=\"M5 21h14\"/>","fish":"<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6s6.06 2.54 7 6c-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6\"/><path d=\"M18 12v.5\"/><path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\"/><path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\"/><path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\"/><path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\"/>","bird":"<path d=\"M16 7h.01\"/><path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\"/><path d=\"m20 7 2 .5-2 .5\"/><path d=\"M10 18v3\"/><path d=\"M14 17.75V21\"/><path d=\"M7 18a6 6 0 0 0 3.84-10.61\"/>","cat":"<path d=\"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7s4.72.23 6.5 2.23A9 9 0 0 1 12 5\"/><path d=\"M8 14v.5\"/><path d=\"M16 14v.5\"/><path d=\"M11.25 16.25h1.5L12 17z\"/>","dog":"<path d=\"M11.25 16.25h1.5L12 17z\"/><path d=\"M16 14v.5\"/><path d=\"M4.42 11.247A13.2 13.2 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309\"/><path d=\"M8 14v.5\"/><path d=\"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.5 7.5 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5\"/>","rabbit":"<path d=\"M13 16a3 3 0 0 1 2.24 5\"/><path d=\"M18 12h.01\"/><path d=\"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3\"/><path d=\"M20 8.54V4a2 2 0 1 0-4 0v3\"/><path d=\"M7.612 12.524a3 3 0 1 0-1.6 4.3\"/>","turtle":"<path d=\"m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4z\"/><path d=\"M4.82 7.9 8 10\"/><path d=\"M15.18 7.9 12 10\"/><path d=\"M16.93 10H20a2 2 0 0 1 0 4H2\"/>","squirrel":"<path d=\"M15.236 22a3 3 0 0 0-2.2-5\"/><path d=\"M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4\"/><path d=\"M18 13h.01\"/><path d=\"M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10\"/>","panda":"<path d=\"M11.25 17.25h1.5L12 18z\"/><path d=\"m15 12 2 2\"/><path d=\"M17.902 6.599a8 8 0 0 0-.5-.5\"/><path d=\"M2 14.5C2 19.47 6.48 22 12 22s10-2.53 10-7.5a10 10 0 0 0-1.3-4.83 4.5 4.5 0 1 0-7.05-5.5 8 8 0 0 0-3.3 0 4.5 4.5 0 1 0-7.04 5.5A10 10 0 0 0 2 14.5\"/><path d=\"M6.099 6.599a8 8 0 0 1 .5-.5\"/><path d=\"m9 12-2 2\"/>","shell":"<path d=\"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44\"/>","feather":"<path d=\"M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z\"/><path d=\"M16 8 2 22\"/><path d=\"M17.488 15H9\"/>","book":"<path d=\"M12 5v16\"/><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/>","scroll":"<path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/>","hourglass":"<path d=\"M5 22h14\"/><path d=\"M5 2h14\"/><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>","landmark":"<path d=\"M10 18v-7\"/><path d=\"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2z\"/>","waves":"<path d=\"M2 12q2.5 2 5 0t5 0 5 0 5 0\"/><path d=\"M2 19q2.5 2 5 0t5 0 5 0 5 0\"/><path d=\"M2 5q2.5 2 5 0t5 0 5 0 5 0\"/>","snowflake":"<path d=\"m10 20-1.25-2.5L6 18\"/><path d=\"M10 4 8.75 6.5 6 6\"/><path d=\"m14 20 1.25-2.5L18 18\"/><path d=\"m14 4 1.25 2.5L18 6\"/><path d=\"m17 21-3-6h-4\"/><path d=\"m17 3-3 6 1.5 3\"/><path d=\"M2 12h6.5L10 9\"/><path d=\"m20 10-1.5 2 1.5 2\"/><path d=\"M22 12h-6.5L14 15\"/><path d=\"m4 10 1.5 2L4 14\"/><path d=\"m7 21 3-6-1.5-3\"/><path d=\"m7 3 3 6h4\"/>","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"/><path d=\"M20 2v4\"/><path d=\"M22 4h-4\"/><circle cx=\"4\" cy=\"20\" r=\"2\"/>"};
  var NAMES = Object.keys(AV);
  // Mỗi biểu tượng một màu, theo bảng màu chủ đề của trang chủ.
  var COLORS = ['55,240,207', '139,156,255', '255,181,71', '111,224,122', '255,122,107', '232,205,130'];
  var KEY = 'bienac-cmt', ADMIN = 'bienac-admin-key';
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var me = {}; try { me = JSON.parse(store.get(KEY) || '{}') || {}; } catch (e) {}
  if (!AV[me.avatar]) me.avatar = NAMES[Math.floor(Math.random() * NAMES.length)];
  var adminKey = store.get(ADMIN) || '';

  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function face(name, size) {
    size = size || 36;
    if (name === 'bienac') return '<span class="cmt-av cmt-av-bienac" style="width:' + size + 'px;height:' + size + 'px"><img src="/assets/logo-192.webp" alt="" width="' + size + '" height="' + size + '"></span>';
    var i = NAMES.indexOf(name); if (i < 0) i = 0;
    var c = COLORS[i % COLORS.length];
    return '<span class="cmt-av" style="--c:' + c + ';width:' + size + 'px;height:' + size + 'px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + AV[NAMES[i]] + '</svg></span>';
  }
  function ago(ts) {
    var s = (Date.now() - ts) / 1000;
    if (s < 60) return 'vừa xong';
    if (s < 3600) return Math.floor(s / 60) + ' phút trước';
    if (s < 86400) return Math.floor(s / 3600) + ' giờ trước';
    if (s < 86400 * 30) return Math.floor(s / 86400) + ' ngày trước';
    var d = new Date(ts); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }
  var ERR = {
    blocked: 'Bình luận có từ ngữ chưa phù hợp nên chưa đăng được. Bạn sửa lại giúp mình nhé.',
    rate: 'Bạn gửi hơi nhanh, đợi một lát rồi gửi tiếp nhé.',
    dup: 'Bạn đã gửi bình luận này rồi.',
    name: 'Tên này dành riêng cho kênh, bạn chọn tên khác nhé.',
    empty: 'Bạn chưa viết gì.',
  };

  function formHtml(reply, ph) {
    return '<form class="cmt-form' + (reply ? ' cmt-form-reply' : '') + '" novalidate>' +
      (adminKey ? '<p class="cmt-as">Đang viết dưới tên <b>Bienac</b></p>' :
      '<div class="cmt-who">' +
        '<button type="button" class="cmt-pick" aria-label="Chọn hình đại diện" aria-expanded="false">' + face(me.avatar, 40) + '<span class="cmt-pick-dot" aria-hidden="true">✎</span></button>' +
        '<input class="cmt-name" name="name" maxlength="40" autocomplete="nickname" placeholder="Tên của bạn" value="' + esc(me.name || '') + '">' +
      '</div>' +
      '<div class="cmt-grid" hidden role="listbox" aria-label="Hình đại diện">' + NAMES.map(function (n) { return '<button type="button" role="option" data-av="' + n + '" aria-label="' + n + '" aria-selected="' + (n === me.avatar) + '">' + face(n, 40) + '</button>'; }).join('') + '</div>') +
      '<textarea class="cmt-body" name="body" rows="' + (reply ? 2 : 3) + '" maxlength="2000" placeholder="' + (reply ? 'Viết câu trả lời…' : esc(ph || 'Viết bình luận…')) + '"></textarea>' +
      '<input class="cmt-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="cmt-actions"><p class="cmt-msg" role="status"></p>' +
      (reply ? '<button type="button" class="cmt-cancel">Hủy</button>' : '') +
      '<button type="submit" class="cmt-send">Gửi</button></div>' +
    '</form>';
  }

  function itemHtml(c, replies) {
    return '<article class="cmt-item' + (c.pending ? ' is-pending' : '') + '" data-id="' + c.id + '">' + face(c.avatar) +
      '<div class="cmt-main"><p class="cmt-head"><b class="cmt-n">' + esc(c.name) + '</b>' + (c.admin ? '<span class="cmt-badge">Tác giả</span>' : '') +
      '<time datetime="' + new Date(c.ts).toISOString() + '">' + ago(c.ts) + '</time></p>' +
      '<p class="cmt-text">' + esc(c.body).replace(/\n/g, '<br>') + '</p>' +
      (c.pending ? '<p class="cmt-pend">Đang chờ duyệt, chỉ bạn thấy</p>' : '') +
      '<div class="cmt-tools">' + (c.pending ? '' : '<button type="button" class="cmt-reply" data-reply="' + (c.parent || c.id) + '">Trả lời</button>') +
      (adminKey ? '<button type="button" class="cmt-hide" data-hide="' + c.id + '">Ẩn</button>' : '') + '</div>' +
      (replies ? '<div class="cmt-replies">' + replies.map(function (r) { return itemHtml(r); }).join('') + '</div><div class="cmt-reply-slot"></div>' : '') +
      '</div></article>';
  }

  function mount(box) {
    var page = box.getAttribute('data-page');
    var items = [], shown = 20;
    box.innerHTML = '<h2 class="cmt-title">Bình luận <span class="cmt-count"></span></h2>' + formHtml(false, box.getAttribute('data-placeholder')) + '<div class="cmt-list" aria-live="polite"></div><button type="button" class="cmt-more" hidden>Xem thêm bình luận</button>';
    var list = box.querySelector('.cmt-list'), more = box.querySelector('.cmt-more');

    function render() {
      var tops = items.filter(function (c) { return !c.parent; }).sort(function (a, b) { return b.ts - a.ts; });
      var kids = {}; items.forEach(function (c) { if (c.parent) (kids[c.parent] = kids[c.parent] || []).push(c); });
      var vis = items.filter(function (c) { return !c.pending; }).length;
      box.querySelector('.cmt-count').textContent = vis ? vis : '';
      list.innerHTML = tops.length ? tops.slice(0, shown).map(function (c) { return itemHtml(c, (kids[c.id] || []).sort(function (a, b) { return a.ts - b.ts; })); }).join('')
        : '<p class="cmt-empty">Chưa có bình luận. Bạn là người đầu tiên nhé.</p>';
      more.hidden = tops.length <= shown;
    }
    more.onclick = function () { shown += 20; render(); };

    function bind(form, parent) {
      var pick = form.querySelector('.cmt-pick'), grid = form.querySelector('.cmt-grid');
      if (pick) {
        pick.onclick = function () { grid.hidden = !grid.hidden; pick.setAttribute('aria-expanded', String(!grid.hidden)); };
        grid.onclick = function (e) {
          var b = e.target.closest('[data-av]'); if (!b) return;
          me.avatar = b.getAttribute('data-av'); store.set(KEY, JSON.stringify(me));
          document.querySelectorAll('.cmt-pick').forEach(function (p) { p.innerHTML = face(me.avatar, 40) + '<span class="cmt-pick-dot" aria-hidden="true">✎</span>'; });
          document.querySelectorAll('.cmt-grid [data-av]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b || x.getAttribute('data-av') === me.avatar)); });
          grid.hidden = true; pick.setAttribute('aria-expanded', 'false');
        };
      }
      var cancel = form.querySelector('.cmt-cancel'); if (cancel) cancel.onclick = function () { form.remove(); };
      form.onsubmit = function (e) {
        e.preventDefault();
        var btn = form.querySelector('.cmt-send'), msg = form.querySelector('.cmt-msg');
        var bodyEl = form.querySelector('.cmt-body'), nameEl = form.querySelector('.cmt-name'), hp = form.querySelector('.cmt-hp');
        var body = bodyEl.value.trim(); if (body.length < 2) { msg.className = 'cmt-msg err'; msg.textContent = ERR.empty; return; }
        if (nameEl) { me.name = nameEl.value.trim().slice(0, 40); store.set(KEY, JSON.stringify(me)); }
        btn.disabled = true; msg.className = 'cmt-msg'; msg.textContent = 'Đang gửi…';
        fetch('/api/comments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p: page, parent: parent || 0, name: me.name || '', avatar: me.avatar, body: body, website: hp.value, key: adminKey || undefined }) })
          .then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (j) {
            btn.disabled = false;
            if (!j.ok) { msg.className = 'cmt-msg err'; msg.textContent = ERR[j.error] || 'Chưa gửi được. Bạn thử lại sau nhé.'; return; }
            if (j.item) items.push(j.item);
            if (j.payload) fetch('https://formsubmit.co/ajax/bienacvn@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(j.payload) }).catch(function () {});
            bodyEl.value = ''; msg.textContent = '';
            if (parent) form.remove();
            if (j.status === 'pending') { msg.className = 'cmt-msg ok'; msg.textContent = 'Đã gửi. Bình luận sẽ hiện sau khi được duyệt.'; }
            render();
          });
      };
    }
    bind(box.querySelector('.cmt-form'), 0);

    list.addEventListener('click', function (e) {
      var r = e.target.closest('[data-reply]');
      if (r) {
        var id = r.getAttribute('data-reply');
        var slot = list.querySelector('.cmt-item[data-id="' + id + '"] > .cmt-main > .cmt-reply-slot'); if (!slot) return;
        if (!slot.firstChild) { slot.innerHTML = formHtml(true); bind(slot.firstChild, +id); }
        slot.querySelector('textarea').focus();
        return;
      }
      var h = e.target.closest('[data-hide]');
      if (h) {
        var hid = +h.getAttribute('data-hide');
        fetch('/api/comments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ act: 'hide', id: hid, key: adminKey }) })
          .then(function (x) { return x.json(); }).then(function (j) { if (j.ok) { items = items.filter(function (c) { return c.id !== hid && c.parent !== hid; }); render(); } });
      }
    });

    fetch('/api/comments?p=' + encodeURIComponent(page)).then(function (r) { return r.json(); }).then(function (j) { items = j.items || []; render(); })
      .catch(function () { list.innerHTML = '<p class="cmt-empty">Chưa tải được bình luận.</p>'; });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.cmt-grid') && !e.target.closest('.cmt-pick')) box.querySelectorAll('.cmt-grid').forEach(function (g) { if (!g.hidden) { g.hidden = true; var p = g.parentNode.querySelector('.cmt-pick'); if (p) p.setAttribute('aria-expanded', 'false'); } });
    });
  }

  // Chỉ tải khi người xem cuộn gần tới (trang nhẹ hơn).
  var boxes = document.querySelectorAll('.cmt[data-page]');
  if (!('IntersectionObserver' in window)) { boxes.forEach(mount); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); mount(e.target); } }); }, { rootMargin: '800px 0px' });
  boxes.forEach(function (b) { if (location.hash === '#comments' || location.hash === '#request') mount(b); else io.observe(b); });
})();

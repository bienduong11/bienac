/* Đếm lượt mở trang (/, /v/…, /support, /email, các ứng dụng). Không cookie, không lưu IP. */
// www.bienac.com → bienac.com (giữ nguyên đường dẫn). Cách chuẩn là Redirect Rule trên Cloudflare;
// khi chưa có, chuyển bằng trình duyệt (trang nào cũng đã có thẻ canonical trỏ về bienac.com).
if (location.hostname === 'www.bienac.com') location.replace('https://bienac.com' + location.pathname + location.search + location.hash);
else (() => { try { navigator.sendBeacon('/api/hit', JSON.stringify({ p: location.pathname, r: document.referrer })); } catch {} })();

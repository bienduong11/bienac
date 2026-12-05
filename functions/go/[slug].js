import { SHOP } from '../../lib/shop-links.js';
import { record } from '../../lib/count.js';
// bienac.com/go/<tên> → sản phẩm Shopee (302), ghi lượt bấm chạy nền. Tên lạ thì về trang chủ.
export const onRequest = async (context) => {
  const name = String(context.params.slug || '').toLowerCase();
  const to = Object.prototype.hasOwnProperty.call(SHOP, name) ? SHOP[name] : null;
  if (!to) return new Response(null, { status: 302, headers: { Location: '/', 'Cache-Control': 'no-store' } });
  record(context, '/go/' + name, 'shop', context.request.headers.get('referer') || '');
  return new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
};

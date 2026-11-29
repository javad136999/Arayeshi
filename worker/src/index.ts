interface D1Database { prepare(query: string): D1PreparedStatement; batch(statements: D1PreparedStatement[]): Promise<unknown>; }
interface D1PreparedStatement { bind(...values: unknown[]): D1PreparedStatement; first<T = unknown>(): Promise<T | null>; all<T = unknown>(): Promise<{ results: T[] }>; run(): Promise<unknown>; }
interface KVNamespace { get<T = unknown>(key: string, type?: 'json'): Promise<T | null>; put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>; delete(key: string): Promise<void>; }
interface R2Bucket { put(key: string, value: ReadableStream, options?: { httpMetadata?: { contentType?: string } }): Promise<unknown>; get(key: string): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string } } | null>; }

export interface Env {
  DB: D1Database;
  CACHE: KVNamespace;
  PRODUCTS_BUCKET?: R2Bucket;
  ALLOWED_ORIGIN?: string;
  ADMIN_TOKEN?: string;
}

type ProductRow = Record<string, any> & { id: string; name: string; price: number; specs_json?: string; colors_json?: string; stock?: number };
type Product = ProductRow & { specs: string[]; colors: string[]; stock: number };

const json = (data: unknown, status = 200, headers: HeadersInit = {}) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
const cors = (origin: string, allowed: string): Record<string, string> => origin && (allowed === '*' || origin === allowed) ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Max-Age': '86400' } : {};
const parse = (row: ProductRow): Product => ({ ...row, specs: JSON.parse(String(row.specs_json || '[]')), colors: JSON.parse(String(row.colors_json || '[]')), stock: Number(row.stock || 0), specs_json: undefined, colors_json: undefined, is_active: Boolean(row.is_active) });
const productQuery = `SELECT p.*, c.name AS category, i.stock FROM products p JOIN categories c ON c.id = p.category_id LEFT JOIN inventory i ON i.product_id = p.id`;

async function products(request: Request, env: Env) {
  const url = new URL(request.url);
  const id = url.pathname.match(/^\/api\/products\/([^/]+)$/)?.[1];
  if (request.method === 'GET') {
    if (id) {
      const cached = await env.CACHE.get(`product:${id}`, 'json');
      if (cached) return json(cached, 200, { 'Cache-Control': 'public, max-age=60' });
      const row = await env.DB.prepare(`${productQuery} WHERE p.id = ? AND p.is_active = 1 LIMIT 1`).bind(id).first<ProductRow>();
      if (!row) return json({ error: 'محصول پیدا نشد' }, 404);
      const result = parse(row); await env.CACHE.put(`product:${id}`, JSON.stringify(result), { expirationTtl: 300 });
      return json(result, 200, { 'Cache-Control': 'public, max-age=60' });
    }
    const category = url.searchParams.get('category'); const q = url.searchParams.get('q'); const limit = Math.min(Number(url.searchParams.get('limit') || 50), 100); const offset = Math.max(Number(url.searchParams.get('offset') || 0), 0);
    const clauses = ['p.is_active = 1']; const binds: unknown[] = [];
    if (category && category !== 'همه') { clauses.push('c.name = ?'); binds.push(category); }
    if (q) { clauses.push('(p.name LIKE ? OR p.short_description LIKE ? OR p.type LIKE ?)'); binds.push(`%${q}%`, `%${q}%`, `%${q}%`); }
    const rows = await env.DB.prepare(`${productQuery} WHERE ${clauses.join(' AND ')} ORDER BY p.created_at DESC LIMIT ? OFFSET ?`).bind(...binds, limit, offset).all<ProductRow>();
    const result = rows.results.map(parse); return json({ products: result, count: result.length, offset, limit }, 200, { 'Cache-Control': 'public, max-age=60' });
  }
  const admin = request.headers.get('Authorization') === `Bearer ${env.ADMIN_TOKEN}` && Boolean(env.ADMIN_TOKEN);
  if (!admin) return json({ error: 'دسترسی مدیر لازم است' }, 401);
  if (request.method === 'DELETE' && id) { await env.DB.prepare('UPDATE products SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?').bind(id).run(); await env.CACHE.delete(`product:${id}`); await env.CACHE.delete('products:list'); return json({ success: true }); }
  if (request.method === 'POST' || (request.method === 'PUT' && id)) {
    const body = await request.json<Record<string, unknown>>(); const productId = id || String(body.id || crypto.randomUUID());
    const values = [productId, body.name, body.slug || productId, body.category_id || 'makeup', body.type || 'محصول زیبایی', Number(body.price || 0), body.compare_at ? Number(body.compare_at) : null, Number(body.rating || 0), Number(body.reviews || 0), body.image || '', body.accent || '#ead9d4', body.badge || null, body.short_description || '', body.description || '', JSON.stringify(body.specs || []), JSON.stringify(body.colors || []), body.purchase_url || '#connect-shopify'];
    if (request.method === 'POST') await env.DB.prepare('INSERT INTO products (id,name,slug,category_id,type,price,compare_at,rating,reviews,image,accent,badge,short_description,description,specs_json,colors_json,purchase_url) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(...values).run();
    else await env.DB.prepare('UPDATE products SET name=?,slug=?,category_id=?,type=?,price=?,compare_at=?,rating=?,reviews=?,image=?,accent=?,badge=?,short_description=?,description=?,specs_json=?,colors_json=?,purchase_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(...values.slice(1), productId).run();
    await env.DB.prepare('INSERT INTO inventory (product_id,stock) VALUES (?,?) ON CONFLICT(product_id) DO UPDATE SET stock=excluded.stock,updated_at=CURRENT_TIMESTAMP').bind(productId, Number(body.stock || 0)).run(); await env.CACHE.delete(`product:${productId}`); await env.CACHE.delete('products:list'); return json({ success: true, id: productId }, request.method === 'POST' ? 201 : 200);
  }
  return json({ error: 'متد پشتیبانی نمی‌شود' }, 405);
}

async function order(request: Request, env: Env) {
  if (request.method !== 'POST') return json({ error: 'متد پشتیبانی نمی‌شود' }, 405);
  const body = await request.json<{ customer_name:string; customer_phone:string; customer_address:string; items:{product_id:string; quantity:number}[] }>();
  if (!body.customer_name || !body.customer_phone || !body.customer_address || !body.items?.length) return json({ error: 'اطلاعات سفارش ناقص است' }, 400);
  const ids = body.items.map(item => item.product_id); const placeholders = ids.map(() => '?').join(','); const rows = await env.DB.prepare(`${productQuery} WHERE p.id IN (${placeholders}) AND p.is_active = 1`).bind(...ids).all<ProductRow>(); const map = new Map(rows.results.map((row: ProductRow) => [String(row.id), parse(row)]));
  let total = 0; const normalized = body.items.map((item: { product_id: string; quantity: number }) => { const p = map.get(item.product_id); if (!p) throw new Error('محصول نامعتبر'); const quantity = Math.max(1, Math.floor(item.quantity)); if (quantity > Number(p.stock)) throw new Error(`موجودی ${p.name} کافی نیست`); total += Number(p.price) * quantity; return { ...item, quantity, product:p }; });
  const orderId = `ord_${crypto.randomUUID().replaceAll('-', '').slice(0, 16)}`; const statements = [env.DB.prepare('INSERT INTO orders (id,total,customer_name,customer_phone,customer_address) VALUES (?,?,?,?,?)').bind(orderId,total,body.customer_name,body.customer_phone,body.customer_address), ...normalized.map(item => env.DB.prepare('INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price) VALUES (?,?,?,?,?)').bind(orderId,item.product_id,item.product.name,item.quantity,item.product.price)), ...normalized.map(item => env.DB.prepare('UPDATE inventory SET stock=stock-?,updated_at=CURRENT_TIMESTAMP WHERE product_id=?').bind(item.quantity,item.product_id))]; await env.DB.batch(statements); return json({ success:true, order_id:orderId, total }, 201);
}

export default { async fetch(request: Request, env: Env): Promise<Response> { const origin = request.headers.get('Origin') || ''; const allowed = env.ALLOWED_ORIGIN || '*'; const headers = cors(origin, allowed); if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers }); const url = new URL(request.url); try { let response: Response; if (url.pathname === '/api/health') response = json({ status:'ok', service:'arayeshi-api', database:'d1', cache:'kv', storage: env.PRODUCTS_BUCKET ? 'r2' : 'pending-r2' }); else if (url.pathname.startsWith('/api/products')) response = await products(request, env); else if (url.pathname === '/api/orders') response = await order(request, env); else if (url.pathname === '/api/upload' && request.method === 'POST') { if (!env.PRODUCTS_BUCKET) return json({ error:'R2 هنوز فعال نشده است' }, 503); const file = await request.formData(); const upload = file.get('file'); if (!(upload instanceof File)) return json({ error:'فایل تصویر لازم است' },400); const key = `products/${crypto.randomUUID()}-${upload.name}`; await env.PRODUCTS_BUCKET.put(key, upload.stream(), { httpMetadata:{ contentType: upload.type } }); response = json({ success:true, key, url:`/api/assets/${key}` },201); } else if (url.pathname.startsWith('/api/assets/') && request.method === 'GET') { if (!env.PRODUCTS_BUCKET) response = json({ error:'R2 هنوز فعال نشده است' },503); else { const object = await env.PRODUCTS_BUCKET.get(url.pathname.slice('/api/assets/'.length)); response = object ? new Response(object.body, { headers:{ 'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream', 'Cache-Control':'public, max-age=31536000, immutable' } }) : json({error:'فایل پیدا نشد'},404); } } else response = json({ error:'مسیر پیدا نشد' },404); Object.entries(headers).forEach(([key,value])=>response.headers.set(key,value)); return response; } catch (error) { return json({ error: error instanceof Error ? error.message : 'خطای داخلی سرور' },500,headers); } } };

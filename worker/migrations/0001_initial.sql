PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category_id TEXT NOT NULL REFERENCES categories(id),
  type TEXT NOT NULL,
  price INTEGER NOT NULL,
  compare_at INTEGER,
  rating REAL NOT NULL DEFAULT 0,
  reviews INTEGER NOT NULL DEFAULT 0,
  image TEXT NOT NULL,
  accent TEXT NOT NULL,
  badge TEXT,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  specs_json TEXT NOT NULL DEFAULT '[]',
  colors_json TEXT NOT NULL DEFAULT '[]',
  purchase_url TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS inventory (
  product_id TEXT PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
  stock INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  role TEXT NOT NULL DEFAULT 'customer',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'pending',
  total INTEGER NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_address TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id),
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit_price INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);

INSERT OR IGNORE INTO categories (id, name, slug) VALUES
  ('makeup', 'آرایش', 'makeup'),
  ('skincare', 'مراقبت پوست', 'skincare'),
  ('electric-tools', 'ابزار برقی', 'electric-tools'),
  ('non-electric-tools', 'ابزار غیربرقی', 'non-electric-tools'),
  ('hair', 'مو', 'hair');

INSERT OR IGNORE INTO products (id, name, slug, category_id, type, price, compare_at, rating, reviews, image, accent, badge, short_description, description, specs_json, colors_json, purchase_url)
VALUES
('lipstick-velvet-01', 'رژلب ولوت مات شماره ۰۱', 'رژلب-ولوت-مات-شماره-۰۱', 'makeup', 'لب و گونه', 489000, 620000, 4.9, 126, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-2.webp', '#ecd6ce', 'پرفروش', 'رنگ تمشکی مخملی با ماندگاری بالا و بافت سبک.', 'رژلب ولوت با رنگدانه‌ی غنی و جلوه‌ی مات نرم، برای یک آرایش مرتب و ماندگار طراحی شده است.', '["بافت: مات مخملی","ماندگاری: تا ۸ ساعت","حجم: ۳.۵ گرم","مناسب برای انواع پوست"]', '["#9f2745","#cc5871","#7a223a"]', '#connect-shopify'),
('serum-glow-30', 'سرم آبرسان گلو ۳۰ میل', 'سرم-آبرسان-گلو-۳۰-میل', 'skincare', 'آبرسان', 735000, 890000, 4.8, 88, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-3.webp', '#dce7dc', 'تازه رسیده', 'آبرسان سبک روزانه با هیالورونیک اسید و نیاسینامید.', 'فرمول سبک سرم گلو به روتین روزانه کمک می‌کند تا پوست نرم‌تر، شفاف‌تر و متعادل‌تر به نظر برسد.', '["ترکیبات کلیدی: هیالورونیک اسید، نیاسینامید","بافت: ژل-سرم","حجم: ۳۰ میل","فاقد تست حیوانی"]', '[]', '#connect-shopify'),
('silk-straightener-pro', 'اتو مو سرامیکی Silk Pro', 'اتو-مو-سرامیکی-silk-pro', 'electric-tools', 'اتو مو', 2890000, 3490000, 4.7, 42, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-4.webp', '#ddd9db', 'پیشنهاد ویژه', 'صفحات سرامیکی، گرم‌شدن سریع و کنترل دمای حرفه‌ای.', 'اتو مو Silk Pro برای حالت‌دهی روزمره و حرفه‌ای ساخته شده است.', '["صفحات: سرامیک تورمالین","دما: ۱۴۰ تا ۲۳۰ درجه","گرم‌شدن: ۳۰ ثانیه","برق: ۵۰ وات"]', '[]', '#connect-shopify'),
('brush-set-09', 'ست براش ۹ تکه Studio', 'ست-براش-۹-تکه-studio', 'non-electric-tools', 'براش آرایشی', 920000, NULL, 4.9, 64, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-5.webp', '#eee3d8', 'انتخاب ادیتور', 'الیاف نرم و متراکم برای یکدست‌کردن بی‌نقص آرایش.', 'ست Studio شامل ۹ براش کاربردی برای پوست، چشم و لب است.', '["تعداد: ۹ عدد","جنس الیاف: سینتتیک نرم","کیف نگهداری: دارد","مناسب آرایش روزانه و حرفه‌ای"]', '[]', '#connect-shopify'),
('cream-blush-peach', 'رژگونه کرمی Peach Cloud', 'رژگونه-کرمی-peach-cloud', 'makeup', 'لب و گونه', 615000, 740000, 4.8, 57, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-2.webp', '#f0d3c9', NULL, 'بافت کرمی و رنگ هلویی قابل ساخت برای جلوه‌ی طبیعی.', 'رژگونه‌ی کرمی Peach Cloud با جلوه‌ی طبیعی و قابل ساخت، روی پوست محو می‌شود.', '["جلوه: طبیعی و نیمه‌درخشان","حجم: ۵ گرم","رنگ: هلویی گرم","قابل استفاده روی لب"]', '["#ed9e85","#d97968","#bd5d60"]', '#connect-shopify'),
('hair-dryer-airflow', 'سشوار Airflow Ionic', 'سشوار-airflow-ionic', 'hair', 'سشوار', 2380000, NULL, 4.6, 31, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-4.webp', '#d7ded9', NULL, 'باد یونی برای خشک‌کردن سریع‌تر و کاهش وز مو.', 'سشوار Airflow با موتور قدرتمند و فناوری یونی، خشک‌کردن سریع و حالت‌دهی کنترل‌شده را فراهم می‌کند.', '["توان: ۱۸۰۰ وات","سرعت: ۲ حالت","حرارت: ۳ حالت","سری متمرکزکننده: دارد"]', '[]', '#connect-shopify'),
('mirror-compact-rose', 'آینه جیبی Rose Mirror', 'آینه-جیبی-rose-mirror', 'non-electric-tools', 'اکسسوری', 345000, NULL, 4.7, 19, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-5.webp', '#f0dad7', NULL, 'آینه دوطرفه‌ی جمع‌وجور برای کیف روزمره.', 'آینه‌ی دوطرفه Rose Mirror با قاب سبک و طراحی جمع‌وجور، همراه همیشگی کیف آرایش شماست.', '["نوع: دوطرفه","بدنه: فلزی سبک","قطر: ۷ سانتی‌متر","مناسب کیف روزمره"]', '[]', '#connect-shopify'),
('cleanser-cloud-foam', 'فوم شوینده Cloud Foam', 'فوم-شوینده-cloud-foam', 'skincare', 'پاک‌کننده', 420000, NULL, 4.8, 76, '/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-3.webp', '#e3ebdf', 'روتین صبح', 'پاک‌کننده‌ی ملایم برای شروع یک روتین تمیز.', 'فوم Cloud Foam آلودگی و چربی اضافه را بدون حس کشیدگی از روی پوست پاک می‌کند.', '["حجم: ۱۵۰ میل","نوع پوست: نرمال تا مختلط","بافت: فوم سبک","بدون سولفات سنگین"]', '[]', '#connect-shopify');

INSERT OR IGNORE INTO inventory (product_id, stock) VALUES
('lipstick-velvet-01',18),('serum-glow-30',24),('silk-straightener-pro',7),('brush-set-09',11),('cream-blush-peach',13),('hair-dryer-airflow',5),('mirror-compact-rose',26),('cleanser-cloud-foam',32);

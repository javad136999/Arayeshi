import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, BarChart3, Bell, Check, ChevronLeft, CircleDollarSign, ImagePlus, LayoutDashboard, LogOut, MoreHorizontal, Package, Plus, Search, Settings2, ShoppingBag, SlidersHorizontal, Sparkles, TrendingUp, UploadCloud, Users, X } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { categories, formatPrice, products, replaceProducts, type Product } from "@/data/products";
import { optimizeProductImage } from "@/lib/imageUpload";

const ADMIN_USERNAME = "adminpro";
const ADMIN_PASSWORD = "adminpro";
const ADMIN_SESSION_KEY = "arayeshi-admin-session";
const LOCAL_PRODUCTS_KEY = "arayeshi-managed-products";

const orders = [
  { id: "#AR-2048", customer: "سارا محمدی", items: "رژلب ولوت + ست براش", amount: 1409000, status: "در حال ارسال", tone: "orange", date: "امروز، ۱۲:۴۰" },
  { id: "#AR-2047", customer: "مهسا کریمی", items: "سرم آبرسان گلو", amount: 735000, status: "پرداخت شده", tone: "sage", date: "امروز، ۱۰:۱۸" },
  { id: "#AR-2046", customer: "نگار احمدی", items: "اتو مو Silk Pro", amount: 2890000, status: "تکمیل شده", tone: "ink", date: "دیروز، ۱۸:۵۵" },
  { id: "#AR-2045", customer: "مریم رضایی", items: "فوم شوینده Cloud Foam", amount: 420000, status: "در انتظار پرداخت", tone: "rose", date: "دیروز، ۱۴:۲۰" },
];

type ProductDraft = {
  name: string; category: string; type: string; sku: string; brand: string; price: string; compareAt: string; stock: string;
  shortDescription: string; description: string; specs: string; purchaseUrl: string; image: string; accent: string;
};

const emptyDraft: ProductDraft = { name: "", category: "", type: "", sku: "", brand: "", price: "", compareAt: "", stock: "0", shortDescription: "", description: "", specs: "", purchaseUrl: "", image: "", accent: "#eadbd4" };

export default function Dashboard() {
  const [authenticated, setAuthenticated] = useState(() => localStorage.getItem(ADMIN_SESSION_KEY) === "ok");
  const [active, setActive] = useState("نمای کلی");
  const [showProductForm, setShowProductForm] = useState(false);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);
  const [login, setLogin] = useState({ username: "", password: "" });
  const [saving, setSaving] = useState(false);
  const [imageBusy, setImageBusy] = useState(false);
  const [imageName, setImageName] = useState("");
  const nav = [{ label: "نمای کلی", icon: LayoutDashboard }, { label: "محصولات", icon: Package }, { label: "سفارش‌ها", icon: ShoppingBag }, { label: "مشتری‌ها", icon: Users }];
  const activeProducts = products.length;
  const lowStock = products.filter(product => product.stock < 8).length;
  const categoryOptions = useMemo(() => categories.filter(category => category.label !== "همه").map(category => category.label), []);

  const doLogin = (event: FormEvent) => {
    event.preventDefault();
    if (login.username === ADMIN_USERNAME && login.password === ADMIN_PASSWORD) {
      localStorage.setItem(ADMIN_SESSION_KEY, "ok");
      setAuthenticated(true);
      toast.success("ورود مدیر با موفقیت انجام شد");
    } else toast.error("نام کاربری یا رمز عبور نادرست است");
  };

  const logout = () => { localStorage.removeItem(ADMIN_SESSION_KEY); setAuthenticated(false); };
  const updateDraft = (key: keyof ProductDraft, value: string) => setDraft(current => ({ ...current, [key]: value }));

  const handleImage = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageBusy(true);
    try {
      const optimized = await optimizeProductImage(file);
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("خواندن تصویر انجام نشد"));
        reader.readAsDataURL(optimized);
      });
      updateDraft("image", dataUrl);
      setImageName(`${optimized.name} · ${(optimized.size / 1024).toFixed(0)} KB`);
    } catch (error) { toast.error(error instanceof Error ? error.message : "تصویر آماده نشد"); }
    finally { setImageBusy(false); }
  };

  const saveProduct = async (event: FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim() || !draft.category.trim() || !draft.price || !draft.description.trim()) {
      toast.error("نام، دسته‌بندی، قیمت و توضیحات کامل را وارد کنید");
      return;
    }
    setSaving(true);
    const id = `managed-${Date.now()}`;
    const product: Product = {
      id, name: draft.name.trim(), slug: slugify(draft.name), category: draft.category.trim(), type: draft.type.trim() || "محصول",
      sku: draft.sku.trim() || undefined, brand: draft.brand.trim() || undefined, price: Number(draft.price), compareAt: draft.compareAt ? Number(draft.compareAt) : undefined,
      stock: Math.max(0, Number(draft.stock) || 0), rating: 0, reviews: 0, image: draft.image || "/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-2.webp", accent: draft.accent,
      shortDescription: draft.shortDescription.trim() || draft.description.trim().slice(0, 120), description: draft.description.trim(), specs: draft.specs.split("\n").map(item => item.trim()).filter(Boolean), purchaseUrl: draft.purchaseUrl.trim() || "#connect-payment",
    };
    try {
      const nextProducts = [product, ...products.filter(item => item.id !== id)];
      replaceProducts(nextProducts);
      localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(nextProducts));
      const synced = await tryCreatePublicDocument(product);
      toast.success(synced ? "محصول در کاتالوگ و Appwrite ذخیره شد" : "محصول ذخیره شد و برای همگام‌سازی Appwrite آماده است");
      setDraft(emptyDraft); setImageName(""); setShowProductForm(false);
    } catch (error) { toast.error(error instanceof Error ? error.message : "ذخیره محصول انجام نشد"); }
    finally { setSaving(false); }
  };

  if (!authenticated) return <AdminLogin login={login} setLogin={setLogin} onSubmit={doLogin} />;

  return <main className="dashboard-page"><aside className="dashboard-sidebar"><div className="dashboard-logo"><span className="brand-mark"><span /><span /><span /><span /></span><div><b>آرایشی</b><small>پنل مدیریت</small></div></div><nav>{nav.map(item => <button className={active === item.label ? "active" : ""} key={item.label} onClick={() => setActive(item.label)}><item.icon size={18} />{item.label}{item.label === "سفارش‌ها" && <span>۴</span>}</button>)}</nav><div className="sidebar-bottom"><button><Settings2 size={18} /> تنظیمات فروشگاه</button><Link href="/"><ArrowLeft size={17} /> بازگشت به فروشگاه</Link><button onClick={logout}><LogOut size={16} /> خروج از پنل</button><div className="profile-mini"><span>م</span><div><b>مدیر فروشگاه</b><small>دسترسی مدیریت</small></div><MoreHorizontal size={17} /></div></div></aside><section className="dashboard-main"><header className="dashboard-topbar"><div><span className="eyebrow">مدیریت امن فروشگاه</span><h1>سلام مدیر، ویترین آماده‌ی رشد است <span>✦</span></h1></div><div className="dashboard-actions"><button className="dashboard-search"><Search size={17} /> جست‌وجو در داشبورد <kbd>⌘ K</kbd></button><button className="notification-button"><Bell size={19} /><i /></button><Button onClick={() => setShowProductForm(true)}><Plus size={17} /> محصول جدید</Button></div></header><div className="dashboard-banner"><div><span className="eyebrow">مدیریت کاتالوگ</span><h2>محصولاتت را با جزئیات کامل <em>بارگذاری کن.</em></h2><p>عکس WebP کم‌حجم، مشخصات، موجودی و لینک خرید را یک‌جا ثبت کن.</p><Button variant="outline" onClick={() => setShowProductForm(true)}>افزودن محصول <ArrowLeft size={15} /></Button></div><div className="banner-orb"><Sparkles size={29} /><span>{toFa(activeProducts)}</span><small>محصول فعال</small></div></div><div className="stats-grid"><StatCard label="فروش این ماه" value="۳۸٬۴۵۰٬۰۰۰" suffix="تومان" change="۲۴٪" icon={CircleDollarSign} /><StatCard label="سفارش‌های جدید" value="۱۲۸" suffix="سفارش" change="۱۸٪" icon={ShoppingBag} /><StatCard label="بازدید ویترین" value="۲۴٬۸۹۰" suffix="بازدید" change="۳۲٪" icon={TrendingUp} /><StatCard label="موجودی کم" value={toFa(lowStock)} suffix="محصول" change="نیاز به بررسی" icon={Package} warning /></div><div className="dashboard-grid"><section className="dashboard-panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">عملکرد فروش</span><h2>روند فروش <span>در ۳۰ روز اخیر</span></h2></div><select aria-label="دوره نمودار"><option>۳۰ روز اخیر</option><option>۷ روز اخیر</option></select></div><div className="chart-wrap"><div className="chart-y"><span>۴۰م</span><span>۳۰م</span><span>۲۰م</span><span>۱۰م</span><span>۰</span></div><div className="fake-chart"><div className="chart-grid-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 700 250" preserveAspectRatio="none" role="img" aria-label="نمودار روند فروش"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c83d63" stopOpacity=".24" /><stop offset="100%" stopColor="#c83d63" stopOpacity="0" /></linearGradient></defs><path d="M0 205 C42 187 44 152 82 169 S128 178 165 126 S211 135 250 146 S294 108 332 119 S375 73 412 96 S463 66 500 84 S548 33 582 58 S637 22 700 8 V250 H0 Z" fill="url(#chartFill)" /><path d="M0 205 C42 187 44 152 82 169 S128 178 165 126 S211 135 250 146 S294 108 332 119 S375 73 412 96 S463 66 500 84 S548 33 582 58 S637 22 700 8" fill="none" stroke="#c83d63" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x"><span>۱ آذر</span><span>۷ آذر</span><span>۱۴ آذر</span><span>۲۱ آذر</span><span>۳۰ آذر</span></div></div></div></section><section className="dashboard-panel quick-panel"><div className="panel-heading"><div><span className="eyebrow">محصولات محبوب</span><h2>پرفروش‌ها</h2></div><Link href="/shop">همه <ArrowLeft size={14} /></Link></div><div className="top-products">{products.slice(0, 4).map((product, index) => <div key={product.id}><span className="rank">۰{index + 1}</span><img src={product.image} alt="" /><div><b>{product.name}</b><small>{product.reviews + 40} فروش</small></div><strong>{formatPrice(product.price).replace(" تومان", "")}</strong></div>)}</div></section></div><section className="dashboard-panel orders-panel"><div className="panel-heading"><div><span className="eyebrow">آخرین فعالیت‌ها</span><h2>سفارش‌های اخیر</h2></div><div className="panel-actions"><button><SlidersHorizontal size={15} /> فیلتر</button><button>مشاهده همه <ArrowLeft size={14} /></button></div></div><div className="orders-table"><div className="orders-table-head"><span>سفارش</span><span>مشتری</span><span>مبلغ</span><span>وضعیت</span><span>تاریخ</span><span /></div>{orders.map(order => <div className="order-row" key={order.id}><span><b>{order.id}</b><small>{order.items}</small></span><span>{order.customer}</span><strong>{formatPrice(order.amount)}</strong><span className={`status-pill ${order.tone}`}><i />{order.status}</span><span>{order.date}</span><button aria-label="گزینه‌ها"><MoreHorizontal size={18} /></button></div>)}</div></section>{showProductForm && <ProductModal draft={draft} setDraft={updateDraft} onClose={() => setShowProductForm(false)} onSubmit={saveProduct} onImage={handleImage} imageName={imageName} imageBusy={imageBusy} saving={saving} categoryOptions={categoryOptions} />}</section></main>;
}

function AdminLogin({ login, setLogin, onSubmit }: { login: { username: string; password: string }; setLogin: (value: { username: string; password: string }) => void; onSubmit: (event: FormEvent) => void }) {
  return <main className="admin-login-page"><form className="admin-login-card" onSubmit={onSubmit}><div className="admin-login-mark"><span className="brand-mark"><span /><span /><span /><span /></span></div><span className="eyebrow">دسترسی مدیر فروشگاه</span><h1>ورود به پنل مدیریت</h1><p>محصولات، موجودی و سفارش‌ها را از یک فضای متمرکز مدیریت کنید.</p><label>نام کاربری<input value={login.username} onChange={event => setLogin({ ...login, username: event.target.value })} autoComplete="username" placeholder="adminpro" /></label><label>رمز عبور<input type="password" value={login.password} onChange={event => setLogin({ ...login, password: event.target.value })} autoComplete="current-password" placeholder="adminpro" /></label><Button type="submit">ورود امن به پنل <ChevronLeft size={17} /></Button><small className="admin-login-hint"><AlertCircle size={13} /> اطلاعات ورود اولیه: adminpro / adminpro</small><Link href="/">بازگشت به فروشگاه</Link></form></main>;
}

function ProductModal({ draft, setDraft, onClose, onSubmit, onImage, imageName, imageBusy, saving, categoryOptions }: { draft: ProductDraft; setDraft: (key: keyof ProductDraft, value: string) => void; onClose: () => void; onSubmit: (event: FormEvent) => void; onImage: (event: ChangeEvent<HTMLInputElement>) => void; imageName: string; imageBusy: boolean; saving: boolean; categoryOptions: string[] }) {
  return <div className="modal-layer"><button className="drawer-backdrop" onClick={onClose} aria-label="بستن" /><form className="product-modal product-modal-large" onSubmit={onSubmit}><div className="modal-heading"><div><span className="eyebrow">مدیریت کاتالوگ</span><h2>افزودن محصول جدید</h2></div><button type="button" onClick={onClose} aria-label="بستن"><X size={21} /></button></div><p>تصویر شما قبل از ذخیره به WebP تبدیل و تا حداکثر ۱ مگابایت فشرده می‌شود.</p><div className="product-form-grid"><label className="image-upload-field"><span>تصویر محصول</span><input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={onImage} /><span className="upload-box">{draft.image ? <img src={draft.image} alt="پیش‌نمایش محصول" /> : <><ImagePlus size={26} /><b>{imageBusy ? "در حال فشرده‌سازی..." : "انتخاب تصویر"}</b><small>WebP / JPG · حداکثر ۱ مگابایت</small></>}</span>{imageName && <small className="upload-success"><Check size={13} /> {imageName}</small>}</label><div><label>نام محصول<input value={draft.name} onChange={event => setDraft("name", event.target.value)} placeholder="مثلاً کرم مرطوب‌کننده" required /></label><div className="modal-two-col"><label>دسته‌بندی<select value={draft.category} onChange={event => setDraft("category", event.target.value)} required><option value="">انتخاب کنید</option>{categoryOptions.map(category => <option key={category}>{category}</option>)}<option value="__new">دسته‌بندی جدید...</option></select></label><label>نوع محصول<input value={draft.type} onChange={event => setDraft("type", event.target.value)} placeholder="مثلاً هدفون" /></label></div><div className="modal-two-col"><label>برند<input value={draft.brand} onChange={event => setDraft("brand", event.target.value)} placeholder="برند" /></label><label>SKU<input value={draft.sku} onChange={event => setDraft("sku", event.target.value)} placeholder="SKU-001" /></label></div></div></div><div className="modal-two-col"><label>قیمت (تومان)<input type="number" min="0" value={draft.price} onChange={event => setDraft("price", event.target.value)} placeholder="۰" required /></label><label>قیمت قبل از تخفیف<input type="number" min="0" value={draft.compareAt} onChange={event => setDraft("compareAt", event.target.value)} placeholder="اختیاری" /></label></div><div className="modal-two-col"><label>موجودی<input type="number" min="0" value={draft.stock} onChange={event => setDraft("stock", event.target.value)} /></label><label>رنگ پس‌زمینه<input type="text" value={draft.accent} onChange={event => setDraft("accent", event.target.value)} placeholder="#eadbd4" /></label></div><label>توضیح کوتاه<input value={draft.shortDescription} onChange={event => setDraft("shortDescription", event.target.value)} placeholder="یک معرفی کوتاه برای کارت محصول" /></label><label>توضیحات کامل<textarea value={draft.description} onChange={event => setDraft("description", event.target.value)} placeholder="ویژگی‌ها و توضیحات کامل محصول..." rows={4} required /></label><label>مشخصات فنی <small>هر مشخصه را در یک خط بنویسید</small><textarea value={draft.specs} onChange={event => setDraft("specs", event.target.value)} placeholder={'توان: ۱۸۰۰ وات\nگارانتی: ۱۲ ماه\nکشور سازنده: ایران'} rows={3} /></label><label>لینک خرید / لینک محصول <small>فعلاً خالی بگذارید؛ بعداً درگاه یا ترب را متصل می‌کنیم.</small><input value={draft.purchaseUrl} onChange={event => setDraft("purchaseUrl", event.target.value)} placeholder="https://" /></label><div className="modal-actions"><Button type="button" variant="outline" onClick={onClose}>انصراف</Button><Button type="submit" disabled={saving || imageBusy}><UploadCloud size={16} /> {saving ? "در حال ذخیره..." : "ذخیره محصول"}</Button></div></form></div>;
}

function StatCard({ label, value, suffix, change, icon: Icon, warning = false }: { label: string; value: string; suffix: string; change: string; icon: typeof CircleDollarSign; warning?: boolean }) {
  return <div className={`stat-card ${warning ? "warning" : ""}`}><div className="stat-card-top"><span>{label}</span><span className="stat-icon"><Icon size={18} /></span></div><div className="stat-value">{value} <small>{suffix}</small></div><span className={`stat-change ${warning ? "warning-text" : ""}`}>{warning ? <>{change}</> : <><TrendingUp size={13} /> {change} نسبت به ماه قبل</>}</span></div>;
}

function slugify(value: string) { return value.trim().toLowerCase().replace(/[^\u0600-\u06FF\w\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-") || `product-${Date.now()}`; }
function toFa(value: number) { return new Intl.NumberFormat("fa-IR").format(value); }

async function tryCreatePublicDocument(product: Product) {
  try {
    const response = await fetch("/api/appwrite-config");
    if (!response.ok) return false;
    const config = await response.json() as { endpoint: string; projectId: string; databaseId: string; productsCollectionId: string };
    if (!config.projectId) return false;
    const remote = await fetch(`${config.endpoint}/databases/${config.databaseId}/collections/${config.productsCollectionId}/documents`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json", "X-Appwrite-Project": config.projectId }, body: JSON.stringify({ documentId: product.id, data: { name: product.name, slug: product.slug, category: product.category, type: product.type, sku: product.sku || "", brand: product.brand || "", price: product.price, compare_at: product.compareAt || null, stock: product.stock, rating: product.rating, reviews: product.reviews, image: product.image, accent: product.accent, short_description: product.shortDescription, description: product.description, specs: product.specs, purchase_url: product.purchaseUrl, is_active: true } }) });
    return remote.ok;
  } catch { return false; }
}

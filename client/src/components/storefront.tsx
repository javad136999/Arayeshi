import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import { ArrowLeft, ArrowUpLeft, Check, ChevronLeft, Heart, LogIn, Minus, Plus, Search, ShoppingBag, Sparkles, Trash2, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, formatPrice, type Product, type ProductCategory } from "@/data/products";
import { useStore, type CartLine } from "@/lib/store";
import { createOrder } from "@/lib/appwriteClient";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="بازارینو، صفحه اصلی">
      <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
      {!compact && <span className="brand-wordmark">بازارینو</span>}
    </Link>
  );
}

export function Header({ onCart }: { onCart: () => void }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, favorites } = useStore();
  const navItems = [
    { href: "/shop", label: "همه کالاها" },
    { href: "/shop?sort=featured", label: "پیشنهادهای ویژه" },
    { href: "/shop?sort=newest", label: "جدیدترین‌ها" },
    { href: "/shop?sort=price-low", label: "خرید اقتصادی" },
  ];

  return (
    <header className="site-header">
      <div className="announcement"><Sparkles size={14} /> خرید آسان از یک فروشگاه برای همه نیازها <span>·</span> ارسال و پرداخت امن</div>
      <div className="container header-main">
        <button className="mobile-menu-button" onClick={() => setMobileOpen(open => !open)} aria-label="باز کردن منو"><span /><span /></button>
        <BrandMark />
        <nav className={`main-nav ${mobileOpen ? "is-open" : ""}`}>
          {navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={location === item.href ? "active" : ""}>{item.label}</Link>)}
          <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="dashboard-nav-link">مدیریت فروشگاه <ArrowUpLeft size={14} /></Link>
        </nav>
        <div className="header-actions">
          <Link href="/shop" className="header-icon-link" aria-label="جست‌وجو"><Search size={20} /></Link>
          <Link href="/account" className="header-icon-link account-link" aria-label="حساب کاربری"><UserRound size={19} /><span>حساب</span></Link>
          <Link href="/shop?favorites=true" className="header-icon-link favorites-link" aria-label="علاقه‌مندی‌ها"><Heart size={20} /><span>{favorites.length}</span></Link>
          <button className="cart-trigger" onClick={onCart} aria-label="سبد خرید"><ShoppingBag size={20} /><span>سبد من</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
        </div>
      </div>
    </header>
  );
}

export function PageShell({ children, onCart }: { children: ReactNode; onCart: () => void }) {
  return <div className="app-shell"><Header onCart={onCart} />{children}<Footer /></div>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand"><BrandMark /><p>یک تجربه‌ی ساده برای پیدا کردن کالاهای مورد نیاز.<br />انتخاب، مقایسه و خرید در یک مسیر روشن.</p><div className="footer-social"><span>شبکه‌های اجتماعی</span><span>پشتیبانی</span></div></div>
        <div><h4>خرید</h4><Link href="/shop">همه کالاها</Link><Link href="/shop?sort=featured">پیشنهادهای ویژه</Link><Link href="/shop?sort=newest">جدیدترین کالاها</Link><Link href="/shop?sort=price-low">خرید اقتصادی</Link></div>
        <div><h4>راهنما</h4><a href="#shipping">شیوه ارسال</a><a href="#returns">تعویض و مرجوعی</a><a href="#care">راهنمای انتخاب</a><a href="#faq">سوالات متداول</a></div>
        <div className="newsletter"><p className="eyebrow">خبرهای فروشگاه</p><h3>هر هفته، یک انتخاب تازه.</h3><p>برای دریافت پیشنهادها و معرفی کالاهای جدید، ایمیلتان را ثبت کنید.</p><div className="newsletter-form"><input placeholder="ایمیل شما" aria-label="ایمیل شما" /><Button size="sm">ثبت</Button></div></div>
      </div>
      <div className="container footer-bottom"><span>© ۱۴۰۴ بازارینو. همه حقوق محفوظ است.</span><span>ساخته‌شده برای یک خرید ساده و مطمئن.</span></div>
    </footer>
  );
}

export function CategoryPills({ value, onChange }: { value: ProductCategory; onChange: (value: ProductCategory) => void }) {
  return <div className="category-pills" aria-label="دسته‌بندی محصولات">{categories.map(category => <button key={category.label} onClick={() => onChange(category.label)} className={value === category.label ? "selected" : ""}>{category.label}<small>{category.count}</small></button>)}</div>;
}

export function ProductCard({ product, view = "grid" }: { product: Product; view?: "grid" | "row" }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const favorite = isFavorite(product.id);
  const add = () => { addToCart(product); toast.success("به سبد خرید اضافه شد", { description: product.name }); };
  return (
    <article className={`product-card ${view === "row" ? "product-card-row" : ""}`}>
      <div className="product-image-wrap" style={{ backgroundColor: product.accent }}>
        <Link href={`/product/${product.id}`} className="product-image-link"><img src={product.image} alt={product.name} /></Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`favorite-button ${favorite ? "is-favorite" : ""}`} onClick={() => toggleFavorite(product.id)} aria-label={favorite ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}><Heart size={18} fill={favorite ? "currentColor" : "none"} /></button>
        <button className="quick-add" onClick={add}><Plus size={16} /> افزودن به سبد</button>
      </div>
      <div className="product-card-content">
        <div className="product-card-meta"><span>{product.category}</span><span className="rating">★ {product.rating ? product.rating : "بدون امتیاز"}</span></div>
        <Link href={`/product/${product.id}`} className="product-title">{product.name}</Link>
        <p>{product.shortDescription}</p>
        <div className="product-card-bottom"><div><strong>{formatPrice(product.price)}</strong>{product.compareAt && <del>{formatPrice(product.compareAt)}</del>}</div><span className={product.stock < 8 ? "low-stock" : "in-stock"}>{product.stock < 8 ? `فقط ${product.stock} عدد` : "موجود"}</span></div>
      </div>
    </article>
  );
}

export function SectionHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>;
}

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { cart, cartTotal, changeQuantity, removeFromCart, clearCart } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  if (!open) return null;
  return (
    <div className="drawer-layer" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <button className="drawer-backdrop" onClick={onClose} aria-label="بستن سبد خرید" />
      <aside className="cart-drawer">
        <div className="drawer-head"><div><span className="eyebrow">خرید شما</span><h2>سبد خرید <small>{cart.length} محصول</small></h2></div><button onClick={onClose} className="close-button" aria-label="بستن"><X size={20} /></button></div>
        {checkoutOpen ? <CheckoutPanel cart={cart} total={cartTotal} onBack={() => setCheckoutOpen(false)} onDone={() => { clearCart(); setCheckoutOpen(false); onClose(); }} /> : cart.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={28} /></div><h3>سبد خریدت هنوز خالیه</h3><p>کالاهای مورد نیازت را پیدا کن و برای خرید به سبد اضافه کن.</p><Button onClick={onClose} asChild><Link href="/shop">مشاهده کالاها <ArrowLeft size={16} /></Link></Button></div> : <>
          <div className="cart-lines">{cart.map(line => <div key={line.product.id} className="cart-line"><img src={line.product.image} alt="" /><div className="cart-line-info"><Link href={`/product/${line.product.id}`} onClick={onClose}>{line.product.name}</Link><span>{formatPrice(line.product.price)}</span><div className="quantity-control"><button onClick={() => changeQuantity(line.product.id, line.quantity - 1)} aria-label="کم کردن"><Minus size={13} /></button><b>{line.quantity}</b><button onClick={() => changeQuantity(line.product.id, line.quantity + 1)} aria-label="زیاد کردن"><Plus size={13} /></button></div></div><button className="remove-line" onClick={() => removeFromCart(line.product.id)} aria-label="حذف"><Trash2 size={16} /></button></div>)}</div>
          <div className="cart-summary"><div><span>جمع محصولات</span><strong>{formatPrice(cartTotal)}</strong></div><div><span>ارسال</span><span className="sage-text">رایگان</span></div><div className="cart-total"><span>مبلغ نهایی</span><strong>{formatPrice(cartTotal)}</strong></div><Button className="checkout-button" onClick={() => setCheckoutOpen(true)}>ادامه برای ثبت سفارش <ArrowLeft size={17} /></Button><button className="clear-cart" onClick={clearCart}>خالی‌کردن سبد</button></div>
        </>}
      </aside>
    </div>
  );
}

function CheckoutPanel({ cart, total, onBack, onDone }: { cart: CartLine[]; total: number; onBack: () => void; onDone: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", address: "", postalCode: "" });
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) { toast.error("نام، شماره تماس و آدرس را وارد کنید"); return; }
    setBusy(true);
    const order = { customer: form, lines: cart.map(line => ({ productId: line.product.id, name: line.product.name, quantity: line.quantity, price: line.product.price })), total, paymentStatus: "pending" as const };
    let remoteId = "";
    try { remoteId = await createOrder(order); } catch { /* The order remains locally queued until Appwrite orders is configured. */ }
    try { const saved = JSON.parse(localStorage.getItem("arayeshi-orders") || "[]"); localStorage.setItem("arayeshi-orders", JSON.stringify([{ ...order, id: remoteId || `local-${Date.now()}`, createdAt: new Date().toISOString() }, ...saved])); } catch { /* local persistence is optional */ }
    setSuccess(true); setBusy(false); toast.success("سفارش شما ثبت شد");
  };
  if (success) return <div className="checkout-success"><div className="empty-icon"><Check size={28} /></div><h3>سفارش ثبت شد</h3><p>سفارش شما در وضعیت «در انتظار پرداخت» قرار گرفت. بعد از اتصال آدرس درگاه، همین فرم به پرداخت آنلاین منتقل می‌شود.</p><Button onClick={onDone}>بازگشت به فروشگاه <ArrowLeft size={16} /></Button></div>;
  return <form className="checkout-panel" onSubmit={submit}><div className="checkout-panel-head"><button type="button" onClick={onBack}><ChevronLeft size={18} /> سبد خرید</button><span className="eyebrow">ثبت سفارش</span><h2>اطلاعات ارسال</h2><p>درگاه پرداخت فعلاً خالی است؛ سفارش بدون پرداخت آنلاین ذخیره می‌شود.</p></div><label>نام و نام خانوادگی<input value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required /></label><label>شماره تماس<input type="tel" value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} placeholder="۰۹۱۲..." required /></label><label>آدرس کامل<textarea value={form.address} onChange={event => setForm({ ...form, address: event.target.value })} rows={3} required /></label><label>کد پستی<input value={form.postalCode} onChange={event => setForm({ ...form, postalCode: event.target.value })} placeholder="اختیاری" /></label><div className="gateway-placeholder"><strong>درگاه پرداخت</strong><span>آدرس درگاه بعداً از تنظیمات پروژه متصل می‌شود.</span><code>PAYMENT_GATEWAY_URL = ""</code></div><div className="checkout-total"><span>مبلغ قابل ثبت</span><strong>{formatPrice(total)}</strong></div><Button type="submit" disabled={busy}>{busy ? "در حال ثبت سفارش..." : "ثبت سفارش"} <ArrowLeft size={17} /></Button></form>;
}

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="search-input"><Search size={18} /><input value={value} onChange={event => onChange(event.target.value)} placeholder="جست‌وجوی محصول، برند یا دسته‌بندی..." /><kbd>⌘ K</kbd></label>;
}

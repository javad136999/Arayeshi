import { useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { toast } from "sonner";
import { ArrowLeft, ArrowUpLeft, ChevronLeft, Heart, Minus, Plus, Search, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, formatPrice, type Product, type ProductCategory } from "@/data/products";
import { useStore } from "@/lib/store";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="آرایشی، صفحه اصلی">
      <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
      {!compact && <span className="brand-wordmark">آرایشی</span>}
    </Link>
  );
}

export function Header({ onCart }: { onCart: () => void }) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, favorites } = useStore();
  const navItems = [
    { href: "/shop", label: "فروشگاه" },
    { href: "/shop?category=مراقبت پوست", label: "مراقبت پوست" },
    { href: "/shop?category=ابزار برقی", label: "ابزار برقی" },
    { href: "/shop?category=آرایش", label: "آرایش" },
  ];

  return (
    <header className="site-header">
      <div className="announcement"><Sparkles size={14} /> ارسال رایگان برای سفارش‌های بالای ۱ میلیون تومان <span>·</span> پرداخت امن به‌زودی فعال می‌شود</div>
      <div className="container header-main">
        <button className="mobile-menu-button" onClick={() => setMobileOpen(open => !open)} aria-label="باز کردن منو"><span /><span /></button>
        <BrandMark />
        <nav className={`main-nav ${mobileOpen ? "is-open" : ""}`}>
          {navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={location === item.href ? "active" : ""}>{item.label}</Link>)}
          <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="dashboard-nav-link">مدیریت فروشگاه <ArrowUpLeft size={14} /></Link>
        </nav>
        <div className="header-actions">
          <Link href="/shop" className="header-icon-link" aria-label="جست‌وجو"><Search size={20} /></Link>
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
        <div className="footer-brand"><BrandMark /><p>انتخاب‌های کوچک، حس بزرگ.<br />یک روتین زیبا از انتخاب‌های دقیق شروع می‌شود.</p><div className="footer-social"><span>اینستاگرام</span><span>پشتیبانی</span></div></div>
        <div><h4>خرید</h4><Link href="/shop">همه محصولات</Link><Link href="/shop?category=آرایش">لوازم آرایشی</Link><Link href="/shop?category=مراقبت پوست">مراقبت پوست</Link><Link href="/shop?category=ابزار برقی">ابزار برقی</Link></div>
        <div><h4>راهنما</h4><a href="#shipping">شیوه ارسال</a><a href="#returns">تعویض و مرجوعی</a><a href="#care">راهنمای انتخاب</a><a href="#faq">سوالات متداول</a></div>
        <div className="newsletter"><p className="eyebrow">باشگاه آرایشی</p><h3>هر هفته، یک انتخاب تازه.</h3><p>برای دریافت پیشنهادهای خاص و معرفی محصولات جدید، ایمیلتان را ثبت کنید.</p><div className="newsletter-form"><input placeholder="ایمیل شما" aria-label="ایمیل شما" /><Button size="sm">ثبت</Button></div></div>
      </div>
      <div className="container footer-bottom"><span>© ۱۴۰۴ آرایشی. همه حقوق محفوظ است.</span><span>ساخته‌شده برای یک تجربه‌ی بهتر از زیبایی.</span></div>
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
        <div className="product-card-meta"><span>{product.category}</span><span className="rating">★ {product.rating}</span></div>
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
  const [checkoutNote, setCheckoutNote] = useState(false);
  if (!open) return null;
  return (
    <div className="drawer-layer" role="dialog" aria-modal="true" aria-label="سبد خرید">
      <button className="drawer-backdrop" onClick={onClose} aria-label="بستن سبد خرید" />
      <aside className="cart-drawer">
        <div className="drawer-head"><div><span className="eyebrow">خرید شما</span><h2>سبد خرید <small>{cart.length} محصول</small></h2></div><button onClick={onClose} className="close-button" aria-label="بستن"><X size={20} /></button></div>
        {cart.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={28} /></div><h3>سبد خریدت هنوز خالیه</h3><p>از بین انتخاب‌های آرایشی، چیزی که حال دلت را بهتر می‌کند پیدا کن.</p><Button onClick={onClose} asChild><Link href="/shop">دیدن محصولات <ArrowLeft size={16} /></Link></Button></div> : <>
          <div className="cart-lines">{cart.map(line => <div key={line.product.id} className="cart-line"><img src={line.product.image} alt="" /><div className="cart-line-info"><Link href={`/product/${line.product.id}`} onClick={onClose}>{line.product.name}</Link><span>{formatPrice(line.product.price)}</span><div className="quantity-control"><button onClick={() => changeQuantity(line.product.id, line.quantity - 1)} aria-label="کم کردن"><Minus size={13} /></button><b>{line.quantity}</b><button onClick={() => changeQuantity(line.product.id, line.quantity + 1)} aria-label="زیاد کردن"><Plus size={13} /></button></div></div><button className="remove-line" onClick={() => removeFromCart(line.product.id)} aria-label="حذف"><Trash2 size={16} /></button></div>)}</div>
          <div className="cart-summary"><div><span>جمع محصولات</span><strong>{formatPrice(cartTotal)}</strong></div><div><span>ارسال</span><span className="sage-text">رایگان</span></div><div className="cart-total"><span>مبلغ نهایی</span><strong>{formatPrice(cartTotal)}</strong></div><Button className="checkout-button" onClick={() => setCheckoutNote(true)}>ادامه برای ثبت سفارش <ArrowLeft size={17} /></Button><button className="clear-cart" onClick={clearCart}>خالی‌کردن سبد</button>{checkoutNote && <div className="checkout-note"><strong>لینک خرید آماده اتصال است.</strong><span>درگاه پرداخت و Shopify را بعداً از داشبورد زیرساخت وصل می‌کنیم.</span></div>}</div>
        </>}
      </aside>
    </div>
  );
}

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <label className="search-input"><Search size={18} /><input value={value} onChange={event => onChange(event.target.value)} placeholder="جست‌وجوی محصول، برند یا دسته‌بندی..." /><kbd>⌘ K</kbd></label>;
}

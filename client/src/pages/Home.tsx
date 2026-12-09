import { ArrowLeft, ArrowUpLeft, Boxes, Check, Clock3, Package, ShieldCheck, Sparkles, Star, Truck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/data/products";
import { ProductCard, SectionHeading } from "@/components/storefront";

export default function Home() {
  const featured = products.slice(0, 4);
  const categoryLinks = categories.slice(1, 4).length ? categories.slice(1, 4) : [
    { label: "کالای جدید", count: 0 },
    { label: "پیشنهاد ویژه", count: 0 },
    { label: "دسته‌بندی‌های شما", count: 0 },
  ];

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> خرید مستقیم از کارخانه</span><h1>خرید مستقیم،<br /><em>کمترین قیمت</em></h1><p>کالاهای متنوع را با مشخصات شفاف، قیمت منصفانه و تجربه‌ای ساده از یک فروشگاه حرفه‌ای تهیه کنید.</p><div className="hero-actions"><Button size="lg" asChild><Link href="/shop">مشاهده فروشگاه <ArrowLeft size={18} /></Link></Button><Link href="/dashboard" className="text-link">مدیریت فروشگاه <ArrowUpLeft size={17} /></Link></div><div className="hero-note"><div className="mini-avatars"><span>ک</span><span>م</span><span>ف</span></div><span>یک بازار برای همه نیازها<br /><b>خرید از درب کارخانه، کمترین قیمت</b></span></div></div>
          <div className="hero-visual"><div className="marketplace-visual"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-box box-main"><Boxes size={68} strokeWidth={1.2} /><strong>همه کالاها</strong><small>انتخاب‌های مستقیم و متنوع</small></div><div className="visual-box box-small"><Truck size={22} /><span>ارسال سریع</span></div></div><div className="hero-floating-card"><span>۰۱</span><div><strong>خرید از درب کارخانه</strong><small>قیمت کمتر برای همه</small></div><ArrowUpLeft size={18} /></div><div className="hero-stamp">smart<br /><b>market</b></div></div>
        </div>
      </section>

      <section className="category-band"><div className="container category-band-inner"><div><span className="eyebrow">دسته‌بندی‌ها</span><h2>فروشگاهت را با <em>کالاهای خودت</em> بساز</h2></div><div className="category-links">{categoryLinks.map((category, index) => <Link key={category.label} href={`/shop?category=${encodeURIComponent(category.label)}`}><span>۰{index + 1}</span><strong>{category.label}</strong><ArrowUpLeft size={17} /></Link>)}</div></div></section>

      <section className="section container featured-section"><SectionHeading eyebrow="ویترین فروشگاه" title="انتخاب‌های تازه برای مشتریان" description="محصولات خودت را اضافه کن تا این بخش به‌صورت خودکار به‌روز شود." action={<Button variant="outline" asChild><Link href="/shop">دیدن همه <ArrowLeft size={16} /></Link></Button>} />{featured.length ? <div className="product-grid">{featured.map(product => <ProductCard product={product} key={product.id} />)}</div> : <div className="no-results home-empty"><span>⌁</span><h3>هنوز محصولی اضافه نشده است</h3><p>از داشبورد فروشگاه اولین محصولت را با عکس و مشخصات ثبت کن.</p><Button asChild><Link href="/dashboard">رفتن به داشبورد <ArrowLeft size={16} /></Link></Button></div>}</section>

      <section className="editorial-section container"><div className="editorial-image"><div className="editorial-visual"><Package size={82} strokeWidth={1} /><div><strong>خرید هوشمند</strong><span>از درب کارخانه تا خانه</span></div></div><span className="editorial-caption">خرید مستقیم،<br /><b>قیمت کمتر.</b></span></div><div className="editorial-copy"><span className="eyebrow">فروش حرفه‌ای</span><h2>فروشگاهت را<br /><em>ساده مدیریت کن.</em></h2><p>از یک محصول کوچک تا یک کاتالوگ بزرگ، اطلاعات کالا، موجودی و سفارش‌ها را در یک فضای منظم مدیریت کن.</p><ul><li><Check size={16} /> پشتیبانی از هر نوع محصول و دسته‌بندی</li><li><Check size={16} /> توضیحات شفاف و مشخصات کامل</li><li><Check size={16} /> آماده برای اتصال پرداخت و ارسال</li></ul><Button variant="outline" asChild><Link href="/dashboard">شروع مدیریت <ArrowLeft size={16} /></Link></Button></div></section>

      <section className="service-strip"><div className="container service-grid"><div><Package size={22} /><div><strong>مدیریت ساده کالا</strong><span>محصولات را سریع اضافه و ویرایش کن</span></div></div><div><ShieldCheck size={22} /><div><strong>اطلاعات شفاف</strong><span>قیمت، موجودی و مشخصات در یک نگاه</span></div></div><div><Clock3 size={22} /><div><strong>ثبت سفارش منظم</strong><span>سفارش‌ها را از یک داشبورد پیگیری کن</span></div></div><div><Star size={22} /><div><strong>قابل توسعه</strong><span>آماده برای دامنه، پرداخت و ترب</span></div></div></div></section>
    </main>
  );
}

import { ArrowLeft, ArrowUpLeft, Check, Clock3, Package, ShieldCheck, Sparkles, Star } from "lucide-react";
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
          <div className="hero-copy"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> بازار انتخاب‌های هوشمند</span><h1>هر چیزی،<br /><em>برای هر نیازی</em></h1><p>کالاهایتان را با مشخصات شفاف، قیمت روشن و تجربه‌ای ساده برای خرید در یک فروشگاه حرفه‌ای عرضه کنید.</p><div className="hero-actions"><Button size="lg" asChild><Link href="/shop">مشاهده فروشگاه <ArrowLeft size={18} /></Link></Button><Link href="/dashboard" className="text-link">مدیریت فروشگاه <ArrowUpLeft size={17} /></Link></div><div className="hero-note"><div className="mini-avatars"><span>ک</span><span>م</span><span>ف</span></div><span>ساخته‌شده برای هر نوع کالا<br /><b>از انتخاب تا ثبت سفارش</b></span></div></div>
          <div className="hero-visual"><img src="/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-1.webp" alt="چیدمان منتخب کالاها" /><div className="hero-floating-card"><span>۰۱</span><div><strong>ویترین حرفه‌ای</strong><small>برای هر دسته و هر محصول</small></div><ArrowUpLeft size={18} /></div><div className="hero-stamp">smart<br /><b>market</b></div></div>
        </div>
      </section>

      <section className="category-band"><div className="container category-band-inner"><div><span className="eyebrow">دسته‌بندی‌ها</span><h2>فروشگاهت را با <em>کالاهای خودت</em> بساز</h2></div><div className="category-links">{categoryLinks.map((category, index) => <Link key={category.label} href={`/shop?category=${encodeURIComponent(category.label)}`}><span>۰{index + 1}</span><strong>{category.label}</strong><ArrowUpLeft size={17} /></Link>)}</div></div></section>

      <section className="section container featured-section"><SectionHeading eyebrow="ویترین فروشگاه" title="انتخاب‌های تازه برای مشتریان" description="محصولات خودت را اضافه کن تا این بخش به‌صورت خودکار به‌روز شود." action={<Button variant="outline" asChild><Link href="/shop">دیدن همه <ArrowLeft size={16} /></Link></Button>} />{featured.length ? <div className="product-grid">{featured.map(product => <ProductCard product={product} key={product.id} />)}</div> : <div className="no-results home-empty"><span>⌁</span><h3>هنوز محصولی اضافه نشده است</h3><p>از داشبورد فروشگاه اولین محصولت را با عکس و مشخصات ثبت کن.</p><Button asChild><Link href="/dashboard">رفتن به داشبورد <ArrowLeft size={16} /></Link></Button></div>}</section>

      <section className="editorial-section container"><div className="editorial-image"><img src="/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-5.webp" alt="ویترین عمومی کالاها" /><span className="editorial-caption">کالای خوب،<br /><b>تجربه‌ی بهتر.</b></span></div><div className="editorial-copy"><span className="eyebrow">فروش حرفه‌ای</span><h2>فروشگاهت را<br /><em>ساده مدیریت کن.</em></h2><p>از یک محصول کوچک تا یک کاتالوگ بزرگ، اطلاعات کالا، موجودی و سفارش‌ها را در یک فضای منظم مدیریت کن.</p><ul><li><Check size={16} /> پشتیبانی از هر نوع محصول و دسته‌بندی</li><li><Check size={16} /> توضیحات شفاف و مشخصات کامل</li><li><Check size={16} /> آماده برای اتصال پرداخت و ارسال</li></ul><Button variant="outline" asChild><Link href="/dashboard">شروع مدیریت <ArrowLeft size={16} /></Link></Button></div></section>

      <section className="service-strip"><div className="container service-grid"><div><Package size={22} /><div><strong>مدیریت ساده کالا</strong><span>محصولات را سریع اضافه و ویرایش کن</span></div></div><div><ShieldCheck size={22} /><div><strong>اطلاعات شفاف</strong><span>قیمت، موجودی و مشخصات در یک نگاه</span></div></div><div><Clock3 size={22} /><div><strong>ثبت سفارش منظم</strong><span>سفارش‌ها را از یک داشبورد پیگیری کن</span></div></div><div><Star size={22} /><div><strong>قابل توسعه</strong><span>آماده برای دامنه، پرداخت و ترب</span></div></div></div></section>
    </main>
  );
}

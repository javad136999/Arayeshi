import { ArrowLeft, ArrowUpLeft, Check, Clock3, Package, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { ProductCard, SectionHeading } from "@/components/storefront";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <main>
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy"><span className="eyebrow hero-eyebrow"><Sparkles size={14} /> کالکشن تازه‌ی پاییز</span><h1>زیبایی،<br /><em>با انتخاب تو</em></h1><p>محصولاتی که با دقت انتخاب شده‌اند تا روتین روزمره‌ات را ساده‌تر، زیباتر و کمی خاص‌تر کنند.</p><div className="hero-actions"><Button size="lg" asChild><Link href="/shop">کشف محصولات <ArrowLeft size={18} /></Link></Button><Link href="/shop?category=ابزار برقی" className="text-link">ابزارهای حرفه‌ای <ArrowUpLeft size={17} /></Link></div><div className="hero-note"><div className="mini-avatars"><span>س</span><span>م</span><span>ن</span></div><span>بیش از ۲٬۰۰۰ انتخاب راضی<br /><b>همراه روتین زیبایی تو</b></span></div></div>
          <div className="hero-visual"><img src="/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-1.webp" alt="چیدمان منتخب محصولات آرایشی و زیبایی" /><div className="hero-floating-card"><span>۰۱</span><div><strong>انتخاب ادیتور</strong><small>برای شروع روتین</small></div><ArrowUpLeft size={18} /></div><div className="hero-stamp">curated<br /><b>beauty</b></div></div>
        </div>
      </section>

      <section className="category-band"><div className="container category-band-inner"><div><span className="eyebrow">دسته‌بندی‌ها</span><h2>هر چیزی برای <em>حال خوب</em></h2></div><div className="category-links"><Link href="/shop?category=آرایش"><span>۰۱</span><strong>آرایش صورت و لب</strong><ArrowUpLeft size={17} /></Link><Link href="/shop?category=مراقبت پوست"><span>۰۲</span><strong>مراقبت و روتین پوست</strong><ArrowUpLeft size={17} /></Link><Link href="/shop?category=ابزار برقی"><span>۰۳</span><strong>ابزارهای برقی و مو</strong><ArrowUpLeft size={17} /></Link></div></div></section>

      <section className="section container featured-section"><SectionHeading eyebrow="منتخب آرایشی" title="چیزهایی که دوست داریم" description="از بین انتخاب‌های جدید، چند همراه خوب برای روتین این روزها." action={<Button variant="outline" asChild> <Link href="/shop">دیدن همه <ArrowLeft size={16} /></Link></Button>} /><div className="product-grid">{featured.map(product => <ProductCard product={product} key={product.id} />)}</div></section>

      <section className="editorial-section container"><div className="editorial-image"><img src="/manus-storage/async-images/JvqVPVXdPfX83fG783giU1/image-5.webp" alt="ابزارهای حرفه‌ای آرایشی" /><span className="editorial-caption">وسایل خوب،<br /><b>تجربه‌ی بهتر.</b></span></div><div className="editorial-copy"><span className="eyebrow">ریتم تازه</span><h2>روتینت را<br /><em>دوباره بچین.</em></h2><p>از یک براش نرم تا یک اتو موی حرفه‌ای، جزئیات کوچک می‌توانند حال تمام روزت را عوض کنند. ما این جزئیات را برایت پیدا کرده‌ایم.</p><ul><li><Check size={16} /> انتخاب‌های تست‌شده و دقیق</li><li><Check size={16} /> توضیحات شفاف و کاربردی</li><li><Check size={16} /> ارسال سریع و بسته‌بندی امن</li></ul><Button variant="outline" asChild><Link href="/shop?category=ابزار غیربرقی">رفتن به ابزارها <ArrowLeft size={16} /></Link></Button></div></section>

      <section className="service-strip"><div className="container service-grid"><div><Package size={22} /><div><strong>ارسال امن و سریع</strong><span>بسته‌بندی تمیز، رسیدن مطمئن</span></div></div><div><ShieldCheck size={22} /><div><strong>انتخاب با خیال راحت</strong><span>مشخصات واقعی و توضیح شفاف</span></div></div><div><Clock3 size={22} /><div><strong>پشتیبانی دوستانه</strong><span>هر سوالی داشتی، کنار توایم</span></div></div><div><Star size={22} /><div><strong>برای تو انتخاب شده</strong><span>محصولات خاص و کاربردی</span></div></div></div></section>
    </main>
  );
}

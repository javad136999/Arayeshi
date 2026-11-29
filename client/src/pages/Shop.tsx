import { useMemo, useState } from "react";
import { ArrowLeft, ArrowUpDown, Grid2X2, List, SlidersHorizontal, X } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { categories, products, type ProductCategory } from "@/data/products";
import { CategoryPills, ProductCard, SearchInput } from "@/components/storefront";

export default function Shop() {
  const [location] = useLocation();
  const query = new URLSearchParams(location.split("?")[1] || "");
  const initialCategory = (query.get("category") as ProductCategory) || "همه";
  const [category, setCategory] = useState<ProductCategory>(categories.some(item => item.label === initialCategory) ? initialCategory : "همه");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState<"grid" | "row">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    const result = products.filter(product => {
      const matchesCategory = category === "همه" || product.category === category;
      const matchesSearch = !normalized || [product.name, product.category, product.type, product.shortDescription].join(" ").toLowerCase().includes(normalized);
      return matchesCategory && matchesSearch;
    });
    return [...result].sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
  }, [category, search, sort]);

  return <main className="shop-page container"><div className="breadcrumbs"><span>خانه</span><ArrowLeft size={14} /><strong>فروشگاه</strong></div><div className="shop-heading"><div><span className="eyebrow">ویترین آرایشی</span><h1>چیزی که دنبالش هستی،<br /><em>اینجا پیدا می‌شود.</em></h1></div><p>{products.length} محصول برای زیباترکردن روتین روزمره؛ از رنگ و مراقبت تا ابزارهای حرفه‌ای.</p></div><div className="shop-toolbar"><SearchInput value={search} onChange={setSearch} /><button className="filter-toggle" onClick={() => setShowFilters(open => !open)}><SlidersHorizontal size={17} /> فیلترها</button><div className="sort-control"><ArrowUpDown size={16} /><select value={sort} onChange={event => setSort(event.target.value)} aria-label="مرتب‌سازی"><option value="featured">منتخب آرایشی</option><option value="rating">بیشترین امتیاز</option><option value="price-low">ارزان‌ترین</option><option value="price-high">گران‌ترین</option></select></div><div className="view-switcher"><button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="نمایش شبکه‌ای"><Grid2X2 size={17} /></button><button className={view === "row" ? "active" : ""} onClick={() => setView("row")} aria-label="نمایش فهرستی"><List size={19} /></button></div></div><div className={`shop-content ${showFilters ? "filters-open" : ""}`}><aside className="filter-panel"><div className="filter-panel-head"><h3>دسته‌بندی</h3><button onClick={() => setShowFilters(false)}><X size={17} /></button></div><CategoryPills value={category} onChange={setCategory} /><div className="filter-rule" /><h3>وضعیت موجودی</h3><label className="check-row"><input type="checkbox" defaultChecked /> فقط موجودها <span>{products.filter(p => p.stock > 0).length}</span></label><div className="filter-rule" /><p className="filter-note">قیمت‌ها به تومان نمایش داده شده‌اند. لینک خرید هر محصول برای اتصال به Shopify یا درگاه شما آماده است.</p></aside><section className="shop-results"><div className="results-top"><span><b>{filteredProducts.length}</b> انتخاب برای تو</span>{search && <button className="clear-search" onClick={() => setSearch("")}>پاک‌کردن جست‌وجو <X size={14} /></button>}</div>{filteredProducts.length ? <div className={`product-grid ${view === "row" ? "list-view" : ""}`}>{filteredProducts.map(product => <ProductCard key={product.id} product={product} view={view} />)}</div> : <div className="no-results"><span>⌁</span><h3>این انتخاب هنوز پیدا نشد</h3><p>دسته‌بندی یا عبارت دیگری را امتحان کن.</p><Button variant="outline" onClick={() => { setSearch(""); setCategory("همه"); }}>نمایش همه محصولات <ArrowLeft size={16} /></Button></div>}</section></div></main>;
}

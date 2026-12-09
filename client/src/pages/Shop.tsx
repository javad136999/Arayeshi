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

  return <main className="shop-page container"><div className="breadcrumbs"><span>خانه</span><ArrowLeft size={14} /><strong>فروشگاه</strong></div><div className="shop-heading"><div><span className="eyebrow">بازارینو</span><h1>کالای مورد نیازت،<br /><em>اینجا پیدا می‌شود.</em></h1></div><p>{products.length} کالا در ویترین قرار دارد. از داشبورد، هر محصولی را با عکس، مشخصات، قیمت و موجودی اضافه کن.</p></div><div className="shop-toolbar"><SearchInput value={search} onChange={setSearch} /><button className="filter-toggle" onClick={() => setShowFilters(open => !open)}><SlidersHorizontal size={17} /> فیلترها</button><div className="sort-control"><ArrowUpDown size={16} /><select value={sort} onChange={event => setSort(event.target.value)} aria-label="مرتب‌سازی"><option value="featured">پیشنهادهای ویژه</option><option value="newest">جدیدترین‌ها</option><option value="rating">بیشترین امتیاز</option><option value="price-low">ارزان‌ترین</option><option value="price-high">گران‌ترین</option></select></div><div className="view-switcher"><button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="نمایش شبکه‌ای"><Grid2X2 size={17} /></button><button className={view === "row" ? "active" : ""} onClick={() => setView("row")} aria-label="نمایش فهرستی"><List size={19} /></button></div></div><div className={`shop-content ${showFilters ? "filters-open" : ""}`}><aside className="filter-panel"><div className="filter-panel-head"><h3>دسته‌بندی</h3><button onClick={() => setShowFilters(false)}><X size={17} /></button></div><CategoryPills value={category} onChange={setCategory} /><div className="filter-rule" /><h3>وضعیت موجودی</h3><label className="check-row"><input type="checkbox" defaultChecked /> فقط موجودها <span>{products.filter(p => p.stock > 0).length}</span></label><div className="filter-rule" /><p className="filter-note">قیمت‌ها به تومان نمایش داده می‌شوند. هر کالا می‌تواند لینک خرید، پرداخت یا بازار مقصد خودش را داشته باشد.</p></aside><section className="shop-results"><div className="results-top"><span><b>{filteredProducts.length}</b> کالا برای نمایش</span>{search && <button className="clear-search" onClick={() => setSearch("")}>پاک‌کردن جست‌وجو <X size={14} /></button>}</div>{filteredProducts.length ? <div className={`product-grid ${view === "row" ? "list-view" : ""}`}>{filteredProducts.map(product => <ProductCard key={product.id} product={product} view={view} />)}</div> : <div className="no-results"><span>⌁</span><h3>هنوز کالایی برای نمایش نیست</h3><p>عبارت یا دسته‌بندی دیگری را امتحان کن، یا اولین کالا را از داشبورد اضافه کن.</p><Button variant="outline" onClick={() => { setSearch(""); setCategory("همه"); }}>نمایش همه کالاها <ArrowLeft size={16} /></Button></div>}</section></div></main>;
}

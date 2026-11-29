export type ProductCategory = "همه" | "آرایش" | "مراقبت پوست" | "ابزار برقی" | "ابزار غیربرقی" | "مو";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: Exclude<ProductCategory, "همه">;
  type: string;
  price: number;
  compareAt?: number;
  stock: number;
  rating: number;
  reviews: number;
  image: string;
  accent: string;
  badge?: string;
  shortDescription: string;
  description: string;
  specs: string[];
  colors?: string[];
  purchaseUrl: string;
};

const storageBase = "/manus-storage/async-images/JvqVPVXdPfX83fG783giU1";

export let products: Product[] = [
  {
    id: "lipstick-velvet-01",
    name: "رژلب ولوت مات شماره ۰۱",
    slug: "رژلب-ولوت-مات-شماره-۰۱",
    category: "آرایش",
    type: "لب و گونه",
    price: 489000,
    compareAt: 620000,
    stock: 18,
    rating: 4.9,
    reviews: 126,
    image: `${storageBase}/image-2.webp`,
    accent: "#ecd6ce",
    badge: "پرفروش",
    shortDescription: "رنگ تمشکی مخملی با ماندگاری بالا و بافت سبک.",
    description: "رژلب ولوت با رنگدانه‌ی غنی و جلوه‌ی مات نرم، برای یک آرایش مرتب و ماندگار طراحی شده است. بافت سبک آن روی لب حس خشکی ایجاد نمی‌کند و به‌آسانی قابل لایه‌سازی است.",
    specs: ["بافت: مات مخملی", "ماندگاری: تا ۸ ساعت", "حجم: ۳.۵ گرم", "مناسب برای انواع پوست"],
    colors: ["#9f2745", "#cc5871", "#7a223a"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "serum-glow-30",
    name: "سرم آبرسان گلو ۳۰ میل",
    slug: "سرم-آبرسان-گلو-۳۰-میل",
    category: "مراقبت پوست",
    type: "آبرسان",
    price: 735000,
    compareAt: 890000,
    stock: 24,
    rating: 4.8,
    reviews: 88,
    image: `${storageBase}/image-3.webp`,
    accent: "#dce7dc",
    badge: "تازه رسیده",
    shortDescription: "آبرسان سبک روزانه با هیالورونیک اسید و نیاسینامید.",
    description: "فرمول سبک سرم گلو به روتین روزانه کمک می‌کند تا پوست نرم‌تر، شفاف‌تر و متعادل‌تر به نظر برسد. چند قطره برای کل صورت کافی است و زیر آرایش به‌خوبی می‌نشیند.",
    specs: ["ترکیبات کلیدی: هیالورونیک اسید، نیاسینامید", "بافت: ژل-سرم", "حجم: ۳۰ میل", "فاقد تست حیوانی"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "silk-straightener-pro",
    name: "اتو مو سرامیکی Silk Pro",
    slug: "اتو-مو-سرامیکی-silk-pro",
    category: "ابزار برقی",
    type: "اتو مو",
    price: 2890000,
    compareAt: 3490000,
    stock: 7,
    rating: 4.7,
    reviews: 42,
    image: `${storageBase}/image-4.webp`,
    accent: "#ddd9db",
    badge: "پیشنهاد ویژه",
    shortDescription: "صفحات سرامیکی، گرم‌شدن سریع و کنترل دمای حرفه‌ای.",
    description: "اتو مو Silk Pro برای حالت‌دهی روزمره و حرفه‌ای ساخته شده است. صفحات سرامیکی با حرکت روان روی مو، درخشش طبیعی را حفظ می‌کنند و کنترل دمای چندمرحله‌ای، انتخاب مناسب برای انواع مو را ممکن می‌سازد.",
    specs: ["صفحات: سرامیک تورمالین", "دما: ۱۴۰ تا ۲۳۰ درجه", "گرم‌شدن: ۳۰ ثانیه", "برق: ۵۰ وات"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "brush-set-09",
    name: "ست براش ۹ تکه Studio",
    slug: "ست-براش-۹-تکه-studio",
    category: "ابزار غیربرقی",
    type: "براش آرایشی",
    price: 920000,
    stock: 11,
    rating: 4.9,
    reviews: 64,
    image: `${storageBase}/image-5.webp`,
    accent: "#eee3d8",
    badge: "انتخاب ادیتور",
    shortDescription: "الیاف نرم و متراکم برای یکدست‌کردن بی‌نقص آرایش.",
    description: "ست Studio شامل ۹ براش کاربردی برای پوست، چشم و لب است. دسته‌های خوش‌دست و الیاف نرم آن برای روتین روزانه و میکاپ کامل طراحی شده‌اند.",
    specs: ["تعداد: ۹ عدد", "جنس الیاف: سینتتیک نرم", "کیف نگهداری: دارد", "مناسب آرایش روزانه و حرفه‌ای"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "cream-blush-peach",
    name: "رژگونه کرمی Peach Cloud",
    slug: "رژگونه-کرمی-peach-cloud",
    category: "آرایش",
    type: "لب و گونه",
    price: 615000,
    compareAt: 740000,
    stock: 13,
    rating: 4.8,
    reviews: 57,
    image: `${storageBase}/image-2.webp`,
    accent: "#f0d3c9",
    shortDescription: "بافت کرمی و رنگ هلویی قابل ساخت برای جلوه‌ی طبیعی.",
    description: "رژگونه‌ی کرمی Peach Cloud با جلوه‌ی طبیعی و قابل ساخت، روی پوست محو می‌شود و به‌سادگی با انگشت یا براش قابل استفاده است.",
    specs: ["جلوه: طبیعی و نیمه‌درخشان", "حجم: ۵ گرم", "رنگ: هلویی گرم", "قابل استفاده روی لب"],
    colors: ["#ed9e85", "#d97968", "#bd5d60"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "hair-dryer-airflow",
    name: "سشوار Airflow Ionic",
    slug: "سشوار-airflow-ionic",
    category: "مو",
    type: "سشوار",
    price: 2380000,
    stock: 5,
    rating: 4.6,
    reviews: 31,
    image: `${storageBase}/image-4.webp`,
    accent: "#d7ded9",
    shortDescription: "باد یونی برای خشک‌کردن سریع‌تر و کاهش وز مو.",
    description: "سشوار Airflow با موتور قدرتمند و فناوری یونی، خشک‌کردن سریع و حالت‌دهی کنترل‌شده را برای خانه یا سالن فراهم می‌کند.",
    specs: ["توان: ۱۸۰۰ وات", "سرعت: ۲ حالت", "حرارت: ۳ حالت", "سری متمرکزکننده: دارد"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "mirror-compact-rose",
    name: "آینه جیبی Rose Mirror",
    slug: "آینه-جیبی-rose-mirror",
    category: "ابزار غیربرقی",
    type: "اکسسوری",
    price: 345000,
    stock: 26,
    rating: 4.7,
    reviews: 19,
    image: `${storageBase}/image-5.webp`,
    accent: "#f0dad7",
    shortDescription: "آینه دوطرفه‌ی جمع‌وجور برای کیف روزمره.",
    description: "آینه‌ی دوطرفه Rose Mirror با قاب سبک و طراحی جمع‌وجور، همراه همیشگی کیف آرایش شماست.",
    specs: ["نوع: دوطرفه", "بدنه: فلزی سبک", "قطر: ۷ سانتی‌متر", "مناسب کیف روزمره"],
    purchaseUrl: "#connect-shopify",
  },
  {
    id: "cleanser-cloud-foam",
    name: "فوم شوینده Cloud Foam",
    slug: "فوم-شوینده-cloud-foam",
    category: "مراقبت پوست",
    type: "پاک‌کننده",
    price: 420000,
    stock: 32,
    rating: 4.8,
    reviews: 76,
    image: `${storageBase}/image-3.webp`,
    accent: "#e3ebdf",
    badge: "روتین صبح",
    shortDescription: "پاک‌کننده‌ی ملایم برای شروع یک روتین تمیز.",
    description: "فوم Cloud Foam آلودگی و چربی اضافه را بدون حس کشیدگی از روی پوست پاک می‌کند و برای استفاده‌ی روزانه مناسب است.",
    specs: ["حجم: ۱۵۰ میل", "نوع پوست: نرمال تا مختلط", "بافت: فوم سبک", "بدون سولفات سنگین"],
    purchaseUrl: "#connect-shopify",
  },
];

export let categories: { label: ProductCategory; count?: number }[] = [
  { label: "همه", count: products.length },
  { label: "آرایش", count: products.filter(p => p.category === "آرایش").length },
  { label: "مراقبت پوست", count: products.filter(p => p.category === "مراقبت پوست").length },
  { label: "ابزار برقی", count: products.filter(p => p.category === "ابزار برقی").length },
  { label: "ابزار غیربرقی", count: products.filter(p => p.category === "ابزار غیربرقی").length },
  { label: "مو", count: products.filter(p => p.category === "مو").length },
];

export const formatPrice = (price: number) => `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;
export const getProduct = (id: string) => products.find(product => product.id === id);

export function replaceProducts(nextProducts: Product[]) {
  products.splice(0, products.length, ...nextProducts);
  categories = [
    { label: "همه", count: products.length },
    { label: "آرایش", count: products.filter(p => p.category === "آرایش").length },
    { label: "مراقبت پوست", count: products.filter(p => p.category === "مراقبت پوست").length },
    { label: "ابزار برقی", count: products.filter(p => p.category === "ابزار برقی").length },
    { label: "ابزار غیربرقی", count: products.filter(p => p.category === "ابزار غیربرقی").length },
    { label: "مو", count: products.filter(p => p.category === "مو").length },
  ];
}

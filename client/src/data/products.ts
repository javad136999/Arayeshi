export type ProductCategory = string;

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  sku?: string;
  brand?: string;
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

export let products: Product[] = [];

const defaultCategories = [
  "کاشی و سرامیک", "سنگ و مصالح ساختمانی", "سیمان، آجر و گچ", "لوازم ساختمانی و تاسیسات",
  "محصولات کشاورزی", "ابزار و تجهیزات صنعتی", "لوازم برقی ایرانی", "لوازم برقی خارجی",
  "لوازم خانه و آشپزخانه", "خوراکی و مواد غذایی", "لوازم آرایشی و بهداشتی", "پوشاک و اکسسوری", "سایر کالاها",
];

const buildCategories = () => [
  { label: "همه", count: products.length },
  ...Array.from(new Set([...defaultCategories, ...products.map(product => product.category)])).map(label => ({
    label,
    count: products.filter(product => product.category === label).length,
  })),
];

export let categories: { label: ProductCategory; count?: number }[] = buildCategories();

export const formatPrice = (price: number) => `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;
export const getProduct = (id: string) => products.find(product => product.id === id);

export function replaceProducts(nextProducts: Product[]) {
  products.splice(0, products.length, ...nextProducts);
  categories = buildCategories();
}

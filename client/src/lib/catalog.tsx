import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { replaceProducts, type Product } from "@/data/products";

const API_URL = (import.meta.env.VITE_API_URL || "https://arayeshi-api.arayeshi-shop.workers.dev").replace(/\/$/, "");
const PUBLIC_APPWRITE_ENDPOINT = (import.meta.env.VITE_APPWRITE_ENDPOINT || "https://sgp.cloud.appwrite.io/v1").replace(/\/$/, "");
const PUBLIC_APPWRITE_PROJECT_ID = String(import.meta.env.VITE_APPWRITE_PROJECT_ID || "");
const LOCAL_PRODUCTS_KEY = "arayeshi-managed-products";
const DEMO_PRODUCT_IDS = new Set([
  "lipstick-velvet-01",
  "serum-glow-30",
  "silk-straightener-pro",
  "brush-set-09",
  "cream-blush-peach",
  "hair-dryer-airflow",
  "mirror-compact-rose",
  "cleanser-cloud-foam",
]);
const CatalogContext = createContext({ loading: false, apiUrl: API_URL });

type AppwriteConfig = { endpoint: string; projectId: string; databaseId: string; productsCollectionId: string };

async function loadFromAppwrite(): Promise<Product[]> {
  let config: AppwriteConfig = { endpoint: PUBLIC_APPWRITE_ENDPOINT, projectId: PUBLIC_APPWRITE_PROJECT_ID, databaseId: "arayeshi", productsCollectionId: "products" };
  const configResponse = await fetch("/api/appwrite-config").catch(() => null);
  if (configResponse?.ok) config = await configResponse.json() as AppwriteConfig;
  if (!config.projectId) throw new Error("Appwrite project is not configured");
  const documentsUrl = `${config.endpoint}/databases/${encodeURIComponent(config.databaseId)}/collections/${encodeURIComponent(config.productsCollectionId)}/documents?limit=100`;
  const response = await fetch(documentsUrl, { headers: { "X-Appwrite-Project": config.projectId } });
  if (!response.ok) throw new Error("Appwrite catalog unavailable");
  const payload = await response.json() as { documents?: Array<Record<string, any>> };
  return (payload.documents || [])
    .filter(row => row.is_active !== false && !DEMO_PRODUCT_IDS.has(String(row.$id || row.id)))
    .map(normalizeProduct);
}

function normalizeProduct(row: Record<string, any>): Product {
  return {
    id: String(row.id), name: String(row.name), slug: String(row.slug), sku: row.sku ? String(row.sku) : undefined, brand: row.brand ? String(row.brand) : undefined,
    category: String(row.category || "سایر"), type: String(row.type || "محصول"), price: Number(row.price),
    compareAt: row.compare_at == null ? undefined : Number(row.compare_at), stock: Number(row.stock || 0),
    rating: Number(row.rating || 0), reviews: Number(row.reviews || 0), image: String(row.image), accent: String(row.accent),
    badge: row.badge || undefined, shortDescription: String(row.short_description), description: String(row.description),
    specs: Array.isArray(row.specs) ? row.specs : [], colors: Array.isArray(row.colors) ? row.colors : [], purchaseUrl: String(row.purchase_url || "#connect-shopify"),
  };
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    let localProducts: Product[] = [];
    try {
      const saved = window.localStorage.getItem(LOCAL_PRODUCTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          localProducts = parsed.filter(product => !DEMO_PRODUCT_IDS.has(String(product.id)));
          if (localProducts.length !== parsed.length) {
            window.localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(localProducts));
          }
          replaceProducts(localProducts);
        }
      }
    } catch {
      // Local catalog is optional; the bundled catalog remains available.
    }
    loadFromAppwrite()
      .then(nextProducts => {
        if (nextProducts.length) {
          const merged = new Map<string, Product>();
          [...nextProducts, ...localProducts].forEach(product => merged.set(product.id, product));
          replaceProducts(Array.from(merged.values()).filter(product => !DEMO_PRODUCT_IDS.has(product.id)));
        }
      })
      .catch(() => fetch(`${API_URL}/api/products?limit=100`, { signal: controller.signal })
        .then(response => response.ok ? response.json() : Promise.reject(new Error("catalog unavailable")))
      .then(payload => {
        const products = (payload as { products?: Array<Record<string, any>> }).products;
        if (Array.isArray(products) && products.length) {
          replaceProducts(products.map(normalizeProduct).filter(product => !DEMO_PRODUCT_IDS.has(product.id)));
        }
      }))
      .catch(() => undefined)
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);
  return <CatalogContext.Provider value={{ loading, apiUrl: API_URL }}>{children}</CatalogContext.Provider>;
}

export function useCatalog() { return useContext(CatalogContext); }

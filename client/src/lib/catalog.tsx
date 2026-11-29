import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { replaceProducts, type Product } from "@/data/products";

const API_URL = (import.meta.env.VITE_API_URL || "https://arayeshi-api.arayeshi-shop.workers.dev").replace(/\/$/, "");
const CatalogContext = createContext({ loading: false, apiUrl: API_URL });

function normalizeProduct(row: Record<string, any>): Product {
  return {
    id: String(row.id), name: String(row.name), slug: String(row.slug),
    category: row.category as Product["category"], type: String(row.type), price: Number(row.price),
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
    fetch(`${API_URL}/api/products?limit=100`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error("catalog unavailable")))
      .then(payload => { if (Array.isArray(payload.products) && payload.products.length) replaceProducts(payload.products.map(normalizeProduct)); })
      .catch(() => undefined)
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);
  return <CatalogContext.Provider value={{ loading, apiUrl: API_URL }}>{children}</CatalogContext.Provider>;
}

export function useCatalog() { return useContext(CatalogContext); }

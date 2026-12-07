const FALLBACK_ENDPOINT = "https://sgp.cloud.appwrite.io/v1";
const CONFIG_URL = "/api/appwrite-config";

export type PublicAppwriteConfig = { endpoint: string; projectId: string; databaseId: string; productsCollectionId: string };
export type Customer = { id: string; name: string; email: string; emailVerification?: boolean };

let configPromise: Promise<PublicAppwriteConfig> | null = null;

export async function getPublicConfig() {
  if (!configPromise) {
    configPromise = fetch(CONFIG_URL).then(async response => {
      if (response.ok) return await response.json() as PublicAppwriteConfig;
      const endpoint = String(import.meta.env.VITE_APPWRITE_ENDPOINT || FALLBACK_ENDPOINT).replace(/\/$/, "");
      const projectId = String(import.meta.env.VITE_APPWRITE_PROJECT_ID || "");
      return { endpoint, projectId, databaseId: "arayeshi", productsCollectionId: "products" };
    }).catch(() => ({ endpoint: FALLBACK_ENDPOINT, projectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID || ""), databaseId: "arayeshi", productsCollectionId: "products" }));
  }
  return configPromise;
}

async function appwriteRequest<T>(path: string, init: RequestInit = {}) {
  const config = await getPublicConfig();
  if (!config.projectId) throw new Error("اتصال Appwrite هنوز تنظیم نشده است");
  const response = await fetch(`${config.endpoint}${path}`, { ...init, credentials: "include", headers: { "Content-Type": "application/json", "X-Appwrite-Project": config.projectId, ...(init.headers || {}) } });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(String(payload.message || "ارتباط با سرویس انجام نشد"));
  return payload as T;
}

export async function registerCustomer(name: string, email: string, password: string) {
  await appwriteRequest("/account", { method: "POST", body: JSON.stringify({ userId: uniqueId(), email, password, name }) });
  return loginCustomer(email, password);
}

export async function loginCustomer(email: string, password: string) {
  await appwriteRequest("/account/sessions/email", { method: "POST", body: JSON.stringify({ email, password }) });
  return getCurrentCustomer();
}

export async function getCurrentCustomer() {
  const account = await appwriteRequest<{ $id: string; name: string; email: string; emailVerification?: boolean }>("/account");
  return { id: account.$id, name: account.name, email: account.email, emailVerification: account.emailVerification } satisfies Customer;
}

export async function logoutCustomer() {
  await appwriteRequest("/account/sessions/current", { method: "DELETE" });
}

export type OrderInput = { customer: { name: string; phone: string; address: string; postalCode: string }; lines: Array<{ productId: string; name: string; quantity: number; price: number }>; total: number; paymentStatus: "pending" | "paid" };

export async function createOrder(order: OrderInput) {
  const config = await getPublicConfig();
  const document = await appwriteRequest<{ $id: string }>(`/databases/${encodeURIComponent(config.databaseId)}/collections/orders/documents`, { method: "POST", body: JSON.stringify({ documentId: uniqueId(), data: { customer_name: order.customer.name, phone: order.customer.phone, address: order.customer.address, postal_code: order.customer.postalCode, lines: order.lines, total: order.total, payment_status: order.paymentStatus, status: "new", created_at: new Date().toISOString() } }) });
  return document.$id;
}

export function saveLocalCustomer(customer: Customer) { localStorage.setItem("arayeshi-customer", JSON.stringify(customer)); }
export function getLocalCustomer(): Customer | null { try { const value = localStorage.getItem("arayeshi-customer"); return value ? JSON.parse(value) as Customer : null; } catch { return null; } }
export function clearLocalCustomer() { localStorage.removeItem("arayeshi-customer"); }
function uniqueId() { return `web-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`; }

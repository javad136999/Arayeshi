# Arayeshi Cloudflare API

This Worker exposes the storefront backend at `/api/health`, `/api/products`, `/api/products/:id`, `/api/orders`, `/api/upload`, and `/api/assets/:key`.

The D1 schema and seed catalog live in `migrations/0001_initial.sql`. The Worker uses D1 as the source of truth and KV only for short-lived product caching. `wrangler.toml` contains the provisioned D1 database and KV namespace IDs.

Before production deployment, set `ALLOWED_ORIGIN` to the exact Vercel origin and set `ADMIN_TOKEN` as a Worker secret. Run the migration with `wrangler d1 migrations apply arayeshi-db --remote`.

R2 is intentionally optional in the code because the Cloudflare account currently reports that R2 must first be enabled from the Cloudflare Dashboard. After activation, create `arayeshi-products`, add the `r2_buckets` binding in `wrangler.toml`, and deploy again. No product or order data depends on R2.

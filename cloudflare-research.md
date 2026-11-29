# Cloudflare integration notes

- Cloudflare Workers can connect to D1 or external MySQL/PostgreSQL; D1 is SQLite-based and accessed by binding. Hyperdrive is recommended for external MySQL/PostgreSQL.
- D1 is available on Free and Paid plans and supports Workers/Pages bindings.
- Pages Functions can access a bound D1 database through `context.env.BINDING_NAME`.
- Hyperdrive's Drizzle + MySQL example uses `mysql2`, `nodejs_compat`, and a `HYPERDRIVE` binding.
- Cloudflare DNS proxying is for web HTTP/HTTPS traffic; non-HTTP services should be DNS-only.

Sources:
- https://developers.cloudflare.com/workers/databases/connecting-to-databases/
- https://developers.cloudflare.com/d1/
- https://developers.cloudflare.com/pages/functions/bindings/
- https://developers.cloudflare.com/hyperdrive/examples/connect-to-mysql/mysql-drivers-and-libraries/drizzle-orm/
- https://developers.cloudflare.com/dns/proxy-status/

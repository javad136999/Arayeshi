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

## Appwrite public-access migration facts checked 2026-12-07

Appwrite Cloud projects use region-specific API endpoints. The official regions page lists Singapore as `https://sgp.cloud.appwrite.io/v1`; the endpoint guide says regional endpoints are used for API/SDK access to a project's region. The `foroushgah` project was found in Singapore after the global endpoint returned "Project is not accessible in this region".

The Appwrite server REST documentation says server management operations such as creating databases, collections, attributes, indexes, buckets, and files require a server API key with the corresponding scopes. The storefront's normal public catalog reads do not use that key: they send only `X-Appwrite-Project` to the public documents endpoint and rely on collection permissions such as `read("any")`. The migration therefore removed the admin bootstrap from normal server startup and exposes only the public project configuration to the web client.

Sources:
- https://appwrite.io/docs/products/network/regions
- https://appwrite.io/docs/products/network/endpoints
- https://appwrite.io/docs/references/cloud/server-rest/databases
- https://appwrite.io/docs/references/cloud/server-rest/storage

### Client authentication and order permissions

Appwrite's Web client Account API allows account registration and email/password sessions after `setEndpoint()` and `setProject()`; no signed-in user or server API key is required for those client calls. For data resources, Appwrite permissions can target anyone, authenticated users, guests, a specific user, or a team. Resources created with the Client SDK receive creator read/update/delete permissions by default when no explicit permissions are supplied. Table/row security and explicit create/read permissions are required for client-side order creation and private customer data.

Sources:
- https://appwrite.io/docs/references/cloud/client-web/account
- https://appwrite.io/docs/advanced/platform/permissions

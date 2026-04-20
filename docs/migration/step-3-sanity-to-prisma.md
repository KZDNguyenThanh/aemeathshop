# Step 3 — Sanity to Prisma Replacement Plan

## 1) Query Mapping (Sanity -> Prisma)

| Current Function / Query | Current Source | Prisma Equivalent |
|---|---|---|
| `getCategories(quantity?)` | `sanity/queries/index.ts` + GROQ category count | `prisma.category.findMany({ include: { _count: { products: true }}})` |
| `getAllBrands()` | `BRANDS_QUERY` | `prisma.brand.findMany({ orderBy: { title: "asc" }})` |
| `getLatestBlogs()` | `LATEST_BLOG_QUERY` | `prisma.blog.findMany({ where: { isLatest: true }, include: { author, categories }})` |
| `getDealProducts()` | `DEAL_PRODUCTS` (`status == 'hot'`) | `prisma.product.findMany({ where: { status: HOT }, include: { categories }})` |
| `getProductBySlug(slug)` | `PRODUCT_BY_SLUG_QUERY` | `prisma.product.findUnique({ where: { slug }, include: {...} })` |
| `getBrand(slug)` | `BRAND_QUERY` | `prisma.product.findUnique({ where: { slug }, include: { brand: true }})` |
| `getMyOrders(userId)` | `MY_ORDERS_QUERY` (`clerkUserId`) | `prisma.order.findMany({ where: { userId }, include: { items: { include: { product: true }}}})` |
| `getAllBlogs(quantity)` | `GET_ALL_BLOG` | `prisma.blog.findMany({ take: quantity, orderBy: { publishedAt: "desc" }})` |
| `getSingleBlog(slug)` | `SINGLE_BLOG_QUERY` | `prisma.blog.findUnique({ where: { slug }, include: { author, categories }})` |
| `getBlogCategories()` | `BLOG_CATEGORIES` | `prisma.blogCategory.findMany({ include: { _count: { blogs: true }}})` |
| `getOthersBlog(slug, quantity)` | `OTHERS_BLOG_QUERY` | `prisma.blog.findMany({ where: { slug: { not: slug }}, take: quantity })` |
| Shop dynamic product filter | `components/Shop.tsx` GROQ | `prisma.product.findMany({ where: { brand.slug/category.slug/price range }})` |
| Variant tab products | `components/ProductGrid.tsx` GROQ | `prisma.product.findMany({ where: { variant }})` |
| Category page products | `components/CategoryProducts.tsx` GROQ | `prisma.product.findMany({ where: { categories.some.category.slug }})` |

## 2) New code added in this step

- `lib/prisma.ts`: singleton Prisma client for Next.js App Router.
- `lib/repositories/content.repository.ts`: Prisma content read functions.
- `lib/repositories/commerce.repository.ts`: Prisma commerce read functions.
- `scripts/migrate-sanity-to-postgres.mjs`: one-way migration script.

## 3) Migration strategy (safe phased rollout)

### Phase A — Dual-read preparation
1. Keep existing UI and Sanity paths unchanged.
2. Implement Prisma repositories in parallel (done in this step).
3. Add feature flag `USE_POSTGRES_CONTENT` to switch data source route-by-route.

### Phase B — Data backfill
1. Ensure PostgreSQL + Prisma migration is applied.
2. Run migration script to backfill categories/brands/products/blog/authors/orders.
3. Verify row counts and sample records against Sanity.

### Phase C — Shadow traffic / verification
1. For selected pages, fetch from both Sanity and Prisma server-side.
2. Compare key fields (slug, title, price, relationships).
3. Log mismatches to detect mapping gaps before full cutover.

### Phase D — Cutover
1. Switch reads to Prisma repositories.
2. Remove direct Sanity client fetches from UI/components.
3. Keep Sanity read-only for rollback window.

### Phase E — Cleanup
1. Remove Sanity schema/studio and dependencies.
2. Delete stale generated types (`sanity.types.ts`) after replacing typings.
3. Remove Sanity env vars.

## 4) Command runbook

```powershell
# 1) Ensure schema exists and Prisma client generated
npx prisma generate --schema .\prisma\schema.prisma

# 2) Apply database migration (when DATABASE_URL is set)
npx prisma migrate dev --name init_postgres_schema

# 3) Run Sanity -> Postgres backfill
node .\scripts\migrate-sanity-to-postgres.mjs
```

## 5) Notes and caveats

- Current migration script stores Sanity image references as placeholders (`asset._ref`) in `imageUrl`; add real URL hydration later (CDN mapping).
- Order item unit prices are currently fallback values if unavailable in source rows; enhance by joining product historical price snapshot.
- Script is idempotent via `upsert` on unique slugs / order numbers.
- Keep this step non-destructive: no existing Sanity UI path has been removed yet.

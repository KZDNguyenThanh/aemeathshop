# Step 5 — Stripe to Internal Order System

## What changed

- Replaced external Stripe checkout logic in `actions/createCheckoutSession.ts` with internal PostgreSQL order creation.
- Order flow now creates:
  - `Order` record
  - `OrderItem` records
  - `Payment` record with mock/manual-ready provider state (`MOCK`, `PENDING`)
- Product stock is decremented inside a transaction.
- Checkout returns local success redirect URL: `/success?orderNumber=...`.
- Deprecated webhook endpoint `app/(client)/api/webhook/route.ts` now returns `410 Gone`.
- Updated cart CTA text from `Proceed to Checkout` to `Place Order`.

## Why this is production-ready for migration phase

- No external dependency call in order placement path.
- Payment status model is retained and normalized (`paymentStatus`, `paymentProvider`, `Payment` table), making future gateway integration easy.
- Transactional write protects consistency between order, items, payment, and stock updates.

## Prisma data behavior

- `Order.status`: `PENDING`
- `Order.paymentStatus`: `PENDING`
- `Order.paymentProvider`: `MOCK`
- `Payment.provider`: `MOCK`
- `Payment.status`: `PENDING`

## Future payment integration hook points

- Update `Payment.provider` and `providerReference` after external gateway response.
- Move `Order.paymentStatus` to `PAID` and `Order.status` to `PROCESSING`/`PAID` upon confirmation callback.
- Reuse existing `/success` route with `orderNumber` to show final state.

## Notes

- Existing file names are preserved (`createCheckoutSession`) to avoid broad UI breakage during phased migration.
- Stripe package removal is deferred to Step 7 cleanup.

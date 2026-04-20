# Step 4 — Clerk to Custom Auth (JWT)

## What was implemented

- JWT-based authentication using `jose`.
- Password hashing with `bcryptjs`.
- Auth APIs:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET /api/auth/me`
- Server helper to get current user from cookie token.
- Middleware route protection for: `/orders`, `/wishlist`, `/cart`, `/admin`.
- UI replacements for Clerk components:
  - Login/Register pages
  - Header user logout menu
  - `NoAccess` login/register links

## New files

- `lib/auth/constants.ts`
- `lib/auth/jwt.ts`
- `lib/auth/password.ts`
- `lib/auth/server.ts`
- `app/api/auth/register/route.ts`
- `app/api/auth/login/route.ts`
- `app/api/auth/logout/route.ts`
- `app/api/auth/me/route.ts`
- `hooks/useAuthUser.ts`
- `components/AuthMenu.tsx`
- `app/(client)/login/page.tsx`
- `app/(client)/register/page.tsx`

## Updated files

- `middleware.ts`
- `app/(client)/layout.tsx`
- `components/Header.tsx`
- `components/SignIn.tsx`
- `components/NoAccess.tsx`
- `app/(client)/orders/page.tsx`
- `app/(client)/wishlist/page.tsx`
- `app/(client)/cart/page.tsx`
- `hooks/index.ts`

## Environment variables

Set these in your `.env.local`:

```env
AUTH_JWT_SECRET=your-super-long-random-secret
DATABASE_URL=postgresql://...
```

## Validation

```powershell
npm run lint
```

Current lint output includes pre-existing hook dependency warnings in unrelated files:
- `components/CategoryProducts.tsx`
- `components/ProductGrid.tsx`
- `components/Shop.tsx`

## Notes

- This step avoids destructive removals; Clerk package/dead code cleanup is deferred to the cleanup step.
- `/orders` currently still reads old order source shape; full order flow will be finalized in Stripe replacement step.

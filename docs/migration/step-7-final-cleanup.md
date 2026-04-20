# Step 7 — Final Dependency Cleanup

## Completed

- Removed external dependencies:
  - `@clerk/nextjs`
  - `stripe`
  - `sanity`
  - `next-sanity`
  - `@sanity/image-url`
  - `@sanity/vision`
- Removed legacy runtime/config artifacts:
  - `sanity/*`
  - `sanity.config.ts`
  - `sanity.cli.ts`
  - `app/studio/*`
  - `scripts/migrate-sanity-to-postgres.mjs`
- Replaced legacy import paths with internal data modules:
  - `@/lib/data/client`
  - `@/lib/data/image`
  - `@/lib/data/queries`

## Validation

- `npm run lint` runs successfully (with only pre-existing hook dependency warnings).
- `npm run build` completes successfully.

## Notes

- Auth, checkout, and content flows now run fully on custom auth + Prisma-based internal services.
- `sanity.types.ts` still exists for type compatibility and can be renamed later as a non-functional cleanup.

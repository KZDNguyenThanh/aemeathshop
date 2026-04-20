import { ProductStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const hasDatabaseUrl = Boolean(process.env.DATABASE_URL);

async function withDatabase<T>(
  operation: () => Promise<T>,
  fallback: T,
): Promise<T> {
  if (!hasDatabaseUrl) {
    return fallback;
  }

  return operation();
}

export async function getDealProducts() {
  return withDatabase(
    () =>
      prisma.product.findMany({
        where: { status: ProductStatus.HOT },
        orderBy: { name: "asc" },
        include: {
          categories: { include: { category: true } },
          brand: true,
          images: { orderBy: { position: "asc" } },
          reviews: { select: { rating: true } },
        },
      }),
    [],
  );
}

export async function getProductBySlug(slug: string) {
  return withDatabase(
    () =>
      prisma.product.findUnique({
        where: { slug },
        include: {
          categories: { include: { category: true } },
          brand: true,
          images: { orderBy: { position: "asc" } },
          reviews: {
            orderBy: { createdAt: "desc" },
            include: {
              user: {
                select: {
                  fullName: true,
                  email: true,
                },
              },
            },
          },
        },
      }),
    null,
  );
}

export async function getBrandByProductSlug(slug: string) {
  return withDatabase(async () => {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: { brand: true },
    });

    return product?.brand ?? null;
  }, null);
}

export async function getMyOrders(userId: string) {
  return withDatabase(
    () =>
      prisma.order.findMany({
        where: { userId },
        orderBy: { orderedAt: "desc" },
        include: {
          items: {
            include: {
              product: {
                include: {
                  images: { orderBy: { position: "asc" } },
                  brand: true,
                  categories: { include: { category: true } },
                },
              },
            },
          },
          address: true,
          payments: true,
        },
      }),
    [],
  );
}

export async function getProductsByFilters(params: {
  selectedCategory?: string | null;
  selectedBrand?: string | null;
  minPrice?: number;
  maxPrice?: number;
}) {
  const {
    selectedCategory,
    selectedBrand,
    minPrice = 0,
    maxPrice = 10_000_000_000,
  } = params;

  return withDatabase(
    () =>
      prisma.product.findMany({
        where: {
          price: {
            gte: minPrice,
            lte: maxPrice,
          },
          ...(selectedCategory
            ? {
                categories: {
                  some: {
                    category: {
                      slug: selectedCategory,
                    },
                  },
                },
              }
            : {}),
          ...(selectedBrand
            ? {
                brand: {
                  slug: selectedBrand,
                },
              }
            : {}),
        },
        orderBy: { name: "asc" },
        include: {
          categories: { include: { category: true } },
          brand: true,
          images: { orderBy: { position: "asc" } },
          reviews: { select: { rating: true } },
        },
      }),
    [],
  );
}

export async function getProductsByCategorySlug(categorySlug: string) {
  return withDatabase(
    () =>
      prisma.product.findMany({
        where: {
          categories: {
            some: {
              category: {
                slug: categorySlug,
              },
            },
          },
        },
        orderBy: { name: "asc" },
        include: {
          categories: { include: { category: true } },
          brand: true,
          images: { orderBy: { position: "asc" } },
          reviews: { select: { rating: true } },
        },
      }),
    [],
  );
}

export async function getProductsByBrandSlug(brandSlug: string) {
  return withDatabase(
    () =>
      prisma.product.findMany({
        where: {
          brand: {
            slug: brandSlug,
          },
        },
        orderBy: { name: "asc" },
        include: {
          categories: { include: { category: true } },
          brand: true,
          images: { orderBy: { position: "asc" } },
          reviews: { select: { rating: true } },
        },
      }),
    [],
  );
}

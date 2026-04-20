import { Product } from "@/sanity.types";

const FALLBACK_IMAGE =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

type LooseObject = Record<string, unknown>;

type LegacyImage = {
  _type: "image";
  url: string;
  asset: {
    url: string;
    _ref: string;
    _type: "reference";
  };
};

export type LegacyCategory = {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  range: number;
  featured: boolean;
  image: LegacyImage;
  productCount: number;
};

export type LegacyBrand = {
  _id: string;
  title: string;
  slug: { current: string };
  description: string;
  image: LegacyImage;
};

export type LegacyBlogCategory = {
  title: string;
  slug: { current: string };
};

export type LegacyBlog = {
  _id: string;
  title: string;
  slug: { current: string };
  mainImage: LegacyImage;
  body: unknown;
  publishedAt: string | null;
  isLatest: boolean;
  author: {
    name: string;
    image: LegacyImage;
  } | null;
  blogcategories: LegacyBlogCategory[];
};

export type LegacyMappedReview = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  userName: string;
};

export type LegacyProductWithReviews = Product & {
  reviewCount: number;
  reviewAverage: number;
  reviews: LegacyMappedReview[];
};

function asObject(value: unknown): LooseObject {
  return (value as LooseObject) || {};
}

function mapImage(url?: string | null): LegacyImage {
  return {
    _type: "image",
    url: url || FALLBACK_IMAGE,
    asset: {
      url: url || FALLBACK_IMAGE,
      _ref: url || FALLBACK_IMAGE,
      _type: "reference",
    },
  };
}

export function mapLegacyCategory(item: unknown): LegacyCategory {
  const source = asObject(item);
  const count = asObject(source._count);

  return {
    _id: String(source.id ?? ""),
    title: String(source.title ?? ""),
    slug: { _type: "slug" as const, current: String(source.slug ?? "") },
    description: String(source.description ?? ""),
    range: Number(source.rangeStart ?? 0),
    featured: Boolean(source.featured),
    image: mapImage((source.imageUrl as string) || null),
    productCount: Number(count.products ?? source.productCount ?? 0),
  };
}

export function mapLegacyBrand(item: unknown): LegacyBrand {
  const source = asObject(item);
  return {
    _id: String(source.id ?? ""),
    title: String(source.title ?? ""),
    slug: { _type: "slug", current: String(source.slug ?? "") },
    description: String(source.description ?? ""),
    image: mapImage((source.imageUrl as string) || null),
  };
}

export function mapLegacyProduct(item: unknown): LegacyProductWithReviews {
  const source = asObject(item);
  const categories = Array.isArray(source.categories) ? source.categories : [];
  const images = Array.isArray(source.images) ? source.images : [];
  const rawReviews = Array.isArray(source.reviews) ? source.reviews : [];
  const count = asObject(source._count);
  const brand = source.brand ? asObject(source.brand) : null;
  const createdAt = source.createdAt
    ? String(source.createdAt)
    : new Date(0).toISOString();
  const updatedAt = source.updatedAt ? String(source.updatedAt) : createdAt;

  const mappedReviews: LegacyMappedReview[] = rawReviews.map((reviewItem) => {
    const review = asObject(reviewItem);
    const user = asObject(review.user);

    return {
      id: String(review.id ?? ""),
      rating: Number(review.rating ?? 0),
      comment: String(review.comment ?? ""),
      createdAt: review.createdAt
        ? String(review.createdAt)
        : new Date(0).toISOString(),
      userName: String(user.fullName ?? user.email ?? "Anonymous"),
    };
  });

  const ratings = mappedReviews
    .map((review) => Number(review.rating))
    .filter((rating) => Number.isFinite(rating) && rating > 0);

  const reviewCount = Number(count.reviews ?? mappedReviews.length ?? 0);
  const reviewAverage =
    ratings.length > 0
      ? Number(
          (
            ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
          ).toFixed(1),
        )
      : 0;

  return {
    _id: String(source.id ?? ""),
    _type: "product" as const,
    _createdAt: createdAt,
    _updatedAt: updatedAt,
    _rev: "",
    name: String(source.name ?? ""),
    slug: { _type: "slug", current: String(source.slug ?? "") },
    description: source.description ? String(source.description) : "",
    price: Number(source.price ?? 0),
    discount: Number(source.discount ?? 0),
    stock: Number(source.stock ?? 0),
    status: source.status ? String(source.status).toLowerCase() : null,
    isFeatured: Boolean(source.isFeatured),
    categories: categories
      .map((category) => {
        if (typeof category === "string") return category;
        const wrappedCategory = asObject(category);
        const nested = asObject(wrappedCategory.category);
        return String(nested.title || "");
      })
      .filter(Boolean),
    brand: brand
      ? {
          _id: String(brand.id ?? ""),
          title: String(brand.title ?? ""),
          slug: { _type: "slug" as const, current: String(brand.slug ?? "") },
        }
      : null,
    images: images.map((image) => {
      const wrappedImage = asObject(image);
      return mapImage(
        String(wrappedImage.imageUrl || wrappedImage.url || FALLBACK_IMAGE),
      );
    }),
    reviewCount,
    reviewAverage,
    reviews: mappedReviews,
  } as LegacyProductWithReviews;
}

export function mapLegacyBlog(item: unknown): LegacyBlog {
  const source = asObject(item);
  const categories = Array.isArray(source.categories) ? source.categories : [];
  const author = source.author ? asObject(source.author) : null;

  return {
    _id: String(source.id ?? ""),
    title: String(source.title ?? ""),
    slug: { current: String(source.slug ?? "") },
    mainImage: mapImage((source.mainImageUrl as string) || null),
    body: source.body,
    publishedAt:
      source.publishedAt === null || source.publishedAt === undefined
        ? null
        : String(source.publishedAt),
    isLatest: Boolean(source.isLatest),
    author: author
      ? {
          name: String(author.name ?? ""),
          image: mapImage((author.imageUrl as string) || null),
        }
      : null,
    blogcategories: categories.map((link) => {
      const wrappedLink = asObject(link);
      const category = asObject(wrappedLink.category);
      return {
        title: String(category.title ?? ""),
        slug: { current: String(category.slug ?? "") },
      };
    }),
  };
}

export function mapLegacyOrder(item: unknown) {
  const source = asObject(item);
  const items = Array.isArray(source.items) ? source.items : [];

  return {
    _id: source.id,
    orderNumber: source.orderNumber,
    customerName: source.customerName,
    email: source.customerEmail,
    totalPrice: Number(source.totalAmount ?? 0),
    amountDiscount: Number(source.discountAmount ?? 0),
    currency: source.currency,
    status: String(source.status || "").toLowerCase(),
    orderDate: source.orderedAt,
    invoice:
      source.invoiceId || source.invoiceNumber || source.invoiceUrl
        ? {
            id: source.invoiceId,
            number: source.invoiceNumber,
            hosted_invoice_url: source.invoiceUrl,
          }
        : null,
    products: items.map((row) => {
      const wrappedRow = asObject(row);
      return {
        quantity: wrappedRow.quantity,
        product: mapLegacyProduct(wrappedRow.product),
      };
    }),
  };
}

export function mapLegacyAddress(item: unknown) {
  const source = asObject(item);
  return {
    _id: source.id,
    name: source.name,
    email: source.email,
    address: source.line1,
    city: source.city,
    state: source.state,
    zip: source.zip,
    default: source.isDefault,
  };
}

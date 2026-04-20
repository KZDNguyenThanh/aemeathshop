import { Product } from "@/sanity.types";
import { StarIcon } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/server";
import { submitProductReviewAction } from "@/app/(client)/product/[slug]/actions";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import ReviewRatingInput from "./ReviewRatingInput";
import ReviewsListSection from "./ReviewsListSection";

type ReviewItem = {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
  userName: string;
};

type ProductWithReviewMeta = Product & {
  reviewAverage?: number;
  reviewCount?: number;
  reviews?: Array<
    | ReviewItem
    | {
        id?: string;
        rating?: number;
        comment?: string;
        createdAt?: string | Date;
        userName?: string;
        user?: { fullName?: string | null; email?: string | null };
      }
  >;
};

function StarRow({ value, size = 14 }: { value: number; size?: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(value)));

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, index) => (
        <StarIcon
          key={index}
          size={size}
          className={index < filled ? "text-yellow-400" : "text-gray-300"}
          fill={index < filled ? "#facc15" : "#d1d5db"}
        />
      ))}
    </div>
  );
}

const ProductReviews = async ({
  product,
  slug,
}: {
  product: ProductWithReviewMeta;
  slug: string;
}) => {
  const user = await getCurrentUser();
  const reviewCount = Number(product?.reviewCount ?? 0);
  const reviewAverage = Number(product?.reviewAverage ?? 0);
  const rawReviews = Array.isArray(product?.reviews) ? product.reviews : [];

  const reviews: ReviewItem[] = rawReviews
    .map((item) => {
      const mapped = item as {
        id?: string;
        rating?: number;
        comment?: string;
        createdAt?: string | Date;
        userName?: string;
        user?: { fullName?: string | null; email?: string | null };
      };

      return {
        id: String(mapped.id ?? ""),
        rating: Number(mapped.rating ?? 0),
        comment: String(mapped.comment ?? ""),
        createdAt: mapped.createdAt
          ? new Date(mapped.createdAt).toISOString()
          : new Date(0).toISOString(),
        userName: String(
          mapped.userName ??
            mapped.user?.fullName ??
            mapped.user?.email ??
            "Anonymous",
        ),
      };
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

  return (
    <section className="mt-6 border rounded-md border-darkBlue/15 p-4 space-y-4">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">Customer Reviews</h3>
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <StarRow value={reviewAverage} />
          <span>{reviewAverage.toFixed(1)} / 5</span>
          <span>({reviewCount} reviews)</span>
        </div>
      </div>

      <form action={submitProductReviewAction} className="space-y-3">
        <input type="hidden" name="slug" value={slug} />

        <div className="text-sm text-gray-700">
          {user
            ? `Reviewing as ${user.fullName || user.email}`
            : "Submitting a review will require login."}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-800">Rating</label>
          <ReviewRatingInput defaultValue={5} />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="comment"
            className="text-sm font-medium text-gray-800"
          >
            Comment
          </label>
          <Textarea
            id="comment"
            name="comment"
            required
            minLength={3}
            placeholder="Share your experience with this product"
          />
        </div>

        <Button type="submit">Submit Review</Button>
      </form>

      <div className="border-t border-darkBlue/10 pt-4">
        <ReviewsListSection reviews={reviews} />
      </div>
    </section>
  );
};

export default ProductReviews;

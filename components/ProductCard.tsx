import { Product } from "@/sanity.types";
import { urlFor } from "@/lib/data/image";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import PriceView from "./PriceView";
import Title from "./Title";
import ProductSideMenu from "./ProductSideMenu";
import AddToCartButton from "./AddToCartButton";

const ProductCard = ({ product }: { product: Product }) => {
  const productStatus = (product?.status || "").toLowerCase();
  const reviewAverage = Number(
    (product as Product & { reviewAverage?: number }).reviewAverage ?? 0,
  );
  const reviewCount = Number(
    (product as Product & { reviewCount?: number }).reviewCount ?? 0,
  );
  const filledStars = Math.max(0, Math.min(5, Math.round(reviewAverage)));

  const statusStyles: Record<string, { label: string; className: string }> = {
    sale: {
      label: "SALE",
      className: "bg-rose-600 text-white border-rose-300/60",
    },
    hot: {
      label: "HOT",
      className: "bg-orange-500 text-white border-orange-200/60",
    },
    new: {
      label: "NEW ARRIVAL",
      className: "bg-emerald-600 text-white border-emerald-200/60",
    },
  };

  const statusBadge = statusStyles[productStatus];

  return (
    <div className="text-sm border-[1px] rounded-md border-darkBlue/20 group bg-white">
      <div className="relative group overflow-hidden bg-shop_light_bg">
        {product?.images && (
          <Link href={`/product/${product?.slug?.current}`}>
            <Image
              src={urlFor(product.images[0]).url()}
              alt="productImage"
              width={500}
              height={500}
              priority
              className={`w-full h-64 object-contain overflow-hidden transition-transform bg-shop_light_bg duration-500 
              ${product?.stock !== 0 ? "group-hover:scale-105" : "opacity-50"}`}
            />
          </Link>
        )}
        <ProductSideMenu product={product} />
        {statusBadge ? (
          <span
            className={`absolute top-2 left-2 z-10 rounded-full border px-2.5 py-1 text-[11px] font-extrabold tracking-wide shadow-sm backdrop-blur-sm ${statusBadge.className}`}
          >
            {statusBadge.label}
          </span>
        ) : null}
      </div>
      <div className="p-3 flex flex-col gap-2">
        {product?.categories && (
          <p className="uppercase line-clamp-1 text-xs font-medium text-lightText">
            {product.categories.map((cat) => cat).join(", ")}
          </p>
        )}
        <Title className="text-sm line-clamp-1">{product?.name}</Title>
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={14}
                className={
                  index < filledStars ? "text-yellow-400" : "text-gray-300"
                }
                fill={index < filledStars ? "#facc15" : "#d1d5db"}
              />
            ))}
          </div>
          <p className="text-lightText text-xs tracking-wide">
            {reviewCount === 0
              ? "No Reviews"
              : `${reviewCount} Review${reviewCount === 1 ? "" : "s"}`}
          </p>
        </div>

        {(product?.stock as number) > 0 ? (
          <div className="flex items-center gap-2.5">
            <p className="font-medium">In Stock</p>
            <p className="text-shop_dark_green/80 font-semibold">
              {product?.stock}
            </p>
          </div>
        ) : (
          <p className="font-medium text-red-600">unavailable</p>
        )}

        <PriceView
          price={product?.price}
          discount={product?.discount}
          className="text-sm"
        />
        <AddToCartButton product={product} className="w-36 rounded-full" />
      </div>
    </div>
  );
};

export default ProductCard;

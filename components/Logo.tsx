import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const Logo = ({
  className,
  spanDesign,
}: {
  className?: string;
  spanDesign?: string;
}) => {
  return (
    <Link href={"/"}>
      <h2
        className={cn(
          "text-2xl text-deep-pink font-black tracking-wider uppercase hover:text-cyan hoverEffect group font-sans ",
          spanDesign,
        )}
      >
        Aemeath's{" "}
        <span
          className={cn(
            "text-cyan group-hover:text-deep-pink hoverEffect",
            spanDesign,
          )}
        >
          Little Coffee Shop
        </span>
      </h2>
    </Link>
  );
};

export default Logo;

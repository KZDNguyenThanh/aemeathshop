import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import React from "react";

const Carticon = () => {
  return (
    <Link href="/cart" className="group relative">
      <ShoppingBag className="w-5 h-5 hover:shadow-shop-light-pink hoverEffect" />
      <span className="absolute -top-1 -right-1 bg-shop-dark-green text-white h-3.5 w-3.5 rounded-full text-xs font-semibold flex items-center justify-center">0
      </span>
    </Link>
  );
};

export default Carticon;

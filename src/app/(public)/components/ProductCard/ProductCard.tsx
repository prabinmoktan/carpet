"use client";
import Image, { StaticImageData } from "next/image";
import React, { useState } from "react";
import { motion } from "framer-motion";
import fallback_image from "../../../../../public/placeholder.png";
import OptimizedImage from "../OptimizedImage/OptimizedImage";
import { Heart, ShoppingBag, Eye } from "lucide-react";

interface ProductCardTypes {
  _id?: string;
  name: string;
  category?: string;
  price: number;
  images?: string | StaticImageData;
  finalPrice: number;
  isNew?: boolean;
  onClick?: React.MouseEventHandler;
}

const ProductCard: React.FC<ProductCardTypes> = ({
  _id,
  name,
  category,
  price,
  images,
  onClick,
  finalPrice,
  isNew = false,
}) => {
  const [isHover, setIsHover] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const imageSrc =
    Array.isArray(images) && images.length > 0
      ? images[0]
      : typeof images === "string"
      ? images
      : fallback_image;

  const formatPrice = (price: number) => `QAR ${price.toLocaleString()}`;

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Quick view functionality can be added here
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    // Add to cart functionality can be added here
  };

  return (
    <article
      className="group relative flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onClick={onClick}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-stone-50">
        <OptimizedImage
          alt={name}
          className={`object-cover duration-700 transition-transform w-full h-full ${
            isHover ? "scale-110" : "scale-100"
          }`}
          publicId={imageSrc as string}
          width={400}
          height={550}
        />

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 left-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
            isWishlisted
              ? "bg-red-500 text-white shadow-lg"
              : "bg-white/90 text-stone-600 hover:bg-white hover:text-red-500 backdrop-blur-sm"
          } opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`}
            fill={isWishlisted ? "currentColor" : "none"}
            strokeWidth={2}
          />
        </button>

        {/* New Badge */}
        {isNew && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 text-xs font-semibold text-white bg-amber-500 rounded-full shadow-lg">
            NEW
          </span>
        )}

        {/* Sale Badge */}
        {finalPrice < price && (
          <span className="absolute bottom-3 left-3 z-10 px-2.5 py-1 text-xs font-semibold text-white bg-emerald-500 rounded-full shadow-lg">
            -{Math.round(((price - finalPrice) / price) * 100)}%
          </span>
        )}

        {/* Quick Actions on Hover */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleQuickView}
            className="w-10 h-10 rounded-full bg-white/90 text-stone-700 hover:bg-white hover:text-amber-600 backdrop-blur-sm shadow-lg flex items-center justify-center transition-all duration-300"
            aria-label="Quick view"
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            onClick={handleAddToCart}
            className="w-10 h-10 rounded-full bg-amber-600 text-white hover:bg-amber-700 shadow-lg flex items-center justify-center transition-all duration-300"
            aria-label="Add to cart"
          >
            <ShoppingBag className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <p className="text-stone-500 text-xs tracking-widest uppercase">{category || "Prayer Mat"}</p>
          <h3 className="font-serif text-lg font-medium text-stone-950 line-clamp-2 group-hover:text-amber-700 transition-colors">
            {name}
          </h3>
        </div>

        <div className="flex items-baseline gap-2 pt-2 border-t border-stone-100">
          <span className="font-semibold text-amber-600 text-lg">{formatPrice(finalPrice)}</span>
          {finalPrice < price && (
            <span className="text-stone-400 line-through text-sm">{formatPrice(price)}</span>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
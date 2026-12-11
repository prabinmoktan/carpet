"use client";
import SizeDetail from "@/app/(public)/components/SizeDetail/SizeDetail";
import Badge from "@/app/(public)/ui/Badge/Badge";
import Button from "@/app/(public)/ui/Button/Button";
import { Check, ShoppingCart, Heart, Share2, Truck, RotateCcw, Shield, Star } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import ImageMagnifier from "@/app/(public)/components/ImageMagnifier/ImageMagnifier";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/app/redux/slice/cart/cart.slice";
import OptimizedImage from "@/app/(public)/components/OptimizedImage/OptimizedImage";
import { selectCart } from "@/app/redux/slice/cart/cart.selector";
import { usePostCartItemsMutation } from "@/app/services/cart.api";
import { selectUser } from "@/app/redux/slice/auth/auth.selector";
import CornerSaleSticker from "@/app/(public)/components/Badge/CornerSaleSticker";
import SaleBadge from "@/app/(public)/components/Badge/SaleBadge";

export interface productTypes {
  quantity: number;
  _id: string;
  title: string;
  category?: string;
  images?: string[];
  description?: string;
  price: number;
  isLatest?: boolean;
  stock?: number;
  onSale?: boolean;
  sale?: {
    startsAt: Date;
    endsAt: Date;
    discountPercent: number;
  };
  finalPrice?: number;
}

export interface Props {
  product: productTypes;
}

const ProductData = ({ product }: Props) => {
  const images = product?.images ?? [];
  const [selectedImage, setSelectedImage] = useState<string | undefined>(images[0]);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const data = useSelector(selectUser);
  const [postToCart] = usePostCartItemsMutation();
  const isUserLogged = !!data;

  const dispatch = useDispatch();
  const cart = useSelector(selectCart);

  const handleAddToCart = async () => {
    if (isUserLogged) {
      await postToCart({ productId: product._id, quantity }).unwrap();
    } else {
      dispatch(addToCart({ ...product, quantity }));
    }
  };

  const cartItem = cart.find((item) => item._id === product._id);
  const cartQuantity = cartItem?.quantity ?? 0;
  const totalStock = product.stock ?? 0;
  const remainingQuantity = totalStock - cartQuantity;

  const isOnSale = product.sale && product.sale.discountPercent > 0;
  const savings = product.price - (product.finalPrice ?? product.price);

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, Math.min(remainingQuantity, prev + delta)));
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <section className="md:px-10 px-4">
      <div className="mt-10 grid grid-cols-1 gap-10 py-10 md:grid-cols-2 md:gap-16">
        {/* Image Gallery Column */}
        <div className="md:sticky md:top-24 md:self-start">
          {/* Main Image with Magnifier */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl bg-stone-50 border border-stone-100">
              <ImageMagnifier
                src={selectedImage ?? "/placeholder.png"}
                className="block inset-0 h-full w-full object-center"
              />
            </div>

            {/* Sale Badge */}
            {product.sale?.startsAt && (
              <CornerSaleSticker discountPercent={product.sale.discountPercent} />
            )}

            {/* Wishlist Button */}
            <button
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                isWishlisted
                  ? "bg-red-500 text-white shadow-lg"
                  : "bg-white/90 text-stone-600 hover:bg-white hover:text-red-500 backdrop-blur-sm"
              }`}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart
                className={`h-5 w-5 ${isWishlisted ? "fill-current" : ""}`}
                fill={isWishlisted ? "currentColor" : "none"}
                strokeWidth={2}
              />
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-white/90 text-stone-600 hover:bg-white hover:text-amber-600 backdrop-blur-sm flex items-center justify-center transition-all duration-300"
              aria-label="Share product"
            >
              <Share2 className="h-5 w-5" strokeWidth={2} />
            </button>
          </div>

          {/* Thumbnail Gallery */}
          {
          images?.length > 1 && (
            <div className="mt-5">
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
                {images.map((item, index) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSelectedImage(item)}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={selectedImage === item}
                    className={`shrink-0 h-20 w-20 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                      (
                        selectedImage === item
                          ? "border-amber-600 shadow-lg shadow-amber-500/20"
                          : "border-transparent opacity-70 hover:opacity-100 hover:border-amber-200"
                      )
                    }`}
                  >
                    <OptimizedImage
                      publicId={item}
                      alt={`${product.title} ${index + 1}`}
                      width={80}
                      height={96}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
          </div>

        {/* Product Info Column */}
        <div className="space-y-6 md:space-y-8">
          {/* Category & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {product?.category && (
                <Badge title={product?.category} variant={"primary"} />
              )}
              {product?.isLatest && (
                <Badge title="New Arrival" variant={"secondary"} />
              )}
            </div>
            <div className="flex items-center gap-2">
              {product?.sale && (
                <SaleBadge discountPercent={product.sale.discountPercent} />
              )}
            </div>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950 leading-tight">
            {product?.title}
          </h1>

          {/* Rating & Reviews */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {
              [1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-5 w-5 fill-amber-400 text-amber-400" fill="currentColor" />
              ))
            }
            </div>
            <span className="text-sm text-stone-500">4.9 (128 reviews)</span>
            <span className="text-sm text-stone-400">|</span>
            <span className="text-sm text-stone-500">SKU: {product._id.slice(-8).toUpperCase()}</span>
          </div>

          {/* Price Section */}
          <div className="flex flex-wrap items-baseline gap-4">
            <div className="flex items-baseline gap-2">
              {isOnSale && (
                <span className="text-2xl text-stone-400 line-through font-light font-serif">
                  QAR {product?.price?.toLocaleString()}
                </span>
              )}
              <span className="text-4xl md:text-5xl font-semibold font-serif text-amber-600">
                QAR {(product?.finalPrice ?? product?.price)?.toLocaleString()}
              </span>
            </div>

            {isOnSale && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
                <span className="text-sm font-semibold text-emerald-700">
                  Save QAR {savings?.toLocaleString()} ({product.sale?.discountPercent}%)
                </span>
              </div>
            )}
          </div>

          {/* Stock Status */}
          {remainingQuantity > 0 ? (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check className="h-5 w-5 text-emerald-600" strokeWidth={3} />
              </div>
              <div>
                <p className="font-semibold text-emerald-800">In Stock</p>
                <p className="text-sm text-emerald-700">
                  {remainingQuantity} {remainingQuantity === 1 ? "item" : "items"} left
                </p>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-red-50 border border-red-100">
              <p className="text-red-600 font-semibold">Currently Unavailable</p>
              <p className="text-sm text-red-600/80 mt-1">This product is currently out of stock</p>
            </div>
          )}

          {/* Trust Signals */}
          <div className="flex flex-wrap gap-4 pt-2 border-t border-stone-100">
            <Link href="/secure-delivery" className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-600 transition-colors">
              <Truck className="h-4 w-4 text-amber-500" />
              <span>Secure delivery</span>
            </Link>
            <Link href="/quality-assurance" className="flex items-center gap-2 text-sm text-stone-600 hover:text-emerald-600 transition-colors">
              <Shield className="h-4 w-4 text-emerald-500" />
              <span>Quality assurance</span>
            </Link>
            <Link href="/returns-exchanges" className="flex items-center gap-2 text-sm text-stone-600 hover:text-blue-600 transition-colors">
              <RotateCcw className="h-4 w-4 text-emerald-500" />
              <span>Returns & exchanges</span>
            </Link>
            <Link href="/secure-delivery" className="flex items-center gap-2 text-sm text-stone-600 hover:text-amber-600 transition-colors">
              <Shield className="h-4 w-4 text-blue-500" />
              <span>Quality assurance</span>
            </Link>
            <Link href="/returns-exchanges" className="flex items-center gap-2 text-sm text-stone-600 hover:text-blue-600 transition-colors">
              <RotateCcw className="h-4 w-4 text-emerald-500" />
              <span>Returns & exchanges</span>
            </Link>
          </div>

          {/* Description */}
          <div className="prose prose-stone max-w-none">
            <p className="font-light text-stone-700 leading-relaxed text-justify">
              {product?.description}
            </p>
          </div>

          {/* Size Selector */}
          <SizeDetail />

          {/* Quantity Selector */}
          <div className="border-t border-stone-100 pt-4">
            <label className="block text-sm font-medium text-stone-700 mb-3">Quantity</label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="p-3 text-stone-500 hover:text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Decrease quantity"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="w-16 text-center text-xl font-semibold text-stone-900">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= remainingQuantity}
                  className="p-3 text-stone-500 hover:text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Increase quantity"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
              <span className="text-sm text-stone-500">
                Max {remainingQuantity} available
              </span>
            </div>
          </div>

          {/* Add to Cart Button */}
          <Button
            title={remainingQuantity <= 0 ? "Out of Stock" : `Add to Cart (${quantity})`}
            variant="primary"
            disabled={remainingQuantity <= 0}
            firstIcon={<ShoppingCart className="h-5 w-5" />}
            className="w-full py-4 rounded-xl text-lg font-semibold"
            onClick={handleAddToCart}
          />

          {/* Secondary Actions */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={handleShare}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-stone-700 font-medium transition-all duration-300"
            >
              <Share2 className="h-5 w-5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductData;
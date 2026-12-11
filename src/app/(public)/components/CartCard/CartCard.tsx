"use client";
import React from "react";
import QuantityButton from "../QuantityButton/QuantityButton";
import OptimizedImage from "../OptimizedImage/OptimizedImage";
import SaleBadge from "../Badge/SaleBadge";
import { SaleSnapshot } from "@/app/types";
import { Trash2 } from "lucide-react";

const formatPrice = (n: number) => `QAR ${n.toLocaleString()}`;

interface CartCardTypes {
  title: string;
  category: string;
  images: string;
  productId: string;
  price: number;
  stock: number;
  quantity: number;
  finalPrice: number;
  sale?: SaleSnapshot;
  onRemove?: (productId: string) => void;
}

const CartCard: React.FC<CartCardTypes> = ({
  productId,
  title,
  images,
  price,
  stock,
  sale,
  quantity,
  category,
  finalPrice,
  onRemove,
}) => {
  const lineTotal = finalPrice * quantity;
  const saving = (price - finalPrice) * quantity;

  const handleRemove = () => {
    onRemove?.(productId);
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-stone-100 bg-white p-4 transition-shadow hover:shadow-md sm:flex-row sm:items-center sm:gap-6">
      {/* Image */}
      <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-50">
        <OptimizedImage
          publicId={images}
          alt={title}
          width={96}
          height={128}
          className="h-full w-full object-cover"
        />
        {sale?.discountPercent && (
          <span className="absolute top-2 left-2 px-2 py-0.5 text-xs font-semibold text-white bg-emerald-500 rounded-full shadow-lg">
            -{sale.discountPercent}%
          </span>
        )}
      </div>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
            {category?.replace("-", " ")}
          </p>
          <h2 className="mt-1 truncate text-lg font-semibold text-stone-950 capitalize">
            {title}
          </h2>
          {sale?.discountPercent ? (
            <div className="mt-2">
              <SaleBadge discountPercent={sale.discountPercent} />
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-2 w-fit">
          <QuantityButton
            stock={stock}
            productId={productId}
            quantity={quantity}
          />
        </div>
      </div>

      {/* Price */}
      <div className="flex items-end justify-between border-t border-stone-100 pt-3 sm:w-44 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <div className="text-left sm:text-right">
          <p className="font-serif text-xl font-bold text-amber-600">
            {formatPrice(lineTotal)}
          </p>
          {quantity > 1 && (
            <p className="text-xs text-stone-500 mt-0.5">
              {formatPrice(finalPrice)} each
            </p>
          )}
        </div>

        {saving > 0 && (
          <div className="text-right text-sm">
            <p className="text-stone-400 line-through">
              {formatPrice(price * quantity)}
            </p>
            <p className="font-medium text-emerald-600">
              Save {formatPrice(saving)}
            </p>
          </div>
        )}

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          className="ml-4 mt-2 sm:ml-0 sm:mt-4 w-8 h-8 rounded-lg bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-stone-400 hover:text-red-500 transition-colors"
          aria-label="Remove item"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default CartCard;
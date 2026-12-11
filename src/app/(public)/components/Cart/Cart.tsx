"use client";
import { ShoppingBag, X } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import OptimizedImage from "../OptimizedImage/OptimizedImage";
import {
  selectCart,
  selectTotalQuantity,
} from "@/app/redux/slice/cart/cart.selector";
import useServerCart from "../../(pages)/cartpage/hooks/useServerCart";
import { normalizeServerCart } from "../../lib/normalizeServerCart";
import Button from "../../ui/Button/Button";

const formatPrice = (n: number) => `QAR ${n.toLocaleString()}`;

const Cart = () => {
  const route = useRouter();

  const [mounted, setMounted] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const totalQuantity = useSelector(selectTotalQuantity);
  const guestCart = useSelector(selectCart);

  const { items } = useServerCart();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const userCart = normalizeServerCart(items);

  const mergeCart = useMemo(() => {
    const map = new Map();

    // add user cart
    userCart?.forEach((item) => {
      map.set(item._id, { ...item });
    });
    // merge guest cart from redux
    guestCart?.forEach((item) => {
      if (map.has(item._id)) {
        const existing = map.get(item._id);
        existing.quantity += item.quantity;
      } else {
        map.set(item._id, { ...item });
      }
    });
    return Array.from(map.values());
  }, [userCart, guestCart]);

  const totalCartQuantity = mergeCart?.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  const subtotal = mergeCart?.reduce(
    (acc, item) => acc + item.finalPrice * item.quantity,
    0
  ) || 0;

  if (!mounted) {
    return (
      <div className="relative inline-block">
        <div className="relative flex flex-col justify-center cursor-pointer">
          <ShoppingBag size="1.2rem" />
        </div>
      </div>
    );
  }

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowCart(false);
  };

  const handleViewCart = () => {
    route.push("/cartpage");
    setShowCart(false);
  };

  const handleCheckout = () => {
    route.push("/checkout");
    setShowCart(false);
  };

  return (
    <>
      <div className="relative inline-block">
        <div
          className="relative flex flex-col justify-center w-full"
          onClick={() => setShowCart(!showCart)}
        >
          {totalCartQuantity > 0 && (
            <span className="text-xs bg-amber-500 rounded-full text-white absolute -top-2 px-1.5 -right-2 animate-pop-in">
              {totalCartQuantity}
            </span>
          )}
          <ShoppingBag size="1.2rem" className="cursor-pointer text-stone-700 hover:text-amber-600 transition-colors" />
        </div>

        {showCart && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-40"
              onClick={handleClose}
              aria-hidden="true"
            />

            {/* Cart Dropdown */}
            <div className="absolute z-50 md:w-80 max-w-[calc(100vw-2rem)]  -right-7 mt-2 bg-white rounded-2xl border border-stone-100 shadow-2xl overflow-hidden animate-slide-down">

              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-stone-100">
                <h2 className="font-serif text-lg font-medium text-stone-900">
                  Shopping Bag
                </h2>
                <span className="text-sm text-stone-500">
                  {totalCartQuantity} item{totalCartQuantity !== 1 ? "s" : ""}
                </span>
                <button
                  onClick={handleClose}
                  className="w-8 h-8 rounded-lg bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-stone-400 hover:text-stone-600 transition-colors"
                  aria-label="Close cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items */}
              <div className="max-h-96 overflow-y-auto p-2 space-y-2">
                {mergeCart.length === 0 ? (
                  <div className="py-12 text-center">
                    <ShoppingBag className="mx-auto h-12 w-12 text-stone-300" />
                    <p className="mt-3 text-stone-500">Your bag is empty</p>
                    <p className="text-xs text-stone-400 mt-1">Add something beautiful to your cart</p>
                  </div>
                ) : (
                  mergeCart.map((item) => (
                    <div key={item._id} className="group relative flex gap-3 p-3 rounded-xl bg-white border border-stone-100 hover:shadow-md hover:border-amber-200 transition-all duration-300">
                      {/* Image */}
                      <div className="relative w-16 h-20 shrink-0 overflow-hidden rounded-lg bg-stone-50">
                        <OptimizedImage
                          publicId={item.images?.[0]}
                          alt={item.title}
                          width={64}
                          height={80}
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                            {item.category?.replace("-", " ") || "Prayer Mat"}
                          </p>
                          <h3 className="mt-0.5 truncate font-medium text-stone-900 text-sm">
                            {item.title}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-stone-500 bg-stone-50 px-2 py-0.5 rounded">
                            Qty: {item.quantity}
                          </span>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="flex flex-col items-end gap-1 sm:w-28">
                        <span className="font-semibold text-stone-900 text-sm">
                          {formatPrice(item.finalPrice * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-xs text-stone-500">
                            {formatPrice(item.finalPrice)} each
                          </span>
                        )}
                        {(item.price - item.finalPrice) * item.quantity > 0 && (
                          <span className="text-xs text-emerald-600 font-medium">
                            Save {formatPrice((item.price - item.finalPrice) * item.quantity)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              {mergeCart.length > 0 && (
                <div className="border-t border-stone-100 p-4 space-y-3">
                  {/* Subtotal */}
                  <div className="flex justify-between text-sm">
                    <span className="text-stone-600">Subtotal</span>
                    <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
                  </div>

                  {/* Shipping */}
                  <div className="flex justify-between text-sm text-emerald-600">
                    <span>Shipping</span>
                    <span className="font-medium">Free</span>
                  </div>

                  {/* Total */}
                  <div className="flex justify-between font-semibold text-lg text-stone-950 border-t border-stone-100 pt-3">
                    <span>Total</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 pt-2">
                    <Button
                      title={`View Bag (${totalCartQuantity})`}
                      variant="default"
                      className="w-full justify-center"
                      onClick={handleViewCart}
                    />
                    <Button
                      title="Checkout"
                      variant="primary"
                      className="w-full justify-center"
                      onClick={handleCheckout}
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Cart;
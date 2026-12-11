"use client";
import React from "react";
import Button from "../../ui/Button/Button";
import CartSkeleton from "./_components/cartSkeleton";

import CartItems from "./_components/CartItems/CartItems";
import useGuestCart from "./hooks/useGuestCart";
import useServerCart from "./hooks/useServerCart";

import OrderSummary from "./_components/OrderSummary";

const Page = () => {
  const { cart } = useGuestCart();

  const { items, isLoading, clearCartItems } = useServerCart();

  console.log("items=>", items);

  // useCartSync();

  const hasItems = cart?.length > 0 || items.length > 0;

  if (!cart || isLoading) return <CartSkeleton />;

  return (
    <section className="bg-white pt-8 antialiased dark:bg-gray-900 md:pt-16">
      <div className="mx-auto max-w-7xl px-4 2xl:px-0">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">
          Shopping Cart
        </h2>

        <div className="mt-3 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
          <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
            <div className="space-y-6">
              <CartItems />
              {!hasItems && <h1>No cart items. Continue Shopping</h1>}
              {hasItems && (
                <Button
                  title={"Clear Cart"}
                  variant={"destruction"}
                  onClick={clearCartItems}
                />
              )}
            </div>
            {hasItems && (
              <div className="hidden xl:mt-8 xl:block">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  People also bought
                </h3>
                <div className="mt-6 grid grid-cols-3 gap-4 sm:mt-8">
                  {/* product card */}
                </div>
              </div>
            )}
          </div>

          {hasItems && <OrderSummary />}
        </div>
      </div>
    </section>
  );
};

export default Page;

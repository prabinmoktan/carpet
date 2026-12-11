"use client";
import React from "react";
import useServerCart from "../../cartpage/hooks/useServerCart";
import Image from "next/image";
import { Lock } from "lucide-react";
import OptimizedImage from "@/app/(public)/components/OptimizedImage/OptimizedImage";

const OrderSummaryCard = () => {
  const { items, cartSummary, isLoading } = useServerCart();

  const formatPrice = (price: number) => `QAR ${price.toLocaleString()}`;

  const subtotal = cartSummary.totalAmount || 0;
  const discount = cartSummary.totalSaving || 0;
  const shipping = 0; // Free shipping
  const tax = 0;
  const total = subtotal + shipping + tax - discount;

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden animate-pulse">
        <div className="p-6 border-b border-stone-100">
          <div className="h-6 bg-stone-200 rounded w-1/3" />
        </div>
        <div className="p-6 space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-16 h-20 bg-stone-200 rounded-lg" />
              <div className="flex-1 space-y-3">
                <div className="h-4 bg-stone-200 rounded w-3/4" />
                <div className="h-3 bg-stone-200 rounded w-1/2" />
                <div className="h-4 bg-stone-200 rounded w-1/4" />
              </div>
            </div>
          ))}
          <div className="space-y-3 border-t border-stone-100 pt-4">
            <div className="h-6 bg-stone-200 rounded w-1/4" />
            <div className="h-6 bg-stone-200 rounded w-1/4" />
            <div className="h-6 bg-stone-200 rounded w-1/4" />
            <div className="h-8 bg-stone-200 rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-stone-100">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-medium text-stone-900">Order Summary</h2>
          <span className="text-sm text-stone-500">{items.length} item{items.length !== 1 ? "s" : ""}</span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        {/* Cart Items Preview */}
        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-3">
              <div className="relative w-12 h-16 shrink-0 rounded-lg overflow-hidden bg-stone-50">
                <OptimizedImage 
                  publicId={item.imageSnapshot} 
                  alt={item.titleSnapshot} 
                
                  className="object-cover"
                  width={50}
                  height={60}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-stone-900 truncate text-sm">{item.titleSnapshot}</p>
                <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
                <p className="text-sm font-semibold text-amber-700">{formatPrice(item.finalPriceSnapshot)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-stone-100 pt-4 space-y-3">
          <div className="flex justify-between text-sm text-stone-600">
            <span>Subtotal</span>
            <span className="font-medium text-stone-900">{formatPrice(subtotal)}</span>
          </div>
          
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-stone-600">Discount</span>
              <span className="font-medium text-emerald-600">−{formatPrice(discount)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-sm text-stone-600">
            <span>Shipping</span>
            <span className="font-medium text-emerald-600">Free</span>
          </div>
          
          <div className="flex justify-between text-sm text-stone-600 border-t border-stone-100 pt-3">
            <span>Estimated Tax</span>
            <span className="font-medium text-stone-900">QAR 0.00</span>
          </div>
          
          <div className="flex justify-between font-semibold text-lg text-stone-950 border-t border-stone-100 pt-3">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Secure payment notice */}
      <div className="mx-6 mb-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <Lock className="h-5 w-5 text-amber-700" />
          </div>
          <div>
            <h4 className="font-semibold text-stone-900 text-sm">Secure Payment</h4>
            <p className="text-stone-500 text-xs mt-1">
              Your payment information is encrypted and processed securely. We don&apos;t store your card details.
            </p>
          </div>
        </div>
      </div>

      {/* Support info */}
      <div className="mx-6 mb-6 p-4 bg-stone-50 rounded-xl border border-stone-100">
        <div className="flex items-center gap-3 text-sm text-stone-600">
          <svg className="h-5 w-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span>Need help? <a href="/contact" className="text-amber-600 hover:underline font-medium">Contact support</a></span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryCard;
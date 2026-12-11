"use client";
import React from "react";
import useServerCart from "../../cartpage/hooks/useServerCart";
import OptimizedImage from "@/app/(public)/components/OptimizedImage/OptimizedImage";
import { Trash2, Minus, Plus } from "lucide-react";
import { useDeleteCartItemMutation, useUpdateCartMutation } from "@/app/services/cart.api";
import { toast } from "sonner";

const CheckoutCart = () => {
  const { items, cartSummary, isLoading, isServercart } = useServerCart();
  const [deleteItem] = useDeleteCartItemMutation();
  const [updateItem] = useUpdateCartMutation();

  const handleDelete = async (id: string) => {
    try {
      if (isServercart) {
        await deleteItem(id).unwrap();
      }
      toast.success("Item removed");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const handleQuantityChange = async (id: string, action: "increment" | "decrement") => {
    try {
      if (isServercart) {
        await updateItem({ id, action }).unwrap();
      }
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const formatPrice = (price: number) => `QAR ${price.toLocaleString()}`;

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex gap-4 animate-pulse">
            <div className="w-16 h-20 bg-stone-200 rounded-lg" />
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-stone-200 rounded w-3/4" />
              <div className="h-3 bg-stone-200 rounded w-1/2" />
              <div className="h-4 bg-stone-200 rounded w-1/4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <p className="mt-4 text-stone-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Cart Items */}
      <div className="space-y-4 border-t border-stone-100 pt-4">
        {items.map((item) => (
          <div key={item.productId} className="flex gap-4 p-4 bg-white rounded-xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="relative w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-stone-50">
              <OptimizedImage 
                publicId={item.imageSnapshot} 
                alt={item.titleSnapshot} 
                width={70} 
                height={100} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <p className="font-medium text-stone-900 truncate">{item.titleSnapshot}</p>
                <p className="text-xs text-stone-500 mt-0.5">Prayer Mat</p>
                <p className="text-sm font-semibold text-amber-700 mt-1">{formatPrice(item.finalPriceSnapshot)}</p>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2 bg-stone-50 rounded-lg px-3 py-1.5">
                  <button
                    onClick={() => handleQuantityChange(item.productId, "decrement")}
                    className="w-6 h-6 flex items-center justify-center text-stone-500 hover:text-stone-700 hover:bg-stone-100 rounded transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-medium text-stone-900 w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(item.productId, "increment")}
                    className="w-6 h-6 flex items-center justify-center text-stone-500 hover:text-stone-700 hover:bg-stone-100 rounded transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                
                <button
                  onClick={() => handleDelete(item.productId)}
                  className="text-stone-400 hover:text-red-500 transition-colors p-1"
                  aria-label="Remove item"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-semibold text-stone-900">{formatPrice(item.finalPriceSnapshot * item.quantity)}</p>
              <p className="text-xs text-stone-500">Qty: {item.quantity}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="border-t border-stone-100 pt-4 space-y-3">
        <div className="flex justify-between text-sm text-stone-600">
          <span>Subtotal</span>
          <span className="font-medium text-stone-900">{formatPrice(cartSummary.totalAmount)}</span>
        </div>
        
        {cartSummary.totalSaving > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-stone-600">Discount</span>
            <span className="font-medium text-emerald-600">−{formatPrice(cartSummary.totalSaving)}</span>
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
          <span>{formatPrice(cartSummary.totalAmount)}</span>
        </div>
      </div>
    </div>
  );
};

export default CheckoutCart;
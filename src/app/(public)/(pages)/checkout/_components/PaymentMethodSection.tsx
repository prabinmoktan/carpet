"use client";

import React, { useState } from "react";
import { CreditCard, Truck, CheckCircle, Lock } from "lucide-react";

const METHODS = [
  { 
    id: "stripe", 
    label: "Pay with Card (Stripe)", 
    description: "Secure checkout with credit/debit card via Stripe",
    icon: CreditCard,
    badge: "Recommended"
  },
  { 
    id: "cash_on_delivery", 
    label: "Cash on Delivery", 
    description: "Pay with cash when your order arrives",
    icon: Truck,
    badge: "Popular"
  },
];

interface PaymentMethodSectionProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  watch: (name: string) => any;
}

export default function PaymentMethodSection({ watch }: PaymentMethodSectionProps) {
  const [method, setMethod] = useState("stripe");

  // Watch for method changes
  const selectedMethod = watch("payment.method") || method;

  const handleMethodChange = (newMethod: string) => {
    setMethod(newMethod);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-stone-900">Payment Method</h2>
        <p className="text-sm text-stone-500 mt-1">Choose how you&apos;d like to pay</p>
      </div>

      <div className="space-y-3" role="radiogroup" aria-label="Payment method">
        {METHODS.map((m) => {
          const active = selectedMethod === m.id;
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              onClick={() => handleMethodChange(m.id)}
              role="radio"
              aria-checked={active}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleMethodChange(m.id)}
              className={`relative border rounded-xl p-4 cursor-pointer transition-all ${
                active
                  ? "border-amber-500 bg-amber-50 shadow-sm ring-1 ring-amber-500/20"
                  : "border-stone-200 hover:border-amber-300 hover:bg-stone-50"
              }`}
            >
              {/* Radio indicator */}
              <div className="absolute inset-0 border-2 border-transparent rounded-xl" aria-hidden="true" />
              
              <div className="flex items-start gap-4 relative z-10">
                {/* Radio button */}
                <div
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    active ? "border-amber-600 bg-amber-600" : "border-stone-300 bg-white"
                  }`}
                >
                  {active && <CheckCircle className="h-3 w-3 text-white" />}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${active ? "text-amber-600" : "text-stone-400"}`} />
                    <span className="font-medium text-stone-900">{m.label}</span>
                    {m.badge && (
                      <span className="px-2 py-0.5 text-xs font-medium bg-amber-100 text-amber-700 rounded-full">
                        {m.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-stone-500">{m.description}</p>
                </div>

                {/* Security badges for Stripe */}
                {active && m.id === "stripe" && (
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Secured by Stripe</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Stripe info */}
      {selectedMethod === "stripe" && (
        <div className="rounded-lg bg-blue-50 border border-blue-200 p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-blue-800">
              <p className="font-medium">Secure Checkout</p>
              <p className="mt-1">You&apos;ll be redirected to Stripe&apos;s secure checkout page to enter your card details. We never see your full card number.</p>
            </div>
          </div>
        </div>
      )}

      {/* COD info */}
      {selectedMethod === "cash_on_delivery" && (
        <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <svg className="h-5 w-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-sm text-emerald-800">
              <p className="font-medium">Pay on Delivery</p>
              <p className="mt-1">Pay with cash when your order is delivered. Please have the exact amount ready. Additional COD charges may apply.</p>
            </div>
          </div>
        </div>
      )}

      {/* Hidden field for form submission */}
      <input type="hidden" name="payment.method" value={selectedMethod} />
    </div>
  );
}
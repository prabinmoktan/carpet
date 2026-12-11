"use client";

import React, { useState, useEffect } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { CreditCard, Truck, CheckCircle, Lock, Loader2, Radio } from "lucide-react";
import Button from "@/app/(public)/ui/Button/Button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCreateOrderMutation as useCreateOrder } from "@/app/services/checkout.api";
import { useGetCartQuery } from "@/app/services/cart.api";

const PAYMENT_METHODS = [
  {
    id: "stripe",
    name: "Credit / Debit Card",
    description: "Pay securely with Visa, Mastercard, Amex via Stripe",
    icon: CreditCard,
    badge: "Recommended",
    badgeColor: "bg-amber-100 text-amber-700",
    features: ["Instant confirmation", "Secure 3D Secure", "No extra fees"],
  },
  {
    id: "cash_on_delivery",
    name: "Cash on Delivery",
    description: "Pay with cash when your order arrives at your door",
    icon: Truck,
    badge: "Available",
    badgeColor: "bg-emerald-100 text-emerald-700",
    features: ["Pay on delivery", "No card needed", "Small handling fee may apply"],
  },
];

export default function PaymentSection() {
  const router = useRouter();
  const { watch, setValue } = useFormContext();
  const { data: cartData } = useGetCartQuery();
  const [createOrder, { isLoading: isCreatingOrder }] = useCreateOrder();
  const [selectedMethod, setSelectedMethod] = useState("stripe");
  const [isProcessing, setIsProcessing] = useState(false);
  const [expandedMethod, setExpandedMethod] = useState<string | null>(null);

  // Sync with form
  const formMethod = watch("payment.method");
  useEffect(() => {
    if (formMethod) setSelectedMethod(formMethod);
  }, [formMethod]);

  const handleMethodChange = (methodId: string) => {
    setSelectedMethod(methodId);
    setValue("payment.method", methodId, { shouldValidate: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const cartItems = cartData?.cart?.items || [];
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // Validate required fields based on payment method
    if (selectedMethod === "stripe") {
      // Stripe will handle card validation on their side
    }

    setIsProcessing(true);
    try {
      const orderData = {
        items: cartItems.map((item: { productId: string; quantity: number }) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        shippingAddress: watch("shipping"),
        payment: {
          method: selectedMethod,
          transactionId: undefined, // Will be filled by Stripe webhook
        },
      };

      const result = await createOrder(orderData).unwrap();
      
      if (result.success && result.order) {
        if (selectedMethod === "stripe") {
          // Redirect to Stripe checkout
          router.push(`/payment/stripe?orderId=${result.order._id}`);
        } else {
          // COD - order created successfully
          toast.success("Order placed successfully! We&apos;ll contact you to confirm delivery.");
          router.push(`/order/success/${result.order._id}`);
        }
      } else {
        toast.error(result.message || "Failed to create order");
      }
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to place order");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="font-serif text-xl font-medium text-stone-900">Payment Method</h2>
          <p className="text-stone-500 text-sm mt-1">Choose how you&apos;d like to pay</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-stone-400">
          <Lock className="h-4 w-4" />
          <span>Secure & Encrypted</span>
        </div>
      </div>

      {/* Payment Method Cards */}
      <div className="space-y-3" role="radiogroup" aria-label="Payment method">
        {PAYMENT_METHODS.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            isSelected={selectedMethod === method.id}
            onSelect={() => handleMethodChange(method.id)}
            onToggleExpand={() => setExpandedMethod(expandedMethod === method.id ? null : method.id)}
            isExpanded={expandedMethod === method.id}
          />
        ))}
      </div>

      {/* Stripe Info Panel */}
      {selectedMethod === "stripe" && (
        <div className="rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Lock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900">Secure Stripe Checkout</h4>
              <p className="text-blue-700 text-sm mt-1">
                You&apos;ll be redirected to Stripe&apos;s secure payment page to complete your purchase. 
                We never see or store your full card details. Your payment is protected by 
                Stripe&apos;s advanced fraud detection and 3D Secure authentication.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-white/50 rounded-full text-blue-700 border border-blue-200">PCI DSS Compliant</span>
                <span className="px-2 py-1 text-xs bg-white/50 rounded-full text-blue-700 border border-blue-200">3D Secure</span>
                <span className="px-2 py-1 text-xs bg-white/50 rounded-full text-blue-700 border border-blue-200">Encrypted</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* COD Info Panel */}
      {selectedMethod === "cash_on_delivery" && (
        <div className="rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 p-5 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Truck className="h-6 w-6 text-emerald-600" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-emerald-900">Cash on Delivery</h4>
              <p className="text-emerald-700 text-sm mt-1">
                Pay with cash when your order is delivered. Our delivery partner will collect 
                payment at your doorstep. Please have the exact amount ready. A small 
                handling fee of QAR 15 may apply.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-white/50 rounded-full text-emerald-700 border border-emerald-200">Pay at Door</span>
                <span className="px-2 py-1 text-xs bg-white/50 rounded-full text-emerald-700 border border-emerald-200">No Card Needed</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Submit */}
      <div className="pt-4 border-t border-stone-100 space-y-4">
        <TermsCheckbox />
        
        <Button
          title={
            isProcessing || isCreatingOrder 
              ? "Processing your order..." 
              : selectedMethod === "stripe" 
                ? "Pay Securely with Stripe" 
                : "Place Order - Pay on Delivery"
          }
          type="submit"
          variant="primary"
          isLoading={isProcessing || isCreatingOrder}
          firstIcon={(isProcessing || isCreatingOrder) && <Loader2 className="h-5 w-5 animate-spin" />}
          className="w-full rounded-xl py-4 text-base font-semibold tracking-wide transition-all hover:shadow-lg hover:shadow-amber-500/25"
          disabled={isProcessing || isCreatingOrder}
        />
      </div>
    </form>
  );
}

function PaymentMethodCard({ 
  method, 
  isSelected, 
  onSelect, 
  onToggleExpand, 
  isExpanded 
}: { 
  method: typeof PAYMENT_METHODS[0];
  isSelected: boolean;
  onSelect: () => void;
  onToggleExpand: () => void;
  isExpanded: boolean;
}) {
  return (
    <div 
      onClick={onSelect}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onSelect()}
      className={`relative group cursor-pointer transition-all duration-300 ${
        isSelected
          ? "border-amber-500 bg-amber-50 shadow-lg shadow-amber-500/10 ring-2 ring-amber-500/20"
          : "border-stone-200 hover:border-amber-300 hover:bg-stone-50 hover:shadow-md"
      } rounded-2xl overflow-hidden`}
    >
      {/* Selection indicator */}
      <div className="absolute inset-0 border-2 border-transparent rounded-2xl" aria-hidden="true" />
      
      <div className="relative p-5 md:p-6">
        <div className="flex items-start gap-4">
          {/* Radio button */}
          <div
            className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              isSelected ? "border-amber-600 bg-amber-600" : "border-stone-300 bg-white"
            }`}
          >
            {isSelected && <CheckCircle className="h-3.5 w-3.5 text-white" />}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isSelected ? "bg-amber-100" : "bg-stone-100"}`}>
                <method.icon className={`h-6 w-6 ${isSelected ? "text-amber-600" : "text-stone-500"}`} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-stone-900 text-lg">{method.name}</h3>
                  <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${method.badgeColor}`}>
                    {method.badge}
                  </span>
                </div>
                <p className="text-stone-500 text-sm mt-1">{method.description}</p>
              </div>
            </div>

            {/* Expand/Collapse indicator */}
            <button
              onClick={(e) => { e.stopPropagation(); onToggleExpand(); }}
              className="flex-shrink-0 p-1 text-stone-400 hover:text-amber-600 transition-colors"
              aria-label={isExpanded ? "Collapse" : "Expand"}
            >
              <Radio className={`h-5 w-5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Selection ring animation */}
          {isSelected && (
            <div className="absolute inset-0 border-2 border-amber-500/50 rounded-2xl animate-pulse" aria-hidden="true" />
          )}
        </div>

        {/* Expandable features */}
        <div className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="px-5 pb-5 border-t border-stone-100 pt-4">
            <div className="flex flex-wrap gap-2">
              {method.features.map((feature, i) => (
                <span key={i} className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-stone-50 border border-stone-100 rounded-full text-stone-600">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TermsCheckbox() {
  const { control } = useFormContext();

  return (
    <Controller
      name="order.agreeToTerms"
      control={control}
      rules={{ required: "You must agree to the terms and conditions" }}
      render={({ field }) => (
        <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-stone-50 border border-stone-100 hover:bg-stone-100 transition-colors">
          <input
            type="checkbox"
            checked={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            className="mt-1 w-5 h-5 rounded border-stone-300 text-amber-600 focus:ring-amber-500 accent-amber-600"
          />
          <div className="text-sm text-stone-700 leading-relaxed">
            I agree to the <a href="/terms" className="text-amber-600 hover:underline font-medium">Terms & Conditions</a> and 
            <a href="/privacy" className="text-amber-600 hover:underline font-medium">Privacy Policy</a>. 
            I understand that my order will be processed according to these terms.
          </div>
        </label>
      )}
    />
  );
}

// Import at top is already done
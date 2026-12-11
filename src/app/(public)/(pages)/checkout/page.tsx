import React from "react";
import { requireUser } from "@/app/admin/lib/requireUser";
import CheckoutAuthgate from "./_components/CheckoutAuthgate";
import CheckoutFormWrapper from "./_components/CheckoutFormWrapper";
import OrderSummaryCard from "./_components/OrderSummaryCard";
import { Truck, Shield, Lock, BadgeCheck, Check, PackageCheck, BadgeCheck as BadgeCheckIcon, ShieldCheck } from "lucide-react";

// Server Component — requireUser() reads cookies/headers server-side.
// Don't add "use client" here: async components aren't supported on the client,
// CheckoutForm / PaymentMethodSection / CheckoutCart / Button can each be
// client components internally if they need interactivity.
const CheckoutPage = async () => {
  const user = await requireUser();

  if (!user) return <CheckoutAuthgate />;

  return (
    <section className="min-h-screen bg-stone-50 pt-8 md:pt-16">
      <div className="mx-auto grid max-w-7xl gap-8 lg:gap-12 px-4 md:px-6 lg:px-8">
        {/* Progress Indicator */}
        <div className="hidden lg:block">
          <div className="flex items-center justify-center gap-4 mb-8">
            <ProgressStep number={1} label="Information" active />
            <ProgressLine />
            <ProgressStep number={2} label="Shipping" active />
            <ProgressLine />
            <ProgressStep number={3} label="Payment" active />
            <ProgressLine />
            <ProgressStep number={4} label="Review" active={false} />
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 lg:gap-12 px-4 md:grid-cols-12 lg:grid-cols-12">
          {/* LEFT SIDE — FORM (8 cols) */}
          <div className="space-y-8 lg:col-span-8">
            {/* Header */}
            <div className="lg:hidden">
              <MobileProgress steps={["Information", "Shipping", "Payment", "Review"]} current={3} />
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-stone-950">
                Checkout
              </h1>
              <p className="text-stone-500 text-base md:text-lg">
                Enter your details below to complete your purchase.
              </p>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 md:gap-6">
              <TrustBadge icon={<Lock className="h-5 w-5" />} label="Secure Checkout" description="SSL encrypted payment" />
              <TrustBadge icon={<ShieldCheck className="h-5 w-5" />} label="Quality Assurance" description="Damaged or incorrect items replaced" />
              <TrustBadge icon={<PackageCheck className="h-5 w-5" />} label="Secure Delivery" description="Carefully packaged & delivered" />
              <TrustBadge icon={<BadgeCheckIcon className="h-5 w-5" />} label="Returns & Exchanges" description="See eligibility & conditions" />
              <TrustBadge icon={<Truck className="h-5 w-5" />} label="Free Shipping" description="On orders over QAR 500" />
            </div>

            {/* Contact, Shipping & Payment Form */}
            <CheckoutFormWrapper />
          </div>

          {/* RIGHT SIDE — ORDER SUMMARY (4 cols) */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 h-fit">
              <OrderSummaryCard />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

// Progress Step Component
function ProgressStep({ number, label, active }: { number: number; label: string; active: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
        active 
          ? "bg-amber-600 text-white shadow-lg shadow-amber-600/30" 
          : "bg-stone-100 text-stone-400"
      }`}>
        {active ? <Check className="h-5 w-5" /> : number}
      </div>
      <span className={`text-xs font-medium ${active ? "text-amber-700" : "text-stone-400"}`}>{label}</span>
    </div>
  );
}

function ProgressLine() {
  return <div className="w-16 h-0.5 bg-stone-100" />;
}

function MobileProgress({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="mb-6 flex items-center justify-between">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div className={`flex items-center gap-1 ${i < steps.length - 1 ? "flex-1" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
              i < current ? "bg-amber-600 text-white" : "bg-stone-100 text-stone-400"
            }`}>
              {i + 1}
            </div>
            {i < steps.length - 1 && <div className="h-0.5 bg-stone-100 flex-1" />}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function TrustBadge({ icon, label, description }: { icon: React.ReactNode; label: string; description: string }) {
  return (
    <div className="flex items-center gap-3 p-3 md:p-4 bg-white rounded-xl border border-stone-100 shadow-sm min-w-[180px]">
      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-stone-50 flex items-center justify-center text-stone-600">
        {icon}
      </div>
      <div>
        <p className="font-semibold text-stone-900 text-sm">{label}</p>
        <p className="text-stone-500 text-xs mt-0.5">{description}</p>
      </div>
    </div>
  );
}

export default CheckoutPage;
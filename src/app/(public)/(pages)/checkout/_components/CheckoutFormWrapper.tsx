"use client";

import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutDefaultValues } from "@/app/admin/AdminDefaultValues";
import { CheckoutFormValues, checkoutSchemaRefined } from "@/app/admin/AdminSchemas";
import CheckoutForm from "./CheckoutForm";
import PaymentSection from "./PaymentSection";

export default function CheckoutFormWrapper() {
  const formMethods = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchemaRefined),
    defaultValues: checkoutDefaultValues,
  });

  return (
    <FormProvider {...formMethods}>
      <div className="space-y-6">
        {/* Contact & Shipping Form */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <CheckoutForm />
        </div>

        {/* Payment Section */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
          <PaymentSection />
        </div>
      </div>
    </FormProvider>
  );
}
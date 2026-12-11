"use client";
import { useState } from "react";
import AppText from "@/app/(public)/ui/AppText/AppText";
import { checkoutDefaultValues } from "@/app/admin/AdminDefaultValues";
import { CheckoutFormValues, checkoutSchemaRefined } from "@/app/admin/AdminSchemas";
import AdminSelectInput from "@/app/admin/AdminUi/AdminSelectInput";
import { COUNTRIES } from "@/app/constant";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { Controller, useForm, FormProvider } from "react-hook-form";
import { useGetCartQuery } from "@/app/services/cart.api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCreateOrderMutation as useCreateOrder } from "@/app/services/checkout.api";

const CheckoutForm = () => {
  const router = useRouter();
  const [createOrder, { isLoading: isCreatingOrder }] = useCreateOrder();
  const [submitting, setSubmitting] = useState(false);
  
  // Get cart data
  const { data: cartData } = useGetCartQuery();

  const formMethods = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchemaRefined),
    defaultValues: checkoutDefaultValues,
  });

  const { control, handleSubmit, watch, setValue, formState: { errors } } = formMethods;

  // Watch for payment method changes
  const paymentMethod = watch("payment.method");

  const onSubmit = async (data: CheckoutFormValues) => {
    console.log('data from checkout form', data)
    // Get items from cart
    const cartItems = cartData?.cart?.items || [];
    
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setSubmitting(true);
    try {
      // Prepare order data from cart items
      const orderData = {
        items: cartItems.map((item: { productId: string; quantity: number }) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        shippingAddress: data.shipping,
        payment: {
          method: data.payment.method,
          transactionId: data.payment.method === "stripe" ? (data.payment as { transactionId?: string }).transactionId : undefined,
        },
      };

      const result = await createOrder(orderData).unwrap();
      console.log('result==>', result)
      
      if (result.success && result.order) {
        // If Stripe payment, redirect to Stripe checkout
        if (data.payment.method === "stripe") {
          router.push(`/payment/stripe?orderId=${result.order._id}`);
        } else {
          // COD - order is created
          toast.success("Order placed successfully!");
          router.push(`/order/success/${result.order._id}`);
        }
      } else {
        toast.error(result.message || "Failed to create order");
      }
    } catch (error) {
      const err = error as { data?: { message?: string } };
      toast.error(err.data?.message || "Failed to place order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-stone-200 space-y-6 shadow-sm">
          <h2 className="text-lg font-medium tracking-wide text-stone-900">
            Contact Information
          </h2>
        
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldRow
            label="Email"
            error={errors?.contact?.email?.message as string}
          >
            <Controller
              name="contact.email"
              control={control}
              render={({ field }) => (
                <AppText
                  label="Email"
                  className="w-full"
                  error={errors?.contact?.email?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
          
          <FieldRow
            label="Mobile Number"
            error={errors?.contact?.phone?.message as string}
          >
            <Controller
              name="contact.phone"
              control={control}
              render={({ field }) => (
                <AppText
                  label="Mobile Number"
                  className="w-full"
                  error={errors?.contact?.phone?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldRow
            label="First Name"
            error={errors?.contact?.firstName?.message as string}
          >
            <Controller
              name="contact.firstName"
              control={control}
              render={({ field }) => (
                <AppText
                  label="First Name"
                  className="w-full"
                  error={errors?.contact?.firstName?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
          <FieldRow
            label="Last Name"
            error={errors?.contact?.lastName?.message as string}
          >
            <Controller
              name="contact.lastName"
              control={control}
              render={({ field }) => (
                <AppText
                  label="Last Name"
                  className="w-full"
                  error={errors?.contact?.lastName?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-stone-200 space-y-6 shadow-sm">
        <h2 className="text-lg font-medium tracking-wide text-stone-900">
          Shipping Address
        </h2>
        
        <FieldRow
          label="Street Address 1"
          error={errors?.shipping?.addressLine1?.message as string}
        >
          <Controller
            name="shipping.addressLine1"
            control={control}
            render={({ field }) => (
              <AppText
                label="Street Address 1"
                className="w-full"
                error={errors?.shipping?.addressLine1?.message}
                {...field}
              />
            )}
          />
        </FieldRow>
        
        <FieldRow
          label="Street Address 2 (optional)"
          error={errors?.shipping?.addressLine2?.message as string}
        >
          <Controller
            name="shipping.addressLine2"
            control={control}
            render={({ field }) => (
              <AppText
                label="Street Address 2 (optional)"
                className="w-full"
                error={errors?.shipping?.addressLine2?.message}
                {...field}
              />
            )}
          />
        </FieldRow>

        <div className="grid gap-4 sm:grid-cols-2">
          <FieldRow
            label="City"
            error={errors?.shipping?.city?.message as string}
          >
            <Controller
              name="shipping.city"
              control={control}
              render={({ field }) => (
                <AppText
                  label="City"
                  className="w-full"
                  error={errors?.shipping?.city?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
          <FieldRow
            label="State"
            error={errors?.shipping?.state?.message as string}
          >
            <Controller
              name="shipping.state"
              control={control}
              render={({ field }) => (
                <AppText
                  label="State"
                  className="w-full"
                  error={errors?.shipping?.state?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
          <FieldRow
            label="Postal Code"
            error={errors?.shipping?.zip?.message as string}
          >
            <Controller
              name="shipping.zip"
              control={control}
              render={({ field }) => (
                <AppText
                  label="Postal Code"
                  className="w-full"
                  error={errors?.shipping?.zip?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
          <FieldRow
            label="Country"
            error={errors?.shipping?.country?.message as string}
          >
            <Controller
              name="shipping.country"
              control={control}
              render={({ field }) => (
                <AdminSelectInput
                  label="Country"
                  className="w-full"
                  options={COUNTRIES}
                  error={errors?.shipping?.country?.message}
                  {...field}
                />
              )}
            />
          </FieldRow>
        </div>
      </div>
    </form>
  </FormProvider>
  );
};

// Helper component for consistent field rows
const FieldRow = ({ 
  label, 
  children, 
  hint, 
  error 
}: { 
  label: string; 
  children: React.ReactNode; 
  hint?: string;
  error?: string;
}) => (
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 py-2">
    <label className="text-sm font-medium text-stone-700 sm:w-56 shrink-0 mt-1">{label}</label>
    <div className="flex-1 min-w-0">
      {children}
      {hint && !error && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1">⚠ {error}</p>}
    </div>
  </div>
);

export default CheckoutForm;
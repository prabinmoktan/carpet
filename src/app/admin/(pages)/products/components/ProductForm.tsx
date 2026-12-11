"use client";
import React, { useState, useEffect } from "react";
import {
  UseProductHookProps,
  useProductHooks,
} from "../ProductHooks/useProductHooks";
import {
  Controller,
  FieldError,
  FieldErrorsImpl,
  Merge,
} from "react-hook-form";
import AdminInputField from "@/app/admin/AdminUi/AdminInputField/AdminInputField";
import AdminSelectInput from "@/app/admin/AdminUi/AdminSelectInput";
import AdminTextArea from "@/app/admin/AdminUi/AdminTextArea/AdminTextArea";
import AdminFileField from "@/app/admin/AdminUi/AdminFileField/AdminFileField";
import AdminCheckbox from "@/app/admin/AdminUi/AdminCheckbox/AdminCheckbox";
import AdminDateField from "@/app/admin/AdminUi/AdminDateField/AdminDateField";
import { motion } from "framer-motion";
import Button from "@/app/(public)/ui/Button/Button";
import GlassLoader from "@/app/components/GlassLoader/GlassLoader";
import { Loader, ChevronDown, ChevronUp, Image as ImageIcon, Tag, DollarSign, Package, Percent, Save } from "lucide-react";
import { category } from "@/app/constant";

type SaleFieldErrors = Merge<
  FieldError,
  FieldErrorsImpl<{
    startsAt: string;
    endsAt: string;
    discountPercent: number;
  }>
>;

function isSaleFieldErrors(error: unknown): error is SaleFieldErrors {
  return typeof error === "object" && error !== null && !("message" in error);
}

const Section = ({ 
  title, 
  icon, 
  children, 
  defaultOpen = true 
}: { 
  title: string; 
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {icon && <span className="text-amber-600">{icon}</span>}
          <h2 className="text-lg font-semibold text-stone-900">{title}</h2>
        </div>
        <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <ChevronDown className="h-5 w-5 text-stone-400" />
        </span>
      </button>
      <div className={`${isOpen ? "" : "hidden"} px-6 pb-6 animate-in fade-in-0 duration-200`}>
        <div className="space-y-5 pt-2">{children}</div>
      </div>
    </div>
  );
};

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
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 py-3">
    <label className="text-sm font-medium text-stone-700 sm:w-56 shrink-0 mt-1">{label}</label>
    <div className="flex-1 min-w-0">
      {children}
      {hint && !error && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1">⚠ {error}</p>}
    </div>
  </div>
);

const ProductForm = ({
  mode,
  productId,
  defaultValues,
}: UseProductHookProps) => {
  const [existingImages, setExistingImages] = useState<string[]>(
    Array.isArray(defaultValues?.images) 
      ? defaultValues.images.filter((img): img is string => typeof img === "string")
      : []
  );

  const { handleSubmit, control, errors, onSale, isLoading, isValid, isDirty } =
    useProductHooks({ mode, productId, defaultValues });

  if (isLoading && !defaultValues) {
    return <GlassLoader />;
  }

  const saleError = isSaleFieldErrors(errors.sale) ? errors.sale : undefined;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">Product</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">
            {mode === "create" ? "Add New Product" : "Edit Product"}
          </h1>
          <p className="mt-2 text-stone-500">
            {mode === "create" 
              ? "Fill in the details below to add a new product to your store."
              : "Update the product details. Changes will be saved immediately."}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Section title="Basic Information" icon={<Tag className="h-5 w-5" />}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FieldRow
              label="Title"
              error={errors?.title?.message as string}
            >
              <Controller
                control={control}
                name="title"
                render={({ field }) => (
                  <AdminInputField
                    label="Title"
                    className="w-full"
                    error={errors?.title?.message}
                    {...field}
                  />
                )}
              />
            </FieldRow>
            <FieldRow
              label="Category"
              error={errors?.category?.message as string}
            >
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <AdminSelectInput
                    label="Category"
                    className="w-full"
                    options={category}
                    error={errors?.category?.message}
                    {...field}
                  />
                )}
              />
            </FieldRow>
          </div>

          <FieldRow
            label="Description"
            hint="Describe the product features, materials, and details"
            error={errors?.description?.message as string}
          >
            <Controller
              control={control}
              name="description"
              render={({ field }) => (
                <AdminTextArea
                  label="Description"
                  className="w-full"
                  error={errors?.description?.message}
                  rows={4}
                  {...field}
                />
              )}
            />
          </FieldRow>

          <div className="grid gap-4 sm:grid-cols-3">
            <FieldRow
              label="Size"
              error={errors?.specs?.size?.message as string}
            >
              <Controller
                control={control}
                name="specs.size"
                render={({ field }) => (
                  <AdminInputField
                    label="Size"
                    className="w-full"
                    error={errors?.specs?.size?.message}
                    {...field}
                  />
                )}
              />
            </FieldRow>
            <FieldRow
              label="Country"
              error={errors?.specs?.country?.message as string}
            >
              <Controller
                control={control}
                name="specs.country"
                render={({ field }) => (
                  <AdminInputField
                    label="Country"
                    className="w-full"
                    error={errors?.specs?.country?.message}
                    {...field}
                  />
                )}
              />
            </FieldRow>
            <FieldRow
              label="Material"
              error={errors?.specs?.material?.message as string}
            >
              <Controller
                control={control}
                name="specs.material"
                render={({ field }) => (
                  <AdminInputField
                    label="Material"
                    className="w-full"
                    error={errors?.specs?.material?.message}
                    {...field}
                  />
                )}
              />
            </FieldRow>
          </div>
        </Section>

        {/* Pricing & Inventory */}
        <Section title="Pricing & Inventory" icon={<DollarSign className="h-5 w-5" />}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FieldRow
              label="Price (QAR)"
              error={errors?.price?.message as string}
            >
              <Controller
                control={control}
                name="price"
                render={({ field }) => {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const { value, ...rest } = field as any;
                  return (
                    <AdminInputField
                      label="Price"
                      type="text"
                      className="w-full"
                      error={errors?.price?.message}
                      value={value as string | number | undefined}
                      {...rest}
                    />
                  );
                }}
              />
            </FieldRow>
            <FieldRow
              label="Stock Quantity"
              error={errors?.stock?.message as string}
            >
              <Controller
                control={control}
                name="stock"
                render={({ field }) => {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const { value, ...rest } = field as any;
                  return (
                    <AdminInputField
                      label="Stock"
                      type="text"
                      className="w-full"
                      error={errors?.stock?.message}
                      value={value as string | number | undefined}
                      {...rest}
                    />
                  );
                }}
              />
            </FieldRow>
          </div>
        </Section>

        {/* Sale Pricing */}
        <Section title="Sale Pricing" icon={<Percent className="h-5 w-5" />} defaultOpen={onSale}>
          <FieldRow label="Enable Sale">
            <Controller
              name="onSale"
              control={control}
              render={({ field }) => (
                <AdminCheckbox
                  {...field}
                  checked={!!field.value}
                  label="Enable sale price"
                  description="Show a discounted price during the scheduled sale period."
                />
              )}
            />
          </FieldRow>

          {onSale && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-4 sm:grid-cols-3"
            >
              <FieldRow
                label="Sale Start Date"
                error={saleError?.startsAt?.message as string}
              >
                <Controller
                  control={control}
                  name="sale.startsAt"
                  render={({ field }) => (
                    <AdminDateField
                      label="Sale Start"
                      type="start"
                      className="w-full"
                      error={saleError?.startsAt?.message}
                      {...field}
                      value={field.value as string}
                    />
                  )}
                />
              </FieldRow>
              <FieldRow
                label="Sale End Date"
                error={saleError?.endsAt?.message as string}
              >
                <Controller
                  control={control}
                  name="sale.endsAt"
                  render={({ field }) => (
                    <AdminDateField
                      label="Sale Ends"
                      type="end"
                      className="w-full"
                      error={saleError?.endsAt?.message}
                      {...field}
                      value={field.value as string}
                    />
                  )}
                />
              </FieldRow>
              <FieldRow
                label="Discount %"
                hint="Percentage off the regular price (1-90)"
                error={saleError?.discountPercent?.message as string}
              >
                <Controller
                  control={control}
                  name="sale.discountPercent"
                  render={({ field }) => (
                    <AdminInputField
                      label="Discount %"
                      className="w-full"
                      type="text"
                      error={saleError?.discountPercent?.message}
                      {...field}
                      value={(field?.value as number) ?? ""}
                    />
                  )}
                />
              </FieldRow>
            </motion.div>
          )}
        </Section>

        {/* Product Images */}
        <Section title="Product Images" icon={<ImageIcon className="h-5 w-5" />}>
          <FieldRow
            label="Upload Images"
            hint="Upload up to 5 images (PNG, JPG, WebP). First image will be used as thumbnail."
            error={errors?.images?.message?.toString()}
          >
            <Controller
              name="images"
              control={control}
              render={({ field }) => (
                <div className="space-y-4">
                  <AdminFileField
                    type="file"
                    file={field.value}
                    setFile={field.onChange}
                    multiple={true}
                    placeholder="Upload images"
                    error={errors?.images?.message?.toString()}
                    className="border border-dashed rounded-md"
                    existingImages={existingImages}
                    setExistingImages={setExistingImages}
                  />
                </div>
              )}
            />
          </FieldRow>
        </Section>

        {/* Submit Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4 pt-4 border-t border-stone-200">
          <Button
            title="Cancel"
            variant="default"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto"
          />
          <Button
            title={
              mode === "create"
                ? isLoading
                  ? "Uploading..."
                  : "Upload Product"
                : isLoading
                  ? "Updating..."
                  : "Update Product"
            }
            variant="primary"
            firstIcon={isLoading ? <Loader className="animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
            isLoading={isLoading}
            type="submit"
            className="w-full sm:w-auto"
          />
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
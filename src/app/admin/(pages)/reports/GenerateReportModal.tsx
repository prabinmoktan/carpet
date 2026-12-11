"use client";
import React from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Button from "@/app/(public)/ui/Button/Button";
import AdminSelectInput from "@/app/admin/AdminUi/AdminSelectInput";
import AdminDateField from "@/app/admin/AdminUi/AdminDateField/AdminDateField";
import AdminInputField from "@/app/admin/AdminUi/AdminInputField/AdminInputField";
import AdminTextArea from "@/app/admin/AdminUi/AdminTextArea/AdminTextArea";

interface GenerateReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGenerate: (type: string) => void;
  isGenerating: boolean;
}

const reportTypes = [
  { value: "sales", label: "Sales Report" },
  { value: "orders", label: "Order Fulfillment Report" },
  { value: "customers", label: "Customer Analytics Report" },
  { value: "inventory", label: "Inventory Status Report" },
  { value: "revenue", label: "Revenue Analysis Report" },
  { value: "returns", label: "Returns & Exchanges Report" },
];

export const GenerateReportModal = ({ isOpen, onClose, onGenerate, isGenerating }: GenerateReportModalProps) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
          <h2 className="font-serif text-2xl font-medium text-stone-950">Generate New Report</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-stone-100 text-stone-500 hover:text-stone-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-sm text-stone-500">Select the type of report you'd like to generate:</p>
            <AdminSelectInput
              name="reportType"
              label="Report Type"
              value="sales"
              onChange={(e) => {}}
              options={reportTypes.filter((t) => t.value !== "all").map(t => ({ name: t.label, id: t.value }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AdminDateField
              label="Start Date"
              type="start"
              className="w-full"
              onChange={() => {}}
            />
            <AdminDateField
              label="End Date"
              type="end"
              className="w-full"
              onChange={() => {}}
            />
          </div>

          <AdminInputField
            label="Report Name (Optional)"
            placeholder="Monthly Sales Report - January 2024"
            className="w-full"
          />

          <AdminTextArea
            label="Description (Optional)"
            rows={3}
            placeholder="Additional details about the report..."
            className="w-full"
          />

          <div className="flex items-center gap-2 pt-4">
            <label className="flex items-center gap-2 text-sm text-stone-600 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-stone-300 text-amber-600 focus:ring-amber-500" />
              <span className="text-stone-600">Schedule recurring (monthly)</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="default" title="Cancel" onClick={onClose} />
            <Button
              variant="primary"
              isLoading={isGenerating}
              title={isGenerating ? "Generating..." : "Generate Report"}
              onClick={() => onGenerate("sales")}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
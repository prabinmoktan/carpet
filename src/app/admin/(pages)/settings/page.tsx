"use client";
import React, { useState, useEffect } from "react";
import {  Loader2, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import AdminInputField from "@/app/admin/AdminUi/AdminInputField/AdminInputField";
import AdminSelectInput from "@/app/admin/AdminUi/AdminSelectInput";
import AdminCheckbox from "@/app/admin/AdminUi/AdminCheckbox/AdminCheckbox";
import AdminTextArea from "@/app/admin/AdminUi/AdminTextArea/AdminTextArea";

export interface StoreSettings {
  profile: { name: string; email: string; phone: string; address: string };
  preferences: { currency: string; timezone: string; lowStockThreshold: number };
  notifications: { newOrder: boolean; lowStock: boolean; saleEnding: boolean; weeklyReport: boolean };
}

export const DEFAULT_SETTINGS: StoreSettings = {
  profile: { name: "Sanaa Yadawiya", email: "", phone: "", address: "" },
  preferences: { currency: "QAR", timezone: "Asia/Kathmandu", lowStockThreshold: 5 },
  notifications: { newOrder: true, lowStock: true, saleEnding: true, weeklyReport: false },
};

const CURRENCIES = [
  { id: "QAR", name: "QAR - Qatari Riyal" },
  { id: "USD", name: "USD - US Dollar" },
  { id: "EUR", name: "EUR - Euro" },
  { id: "GBP", name: "GBP - British Pound" },
  { id: "AED", name: "AED - UAE Dirham" },
  { id: "SAR", name: "SAR - Saudi Riyal" },
];

const TIMEZONES = [
  { id: "Asia/Kathmandu", name: "Asia/Kathmandu (UTC+5:45)" },
  { id: "Asia/Dubai", name: "Asia/Dubai (UTC+4)" },
  { id: "Asia/Riyadh", name: "Asia/Riyadh (UTC+3)" },
  { id: "Asia/Qatar", name: "Asia/Qatar (UTC+3)" },
  { id: "UTC", name: "UTC (UTC+0)" },
  { id: "America/New_York", name: "America/New_York (UTC-5)" },
  { id: "Europe/London", name: "Europe/London (UTC+0/+1)" },
];

const SETTINGS_STORAGE_KEY = "admin_store_settings";

const Section = ({ 
  title, 
  description, 
  children, 
  icon 
}: { 
  title: string; 
  description: string; 
  children: React.ReactNode; 
  icon?: React.ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-stone-50 transition-colors"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          {icon && <span className="text-amber-600">{icon}</span>}
          <div>
            <h2 className="text-lg font-semibold text-stone-900">{title}</h2>
            <p className="text-sm text-stone-500 mt-0.5">{description}</p>
          </div>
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

const SettingRow = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 py-3">
    <label className="text-sm font-medium text-stone-700 sm:w-64 shrink-0 mt-1">{label}</label>
    <div className="flex-1 min-w-0">
      {children}
      {hint && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
    </div>
  </div>
);

const SettingsPage = () => {
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch (error) {
      console.error("Failed to load settings:", error);
    }
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (section: keyof StoreSettings, field: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
    setSaveStatus("idle");
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("idle");

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      setSaveStatus("success");
      toast.success("Settings saved successfully");
    } catch (error) {
      setSaveStatus("error");
      toast.error("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-5 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-2">
        <div>
          <p className="text-stone-500 text-sm uppercase tracking-wide">Configuration</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900">Settings</h1>
          <p className="mt-2 text-stone-500">Manage your store configuration, preferences, and notifications.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
            {!isSaving && saveStatus === "success" && <CheckCircle className="h-4 w-4" />}
            {!isSaving && saveStatus === "error" && <AlertCircle className="h-4 w-4" />}
            <span>{isSaving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {/* Store Profile */}
        <Section
          title="Store Profile"
          description="Basic information about your store displayed to customers and on invoices."
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>}
        >
          <SettingRow label="Store Name">
            <AdminInputField
              label="Store Name"
              className="w-full"
              value={settings.profile.name}
              onChange={(e) => handleChange("profile", "name", e.target.value)}
              placeholder="Enter store name"
            />
          </SettingRow>
          <SettingRow label="Contact Email" hint="Used for order notifications and customer communications">
            <AdminInputField
              label="Contact Email"
              className="w-full"
              value={settings.profile.email}
              onChange={(e) => handleChange("profile", "email", e.target.value)}
              placeholder="support@store.com"
            />
          </SettingRow>
          <SettingRow label="Phone Number" hint="Displayed on contact page and order confirmations">
            <AdminInputField
              label="Phone Number"
              className="w-full"
              value={settings.profile.phone}
              onChange={(e) => handleChange("profile", "phone", e.target.value)}
              placeholder="+974 1234 5678"
            />
          </SettingRow>
          <SettingRow label="Address" hint="Physical store address for shipping calculations">
            <AdminTextArea
              label="Address"
              className="w-full"
              value={settings.profile.address}
              onChange={(e) => handleChange("profile", "address", e.target.value)}
              placeholder="Store physical address"
              rows={3}
            />
          </SettingRow>
        </Section>

        {/* Preferences */}
        <Section
          title="Preferences"
          description="Regional and operational preferences for your store."
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>}
        >
          <SettingRow label="Default Currency" hint="Prices will be displayed in this currency">
            <AdminSelectInput
              name="currency"
              label="Default Currency"
              className="w-full"
              value={settings.preferences.currency}
              onChange={(e) => handleChange("preferences", "currency", e.target.value)}
              options={CURRENCIES}
            />
          </SettingRow>
          <SettingRow label="Timezone" hint="Used for date/time display and scheduled sales">
            <AdminSelectInput
              name="timezone"
              label="Timezone"
              className="w-full"
              value={settings.preferences.timezone}
              onChange={(e) => handleChange("preferences", "timezone", e.target.value)}
              options={TIMEZONES}
            />
          </SettingRow>
          <SettingRow label="Low Stock Threshold" hint="Products below this quantity will trigger low stock alerts">
            <AdminInputField
              label="Low Stock Threshold"
              className="w-full"
              min="1"
              value={settings.preferences.lowStockThreshold}
              onChange={(e) => handleChange("preferences", "lowStockThreshold", Number(e.target.value))}
              placeholder="5"
            />
          </SettingRow>
        </Section>

        {/* Notifications */}
        <Section
          title="Notifications"
          description="Choose which events trigger email notifications to admins."
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>}
        >
          <SettingRow label="New Order">
            <AdminCheckbox
              name="newOrder"
              checked={settings.notifications.newOrder}
              onChange={(checked) => handleChange("notifications", "newOrder", checked)}
              label="Receive email when a new order is placed"
            />
          </SettingRow>
          <SettingRow label="Low Stock Alert">
            <AdminCheckbox
              name="lowStock"
              checked={settings.notifications.lowStock}
              onChange={(checked) => handleChange("notifications", "lowStock", checked)}
              label="Notify when product stock falls below threshold"
            />
          </SettingRow>
          <SettingRow label="Sale Ending Soon">
            <AdminCheckbox
              name="saleEnding"
              checked={settings.notifications.saleEnding}
              onChange={(checked) => handleChange("notifications", "saleEnding", checked)}
              label="Alert when a scheduled sale is about to end"
            />
          </SettingRow>
          <SettingRow label="Weekly Report">
            <AdminCheckbox
              name="weeklyReport"
              checked={settings.notifications.weeklyReport}
              onChange={(checked) => handleChange("notifications", "weeklyReport", checked)}
              label="Receive weekly sales and performance summary"
            />
          </SettingRow>
        </Section>

        {/* Danger Zone */}
        <Section
          title="Danger Zone"
          description="Irreversible actions. Use with extreme caution."
          icon={<svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>}
        >
          <div className="border-t border-stone-200 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-red-600">Delete All Data</p>
                <p className="text-sm text-stone-500 mt-1">Permanently delete all products, orders, and customers. This cannot be undone.</p>
              </div>
              <button
                className="rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 transition-colors"
                onClick={() => toast.error("This action is not available in demo mode")}
              >
                Delete Everything
              </button>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
};

export default SettingsPage;
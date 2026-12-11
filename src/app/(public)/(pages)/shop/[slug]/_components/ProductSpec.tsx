"use client";
import CareGuide from "@/app/(public)/components/CareGuide/CareGuide";
import ShippingInfo from "@/app/(public)/components/ShippingInfo/ShippingInfo";
import { SpecificationHeader } from "@/app/constant";
import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Leaf, Award } from "lucide-react";

interface Props {
  specs: {
    size?: string;
    material?: string;
    pattern?: string;
    origin?: string;
    weight?: number;
    thickness?: number;
  };
}

const tabConfig = [
  { value: "specs", label: "Specifications", icon: Sparkles },
  { value: "care guide", label: "Care Guide", icon: Leaf },
  { value: "shipping info", label: "Shipping Info", icon: Award },
];

const ProductSpecs = ({ specs }: Props) => {
  const [active, setActive] = useState("specs");

  const specList = Object.entries(specs || {}).map(([key, value]) => ({
    label: key.charAt(0).toUpperCase() + key.slice(1),
    value: String(value),
  }));

  return (
    <section className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-stone-100">
        {tabConfig.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActive(tab.value)}
            className={`relative flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-300 ${
              active === tab.value
                ? "text-amber-600 border-b-2 border-amber-600 bg-amber-50"
                : "text-stone-500 hover:text-stone-700 hover:bg-stone-50"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
            {active === tab.value && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                className="absolute bottom-0 left-0 h-0.5 bg-amber-600 rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="p-6 md:p-8">
        {/* Specifications Tab */}
        <motion.div
          key="specs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {active === "specs" && specList.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {specList.map((list) => (
                <motion.div
                  key={list.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                  className="p-5 rounded-xl bg-stone-50 border border-stone-100 hover:border-amber-200 hover:shadow-md transition-all duration-300"
                >
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1.5">
                    {list.label}
                  </p>
                  <p className="font-medium text-stone-900 text-lg">{list.value}</p>
                </motion.div>
              ))}
            </div>
          )}

          {active === "specs" && specList.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-stone-500">No specifications available for this product.</p>
            </div>
          )}
        </motion.div>

        {/* Care Guide Tab */}
        <motion.div
          key="care guide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {active === "care guide" && (
            <CareGuide />
          )}
        </motion.div>

        {/* Shipping Info Tab */}
        <motion.div
          key="shipping info"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {active === "shipping info" && (
            <ShippingInfo />
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ProductSpecs;
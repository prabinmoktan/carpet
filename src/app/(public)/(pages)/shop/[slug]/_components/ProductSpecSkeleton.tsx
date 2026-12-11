"use client";
import { motion } from "framer-motion";

const shimmer =
  "animate-pulse bg-gradient-to-r from-stone-200 via-stone-300 to-stone-200 bg-[length:200%_100%]";

const ProductSpecsSkeleton = () => {
  return (
    <section className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-stone-100">
        <div className={`flex-1 flex items-center justify-center px-6 py-4 ${shimmer} rounded-tl-xl`} />
        <div className={`flex-1 flex items-center justify-center px-6 py-4 ${shimmer}`} />
        <div className={`flex-1 flex items-center justify-center px-6 py-4 ${shimmer} rounded-tr-xl`} />
      </div>

      {/* Tab Panels */}
      <div className="p-6 md:p-8">
        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 * i }}
              className="p-5 rounded-xl bg-stone-50 border border-stone-100"
            >
              <div className={`h-4 w-24 rounded ${shimmer} mb-2`} />
              <div className={`h-6 w-32 rounded ${shimmer}`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSpecsSkeleton;
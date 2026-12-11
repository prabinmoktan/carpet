"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "../../../components/ProductCard/ProductCard";
import TitleHeader from "../../../ui/TitleHeader/TitleHeader";
import AnimateParagraph from "../../../ui/AnimateParagraph/AnimateParagraph";
import ProductCardSkeleton from "@/app/(public)/components/CardSkeleton/CardSkeleton";
import { useHomepageHooks } from "../homepageHooks/useHomepageHooks";
import { ChevronDown, Filter, Loader2 } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Hand-Knotted", "Tufted", "Silk Blend", "Runner", "Prayer Mat", "Vintage"];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

const Collection = () => {
  const { products, isLoading, route } = useHomepageHooks();
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(6);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products?.filter(p => p.category === activeCategory);

  const displayedProducts = filteredProducts?.slice(0, visibleCount);
  const hasMore = visibleCount < (filteredProducts?.length || 0);

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(6);
  };

  return (
    <>
      <section className="flex flex-col space-y-5 justify-center px-3 md:px-10">
        {/* Header with Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8 md:mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div>
              <TitleHeader title="Our Collection" />
              <AnimateParagraph 
                paragraph="Each piece in our collection is carefully selected for its exceptional quality and timeless beauty" 
              />
            </div>
            
            {/* Desktop Filters */}
            <div className="hidden md:flex md:items-center md:justify-end gap-4 flex-wrap">
              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
                <select
                  value={activeCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="appearance-none px-5 py-2.5 pr-10 rounded-xl bg-white border border-stone-200 hover:border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-sm font-medium text-stone-700 cursor-pointer transition-all duration-300 min-w-[180px]"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
              </div>

              {/* Sort Filter */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-5 py-2.5 pr-10 rounded-xl bg-white border border-stone-200 hover:border-amber-300 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-sm font-medium text-stone-700 cursor-pointer transition-all duration-300 min-w-[180px]"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none" />
              </div>

              {/* View All Button */}
              <Link 
                href="/shop" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
              >
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Mobile Filter Toggle */}
            <div className="md:hidden flex items-center justify-end gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-sm font-medium text-stone-700 transition-all duration-300"
              >
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Mobile Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mb-6 p-4 bg-white rounded-2xl border border-stone-100 shadow-sm"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Category</label>
                <select
                  value={activeCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-sm font-medium text-stone-700 cursor-pointer"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-sm font-medium text-stone-700 cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        )}

        {/* Category Pills - Mobile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:hidden mb-6"
        >
          <div className="flex gap-2 overflow-x-auto pb-4 px-2 -mx-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-amber-600 text-white shadow-lg shadow-amber-500/30"
                    : "bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 text-stone-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Count & Sort - Desktop */}
        <div className="hidden md:flex md:items-center md:justify-between mb-6 text-sm text-stone-500">
          <span>
            {filteredProducts?.length || 0} products
            {activeCategory !== "All" && <span className="text-amber-600 font-medium ml-1">in {activeCategory}</span>}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none px-3 py-1.5 pr-8 rounded-lg bg-white border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none text-sm font-medium text-stone-700 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 lg:gap-8">
          {isLoading
            ? Array.from({ length: 8 }).map((_, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <ProductCardSkeleton />
                </motion.div>
              ))
            : displayedProducts?.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <ProductCard
                    images={product?.images?.[0] as string}
                    price={product.price}
                    _id={product._id as string}
                    name={product.title}
                    category={product.category}
                    isNew={product.isLatest}
                    onClick={() => route.push(`/shop/${product._id}`)}
                    finalPrice={product.finalPrice ?? product.price}
                  />
                </motion.div>
              ))}
          {isLoading && displayedProducts?.length === 0 && !products?.length && (
            <div className="col-span-full py-20 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div className="mx-auto h-16 w-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                  <svg className="h-8 w-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-stone-900 mb-2">No products found</h3>
                <p className="text-stone-500 mb-6">Try adjusting your filters or browse all collections</p>
                <button
                  onClick={() => { setActiveCategory("All"); setSortBy("featured"); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                >
                  Clear Filters
                </button>
              </motion.div>
            </div>
          )}
        </div>

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 md:mt-12 text-center"
          >
            <button
              onClick={loadMore}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white border border-stone-200 hover:border-amber-300 hover:bg-amber-50 hover:shadow-lg text-stone-700 font-semibold text-base transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>Load More Products</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </>
              )}
            </button>
          </motion.div>
        )}

        {/* Empty State */}
        {!isLoading && (!displayedProducts || displayedProducts.length === 0) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-full py-20 text-center"
          >
            <div className="mx-auto h-16 w-16 rounded-full bg-stone-100 flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10l-8 4" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-stone-900 mb-2">No products found</h3>
            <p className="text-stone-500 mb-6">Try adjusting your filters or browse all collections</p>
            <button
              onClick={() => { setActiveCategory("All"); setSortBy("featured"); }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </motion.div>
    </section>
    </>
  );
};

export default Collection;
"use client";

const shimmer =
  "animate-pulse bg-gradient-to-r from-stone-200 via-stone-300 to-stone-200 bg-[length:200%_100%]";

const ProductDataSkeleton = () => {
  return (
    <section className="md:px-10 px-4">
      <div className="mt-10 grid grid-cols-1 gap-10 py-10 md:grid-cols-2 md:gap-16">
        {/* Image Gallery Skeleton */}
        <div className="md:sticky md:top-24 md:self-start">
          {/* Main Image */}
          <div className="relative">
            <div className={`relative aspect-[4/5] rounded-2xl ${shimmer}`} />
            
            {/* Sale Badge Skeleton */}
            <div className="absolute top-4 right-4 z-10">
              <div className={`w-20 h-8 rounded-full ${shimmer}`} />
            </div>

            {/* Wishlist/Share Buttons */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <div className={`w-10 h-10 rounded-full ${shimmer}`} />
              <div className={`w-10 h-10 rounded-full ${shimmer}`} />
            </div>
          </div>

          {/* Thumbnail Gallery */}
          <div className="mt-5">
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex-shrink-0 h-20 w-20 overflow-hidden rounded-xl border-2 border-transparent">
                  <div className={`h-full w-full ${shimmer}`} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Info Skeleton */}
        <div className="space-y-6 md:space-y-8">
          {/* Category & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className={`h-6 w-24 rounded-full ${shimmer}`} />
              <div className={`h-6 w-24 rounded-full ${shimmer}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`h-6 w-24 rounded-full ${shimmer}`} />
            </div>
          </div>

          {/* Title */}
          <div className={`h-12 w-3/4 md:w-1/2 rounded ${shimmer}`} />

          {/* Rating */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <div key={star} className={`h-5 w-5 ${shimmer} rounded`} />
              ))}
            </div>
            <div className={`h-5 w-40 rounded ${shimmer}`} />
            <div className={`h-5 w-4 rounded ${shimmer}`} />
            <div className={`h-5 w-32 rounded ${shimmer}`} />
          </div>

          {/* Price Section */}
          <div className="flex flex-wrap items-baseline gap-4">
            <div className="flex items-baseline gap-2">
              <div className={`h-8 w-28 rounded ${shimmer}`} />
              <div className={`h-12 w-36 rounded ${shimmer}`} />
            </div>
            <div className={`h-8 w-40 rounded-full ${shimmer}`} />
          </div>

          {/* Stock Status */}
          <div className={`h-16 w-full rounded-xl ${shimmer}`} />

          {/* Trust Signals */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-100">
            <div className="flex items-center gap-2">
              <div className={`h-4 w-4 rounded ${shimmer}`} />
              <div className={`h-4 w-36 rounded ${shimmer}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`h-4 w-4 rounded ${shimmer}`} />
              <div className={`h-4 w-28 rounded ${shimmer}`} />
            </div>
            <div className="flex items-center gap-2">
              <div className={`h-4 w-4 rounded ${shimmer}`} />
              <div className={`h-4 w-28 rounded ${shimmer}`} />
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-stone max-w-none space-y-3">
            <div className={`h-4 w-full rounded ${shimmer}`} />
            <div className={`h-4 w-full rounded ${shimmer}`} />
            <div className={`h-4 w-5/6 rounded ${shimmer}`} />
          </div>

          {/* Size Detail */}
          <div className={`h-12 w-full rounded ${shimmer}`} />

          {/* Quantity Selector */}
          <div className="border-t border-stone-100 pt-4">
            <div className={`h-4 w-24 rounded ${shimmer} mb-3`} />
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-stone-200 rounded-xl overflow-hidden">
                <div className={`w-12 h-12 ${shimmer}`} />
                <div className="w-16 text-center">
                  <div className={`h-8 w-full ${shimmer} rounded`} />
                </div>
                <div className={`w-12 h-12 ${shimmer}`} />
              </div>
              <div className={`h-5 w-32 rounded ${shimmer}`} />
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className={`h-14 w-full rounded-xl ${shimmer}`} />

          {/* Secondary Actions */}
          <div className="flex gap-3 pt-4">
            <div className={`flex-1 h-12 rounded-xl ${shimmer}`} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDataSkeleton;
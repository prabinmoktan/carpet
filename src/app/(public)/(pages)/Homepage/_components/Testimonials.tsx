"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Star, Quote, User } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "Doha, Qatar",
    avatar: "SM",
    rating: 5,
    text: "The Persian Heritage rug I purchased exceeded all expectations. The craftsmanship is impeccable—every knot tells a story. The virtual consultation helped me choose the perfect size for my living room. This isn't just a rug; it's an heirloom.",
    product: "Persian Heritage Collection",
    verified: true,
  },
  {
    id: 2,
    name: "Ahmed Al-Thani",
    location: "Dubai, UAE",
    avatar: "AA",
    rating: 5,
    text: "We furnished our entire villa with pieces from this gallery. The team's attention to detail—from the virtual design consultation to the white-glove delivery—was exceptional. The quality is unmatched in the region.",
    product: "Full Villa Collection",
    verified: true,
  },
  {
    id: 3,
    name: "Emma Richardson",
    location: "London, UK",
    avatar: "ER",
    rating: 5,
    text: "I was hesitant to buy a hand-knotted rug online, but the easy return policy gave me confidence. When it arrived, the colors were even more vibrant than photos. The 'Nordic Minimal' runner is the centerpiece of our hallway.",
    product: "Nordic Minimal Runner",
    verified: true,
  },
  {
    id: 4,
    name: "James Chen",
    location: "Singapore",
    avatar: "JC",
    rating: 5,
    text: "The craftsmanship on our custom-sized silk blend rug is extraordinary. We worked with their design team for weeks to get the exact color gradient. The result is a true work of art that transforms our dining room.",
    product: "Custom Silk Blend",
    verified: true,
  },
];

const StarRating = ({ rating = 5 }: { rating?: number }) => (
  <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className="h-5 w-5 fill-amber-400 text-amber-400"
        fill="currentColor"
      />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="relative bg-white rounded-2xl border border-stone-100 p-8 md:p-10 hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-200 transition-all duration-700"
  >
    <Quote className="absolute top-6 right-6 h-16 w-16 text-amber-100" />
    
    <div className="flex items-center gap-3 mb-6">
      <StarRating rating={testimonial.rating} />
      {testimonial.verified && (
        <span className="ml-2 flex items-center gap-1 text-xs text-emerald-600 font-medium">
          <User className="h-3.5 w-3.5" />
          Verified Purchase
        </span>
      )}
    </div>

    <blockquote className="text-lg md:text-xl text-stone-700 font-light leading-relaxed mb-8 relative z-10">
      &ldquo;{testimonial.text}&rdquo;
    </blockquote>

    <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center font-semibold text-amber-700 text-lg">
        {testimonial.avatar}
      </div>
      <div>
        <p className="font-semibold text-stone-900">{testimonial.name}</p>
        <p className="text-sm text-stone-500">{testimonial.location}</p>
        <p className="text-xs text-amber-600 font-medium mt-1">{testimonial.product}</p>
      </div>
    </div>
  </motion.div>
);

const Testimonials = () => {
  return (
    <section 
      className="py-20 md:py-32 bg-stone-50/30"
      aria-labelledby="testimonials-heading"
    >
      <div className="md:px-10 px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
            <span className="text-sm font-semibold text-amber-700">Trusted by 10,000+ Homes Worldwide</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium capitalize text-stone-950"
          >
            Stories from Our Clients
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground font-light mt-6 max-w-2xl mx-auto"
          >
            Real homes, real stories. Discover why discerning clients trust us for their most cherished spaces.
          </motion.p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-16 md:mt-20 text-center"
        >
          <p className="text-muted-foreground mb-6">Ready to find your perfect piece?</p>
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
          >
            Explore Collections
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
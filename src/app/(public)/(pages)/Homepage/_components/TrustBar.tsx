"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { trustItems } from "@/app/constant";



const TrustBar = () => {
  return (
    <section 
      className="py-12 md:py-16 relative overflow-hidden"
      aria-labelledby="trust-heading"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-from)_0%,transparent_70%)] from-amber-50/50 to-transparent" aria-hidden="true" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 bg-amber-100/30 rounded-full blur-3xl" aria-hidden="true" />
      
      <div className="relative md:px-10 px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
            <span className="text-sm font-semibold text-amber-700">Our Promise to You</span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950"
          >
            Five Pillars of Trust
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground font-light mt-4 max-w-2xl mx-auto"
          >
            Every decision we make is guided by these five commitments to you
          </motion.p>
        </motion.div>

        {/* Trust Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
          {trustItems?.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" aria-hidden="true" />
              
              {/* Top accent line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: item.accent }} aria-hidden="true" />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ background: `linear-gradient(135deg, ${item.accent.split(" to ")[0]}20, ${item.accent.split(" to ")[1]}20)` }}>
                    <item.icon className="h-8 w-8" strokeWidth={1.5} style={{ color: item.accent.split(" to ")[0] }} />
                  </div>
                  {/* Pulse ring on hover */}
                  <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: item.accent.split(" to ")[0] }} aria-hidden="true" />
                </div>

                {/* Title */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-amber-600 transition-colors duration-300"
                >
                  {item.title}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="text-muted-foreground text-sm md:text-base leading-relaxed"
                >
                  {item.description}
                </motion.p>

                {/* Bottom indicator */}
                <div className="mt-6 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link 
                    href={item.href}
                    className="flex items-center gap-1 text-xs font-medium transition-colors" 
                    style={{ color: item.accent.split(" to ")[0] }}
                  >
                    <span>Learn more</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ stroke: item.accent.split(" to ")[0] }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">Experience the difference of true craftsmanship</p>
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
          >
            Explore Collections
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
"use client";
import Image from "next/image";
import story from "../../../../../../public/story.png";
import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Leaf } from "lucide-react";

const Story = () => {
  return (
    <section className="" aria-labelledby="story-heading">
      <article className="grid grid-cols-1 md:grid-cols-2 md:px-10 px-6 gap-x-12 gap-y-16 items-center">
        {/* Image Column */}
        <div className="relative">
          <div className="absolute inset-0 bg-linear-to-br from-amber-100/50 to-amber-50/50 rounded-2xl blur-2xl" aria-hidden="true" />
          
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src={story}
              alt="Master artisans weaving traditional carpets in our workshop"
              priority={false}
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Decorative accent */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-amber-500/10 rounded-full blur-3xl" aria-hidden="true" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-300/10 rounded-full blur-3xl" aria-hidden="true" />
          </motion.div>

          {/* Floating trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="absolute bottom-6 left-6 right-6 md:absolute md:bottom-auto md:left-auto md:right-6 md:top-1/2 md:-translate-y-1/2 md:w-48 flex gap-3 justify-center md:flex-col"
            style={{ pointerEvents: "none" }}
          >
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-amber-500/10 border border-amber-100">
              <Sparkles className="h-5 w-5 text-amber-600" />
              <span className="text-sm font-semibold text-stone-900">Handcrafted</span>
            </div>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-amber-500/10 border border-amber-100">
              <Leaf className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-semibold text-stone-900">Natural Materials</span>
            </div>
          </motion.div>
        </div>

        {/* Content Column */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-col gap-6 max-w-xl mx-auto md:mx-0"
        >
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-0.5 bg-gradient-to-r from-amber-500 to-amber-300 rounded-full block"
            />
            <h2 className="text-sm md:text-base uppercase tracking-widest text-amber-700 font-medium">our story</h2>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium capitalize text-stone-950"
          >
            Where Tradition Meets Innovation
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-stone max-w-none"
          >
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed mb-6">
              For over three decades, we&apos;ve been curating the finest handcrafted carpets and rugs from master artisans around the world. Each piece tells a story of heritage, skill, and timeless beauty.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed text-justify">
              Our commitment to authenticity means working directly with weavers who have perfected their craft over generations, ensuring every thread reflects centuries of tradition.
            </p>
          </motion.div>

          {/* Heritage stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 md:gap-8 pt-6 border-t border-stone-100"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
                <span className="text-2xl font-bold text-amber-700">30+</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Years of Heritage</p>
                <p className="text-xs text-stone-400">Since 1994</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-700">50+</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Artisan Partners</p>
                <p className="text-xs text-stone-400">Worldwide</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center">
                <span className="text-2xl font-bold text-amber-700">100%</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Handcrafted</p>
                <p className="text-xs text-stone-400">Every Piece</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </article>
    </section>
  );
};

export default Story;
"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import craft from "../../../../../../public/craft.png";
import Stamp from "@/app/(public)/ui/Stamp/Stamp";
import { Award, Gem } from "lucide-react";
import { qualityFeatures } from "@/app/constant";
import QualityBadge from "@/app/(public)/components/QualityBadge/QualityBadge";



const Craftmanship = () => {
  

  return (
    <section
      className="mt-10 bg-stone-50/50"
      aria-labelledby="craftmanship-heading"
    >
      <article className="grid grid-cols-1 md:grid-cols-2 md:px-10 px-6 gap-x-12 gap-y-16 items-center">
        {/* Image Column */}
        <div className="relative bg-red-900">
          <div
            className="absolute inset-0 bg-linear-to-br from-stone-100/50 to-amber-50/50 rounded-2xl blur-2xl"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src={craft}
              alt="Master artisan inspecting carpet quality during craftsmanship process"
              
              priority={false}
              className="object-cover relative"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {/* Decorative corner accents */}
            <div
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-stone-200/50 rounded-full blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute -top-6 -left-6 w-32 h-32 bg-amber-100/50 rounded-full blur-3xl"
              aria-hidden="true"
            />
          </motion.div>

          {/* Floating certification badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            className="absolute bottom-6 left-6 right-6 md:absolute md:bottom-auto md:left-auto md:right-6 md:top-1/2 md:-translate-y-1/2 md:w-52 flex gap-3 justify-center md:flex-col"
            style={{ pointerEvents: "none" }}
          >
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-stone-200/50 border border-stone-100">
              <Award className="h-5 w-5 text-amber-600" />
              <span className="text-sm font-semibold text-stone-900">
                Certified
              </span>
            </div>
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-stone-200/50 border border-stone-100">
              <Gem className="h-5 w-5 text-emerald-600" />
              <span className="text-sm font-semibold text-stone-900">
                Authentic
              </span>
            </div>
          </motion.div>
        </div>

        {/* Content Column */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="flex flex-col gap-6 max-w-xl mx-auto md:mx-0"
        >
          <div className="flex items-center gap-3">
            <motion.span
              initial={{ width: 0 }}
              whileInView={{ width: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-0.5 bg-linear-to-r from-stone-500 to-amber-300 rounded-full block"
            />
            <h2 className="text-sm md:text-base uppercase tracking-widest text-stone-600 font-medium">
              craftmanship
            </h2>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium capitalize text-stone-950"
          >
            Uncompromising Quality
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-stone max-w-none"
          >
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
              Every rug in our collection undergoes rigorous quality inspection.
              We examine each knot, every color blend, and the overall integrity
              to ensure it meets our exacting standards.
            </p>
          </motion.div>

          {/* Quality Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4"
            role="list"
            aria-label="Quality commitments"
          >
            {qualityFeatures?.map((feature, index) => (
              <QualityBadge
                key={feature.label}
                icon={feature.icon}
                label={feature.label}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </motion.div>

          {/* Heritage Stamps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-stone-100"
          >
            <Stamp header="100%" description="Hand-knotted" />
            <Stamp header="30+" description="Years Experience" />
            <Stamp header="50+" description="Artisan Partners" />
            <Stamp header="100%" description="Natural Materials" />
          </motion.div>
        </motion.div>
      </article>
    </section>
  );
};

export default Craftmanship;

"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, Heart, Shield, Award, Globe, Users, Leaf, Award as AwardIcon, Star } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";
import Button from "@/app/(public)/ui/Button/Button";
import { ArrowRight } from "lucide-react";
import { ValuesGrid } from "./ValuesGrid";
import { VisionGrid } from "./VisionGrid";

const values = [
  {
    icon: Sparkles,
    title: "Carefully Selected Materials",
    description: "We choose materials for their quality, texture, and suitability — from the finest wool and silk to natural dyes that age beautifully.",
    accent: "from-amber-500 to-amber-600",
  },
  {
    icon: AwardIcon,
    title: "Thoughtful Designs",
    description: "Our designs draw inspiration from traditional patterns, architectural details, and timeless interiors — bridging heritage and modern living.",
    accent: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Shield,
    title: "Skilled Craftsmanship",
    description: "We work with experienced artisans and trusted production partners in Nepal, where generations of expertise go into every knot and weave.",
    accent: "from-blue-500 to-blue-600",
  },
  {
    icon: AwardIcon,
    title: "Quality Assurance",
    description: "Every carpet undergoes rigorous inspection — from material selection and construction to finishing and color consistency — before it reaches you.",
    accent: "from-amber-500 to-amber-600",
  },
];

const commitments = [
  {
    icon: Heart,
    title: "Carefully Selected Materials",
    description: "We source only the finest wool, silk, and natural fibers — chosen for their quality, durability, and ability to age gracefully.",
  },
  {
    icon: Leaf,
    title: "Thoughtful Designs",
    description: "Our designs bridge heritage and modernity, drawing from traditional patterns, architectural motifs, and timeless interiors.",
  },
  {
    icon: Users,
    title: "Skilled Craftsmanship",
    description: "We partner with experienced artisans and trusted workshops in Nepal, where generations of expertise go into every piece.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every carpet undergoes rigorous inspection — from materials and construction to finishing and color consistency.",
  },
];

const stats = [
  { label: "Years of Heritage", value: "30+", icon: Award },
  { label: "Artisan Partners", value: "50+", icon: Users },
  { label: "Countries Served", value: "50+", icon: Globe },
  { label: "Sustainable Practices", value: "100%", icon: Leaf },
];

const visionItems = [
  {
    icon: Star,
    title: "Trusted Global Brand",
    description: "To be recognized worldwide for quality, craftsmanship, and distinctive design.",
  },
  {
    icon: Users,
    title: "Empower Artisans",
    description: "Create sustainable opportunities for skilled artisans and preserve traditional carpet-making.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Champion eco-friendly materials and ethical production methods.",
  },
  {
    icon: Heart,
    title: "Timeless Treasures",
    description: "Create pieces that become cherished heirlooms, passed down through generations.",
  },
];

const AboutPage = () => {
  return (
    <section className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-50" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4KPGcgZmlxsbD0iI2Y1OWUwYiIgZmlsbC1vcGFjaXR5PSIwLjAzIj4KPHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTQgdjRoLTR2Mmg0djQ2aDI2LTRoLTR2LTRoLTR2LTR6em0wLTMwVjBoLTJ2NGgtNHYwYWMwZDQ2LTQyeiIgLz4KPC9nPjwvZz4KPC9zdm4%3D')" style={{ opacity: 0.5 }} />
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 py-20 md:py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6"
            >
              <span className="text-sm font-semibold text-amber-700">About Us</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-stone-950 tracking-tight leading-[1.1] mb-6"
            >
              Timeless Craftsmanship. <br />
              <span className="font-medium">Inspired by Heritage.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="text-lg md:text-xl lg:text-xl font-light text-stone-600 leading-relaxed mb-10 max-w-3xl mx-auto"
            >
              We believe a carpet is more than a decorative piece. It is an expression of culture, craftsmanship, comfort and timeless beauty.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-amber-50 border border-amber-100"
            >
              <span className="text-sm font-semibold text-amber-700">Made in Nepal. Inspired by Heritage. Crafted for the World.</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-16 flex items-center justify-center gap-8 md:gap-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 rounded-2xl bg-amber-50 flex items-center justify-center">
                  <stat.icon className="h-8 w-8 md:h-10 md:w-10 text-amber-600" strokeWidth={1.5} />
                </div>
                <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-amber-600">{stat.value}</p>
                <p className="text-sm text-stone-500 uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-32 bg-white">
        <div className="md:px-10 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl blur-2xl" aria-hidden="true" />
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100/50 to-amber-200/50" />
                    <div className="relative h-full w-full bg-stone-100 flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                          <Users className="h-12 w-12 text-amber-600" />
                        </div>
                        <p className="font-serif text-2xl font-medium text-stone-950">Rooted in Nepal</p>
                        <p className="text-stone-600 mt-2">Where generations of artisans craft each piece</p>
                      </div>
                    </div>
                  </div>
                </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="space-y-6"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
                    <span className="text-sm font-semibold text-amber-700">Our Story</span>
                  </div>
                  <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950 mb-6">
                    Rooted in Nepal, Inspired by Heritage
                  </h2>
                  <div className="prose prose-stone max-w-none space-y-4">
                    <p className="text-lg text-stone-600 font-light leading-relaxed">
                      Rooted in Nepal, our journey is shaped by a deep appreciation for traditional carpet-making and the people behind it. Nepal has a long-standing heritage of textile craftsmanship, where patience, skill and attention to detail are reflected in every creation.
                    </p>
                    <p className="text-lg text-stone-600 font-light leading-relaxed">
                      We work with experienced artisans and carefully selected Nepalese producers to bring thoughtfully crafted carpets and prayer rugs to customers around the world. By combining traditional techniques with refined contemporary design, we aim to preserve the character of handmade craftsmanship while creating pieces suited to modern living.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 mt-6 pt-6 border-t border-stone-100">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                      <Leaf className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-medium text-stone-950">Sustainable Practices</p>
                      <p className="text-sm text-stone-500">Natural materials, ethical production</p>
                    </div>
                    <div className="flex items-center gap-2 ml-auto">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                        <Globe className="h-5 w-5 text-amber-600" />
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-stone-950">Global Reach</p>
                        <p className="text-sm text-stone-500">Serving 50+ countries</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
          </section>

          {/* Our Commitment */}
          <section className="py-20 md:py-32 bg-stone-50/50">
            <div className="md:px-10 px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="max-w-5xl mx-auto"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
                    <span className="text-sm font-semibold text-amber-700">Our Commitment</span>
                  </div>
                  <TitleHeader title="Our Commitment to Quality" className="text-3xl md:text-4xl lg:text-5xl" />
                  <AnimateParagraph
                    paragraph="Every carpet deserves attention beyond its appearance. From material selection and design to finishing and quality inspection, we focus on the details that define a lasting product."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                  {commitments.map((commitment, index) => (
                    <motion.article
                      key={commitment.title}
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
                      <div className="relative z-10 flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <commitment.icon className="h-7 w-7 text-amber-600" strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-stone-950 text-lg mb-2">{commitment.title}</h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">{commitment.description}</p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </motion.div>
              </div>
            </section>

            {/* Our Values */}
            <section className="py-20 md:py-32 bg-white">
              <div className="md:px-10 px-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="max-w-5xl mx-auto"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
                      <span className="text-sm font-semibold text-emerald-700">Our Values</span>
                    </div>
                    <TitleHeader title="Our Values" className="text-3xl md:text-4xl lg:text-5xl" />
                    <AnimateParagraph
                      paragraph="Our collection is built around four pillars that guide every decision we make — from material sourcing to the final stitch."
                    />
                  </motion.div>

                  <ValuesGrid values={values} />
                </motion.div>
              </div>
            </section>

            {/* Our Vision */}
                <section className="py-20 md:py-32 bg-stone-50/50">
                  <div className="md:px-10 px-6">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="max-w-5xl mx-auto"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                        className="max-w-3xl mx-auto text-center mb-16 md:mb-20"
                      >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 mb-6">
                          <span className="text-sm font-semibold text-amber-700">Our Vision</span>
                        </div>
                        <TitleHeader title="Our Vision" className="text-3xl md:text-4xl lg:text-5xl" />
                        <AnimateParagraph
                          paragraph="Our vision is to build a trusted international carpet brand recognised for quality, craftsmanship and distinctive design — while creating opportunities for skilled artisans and preserving the value of traditional carpet-making."
                        />
                      </motion.div>

                      <VisionGrid vision={visionItems} />

                      {/* CTA */}
                      <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.6 }}
                        className="text-center mt-16"
                      >
                        <p className="text-muted-foreground mb-6">Made with care. Inspired by heritage. Created to be treasured.</p>
                        <Link
                          href="/shop"
                          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-amber-600 text-white font-semibold text-base hover:bg-amber-700 hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-300"
                        >
                          Explore Our Collection
                          <ArrowRight className="h-5 w-5" />
                        </Link>
                      </motion.div>
                    </motion.div>
                </div>
            </section>
        </section>
    );
  };

export default AboutPage;
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, Gem, Shield, CheckCircle2, Search } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const authenticityFeatures = [
  {
    icon: Gem,
    title: "Handcrafted Authenticity",
    description: "Every rug is 100% handmade by master artisans using traditional techniques passed down through generations.",
    accent: "from-amber-500 to-amber-600",
  },
  {
    icon: Award,
    title: "Certified Materials",
    description: "Only the finest wool, silk, and natural dyes sourced from verified suppliers. Each material is tested for quality and authenticity.",
    accent: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Shield,
    title: "Verified Provenance",
    description: "Every rug comes with a certificate of authenticity detailing its origin, materials, knot count, and artisan information.",
    accent: "from-blue-500 to-blue-600",
  },
  {
    icon: CheckCircle2,
    title: "Lifetime Authenticity Guarantee",
    description: "If we ever misrepresent a piece, we'll refund 100% of your purchase price, no questions asked.",
    accent: "from-emerald-500 to-emerald-600",
  },
];

const certificateDetails = [
  "Rug title, origin, and category",
  "Dimensions and knot count (KPSI)",
  "Materials: wool, silk, cotton, or blend",
  "Natural dyes used and color palette",
  "Knot type (Persian, Turkish, etc.)",
  "Artisan or workshop information",
  "Date of completion",
  "Unique certificate number for verification",
];

const AuthenticityPage = () => {
  return (
    <section className="min-h-screen bg-stone-50 py-20 md:py-32">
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
            <span className="text-sm font-semibold text-amber-700">Authenticity Guaranteed</span>
          </div>
          <TitleHeader title="Authenticity Guaranteed" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="Every rug in our collection is 100% authentic and handcrafted. We stand behind every piece with a lifetime authenticity guarantee."
          />
        </motion.div>

        {/* Authenticity Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {authenticityFeatures.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" aria-hidden="true" />
                
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: feature.accent }} aria-hidden="true" />
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ background: `linear-gradient(135deg, ${feature.accent.split(" to ")[0]}20, ${feature.accent.split(" to ")[1]}20)` }}>
                      <feature.icon className="h-8 w-8" strokeWidth={1.5} style={{ color: feature.accent.split(" to ")[0] }} />
                    </div>
                    <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: feature.accent.split(" to ")[0] }} aria-hidden="true" />
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-amber-600 transition-colors duration-300"
                  >
                    {feature.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-muted-foreground text-sm md:text-base leading-relaxed"
                  >
                    {feature.description}
                  </motion.p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Certificate of Authenticity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-50 to-amber-100 border-b border-stone-100 px-6 md:px-8 py-6 md:px-8 md:py-8">
              <div className="flex items-center gap-3 mb-4">
                <Award className="h-8 w-8 text-amber-600" />
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-950">Certificate of Authenticity</h2>
                  <p className="text-muted-foreground mt-1">Every rug over QAR 1,000 includes a detailed certificate of authenticity</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  {certificateDetails.map((detail, index) => (
                    <motion.div
                      key={detail}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-stone-700">{detail}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8 bg-stone-50 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-stone-950">Verify Your Certificate</p>
                    <p className="text-sm text-muted-foreground">Enter your certificate number to verify authenticity</p>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter certificate number"
                      className="px-4 py-3 rounded-xl border border-stone-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none w-64"
                    />
                    <button className="px-6 py-3 bg-amber-600 text-white font-semibold rounded-xl hover:bg-amber-700 transition-colors">
                      Verify
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Lifetime Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-8 md:p-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-6">
              <Shield className="h-8 w-8 text-emerald-600" strokeWidth={1.5} />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-stone-950 mb-4">
              Lifetime Authenticity Guarantee
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              If we ever misrepresent a piece, we&apos;ll refund 100% of your purchase price, no questions asked. This guarantee is valid for the lifetime of the rug.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>100% Money Back</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Lifetime Valid</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>No Questions Asked</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AuthenticityPage;
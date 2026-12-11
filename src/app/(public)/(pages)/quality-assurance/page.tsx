"use client";
import React from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle, Gem, Award, Search, ClipboardCheck } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const qualitySteps = [
  {
    number: "01",
    icon: Search,
    title: "Material Verification",
    description: "We verify the authenticity and quality of all materials - wool, silk, cotton, and natural dyes - before they enter our workshop.",
    accent: "linear-gradient(90deg, #10b981, #059669)",
  },
  {
    number: "02",
    icon: Gem,
    title: "Craftsmanship Inspection",
    description: "Master weavers examine every knot, pattern alignment, and color consistency. Each rug must meet our exacting standards.",
    accent: "linear-gradient(90deg, #f59e0b, #d97706)",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "27-Point Inspection",
    description: "Every rug undergoes a rigorous 27-point inspection covering knot density, pattern accuracy, color consistency, edges, and structural integrity.",
    accent: "linear-gradient(90deg, #3b82f6, #2563eb)",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Certification & Documentation",
    description: "Each rug receives a certificate of authenticity detailing origin, materials, knot count, artisan information, and inspection results.",
    accent: "linear-gradient(90deg, #8b5cf6, #7c3aed)",
  },
];

const guarantees = [
  {
    icon: Shield,
    title: "Lifetime Quality Guarantee",
    description: "If any manufacturing defect appears, we'll repair or replace your rug at no cost, for the lifetime of the piece.",
  },
  {
    icon: Gem,
    title: "Authenticity Guaranteed",
    description: "Every rug is 100% authentic and handcrafted. If we ever misrepresent a piece, we'll refund 100% of your purchase price.",
  },
  {
    icon: Award,
    title: "Color Fastness Guarantee",
    description: "Natural dyes are tested for colorfastness. If colors fade prematurely under normal use, we'll restore or replace the rug.",
  },
];

const QualityAssurancePage = () => {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
            <span className="text-sm font-semibold text-emerald-700">Our Commitment</span>
          </div>
          <TitleHeader title="Quality Assurance" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="Every rug undergoes rigorous inspection before it reaches your home. Our commitment to quality is uncompromising."
          />
        </motion.div>

        {/* Quality Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualitySteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" aria-hidden="true" />
                
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: step.accent }} aria-hidden="true" />
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ background: `linear-gradient(135deg, #10b98120, #10b98110)` }}>
                      <step.icon className="h-8 w-8 text-emerald-600" strokeWidth={1.5} />
                    </div>
                    <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: "#10b981" }} aria-hidden="true" />
                  </div>

                  <span className="text-xs font-bold text-emerald-600 tracking-widest uppercase mb-3 block">{step.number}</span>
                  
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-emerald-600 transition-colors duration-300"
                  >
                    {step.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-muted-foreground text-sm md:text-base leading-relaxed"
                  >
                    {step.description}
                  </motion.p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>

        {/* Guarantees */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
              <span className="text-sm font-semibold text-emerald-700">Our Guarantees</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-stone-950"
            >
              Our Guarantees to You
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground font-light mt-4 max-w-2xl mx-auto"
            >
              We stand behind every piece with guarantees that reflect our confidence in our craftsmanship.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guarantees.map((guarantee, index) => (
              <motion.div
                key={guarantee.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-700"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" aria-hidden="true" />
                
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: "linear-gradient(90deg, #10b981, #059669)" }} aria-hidden="true" />
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500" style={{ background: "linear-gradient(135deg, #10b98120, #10b98110)" }}>
                      <guarantee.icon className="h-8 w-8 text-emerald-600" strokeWidth={1.5} />
                    </div>
                    <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: "#10b981" }} aria-hidden="true" />
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-emerald-600 transition-colors duration-300"
                  >
                    {guarantee.title}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-muted-foreground text-sm md:text-base leading-relaxed"
                  >
                    {guarantee.description}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-6">Experience the difference of true craftsmanship</p>
          <a 
            href="/shop" 
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 text-white font-semibold text-base hover:bg-emerald-700 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300"
          >
            Explore Collections
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default QualityAssurancePage;
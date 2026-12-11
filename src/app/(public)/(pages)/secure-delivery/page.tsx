"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Truck, Shield, Box, Clock, CheckCircle } from "lucide-react";
import TitleHeader from "@/app/(public)/ui/TitleHeader/TitleHeader";
import AnimateParagraph from "@/app/(public)/ui/AnimateParagraph/AnimateParagraph";

const deliveryFeatures = [
  {
    icon: Truck,
    title: "Careful Packaging",
    description: "Each rug is wrapped in acid-free tissue paper, rolled (never folded), and secured in a custom-fit protective tube or box.",
    accent: "from-amber-500 to-amber-600",
  },
  {
    icon: Shield,
    title: "Fully Insured Shipping",
    description: "Every order is fully insured from our workshop to your door. If anything happens in transit, we'll replace it at no cost.",
    accent: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Box,
    title: "Premium Packaging",
    description: "Rugs are wrapped in acid-free tissue, rolled around a sturdy core, and placed in a custom-fit protective tube or reinforced box.",
    accent: "from-blue-500 to-blue-600",
  },
  {
    icon: Clock,
    title: "Tracked & Timed Delivery",
    description: "All orders include real-time tracking and require a signature upon delivery. You'll receive updates at every stage.",
    accent: "from-violet-500 to-violet-600",
  },
];

const shippingInfo = [
  { region: "Qatar", time: "2-3 business days", cost: "Free over QAR 500" },
  { region: "GCC Countries", time: "5-7 business days", cost: "Free over QAR 500" },
  { region: "Middle East", time: "7-10 business days", cost: "Free over QAR 500" },
  { region: "International", time: "7-14 business days", cost: "Calculated at checkout" },
];

const SecureDeliveryPage = () => {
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
            <span className="text-sm font-semibold text-amber-700">Shipping & Delivery</span>
          </div>
          <TitleHeader title="Secure Delivery" className="text-3xl md:text-4xl lg:text-5xl" />
          <AnimateParagraph
            paragraph="Every rug is carefully packaged and delivered to your door with the utmost care and security."
          />
        </motion.div>

        {/* Delivery Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-5xl mx-auto mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryFeatures.map((feature, index) => (
              <motion.div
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Shipping Info Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-white rounded-2xl border border-stone-100 overflow-hidden">
            <div className="p-6 md:p-8 border-b border-stone-100">
              <h2 className="font-serif text-2xl md:text-3xl font-medium text-stone-950 mb-2">Shipping Times & Costs</h2>
              <p className="text-muted-foreground mt-2">All orders include real-time tracking and insurance</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-500 uppercase tracking-wider">Region</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-500 uppercase tracking-wider">Delivery Time</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-stone-500 uppercase tracking-wider">Shipping Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {shippingInfo.map((info, index) => (
                    <tr key={info.region} className="hover:bg-stone-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-stone-900">{info.region}</td>
                      <td className="px-6 py-4 text-stone-600">{info.time}</td>
                      <td className="px-6 py-4 font-medium text-amber-600">{info.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
          <p className="text-muted-foreground mb-6">Ready to experience secure delivery?</p>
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

export default SecureDeliveryPage;
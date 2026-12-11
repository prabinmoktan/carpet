"use client";
import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface VisionItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

interface VisionGridProps {
  vision: VisionItem[];
}

export const VisionGrid = ({ vision }: VisionGridProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {vision.map((item, index) => (
        <motion.article
          key={item.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-100 transition-all duration-700"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: "linear-gradient(90deg, #f59e0b, #d97706)" }} aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <item.icon className="h-7 w-7 text-amber-600" strokeWidth={1.5} />
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Check className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-amber-600 transition-colors duration-300"
            >
              {item.title}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed"
            >
              {item.description}
            </motion.p>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
};
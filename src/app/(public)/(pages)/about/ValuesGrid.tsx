"use client";
import React from "react";
import { motion } from "framer-motion";

interface ValueItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  accent: string;
}

interface ValuesGridProps {
  values: ValueItem[];
}

export const ValuesGrid = ({ values }: ValuesGridProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {values.map((value, index) => (
        <motion.article
          key={value.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="group relative p-6 md:p-8 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-700"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-linear-to-r group-hover:w-full transition-all duration-500" style={{ background: `linear-gradient(90deg, ${value.accent.split(" to ")[0]}, ${value.accent.split(" to ")[1]})` }} aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <value.icon className="h-7 w-7 text-amber-600" strokeWidth={2} />
              </div>
              <div className="absolute inset-0 rounded-2xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ borderColor: value.accent.split(" to ")[0] }} aria-hidden="true" />
            </div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-lg md:text-xl font-medium text-stone-950 mb-3 group-hover:text-amber-600 transition-colors duration-300"
            >
              {value.title}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed"
            >
              {value.description}
            </motion.p>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
};
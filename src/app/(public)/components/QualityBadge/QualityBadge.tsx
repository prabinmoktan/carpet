// import { motion } from "framer-motion";
// import { CheckCircle2 } from "lucide-react";

// const QualityBadge = ({
//   icon: Icon,
//   label,
//   description,
//   delay = 0,
// }: {
//   icon: React.ComponentType<{ className?: string }>;
//   label: string;
//   description: string;
//   delay?: number;
// }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 30 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     viewport={{ once: true, margin: "-50px" }}
//     transition={{ duration: 0.5, delay: 0.3 + delay, ease: "easeOut" }}
//     className="group relative p-2 rounded-2xl bg-white border border-stone-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-100 transition-all duration-500"
//   >
//     <div className="absolute inset-0 bg-linear-to-br from-amber-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
//     <div className="relative z-10 flex items-start gap-4">
//       <div className="shrink-0 w-14 h-14 rounded-xl bg-linear-to-br from-amber-100 to-amber-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
//         <Icon className="h-7 w-7 text-amber-700" />
//       </div>

//       <h3 className="font-semibold text-stone-900 text-lg">{label}</h3>

//       <div className="absolute top-4 right-0 w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
//         <CheckCircle2 className="h-5 w-5 text-amber-600" />
//       </div>
     
//     </div>
//     <span>
//     <p className="text-sm text-muted-foreground mt-1 leading-relaxed  text-wrap">
//         {description}
//       </p>
//     </span>
//   </motion.div>
// );

// export default QualityBadge;

"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";

interface QualityBadgeProps {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  description: string;
  delay?: number;
}

const QualityBadge = ({ icon: Icon, label, description, delay = 0 }: QualityBadgeProps) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay: 0.2 + delay, ease: "easeOut" }}
    className="group relative h-full rounded-2xl border border-amber-700/20 bg-linear-to-b from-white to-stone-50 p-1.5 transition-all duration-500 hover:-translate-y-1 hover:border-amber-600/50 hover:shadow-xl hover:shadow-amber-900/10"
  >
    {/* Inner frame: echoes the golden border of a prayer mat */}
    <div className="flex h-full flex-col items-center rounded-xl border border-amber-700/10 px-2 py-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-600/40 bg-amber-50 text-amber-700 transition-colors duration-500 group-hover:bg-amber-700 group-hover:text-white">
        <Icon className="h-7 w-7" strokeWidth={1.5} />
      </span>

      <h3 className="mt-6 font-cinzel text-base font-semibold uppercase tracking-[0.15em] text-stone-900">
        {label}
      </h3>

      {/* Gold rule that widens on hover */}
      <span className="my-4 h-px w-8 bg-amber-600/60 transition-all duration-500 group-hover:w-16" />

      <p className="text-sm leading-relaxed text-stone-600">{description}</p>
    </div>
  </motion.article>
);

export default QualityBadge;
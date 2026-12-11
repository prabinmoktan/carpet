"use client";
import { useState, useEffect } from "react";
import { ChevronDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "../../../../../../public/herosection.png";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const route= useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxOffset = scrollY * 0.3;

  return (
    <section className="relative h-[90vh] min-h-175 overflow-hidden">
      {/* Background Layer */}
      <div className="absolute inset-0" style={{ transform: `translateY(${parallaxOffset}px)` }}>
        <Image 
          src={heroImage} 
          alt="Luxury handcrafted carpet in elegant interior" 
          fill 
          priority 
          className="object-cover"
          sizes="100vw"
        />
        
        {/* Sophisticated gradient overlay - less dark, more atmospheric */}
        <div className="absolute inset-0 bg-linear-to-b 
          from-black/20 via-black/10 to-black/40" />
        
        {/* Subtle radial glow for depth */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 h-100 bg-amber-500/5 rounded-full blur-3xl opacity-30" aria-hidden="true" />
      </div>

      {/* Content Layer */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6 md:px-8 z-10">
        {/* Floating accent badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8 flex items-center justify-center gap-2"
        >
          <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span className="text-xs font-medium text-white/80 tracking-widest uppercase">New Collection 2025</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-serif font-light text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white tracking-tight leading-[1.1] mb-6 max-w-5xl text-shadow-lg"
        >
          Timeless Elegance, <br className="hidden md:block" />
          <span className="font-medium">Handcrafted Excellence</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-white/80 text-base md:text-lg lg:text-xl font-light leading-relaxed mb-10 max-w-2xl"
        >
          Discover our curated collection of luxury carpets and rugs, where traditional craftsmanship meets contemporary design
        </motion.p>

        {/* Primary CTA - Glass variant like Watch Our Story was */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
        <button className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 hover:border-white/30 text-white/90 hover:text-white font-medium text-sm transition-all duration-300" 
        onClick={()=>route.push('/shop')}>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            <span className="font-bold">Explore Collection</span>
          </button>
        </motion.div>

        {/* Secondary CTA - Minimal text button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8"
        >
          
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <ChevronDown className="w-5 h-5 text-white/60 animate-bounce" />
          <span className="text-xs text-white/50 tracking-widest uppercase">Scroll to Explore</span>
        </div>
      </motion.div>

      {/* Stats Bar - appears on scroll */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: scrollY > 100 ? 1 : 0, y: scrollY > 100 ? 0 : 20 }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-8 md:gap-16 px-6"
        style={{ pointerEvents: "none" }}
      >
        {[
          { label: "30+", desc: "Years Heritage", id:1 },
          { label: "50+", desc: "Artisan Partners", id:2 },
          { label: "100%", desc: "Handcrafted", id:3 },
          { label: "50+", desc: "Countries Served",id:4 },
        ].map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: scrollY > 100 ? 1 : 0, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 * i }}
            className="text-center"
          >
            <div className="font-serif font-bold text-3xl md:text-4xl text-white tracking-tight">{stat.label}</div>
            <div className="text-xs text-white/60 tracking-widest uppercase mt-1">{stat.desc}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Anchor } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: imgY }}>
        <Image
          src="https://images.unsplash.com/photo-1502482895-86ef7d986aab?auto=format&fit=crop&w=2000&q=80"
          alt="Winter Harbor, Maine at dawn"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/40 via-navy/50 to-navy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-transparent to-navy/30" />
      </motion.div>

      {/* Corner brackets — desktop only */}
      <div className="absolute top-32 left-8 hidden lg:block z-10 pointer-events-none">
        <div className="w-12 h-12 border-t border-l border-gold/40" />
      </div>
      <div className="absolute top-32 right-8 hidden lg:block z-10 pointer-events-none">
        <div className="w-12 h-12 border-t border-r border-gold/40" />
      </div>
      <div className="absolute bottom-24 left-8 hidden lg:block z-10 pointer-events-none">
        <div className="w-12 h-12 border-b border-l border-gold/40" />
      </div>
      <div className="absolute bottom-24 right-8 hidden lg:block z-10 pointer-events-none">
        <div className="w-12 h-12 border-b border-r border-gold/40" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center max-w-5xl mx-auto px-6"
        style={{ y: textY }}
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <Anchor size={14} className="text-gold/70" />
          <span className="text-[11px] tracking-luxury text-gold/80 uppercase">
            Winter Harbor, Maine · Est. 1952
          </span>
          <Anchor size={14} className="text-gold/70" />
        </motion.div>

        {/* Ornament */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 justify-center mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <div className="w-1 h-1 bg-gold/60 rotate-45" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-white text-balance leading-tight mb-6"
          style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
        >
          Maine Lobster,{" "}
          <em className="italic text-gold not-italic font-bold">
            Straight
          </em>{" "}
          <br className="hidden sm:block" />
          from the Harbor
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Wild-caught by independent lobstermen, never farmed. Packed live and
          delivered overnight — restaurant quality at your table.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/shop"
            className="group flex items-center gap-3 bg-gold text-navy font-semibold px-8 py-4 text-sm tracking-wide hover:bg-gold-light transition-colors duration-300"
          >
            Shop Now
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/our-story"
            className="group flex items-center gap-3 border border-white/30 text-white px-8 py-4 text-sm tracking-wide hover:border-gold/60 hover:text-gold transition-colors duration-300"
          >
            Our Story
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Free shipping badge */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.95 }}
          className="mt-8 text-xs text-white/40 tracking-wide"
        >
          Free overnight shipping on orders over $150
        </motion.p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}

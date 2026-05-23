"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Anchor } from "lucide-react";

export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2000&q=75"
          alt="Maine coastline"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/40" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Anchor size={16} className="text-gold/60" />
            <span className="text-[11px] tracking-luxury text-gold/70 uppercase">
              Ready to Order?
            </span>
            <Anchor size={16} className="text-gold/60" />
          </div>

          <h2
            className="font-display font-bold text-white text-balance mb-5"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Your Finest Meal Is{" "}
            <span className="text-gold italic">One Order Away</span>
          </h2>

          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Whether it&rsquo;s dinner for two or a gift for someone special —
            Winter Harbor Lobster delivers the real Maine experience overnight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/shop"
              className="group flex items-center gap-3 bg-gold text-navy font-semibold px-10 py-4 text-sm tracking-wide hover:bg-gold-light transition-colors duration-300"
            >
              Order Today
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/for-chefs"
              className="group flex items-center gap-3 border border-white/30 text-white px-10 py-4 text-sm tracking-wide hover:border-gold/50 hover:text-gold transition-colors duration-300"
            >
              Wholesale Inquiry
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <p className="mt-8 text-xs text-white/30 tracking-wide">
            Free overnight shipping on orders over $150 · Gift notes available
          </p>
        </motion.div>
      </div>
    </section>
  );
}

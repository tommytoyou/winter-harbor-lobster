"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

export function FishermenQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-navy relative overflow-hidden" ref={ref}>
      {/* Background texture */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=2000&q=40"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden
        />
        <div className="absolute inset-0 bg-navy/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] max-w-md overflow-hidden order-2 lg:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
              alt="Captain Sarah Meserve, Winter Harbor lobsterman"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-white font-display font-semibold text-lg">Captain Sarah Meserve</p>
              <p className="text-gold/70 text-sm">Third-Generation Lobsterman</p>
              <p className="text-white/40 text-xs mt-0.5">Winter Harbor, Maine · 28 years</p>
            </div>
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <Quote size={40} className="text-gold/30 mb-6" />

            <blockquote
              className="font-display text-white leading-snug mb-8 text-balance"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}
            >
              &ldquo;We pull these traps at dawn. By dinner time, they&rsquo;re on your table.
              That&rsquo;s not a shipping promise — that&rsquo;s a way of life we&rsquo;ve
              lived for three generations.&rdquo;
            </blockquote>

            <div className="h-px w-12 bg-gold/50 mb-6" />

            <div className="space-y-4">
              <p className="text-white/60 text-sm leading-relaxed">
                Each morning before sunrise, our lobstermen motor out past Schoodic Point
                into the open Gulf of Maine. They work their traps the same way their grandparents
                did — with respect for the sea and the livelihood it provides.
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                By the time you sit down for dinner, those same lobsters are packed in
                our facility, surrounded in cold packs, and heading your way overnight.
                Nothing in between. Nothing but the best.
              </p>
            </div>

            {/* Small stats */}
            <div className="mt-10 grid grid-cols-3 gap-6 pt-10 border-t border-white/10">
              {[
                { num: "18", label: "Boats in our network" },
                { num: "Dawn", label: "Every harvest, daily" },
                { num: "48hrs", label: "Max age at delivery" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display text-gold font-bold text-xl mb-1">{s.num}</div>
                  <div className="text-white/40 text-xs leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Waves, Package, Clock, Users } from "lucide-react";

const reasons = [
  {
    icon: Waves,
    num: "01",
    title: "Wild-Caught, Every Time",
    body: "Every lobster is pulled fresh from the cold Gulf of Maine by our network of independent lobstermen. We have never served a farmed lobster and never will.",
  },
  {
    icon: Clock,
    num: "02",
    title: "Overnight to Your Door",
    body: "Traps pulled at dawn. Lobsters packed live by noon. On your doorstep the next morning. That&rsquo;s our promise — and we keep it.",
  },
  {
    icon: Package,
    num: "03",
    title: "Gift-Ready Packaging",
    body: "Our branded gift boxes arrive presentation-ready with a care card, suggested recipes, and a handwritten note option. Perfect for birthdays, holidays, and celebrations.",
  },
  {
    icon: Users,
    num: "04",
    title: "Three Generations of Trust",
    body: "Since 1952, Winter Harbor families have built relationships with the same lobstermen. You know who caught your lobster — and they know you appreciate it.",
  },
];

export function WhySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-navy" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-4">
            The Difference
          </p>
          <h2 className="font-display font-bold text-white text-balance"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Why Winter Harbor Lobster
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
            <div className="w-1 h-1 bg-gold/60 rotate-45" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
          </div>
        </motion.div>

        {/* Two-column: image + reasons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden group"
          >
            <Image
              src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
              alt="Fresh Maine lobster"
              fill
              className="object-cover img-hover-scale"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            {/* Stat overlay */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="grid grid-cols-3 gap-3">
                {[
                  { num: "70+", label: "Years" },
                  { num: "100%", label: "Wild-Caught" },
                  { num: "1-2 Day", label: "Delivery" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-navy/80 backdrop-blur-sm border border-gold/20 p-3 text-center"
                  >
                    <div className="font-display text-gold font-bold text-lg leading-none">{s.num}</div>
                    <div className="text-white/60 text-[10px] tracking-wide mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Reasons */}
          <div className="space-y-8">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <motion.div
                  key={r.num}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-5 group"
                >
                  <div className="shrink-0">
                    <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:border-gold/60 group-hover:bg-gold/5 transition-all duration-300">
                      <Icon size={20} className="text-gold/70 group-hover:text-gold transition-colors" />
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-luxury text-gold/50 uppercase mb-1">
                      {r.num}
                    </div>
                    <h3 className="font-display font-semibold text-white text-xl mb-2">
                      {r.title}
                    </h3>
                    <p
                      className="text-white/55 text-sm leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: r.body }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

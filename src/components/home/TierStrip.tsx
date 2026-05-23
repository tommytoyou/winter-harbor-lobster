"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

const tiers = [
  {
    roman: "I",
    name: "Winter Harbor Lobster",
    tagline: "Entry Luxury",
    desc: "The everyday extraordinary. Premium wild-caught Maine lobster for home cooks, gifting, and quality-first restaurants at an accessible price point.",
    price: "From $75",
    href: "/",
    internal: true,
    active: true,
    accent: "#D4AF77",
  },
  {
    roman: "II",
    name: "Winter Harbor Red",
    tagline: "Reserve",
    desc: "Selecta red lobsters, culled for size and shell quality. For discerning tables and fine restaurants who accept nothing less than extraordinary.",
    price: "From $195",
    href: "https://winter-harbor-red-lobster.vercel.app/",
    internal: false,
    active: false,
    accent: "#C9A055",
  },
  {
    roman: "III",
    name: "Winter Harbor Blue",
    tagline: "Ultra Premium",
    desc: "Rare blue lobsters, one in a million from Maine's cold waters. Six rejected for every one accepted. The world's finest tables — and now yours.",
    price: "From $450",
    href: "https://winter-harbor-blue-lobsters-website.vercel.app/",
    internal: false,
    active: false,
    accent: "#7A9AB0",
  },
];

export function TierStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-navy-deep" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-4">
            The Winter Harbor Family
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
          >
            One Heritage, Three Tiers
          </h2>
          <p className="text-white/50 text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Every tier in the Winter Harbor family shares the same Maine harbor,
            the same fishermen, and the same uncompromising commitment to wild-caught quality.
          </p>
        </motion.div>

        {/* Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => {
            const cardClass = `block p-8 border transition-all duration-500 group h-full relative overflow-hidden ${
              tier.active
                ? "border-gold/40 bg-gold/5"
                : "border-white/10 hover:border-white/25 bg-navy/40 hover:bg-navy/60"
            }`;

            const inner = (
              <>
                {tier.active && (
                  <div
                    className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: `linear-gradient(to right, transparent, ${tier.accent}60, transparent)` }}
                  />
                )}
                <div
                  className="text-5xl font-display font-bold mb-4 opacity-20"
                  style={{ color: tier.accent }}
                >
                  {tier.roman}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="text-[10px] tracking-luxury uppercase font-medium"
                    style={{ color: tier.accent }}
                  >
                    Tier {tier.roman} · {tier.tagline}
                  </span>
                  {tier.active && (
                    <span className="text-[9px] bg-gold/20 text-gold px-2 py-0.5 tracking-luxury uppercase">
                      You Are Here
                    </span>
                  )}
                </div>
                <h3 className="font-display font-semibold text-white text-xl mb-3">
                  {tier.name}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{tier.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-lg" style={{ color: tier.accent }}>
                    {tier.price}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/40 group-hover:text-white/70 transition-colors">
                    {tier.active ? "Explore" : "Visit"}
                    <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </>
            );

            return (
              <motion.div
                key={tier.roman}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {tier.internal ? (
                  <Link href={tier.href} className={cardClass}>
                    {inner}
                  </Link>
                ) : (
                  <a href={tier.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                    {inner}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

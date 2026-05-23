"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Anchor } from "lucide-react";

const values = [
  {
    title: "Wild-Caught, Always",
    body: "We have never sold a farmed lobster. Every lobster in our operation was caught by an independent lobsterman in the cold waters of the Gulf of Maine. That is a promise we have kept since day one.",
  },
  {
    title: "Independent Fishermen First",
    body: "We don't own boats. We partner with 18 independent lobstermen who have worked these waters for generations. When you buy from us, you support them directly.",
  },
  {
    title: "Transparency at Every Step",
    body: "We can tell you which boat caught your lobster, on which morning, and from which harbor. That traceability isn't a marketing point — it's the natural result of relationships we've spent 70 years building.",
  },
  {
    title: "Accessible Luxury",
    body: "Winter Harbor Lobster was founded on a simple belief: the finest Maine lobster shouldn't require a reservation at a Michelin-starred restaurant. It should be on your table, tonight.",
  },
];

const milestones = [
  { year: "1952", event: "Robert Chadwick founds Winter Harbor Lobster Co. with two local lobstermen" },
  { year: "1968", event: "Overnight shipping program launches — one of the first in Maine" },
  { year: "1985", event: "Second generation takes over; lobsterman network expands to 12 boats" },
  { year: "2004", event: "Winter Harbor Red brand established for premium-grade catches" },
  { year: "2019", event: "Third generation joins; sustainability commitments formalized" },
  { year: "2024", event: "Winter Harbor Blue launched for ultra-premium rare blue lobsters" },
];

export function OurStoryContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  const storyInView = useInView(storyRef, { once: true, margin: "-80px" });
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });
  const timelineInView = useInView(timelineRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero */}
      <div ref={heroRef} className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1502482895-86ef7d986aab?auto=format&fit=crop&w=2000&q=75"
            alt="Winter Harbor, Maine"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Anchor size={14} className="text-gold/70" />
              <span className="text-[11px] tracking-luxury text-gold/70 uppercase">
                Winter Harbor, Maine · Est. 1952
              </span>
            </div>
            <h1
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Our Story
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Founding Story */}
      <section className="py-20 lg:py-28" ref={storyRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-4">
                The Beginning
              </p>
              <h2
                className="font-display font-bold text-white mb-6"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                A Harbor, a Handshake, and a Promise
              </h2>
              <div className="space-y-4 text-white/60 text-base leading-relaxed">
                <p>
                  In the summer of 1952, Robert Chadwick walked down to the docks at Winter Harbor
                  and made a deal with two lobstermen he&rsquo;d known since childhood. He would
                  handle the shipping and the customers. They would handle the lobsters. The price
                  would be fair, the quality unimpeachable, and the partnership permanent.
                </p>
                <p>
                  Seventy-two years later, those same families are still fishing. Their boats are
                  newer. Their traps are more. But the handshake agreement is exactly the same —
                  just between their grandchildren and ours.
                </p>
                <p>
                  We are not a faceless seafood operation. We are a family company with deep roots
                  in a small Maine harbor, selling the finest lobster in the world to people who
                  care where their food comes from.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80"
                  alt="Lobsterman at work in Winter Harbor"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden lg:block">
                <div className="bg-navy-mid border border-gold/30 p-6 w-48">
                  <div className="font-display text-gold text-3xl font-bold">1952</div>
                  <div className="text-white/50 text-xs mt-1">Year Founded</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Family Tier Positioning */}
      <section className="py-16 bg-navy-mid border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-4">
              Where We Fit
            </p>
            <h2
              className="font-display font-bold text-white mb-6"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              The Entry Point to the Winter Harbor Family
            </h2>
            <p className="text-white/55 text-base leading-relaxed mb-8">
              Winter Harbor Lobster is Tier I — the most accessible tier in our three-brand family.
              We believe in luxury without pretension. The same Maine waters. The same fishermen.
              A price that makes a great lobster dinner possible for anyone who values quality.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://winter-harbor-red-lobster.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 hover:text-gold transition-colors flex items-center gap-2"
              >
                Explore Tier II — Winter Harbor Red
                <ArrowRight size={13} />
              </a>
              <span className="text-white/20 hidden sm:block">·</span>
              <a
                href="https://winter-harbor-blue-lobsters-website.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/50 hover:text-gold transition-colors flex items-center gap-2"
              >
                Explore Tier III — Winter Harbor Blue
                <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28" ref={valuesRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              What We Stand For
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                className="p-8 border border-white/8 bg-navy-mid/50"
              >
                <div className="h-px w-8 bg-gold/60 mb-5" />
                <h3 className="font-display font-semibold text-white text-xl mb-3">{v.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-navy-deep" ref={timelineRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              70+ Years
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Our History
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                className="flex gap-8 pb-10 last:pb-0 relative"
              >
                <div className="shrink-0 flex flex-col items-center">
                  <div className="w-px flex-1 bg-gold/20 absolute top-0 bottom-0 left-[2.25rem]" />
                  <div className="relative z-10 w-4 h-4 bg-gold/30 border border-gold/50 rotate-45 shrink-0 mt-1" />
                </div>
                <div className="pb-2">
                  <div className="font-display text-gold font-bold text-xl mb-1">{m.year}</div>
                  <p className="text-white/60 text-sm leading-relaxed">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy border-t border-gold/10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-display text-white text-2xl lg:text-3xl font-semibold mb-4">
            Taste the Heritage
          </p>
          <p className="text-white/50 text-sm mb-8">
            Every lobster carries 70 years of trust. Order yours today.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-gold text-navy font-semibold px-10 py-4 text-sm tracking-wide hover:bg-gold-light transition-colors duration-300"
          >
            Shop Now
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}

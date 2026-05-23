"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "live-lobster-1-25",
    name: "Live Maine Lobster",
    weight: "1.25 lb · Select Grade",
    price: "$79",
    label: "Best Seller",
    desc: "The classic Maine experience. Pulled fresh from cold Atlantic waters, packed live and delivered overnight. Perfect for steaming or boiling at home.",
    image: "https://images.unsplash.com/photo-1544551763-8dd44758c2dd?auto=format&fit=crop&w=800&q=80",
    href: "/shop",
  },
  {
    id: "harbor-gift-set",
    name: "The Harbor Gift Set",
    weight: "2 Live Lobsters + Sides",
    price: "$195",
    label: "Most Gifted",
    desc: "Two choice 1.25 lb lobsters, drawn butter, a bag of Maine sea salt, and our heirloom recipe card — all in our branded gift box.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
    href: "/shop",
  },
  {
    id: "lobster-tails",
    name: "Fresh Lobster Tails",
    weight: "Two 6 oz Tails",
    price: "$89",
    label: "Chef Favorite",
    desc: "Pre-split, restaurant-ready tails from the same day's catch. Grillable, broilable, and extraordinary in butter-poached preparations.",
    image: "https://images.unsplash.com/photo-1559231880-84a7e0f2d55a?auto=format&fit=crop&w=800&q=80",
    href: "/shop",
  },
];

export function ProductHighlights() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-navy-mid" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              The Collection
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Featured Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-gold/80 hover:text-gold transition-colors text-sm tracking-wide"
          >
            View Full Shop
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-navy border border-white/5 hover:border-gold/20 transition-all duration-500 overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover img-hover-scale"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] tracking-luxury bg-gold text-navy px-3 py-1 uppercase font-semibold">
                    {p.label}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-gold/60 tracking-wide mb-1">{p.weight}</div>
                <h3 className="font-display font-semibold text-white text-xl mb-2">{p.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">{p.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl text-gold font-bold">{p.price}</span>
                  <Link
                    href={p.href}
                    className="text-sm text-white/60 hover:text-gold transition-colors flex items-center gap-1 group/link"
                  >
                    View Details
                    <ArrowRight size={13} className="transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const items = [
  "Wild-Caught",
  "Never Farmed",
  "Same-Day Harvest",
  "Overnight Delivery",
  "Gift-Ready",
  "Third-Generation Fishermen",
  "100% Maine",
  "Restaurant Quality",
];

const repeated = [...items, ...items, ...items];

export function MarqueeStrip() {
  return (
    <div className="border-y border-gold/20 bg-navy-mid py-4 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-4 mx-4">
            <span className="text-[11px] tracking-luxury text-gold/70 uppercase font-medium">
              {item}
            </span>
            <span className="w-1 h-1 bg-gold/40 rotate-45 inline-block" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ShoppingBag, Check, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  weight: string;
  price: number;
  priceDisplay: string;
  label: string;
  labelColor: string;
  category: string;
  desc: string;
  details: string[];
  image: string;
}

const products: Product[] = [
  {
    id: "live-1-25",
    name: "Live Maine Lobster",
    weight: "1.25 lb · Select Grade",
    price: 79,
    priceDisplay: "$79",
    label: "Best Seller",
    labelColor: "bg-gold text-navy",
    category: "live",
    desc: "The quintessential Maine lobster experience. Pulled fresh from our lobstermen's traps, packed live in cold packs, and delivered overnight.",
    details: ["Approximately 1.25 lbs", "Wild-caught Gulf of Maine", "Packed live with cold packs", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1544551763-8dd44758c2dd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "live-1-5",
    name: "Live Maine Lobster",
    weight: "1.5 lb · Premium Grade",
    price: 89,
    priceDisplay: "$89",
    label: "Premium",
    labelColor: "bg-burgundy text-white",
    category: "live",
    desc: "A larger, meatier lobster for the guest who wants a little more. The same impeccable quality at a more generous size.",
    details: ["Approximately 1.5 lbs", "Wild-caught Gulf of Maine", "Hand-selected for size", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "lobster-tails",
    name: "Fresh Lobster Tails",
    weight: "Two 6 oz Tails",
    price: 89,
    priceDisplay: "$89",
    label: "Chef Favorite",
    labelColor: "bg-navy-light text-gold border border-gold/30",
    category: "tails",
    desc: "Pre-split, restaurant-ready tails. Grillable, broilable, and extraordinary poached in drawn butter. Same-day harvest, overnight to you.",
    details: ["Two 6 oz tails", "Pre-split for easy cooking", "Same-day harvest", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1559231880-84a7e0f2d55a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "shucked-meat",
    name: "Shucked Lobster Meat",
    weight: "8 oz · Claw & Knuckle",
    price: 79,
    priceDisplay: "$79",
    label: "Ready to Cook",
    labelColor: "bg-gold/20 text-gold border border-gold/40",
    category: "tails",
    desc: "Hand-picked claw and knuckle meat, ready for lobster rolls, pasta, chowder, and more. The easiest way to cook with Maine lobster.",
    details: ["8 oz claw & knuckle meat", "Hand-picked daily", "No shell work required", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "harbor-gift-set",
    name: "The Harbor Gift Set",
    weight: "2 Live Lobsters + Sides",
    price: 195,
    priceDisplay: "$195",
    label: "Most Gifted",
    labelColor: "bg-gold text-navy",
    category: "gifts",
    desc: "Two choice 1.25 lb lobsters, a jar of drawn butter, Maine sea salt, heirloom recipe card — all in our branded gift box. Arrives gift-ready.",
    details: ["Two 1.25 lb live lobsters", "Drawn butter & Maine sea salt", "Heirloom recipe card", "Branded gift box with care card"],
    image: "https://images.unsplash.com/photo-1611164002026-d27dcc951e82?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tail-meat-combo",
    name: "Tail & Meat Combo",
    weight: "2 Tails + 4 oz Shucked Meat",
    price: 145,
    priceDisplay: "$145",
    label: "Surf & Turf",
    labelColor: "bg-burgundy text-white",
    category: "gifts",
    desc: "Two fresh tails for grilling and four ounces of hand-picked claw meat for your starter or lobster salad. A complete lobster dinner.",
    details: ["Two 6 oz fresh tails", "4 oz hand-picked claw meat", "Recipe suggestions included", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "maine-feast-box",
    name: "The Maine Feast Box",
    weight: "4 Live Lobsters + Full Sides",
    price: 345,
    priceDisplay: "$345",
    label: "Family Celebration",
    labelColor: "bg-gold text-navy",
    category: "multi",
    desc: "Four choice lobsters, enough drawn butter, a full pound of Maine sea salt, four lobster bibs, shell crackers, and a step-by-step guide. Dinner for four, sorted.",
    details: ["Four 1.25 lb live lobsters", "Full sides kit for four", "Shell crackers & bibs included", "Gift box with personalized note"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "family-pack",
    name: "The Captain's Pack",
    weight: "6 Live Lobsters",
    price: 449,
    priceDisplay: "$449",
    label: "Best Value",
    labelColor: "bg-navy-light text-gold border border-gold/30",
    category: "multi",
    desc: "Six 1.25 lb live lobsters for large gatherings. Our best per-lobster price. Perfect for celebrations, lobster boils, and backyard feasts.",
    details: ["Six 1.25 lb live lobsters", "Best price per lobster", "Cold-pack lined shipping box", "Overnight delivery"],
    image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80",
  },
];

const categories = [
  { key: "all", label: "All Products" },
  { key: "live", label: "Live Lobsters" },
  { key: "tails", label: "Tails & Meat" },
  { key: "gifts", label: "Gift Sets" },
  { key: "multi", label: "Multi-Packs" },
];

function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button
      onClick={handleAdd}
      className={`w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold tracking-wide transition-all duration-300 ${
        added
          ? "bg-green-700/80 text-white"
          : "bg-gold text-navy hover:bg-gold-light"
      }`}
    >
      {added ? (
        <>
          <Check size={15} />
          Added to Order
        </>
      ) : (
        <>
          <ShoppingBag size={15} />
          Add to Cart
        </>
      )}
    </button>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-navy border border-white/5 hover:border-gold/20 transition-all duration-500 flex flex-col overflow-hidden"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover img-hover-scale"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
        <div className="absolute top-4 left-4">
          <span className={`text-[10px] tracking-luxury px-3 py-1 uppercase font-semibold ${product.labelColor}`}>
            {product.label}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="text-xs text-gold/60 tracking-wide mb-1">{product.weight}</div>
        <h3 className="font-display font-semibold text-white text-lg mb-2">{product.name}</h3>
        <p className="text-white/50 text-sm leading-relaxed mb-4 flex-1">{product.desc}</p>

        <ul className="space-y-1.5 mb-5">
          {product.details.map((d) => (
            <li key={d} className="flex items-center gap-2 text-xs text-white/40">
              <span className="w-1 h-1 bg-gold/50 rotate-45 inline-block shrink-0" />
              {d}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between mb-4">
          <span className="font-display text-2xl text-gold font-bold">{product.priceDisplay}</span>
          <span className="text-xs text-white/30">per order</span>
        </div>

        <AddToCartButton product={product} />
      </div>
    </motion.div>
  );
}

export function ShopContent() {
  const [activeCategory, setActiveCategory] = useState("all");
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered = activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Page Header */}
      <div className="bg-navy-deep border-b border-white/5 py-16 lg:py-20" ref={headerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              The Collection
            </p>
            <h1
              className="font-display font-bold text-white mb-4"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
            >
              Shop Winter Harbor Lobster
            </h1>
            <p className="text-white/55 text-base leading-relaxed">
              Wild-caught Maine lobster in every form — live, tails, shucked meat,
              and curated gift sets. Every order ships overnight, packed live.
            </p>
            <p className="text-gold/60 text-sm mt-3 flex items-center gap-2">
              <span className="w-1 h-1 bg-gold/60 rotate-45 inline-block" />
              Free overnight shipping on orders over $150
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="sticky top-20 z-30 bg-navy/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`shrink-0 px-5 py-2 text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === cat.key
                    ? "bg-gold text-navy font-semibold"
                    : "text-white/60 hover:text-white border border-white/10 hover:border-white/25"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Gift Sets CTA */}
        {(activeCategory === "all" || activeCategory === "gifts") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-16 p-10 lg:p-14 bg-navy-mid border border-gold/20 text-center"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              Corporate & Bulk Gifting
            </p>
            <h2 className="font-display font-bold text-white text-2xl lg:text-3xl mb-4">
              Sending More Than One Gift?
            </h2>
            <p className="text-white/55 max-w-xl mx-auto text-sm leading-relaxed mb-6">
              We offer custom branded gift programs for corporate clients, event planners,
              and anyone sending 10+ gifts. Custom notes, branded packaging, and volume
              pricing available.
            </p>
            <Link
              href="/for-chefs"
              className="inline-flex items-center gap-2 border border-gold/50 text-gold px-8 py-3 text-sm tracking-wide hover:bg-gold/10 transition-colors duration-200"
            >
              Inquire About Bulk Orders
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}

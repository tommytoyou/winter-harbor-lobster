"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Anchor, Menu, X, ShoppingBag, ChevronDown, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/shop", label: "Shop" },
  { href: "/the-harvest", label: "The Harvest" },
  { href: "/for-chefs", label: "For Chefs" },
];

const tiers = [
  {
    label: "Winter Harbor Lobster",
    tier: "Tier I · Entry Luxury",
    href: "/",
    internal: true,
    color: "#D4AF77",
  },
  {
    label: "Winter Harbor Red",
    tier: "Tier II · Reserve",
    href: "https://winter-harbor-red-lobster.vercel.app/",
    internal: false,
    color: "#C9A96E",
  },
  {
    label: "Winter Harbor Blue",
    tier: "Tier III · Ultra Premium",
    href: "https://winter-harbor-blue-lobsters-website.vercel.app/",
    internal: false,
    color: "#7A8FA0",
  },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tierOpen, setTierOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setTierOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <Anchor
                size={22}
                className="text-gold transition-transform duration-500 group-hover:rotate-12"
              />
              <div>
                <div className="font-display text-base font-semibold tracking-wide text-white leading-none">
                  Winter Harbor
                </div>
                <div className="text-gold text-[10px] tracking-luxury uppercase leading-none mt-0.5">
                  Lobster · Est. 1952
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative text-sm tracking-wide transition-colors duration-200 group ${
                      active ? "text-gold" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}

              {/* Tier Switcher */}
              <div className="relative">
                <button
                  onClick={() => setTierOpen((o) => !o)}
                  className="flex items-center gap-1.5 text-sm text-gold/80 hover:text-gold transition-colors duration-200 border border-gold/30 hover:border-gold/60 rounded px-3 py-1.5"
                >
                  <span className="tracking-wide">The Family</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${tierOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {tierOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setTierOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-72 bg-navy-mid border border-gold/20 shadow-2xl shadow-black/40 z-20 overflow-hidden"
                      >
                        <div className="p-3 border-b border-white/5">
                          <p className="text-[10px] tracking-luxury text-white/40 uppercase">
                            Winter Harbor Family
                          </p>
                        </div>
                        {tiers.map((t) => {
                          const itemClass = `flex items-center justify-between px-4 py-3 transition-colors duration-200 group ${
                            t.internal ? "bg-gold/5 hover:bg-gold/10" : "hover:bg-white/5"
                          }`;
                          const itemInner = (
                            <>
                              <div>
                                <div className="text-sm font-medium" style={{ color: t.color }}>
                                  {t.label}
                                </div>
                                <div className="text-[11px] text-white/40 mt-0.5">{t.tier}</div>
                              </div>
                              {t.internal && (
                                <span className="text-[10px] text-gold/60 tracking-luxury uppercase border border-gold/30 px-2 py-0.5">
                                  Active
                                </span>
                              )}
                            </>
                          );
                          return t.internal ? (
                            <Link
                              key={t.label}
                              href={t.href}
                              onClick={() => setTierOpen(false)}
                              className={itemClass}
                            >
                              {itemInner}
                            </Link>
                          ) : (
                            <a
                              key={t.label}
                              href={t.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setTierOpen(false)}
                              className={itemClass}
                            >
                              {itemInner}
                            </a>
                          );
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Right: Cart + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-white/70 hover:text-gold transition-colors duration-200"
                aria-label="Open cart"
              >
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-gold text-navy text-[10px] font-bold rounded-full flex items-center justify-center"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>

              <button
                onClick={() => setMobileOpen((o) => !o)}
                className="lg:hidden p-2 text-white/70 hover:text-white transition-colors"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-navy flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
              <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <Anchor size={20} className="text-gold" />
                <span className="font-display text-sm font-semibold">Winter Harbor Lobster</span>
              </Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-white/70">
                <X size={22} />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-3 text-2xl font-display font-semibold transition-colors ${
                      pathname === link.href ? "text-gold" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-8 pt-8 border-t border-white/10"
              >
                <p className="text-[11px] tracking-luxury text-white/40 uppercase mb-4">
                  The Winter Harbor Family
                </p>
                {tiers.map((t) => {
                  const mobileItemClass = "flex items-center justify-between py-2.5 group";
                  const mobileItemInner = (
                    <>
                      <span className="text-sm" style={{ color: t.color }}>{t.label}</span>
                      <span className="text-[10px] text-white/30">{t.tier}</span>
                    </>
                  );
                  return t.internal ? (
                    <Link
                      key={t.label}
                      href={t.href}
                      onClick={() => setMobileOpen(false)}
                      className={mobileItemClass}
                    >
                      {mobileItemInner}
                    </Link>
                  ) : (
                    <a
                      key={t.label}
                      href={t.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className={mobileItemClass}
                    >
                      {mobileItemInner}
                    </a>
                  );
                })}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-navy-mid border-l border-gold/20 flex flex-col"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div>
                  <h2 className="font-display text-lg font-semibold">Your Order</h2>
                  <p className="text-xs text-white/40 mt-0.5">
                    {totalItems} {totalItems === 1 ? "item" : "items"}
                  </p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-2 text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingBag size={40} className="text-white/20 mb-4" />
                    <p className="text-white/50 font-display">Your cart is empty</p>
                    <p className="text-white/30 text-sm mt-1">Add lobster to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 p-4 bg-navy/50 border border-white/5"
                      >
                        <div className="text-left flex-1">
                          <p className="text-sm font-medium text-white">{item.name}</p>
                          {item.weight && (
                            <p className="text-xs text-white/40 mt-0.5">{item.weight}</p>
                          )}
                          <p className="text-gold text-sm font-semibold mt-1">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                        <div className="flex flex-col items-end justify-between">
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-white/30 hover:text-burgundy transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold/40 hover:text-gold transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-sm w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 border border-white/20 flex items-center justify-center text-white/60 hover:border-gold/40 hover:text-gold transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-white/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Subtotal</span>
                    <span className="font-display text-lg text-white">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-white/30">
                    Free overnight shipping on orders over $150
                  </p>
                  <button className="w-full bg-gold text-navy font-semibold py-4 tracking-wide hover:bg-gold-light transition-colors duration-200 text-sm">
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

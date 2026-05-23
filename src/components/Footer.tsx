import Link from "next/link";
import { Anchor, MapPin, Phone, Mail } from "lucide-react";

const shopLinks = [
  { href: "/shop", label: "Live Lobsters" },
  { href: "/shop", label: "Fresh Tails" },
  { href: "/shop", label: "Gift Sets" },
  { href: "/shop", label: "Multi-Packs" },
];

const companyLinks = [
  { href: "/our-story", label: "Our Story" },
  { href: "/the-harvest", label: "The Harvest" },
  { href: "/for-chefs", label: "For Chefs" },
  { href: "/shop", label: "Shop All" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-deep border-t border-gold/15">
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-3 group mb-5">
              <Anchor
                size={20}
                className="text-gold transition-transform duration-500 group-hover:rotate-12"
              />
              <div>
                <div className="font-display text-base font-semibold text-white leading-none">
                  Winter Harbor
                </div>
                <div className="text-gold text-[10px] tracking-luxury uppercase leading-none mt-0.5">
                  Lobster · Est. 1952
                </div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              Wild-caught Maine lobster delivered overnight from our harbor to your
              table. Three generations of fishermen. One uncompromising standard.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5 text-sm text-white/40">
                <MapPin size={14} className="text-gold/60 mt-0.5 shrink-0" />
                <span>12 Harbor Way, Winter Harbor, ME 04693</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/40">
                <Phone size={14} className="text-gold/60 shrink-0" />
                <span>(207) 963-5540</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/40">
                <Mail size={14} className="text-gold/60 shrink-0" />
                <span>hello@winterharborlobster.com</span>
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-[11px] tracking-luxury text-gold/70 uppercase mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-px left-0 h-px w-0 bg-gold/50 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-[11px] tracking-luxury text-gold/70 uppercase mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200 relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-px left-0 h-px w-0 bg-gold/50 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            &copy; {year} Winter Harbor Lobster Co. All rights reserved.
          </p>
          <p className="text-white/20 text-xs tracking-wide">
            Wild-Caught · Never Farmed · Sustainably Harvested
          </p>
        </div>
      </div>
    </footer>
  );
}

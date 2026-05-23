"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Anchor, Check, ChefHat, Truck, Phone } from "lucide-react";

const benefits = [
  {
    icon: ChefHat,
    title: "Consistent, Graded Supply",
    body: "We supply the same grade, the same size, week after week. No surprises on delivery day. Your mise en place starts with predictability.",
  },
  {
    icon: Truck,
    title: "Custom Pack Configurations",
    body: "Order the quantities your menu demands — live lobsters by the dozen, tails by the case, shucked meat by the pound. We pack to your spec.",
  },
  {
    icon: Phone,
    title: "Dedicated Account Manager",
    body: "One point of contact who knows your kitchen, your volume, and your schedule. No call centers. No automated emails. Just a person who answers.",
  },
  {
    icon: Anchor,
    title: "Direct Lobsterman Relationships",
    body: "For prix fixe menus and tasting courses, we can introduce you directly to the lobstermen who caught your order. A story your guests will remember.",
  },
];

const pricingTiers = [
  {
    name: "Starter Program",
    volume: "12–48 lobsters / week",
    price: "From $65 per lobster",
    features: [
      "Weekly delivery schedule",
      "Select grade lobsters",
      "Overnight shipping included",
      "Dedicated account contact",
    ],
    highlight: false,
  },
  {
    name: "Volume Program",
    volume: "50–200 lobsters / week",
    price: "From $58 per lobster",
    features: [
      "2× weekly delivery",
      "Premium grade lobsters",
      "Custom pack configurations",
      "Priority allocation during peak",
      "Menu card co-branding available",
    ],
    highlight: true,
  },
  {
    name: "Partner Program",
    volume: "200+ lobsters / week",
    price: "Custom pricing",
    features: [
      "Daily delivery available",
      "Hand-selected for your spec",
      "Direct lobsterman sourcing",
      "Custom labeling & branding",
      "Dedicated harvest relationship",
      "Annual supply agreement",
    ],
    highlight: false,
  },
];

const testimonials = [
  {
    quote: "We've been sourcing from Winter Harbor Lobster for four years. Our Thursday lobster night is the most-booked night of the week. The consistency is what makes it work — I know exactly what's coming.",
    name: "Chef Marco Delacroix",
    restaurant: "Portside Brasserie, Portland ME",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote: "The account manager knows our kitchen's rhythm better than some of my line cooks. When we did a lobster tasting menu, they connected us with our lobsterman directly — Captain Meserve came in and spoke to our guests. Unforgettable.",
    name: "Chef Alicia Torres",
    restaurant: "Harbor & Vine, Bar Harbor ME",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=200&q=80",
  },
];

interface FormState {
  restaurantName: string;
  chefName: string;
  email: string;
  phone: string;
  weeklyVolume: string;
  message: string;
}

export function ChefsContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const benefitsRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const benefitsInView = useInView(benefitsRef, { once: true, margin: "-80px" });
  const pricingInView = useInView(pricingRef, { once: true, margin: "-80px" });
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: "-80px" });
  const formInView = useInView(formRef, { once: true, margin: "-60px" });

  const [form, setForm] = useState<FormState>({
    restaurantName: "",
    chefName: "",
    email: "",
    phone: "",
    weeklyVolume: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden" ref={heroRef}>
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=2000&q=75"
            alt="Professional kitchen with lobster"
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
              <ChefHat size={14} className="text-gold/70" />
              <span className="text-[11px] tracking-luxury text-gold/70 uppercase">
                Wholesale & Restaurant Program
              </span>
            </div>
            <h1
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              For Chefs
            </h1>
            <p className="text-white/60 text-lg mt-3 max-w-2xl">
              Consistent supply, graded quality, and a direct relationship with the
              lobstermen who catch your order.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Intro Strip */}
      <div className="bg-navy-mid border-b border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { num: "18", label: "Partner Lobstermen" },
              { num: "48hrs", label: "Max Harvest to Delivery" },
              { num: "Year-Round", label: "Consistent Supply" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-display text-gold text-3xl font-bold mb-1">{s.num}</div>
                <div className="text-white/50 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-20 lg:py-28" ref={benefitsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={benefitsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              The Program
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Built for Kitchens That Demand More
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div
                  key={b.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={benefitsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.09 }}
                  className="flex gap-5 p-8 bg-navy-mid border border-white/5 hover:border-gold/20 transition-colors duration-300"
                >
                  <div className="shrink-0 w-12 h-12 border border-gold/30 flex items-center justify-center">
                    <Icon size={20} className="text-gold/70" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-white text-lg mb-2">{b.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed">{b.body}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-20 lg:py-28 bg-navy-deep" ref={pricingRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              Volume Pricing
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Pricing That Scales With You
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
              All pricing is for whole live lobsters (1.25–1.5 lb). Tails and
              shucked meat priced separately. Contact us for custom specs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 40 }}
                animate={pricingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                className={`p-8 border flex flex-col relative overflow-hidden ${
                  tier.highlight
                    ? "border-gold/40 bg-gold/5"
                    : "border-white/10 bg-navy"
                }`}
              >
                {tier.highlight && (
                  <>
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <span className="text-[10px] tracking-luxury text-navy bg-gold px-2.5 py-1 uppercase font-semibold">
                        Most Popular
                      </span>
                    </div>
                  </>
                )}

                <div className="mb-6">
                  <h3 className="font-display font-bold text-white text-xl mb-1">{tier.name}</h3>
                  <p className="text-gold/70 text-xs tracking-wide">{tier.volume}</p>
                </div>

                <div className="mb-6">
                  <div className="font-display text-gold text-2xl font-bold">{tier.price}</div>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/60">
                      <Check size={14} className="text-gold/60 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#inquiry-form"
                  className={`w-full py-3 text-sm font-semibold tracking-wide text-center transition-colors duration-200 ${
                    tier.highlight
                      ? "bg-gold text-navy hover:bg-gold-light"
                      : "border border-gold/40 text-gold hover:bg-gold/10"
                  }`}
                >
                  Get Started
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28" ref={testimonialsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              Chef Testimonials
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              What Our Chefs Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.12 }}
                className="p-8 bg-navy-mid border border-white/5"
              >
                <div className="text-gold/30 text-4xl font-display mb-4">&ldquo;</div>
                <p className="text-white/70 text-sm leading-relaxed italic mb-6">{t.quote}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <div className="relative w-12 h-12 overflow-hidden rounded-full shrink-0">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{t.name}</div>
                    <div className="text-white/40 text-xs mt-0.5">{t.restaurant}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry-form"
        className="py-20 lg:py-28 bg-navy-mid border-t border-gold/10"
        ref={formRef}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={formInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              Get Started
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Wholesale Inquiry
            </h2>
            <p className="text-white/50 max-w-lg mx-auto mt-4 text-sm leading-relaxed">
              Fill out the form below and our wholesale team will be in touch within
              one business day to discuss your program.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center p-16 border border-gold/30 bg-gold/5"
            >
              <div className="w-14 h-14 bg-gold/20 border border-gold/40 flex items-center justify-center mx-auto mb-6">
                <Check size={24} className="text-gold" />
              </div>
              <h3 className="font-display text-white text-2xl font-semibold mb-3">
                Inquiry Received
              </h3>
              <p className="text-white/55 text-sm leading-relaxed max-w-sm mx-auto">
                Thank you for reaching out. Our wholesale team will contact you at
                the email provided within one business day.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={formInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-white/50 tracking-wide mb-2">
                    Restaurant Name *
                  </label>
                  <input
                    type="text"
                    name="restaurantName"
                    required
                    value={form.restaurantName}
                    onChange={handleChange}
                    placeholder="The Anchor House"
                    className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 tracking-wide mb-2">
                    Chef / Contact Name *
                  </label>
                  <input
                    type="text"
                    name="chefName"
                    required
                    value={form.chefName}
                    onChange={handleChange}
                    placeholder="Chef Jean Martin"
                    className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs text-white/50 tracking-wide mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="chef@restaurant.com"
                    className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 tracking-wide mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(207) 555-0100"
                    className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-white/50 tracking-wide mb-2">
                  Estimated Weekly Volume *
                </label>
                <select
                  name="weeklyVolume"
                  required
                  value={form.weeklyVolume}
                  onChange={handleChange}
                  className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors appearance-none"
                >
                  <option value="" className="bg-navy">Select volume range</option>
                  <option value="12-48" className="bg-navy">12–48 lobsters / week</option>
                  <option value="50-100" className="bg-navy">50–100 lobsters / week</option>
                  <option value="100-200" className="bg-navy">100–200 lobsters / week</option>
                  <option value="200+" className="bg-navy">200+ lobsters / week</option>
                  <option value="custom" className="bg-navy">Custom / let&apos;s discuss</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-white/50 tracking-wide mb-2">
                  Tell Us About Your Kitchen & Needs
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What occasions do you serve lobster for? Any special grading requirements? Preferred delivery days?"
                  className="w-full bg-navy border border-white/15 text-white text-sm px-4 py-3 placeholder-white/20 focus:outline-none focus:border-gold/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gold text-navy font-semibold px-12 py-4 text-sm tracking-wide hover:bg-gold-light transition-colors duration-300 disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Submit Inquiry"}
                {!submitting && <ArrowRight size={15} />}
              </button>

              <p className="text-white/30 text-xs">
                We respond to all wholesale inquiries within one business day.
              </p>
            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Anchor, Clock, Truck, Leaf } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Clock,
    time: "4:00 AM",
    title: "Boats Leave the Dock",
    body: "Before sunrise, our lobstermen motor out of Winter Harbor. The Gulf of Maine is cold, even in summer. That cold is what makes the lobster.",
  },
  {
    num: "02",
    icon: Anchor,
    time: "6:00–10:00 AM",
    title: "Traps Are Hauled",
    body: "Each lobsterman works their territory, hauling traps, culling the catch, and returning undersized or egg-bearing lobsters to the sea. Every lobster landed meets strict size standards.",
  },
  {
    num: "03",
    icon: Clock,
    time: "10:30 AM",
    title: "Boats Return to Harbor",
    body: "The morning's catch is brought directly to our facility at the harbor. No middle steps, no holding tanks. Within minutes of coming off the boat.",
  },
  {
    num: "04",
    icon: Leaf,
    time: "11:00 AM",
    title: "Grading & Quality Check",
    body: "Every lobster is inspected for shell hardness, size, and vitality. We reject any lobster that doesn't meet our standards. The bar is high, intentionally.",
  },
  {
    num: "05",
    icon: Truck,
    time: "1:00 PM",
    title: "Packed & Shipped",
    body: "Lobsters are packed live in our branded boxes with cold packs, seaweed, and breathable lining. They're handed to overnight carriers by early afternoon.",
  },
  {
    num: "06",
    icon: Clock,
    time: "Next Morning",
    title: "At Your Door",
    body: "Your lobster arrives at your door before noon the following day. Still alive. Still cold. Still perfect. From trap to table in under 48 hours.",
  },
];

const fishermen = [
  {
    name: "Captain Sarah Meserve",
    years: "28 years lobstering",
    boat: "F/V Morning Light",
    quote: "I pull the same traps my father pulled. The sea is the same. The lobster is the same. The only thing that's changed is the phone I use to tell you they're coming.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Captain Tom Brewer",
    years: "34 years lobstering",
    boat: "F/V Blue Rose",
    quote: "I've seen lobstermen come and go. The ones who stick around are the ones who take care of the bottom. You don't over-harvest. You don't take the shorts. You leave it better than you found it.",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=700&q=80",
  },
];

const sustainabilityPoints = [
  {
    title: "Strict Size Limits",
    body: "Maine law requires lobsters to be above a minimum size. Our lobstermen hold themselves to an even stricter standard.",
  },
  {
    title: "V-Notched Females Protected",
    body: "Egg-bearing females are returned to the sea with a V-notch in their tail — a marker that protects them from being caught again for life.",
  },
  {
    title: "Trap Limits Respected",
    body: "Each lobsterman is allocated a limited number of traps. We don't push for more. Sustainable yield is the foundation of our business.",
  },
  {
    title: "No Trawling, Ever",
    body: "Every lobster is taken individually from a trap, one at a time. No nets. No trawls. No bycatch. This is the most selective fishing method in existence.",
  },
];

export function HarvestContent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const fishermenRef = useRef<HTMLDivElement>(null);
  const sustainRef = useRef<HTMLDivElement>(null);

  const stepsInView = useInView(stepsRef, { once: true, margin: "-60px" });
  const fishermenInView = useInView(fishermenRef, { once: true, margin: "-80px" });
  const sustainInView = useInView(sustainRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-navy pt-20">
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=2000&q=75"
            alt="Lobster boats in Winter Harbor at dawn"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/15" />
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
                Trap to Table
              </span>
            </div>
            <h1
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              The Harvest
            </h1>
            <p className="text-white/60 text-lg mt-3 max-w-xl">
              From the cold waters of the Gulf of Maine to your table in under 48 hours.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Trap to Table Timeline */}
      <section className="py-20 lg:py-28" ref={stepsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={stepsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              The Journey
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              From Trap to Your Table
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mt-4 text-sm leading-relaxed">
              This is the full story of what happens between the moment a trap is hauled
              and the moment you sit down to eat.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 40 }}
                  animate={stepsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="p-8 bg-navy-mid border border-white/5 hover:border-gold/20 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] tracking-luxury text-gold/50 uppercase">{step.num}</span>
                    <span className="text-xs text-gold/60 border border-gold/20 px-2 py-0.5">{step.time}</span>
                  </div>
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center mb-4">
                    <Icon size={18} className="text-gold/70" />
                  </div>
                  <h3 className="font-display font-semibold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{step.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fishermen Profiles */}
      <section className="py-20 lg:py-28 bg-navy-deep" ref={fishermenRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={fishermenInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-3">
              The People
            </p>
            <h2
              className="font-display font-bold text-white"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              Meet Our Lobstermen
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {fishermen.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 40 }}
                animate={fishermenInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.15 }}
                className="flex gap-6 p-8 bg-navy border border-white/5"
              >
                <div className="relative w-28 h-28 shrink-0 overflow-hidden">
                  <Image
                    src={f.image}
                    alt={f.name}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <div>
                  <div className="text-xs text-gold/60 mb-1">{f.boat}</div>
                  <h3 className="font-display font-semibold text-white text-xl mb-0.5">{f.name}</h3>
                  <p className="text-white/40 text-xs mb-4">{f.years}</p>
                  <p className="text-white/55 text-sm leading-relaxed italic">
                    &ldquo;{f.quote}&rdquo;
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={fishermenInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-center text-white/30 text-sm mt-10"
          >
            Plus 16 more lobstermen in our network — all independent, all family-run.
          </motion.p>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-20 lg:py-28" ref={sustainRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={sustainInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] tracking-luxury text-gold/70 uppercase mb-4">
                Our Commitment
              </p>
              <h2
                className="font-display font-bold text-white mb-6"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                Sustainability Isn&rsquo;t a Trend Here
              </h2>
              <p className="text-white/55 text-base leading-relaxed mb-8">
                Maine lobstermen have been practicing sustainable fishing for generations —
                not because it&rsquo;s fashionable, but because it&rsquo;s the only way to keep doing what
                they love. These waters are their livelihood and their inheritance.
              </p>

              <div className="space-y-6">
                {sustainabilityPoints.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={sustainInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex gap-4"
                  >
                    <div className="w-1.5 h-1.5 bg-gold/60 rotate-45 shrink-0 mt-2" />
                    <div>
                      <div className="text-white font-medium text-sm mb-1">{p.title}</div>
                      <div className="text-white/50 text-sm leading-relaxed">{p.body}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={sustainInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1555507036-ab794f4afe5e?auto=format&fit=crop&w=900&q=80"
                alt="Maine coast and lobster fishing"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-mid border-t border-gold/10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <p className="font-display text-white text-2xl lg:text-3xl font-semibold mb-4">
            Order Today&rsquo;s Catch
          </p>
          <p className="text-white/50 text-sm mb-8">
            Your lobster was probably still in the ocean this morning.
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

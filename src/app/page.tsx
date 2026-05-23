import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { MarqueeStrip } from "@/components/home/MarqueeStrip";
import { WhySection } from "@/components/home/WhySection";
import { ProductHighlights } from "@/components/home/ProductHighlights";
import { TierStrip } from "@/components/home/TierStrip";
import { FishermenQuote } from "@/components/home/FishermenQuote";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "Winter Harbor Lobster — Maine Lobster, Delivered",
  description:
    "Wild-caught Maine lobster from Winter Harbor's independent lobstermen. Premium live lobsters, fresh tails, and curated gift sets shipped overnight to your door.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <WhySection />
      <ProductHighlights />
      <TierStrip />
      <FishermenQuote />
      <FinalCTA />
    </>
  );
}

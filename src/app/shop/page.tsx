import type { Metadata } from "next";
import { ShopContent } from "@/components/shop/ShopContent";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Order live Maine lobsters, fresh tails, shucked meat, and curated gift sets. Free overnight shipping on orders over $150.",
};

export default function ShopPage() {
  return <ShopContent />;
}

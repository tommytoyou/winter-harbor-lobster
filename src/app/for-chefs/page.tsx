import type { Metadata } from "next";
import { ChefsContent } from "@/components/pages/ChefsContent";

export const metadata: Metadata = {
  title: "For Chefs",
  description:
    "Wholesale lobster programs for restaurants and culinary professionals. Volume pricing, consistent supply, and a direct relationship with Maine lobstermen.",
};

export default function ForChefsPage() {
  return <ChefsContent />;
}

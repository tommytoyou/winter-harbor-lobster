import type { Metadata } from "next";
import { HarvestContent } from "@/components/pages/HarvestContent";

export const metadata: Metadata = {
  title: "The Harvest",
  description:
    "From trap to table in under 48 hours. Learn how our lobstermen work and why the Winter Harbor way produces the freshest lobster in Maine.",
};

export default function HarvestPage() {
  return <HarvestContent />;
}

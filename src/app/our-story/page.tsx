import type { Metadata } from "next";
import { OurStoryContent } from "@/components/pages/OurStoryContent";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Since 1952, the Winter Harbor Lobster family has worked alongside Maine's independent lobstermen. Discover our heritage, values, and the people behind every catch.",
};

export default function OurStoryPage() {
  return <OurStoryContent />;
}

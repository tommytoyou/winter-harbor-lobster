import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Winter Harbor Lobster — Maine Lobster, Delivered",
    template: "%s | Winter Harbor Lobster",
  },
  description:
    "Wild-caught Maine lobster from Winter Harbor's independent lobstermen. Premium live lobsters, fresh tails, and curated gift sets. Overnight delivery to your door.",
  keywords: [
    "Maine lobster",
    "live lobster delivery",
    "fresh lobster",
    "lobster gift",
    "Winter Harbor",
    "wild caught lobster",
    "lobster tails",
    "seafood delivery",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Winter Harbor Lobster",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-navy text-white antialiased">
        <Providers>
          <Navigation />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

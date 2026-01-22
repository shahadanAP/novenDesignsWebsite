import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing | Noven Designs - Affordable Web Design Packages",
  description: "Transparent pricing for custom web design. Website packages starting at $700 (50% off). Image enhancement from $10/image. No hidden fees. Get your free quote today.",
  keywords: [
    "web design pricing",
    "affordable website cost",
    "website package price",
    "cheap web design",
    "budget website",
    "image enhancement pricing",
    "photo editing cost",
    "web development quote",
    "custom website price",
    "small business website cost",
  ],
  openGraph: {
    title: "Pricing | Noven Designs - Affordable Web Design Packages",
    description: "Website packages starting at $700. Image enhancement from $10/image. No hidden fees.",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

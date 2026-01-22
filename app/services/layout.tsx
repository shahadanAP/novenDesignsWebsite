import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Noven Designs - Web Design, Image Enhancement & More",
  description: "Professional web design, 4K image enhancement, SEO optimization, and branding services. Transform your business with a stunning online presence. 24h turnaround available.",
  keywords: [
    "web design services",
    "image enhancement service",
    "4K photo editing",
    "food photography editing",
    "product photo enhancement",
    "restaurant website design",
    "SEO services",
    "branding services",
    "website development",
    "mobile responsive design",
  ],
  openGraph: {
    title: "Services | Noven Designs - Web Design, Image Enhancement & More",
    description: "Professional web design, 4K image enhancement, SEO optimization, and branding services.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

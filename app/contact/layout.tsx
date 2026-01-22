import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Noven Designs - Get Your Free Quote",
  description: "Get in touch with Noven Designs for your web design project. Free quotes, 24h response time, and personalized service. Start your project today!",
  keywords: [
    "contact web designer",
    "web design quote",
    "hire web developer",
    "get website quote",
    "web design consultation",
    "free website quote",
    "website inquiry",
    "custom website request",
  ],
  openGraph: {
    title: "Contact Us | Noven Designs - Get Your Free Quote",
    description: "Get in touch for your web design project. Free quotes, 24h response time.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noven Designs | Affordable Custom Web Design & Development Agency",
  description: "Professional web design agency offering custom websites, SEO optimization, professional image enhancement, and branding services. Affordable prices starting at $700. 24h response time, 100% satisfaction guaranteed.",
  keywords: [
    "web design",
    "web development",
    "custom website",
    "affordable web design",
    "professional web design",
    "small business website",
    "responsive web design",
    "mobile-friendly website",
    "SEO optimization",
    "website development",
    "image enhancement",
    "photo editing service",
    "4K image enhancement",
    "food photography editing",
    "product photography",
    "restaurant website",
    "business website",
    "landing page design",
    "website redesign",
    "UI/UX design",
    "brand identity",
    "logo design",
    "digital marketing",
    "fast website",
    "modern website design",
    "Next.js website",
    "React website",
    "Noven Designs",
  ],
  authors: [{ name: "Noven Designs" }],
  creator: "Noven Designs",
  publisher: "Noven Designs",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Noven Designs",
    title: "Noven Designs | Affordable Custom Web Design & Development",
    description: "Professional web design agency. Custom websites starting at $700. Image enhancement, SEO, and branding services. 24h response, 100% satisfaction.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noven Designs | Affordable Custom Web Design",
    description: "Professional web design agency. Custom websites starting at $700. 24h response, 100% satisfaction guaranteed.",
  },
  alternates: {
    canonical: "https://novendesigns.com",
  },
  category: "Web Design",
  icons: {
    icon: "/Assets/novenDesignsFavIcon.svg",
    shortcut: "/Assets/novenDesignsFavIcon.svg",
    apple: "/Assets/novenDesignsFavIcon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to Google Fonts for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

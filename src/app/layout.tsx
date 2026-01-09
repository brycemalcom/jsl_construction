import type { Metadata } from "next";
import { Outfit, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { SITE } from "@/content/siteContent";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jslconstruction.co"),
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: "Independent general contracting firm serving Arizona, California, Colorado, Nevada, Texas, and Utah. Residential, commercial, and industrial construction services. Family-owned, minority-certified, serving communities for over 32 years.",
  keywords: [
    "construction",
    "general contractor",
    "residential construction",
    "commercial construction",
    "industrial construction",
    "kitchen remodel",
    "bathroom remodel",
    "room addition",
    "ADU",
    "roofing",
    "painting",
    "JSL Construction",
    "Anaheim",
    "California",
    "Arizona",
    "Nevada",
    "Texas",
    "Utah",
    "Colorado",
  ],
  authors: [{ name: "JSL Construction Services" }],
  creator: "JSL Construction Services",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jslconstruction.co",
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: "Independent general contracting firm serving 6 states. Residential, commercial, and industrial construction. Family-owned, minority-certified, 32+ years of experience.",
    images: [
      {
        url: "/brand/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: "Independent general contracting firm serving 6 states. Residential, commercial, and industrial construction.",
    images: ["/brand/og-image.jpg"],
  },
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
  verification: {
    // google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${bebasNeue.variable} font-sans antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

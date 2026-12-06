import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BUSINESS_INFO } from "@/lib/constants";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title:
    "Southpaw Fight Club | Premium Gym & Boxing Club in Naultha, Panipat",
  description:
    "Southpaw Fight Club in Naultha, Panipat, Haryana — Premium luxury gym and boxing club led by Head Trainer Aaditya (PTI). Boxing training, weight training, personal training, and strength & conditioning.",
  keywords: [
    "Southpaw Fight Club",
    "Gym in Panipat",
    "Boxing Gym in Panipat",
    "Gym in Naultha",
    "Personal Training in Panipat",
    "Weight Training in Panipat",
    "Boxing Club Naultha Haryana",
    "Strength and Conditioning Panipat",
  ],
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS_INFO.name,
    title: "Southpaw Fight Club | BUILT TO FIGHT. TRAIN TO DOMINATE.",
    description:
      "Premium gym and boxing club in Naultha, Panipat, Haryana. Train with Head Trainer Aaditya (PTI). Monthly ₹700 | Yearly ₹8,200.",
    images: [
      {
        url: "/images/hero-boxing.jpg",
        width: 1600,
        height: 900,
        alt: "Southpaw Fight Club — Luxury Gym and Boxing Club in Naultha, Panipat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Southpaw Fight Club | BUILT TO FIGHT. TRAIN TO DOMINATE.",
    description:
      "Premium gym and boxing club in Naultha, Panipat, Haryana. Boxing Training, Weight Training, Personal Training & Conditioning.",
    images: ["/images/hero-boxing.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    name: BUSINESS_INFO.name,
    description:
      "Premium Luxury Gym & Boxing Club in Naultha, Panipat, Haryana offering Boxing Training, Weight Training, Personal Training, and Strength & Conditioning.",
    telephone: "+919424284503",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Naultha",
      addressRegion: "Panipat, Haryana",
      addressCountry: "IN",
    },
    sameAs: [BUSINESS_INFO.instagramUrl],
    ...(siteUrl ? { url: siteUrl } : {}),
    priceRange: "₹700 - ₹8,200",
  };

  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${oswald.variable} ${inter.variable} ${montserrat.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#080808] text-white selection:bg-[#FF2020] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

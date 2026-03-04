import type React from "react"
import type { Metadata } from "next"
import { Outfit, Caveat } from "next/font/google"
import "./globals.css"

const _outfit = Outfit({ subsets: ["latin"] })
const _caveat = Caveat({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Hihihaha LLC - We sell so you don't have to",
    template: "%s | Hihihaha LLC",
  },
  description:
    "U.S.-registered ecommerce company managing and scaling online stores across Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop. Multi-platform store management, branding, fulfillment, and growth strategy.",
  keywords: [
    "ecommerce management",
    "Amazon seller",
    "eBay store management",
    "Etsy shop management",
    "Shopify store",
    "Walmart marketplace",
    "TikTok Shop",
    "multi-platform ecommerce",
    "online retail",
    "ecommerce operations",
    "Hihihaha LLC",
  ],
  authors: [{ name: "Hihihaha LLC" }],
  creator: "Hihihaha LLC",
  metadataBase: new URL("https://hihihahallc.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hihihahallc.com",
    siteName: "Hihihaha LLC",
    title: "Hihihaha LLC - We sell so you don't have to",
    description:
      "We manage and scale online stores across Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop. Multi-platform ecommerce done right.",
    images: [
      {
        url: "/og-image.jpeg",
        width: 1200,
        height: 630,
        alt: "Hihihaha LLC - Ecommerce done differently",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hihihaha LLC - We sell so you don't have to",
    description:
      "We manage and scale online stores across Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop.",
    images: ["/og-image.jpg"],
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
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
    shortcut: "/logo.jpeg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>{children}</body>
    </html>
  )
}
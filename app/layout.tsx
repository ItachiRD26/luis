import type React from "react"
import type { Metadata } from "next"
import { Outfit, Caveat } from "next/font/google"
import "./globals.css"

const _outfit = Outfit({ subsets: ["latin"] })
const _caveat = Caveat({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hihihaha LLC - We sell so you don't have to",
  description:
    "U.S.-registered ecommerce company managing and scaling online stores across Amazon, eBay, Etsy, Shopify, Walmart, and TikTok Shop.",
  generator: "v0.app",
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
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
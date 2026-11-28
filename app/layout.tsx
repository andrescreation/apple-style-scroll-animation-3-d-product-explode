import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL("https://momo-x-showcase.vercel.app"),
  title: "Momo X | Pure Sound — 3D Product Explode Showcase",
  description:
    "Experience audio perfection with Momo X flagship planar magnetic headphones. Titanium performance, sub-millimeter precision engineering, and 360-degree spatial sound.",
  alternates: {
    canonical: "https://momo-x-showcase.vercel.app",
  },
  openGraph: {
    title: "Momo X | Pure Sound — 3D Product Explode Showcase",
    description:
      "Experience audio perfection with Momo X flagship planar magnetic headphones. Titanium performance, precision engineering, and immersive spatial sound.",
    url: "https://momo-x-showcase.vercel.app",
    siteName: "Momo Audio",
    images: [
      {
        url: "/frames/00000.jpg",
        width: 1920,
        height: 1080,
        alt: "Momo X Titanium Planar Magnetic Headphones",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Momo X | Pure Sound — 3D Product Explode Showcase",
    description:
      "Experience audio perfection with Momo X flagship planar magnetic headphones.",
    images: ["/frames/00000.jpg"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://momo-x-showcase.vercel.app/#organization",
      name: "Momo Audio",
      url: "https://momo-x-showcase.vercel.app",
      logo: "https://momo-x-showcase.vercel.app/icon.svg",
    },
    {
      "@type": "WebSite",
      "@id": "https://momo-x-showcase.vercel.app/#website",
      url: "https://momo-x-showcase.vercel.app",
      name: "Momo X | Pure Sound",
      publisher: {
        "@id": "https://momo-x-showcase.vercel.app/#organization",
      },
    },
    {
      "@type": "Product",
      "@id": "https://momo-x-showcase.vercel.app/#product",
      name: "Momo X Planar Magnetic Headphones",
      description:
        "Aerospace-grade titanium headphones with 40mm planar magnetic drivers, -45dB Active Noise Cancellation, 60-hour battery life, and 360-degree Spatial Audio.",
      image: "https://momo-x-showcase.vercel.app/frames/00000.jpg",
      brand: {
        "@type": "Brand",
        name: "Momo Audio",
      },
      offers: {
        "@type": "Offer",
        price: "549.00",
        priceCurrency: "USD",
        availability: "https://schema.org/PreOrder",
        url: "https://momo-x-showcase.vercel.app",
      },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}

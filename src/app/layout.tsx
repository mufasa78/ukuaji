import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ukuaji Agrovet Distributors | Premium Agricultural Solutions",
  description: "Leading supplier of animal feeds, veterinary medicines, agrochemicals, seeds, and fertilizers in Murang'a, Kenya. Trusted by farmers since 2008.",
  keywords: ["agrovet", "animal feeds", "veterinary medicines", "agrochemicals", "seeds", "fertilizers", "Murang'a", "Kenya", "farming", "agriculture"],
  authors: [{ name: "Ukuaji Agrovet Distributors" }],
  creator: "Ukuaji Agrovet Distributors",
  publisher: "Ukuaji Agrovet Distributors",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/ukuaji.ico', sizes: '16x16', type: 'image/x-icon' },
      { url: '/ukuaji.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/ukuaji.png', sizes: '192x192', type: 'image/png' },
      { url: '/ukuaji.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/ukuaji.ico',
    apple: [
      { url: '/ukuaji.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: 'https://ukuajiagrovet.com',
    title: 'Ukuaji Agrovet Distributors | Premium Agricultural Solutions',
    description: 'Leading supplier of animal feeds, veterinary medicines, agrochemicals, seeds, and fertilizers in Murang\'a, Kenya. Trusted by farmers since 2008.',
    siteName: 'Ukuaji Agrovet Distributors',
    images: [
      {
        url: '/ukuaji.png',
        width: 1200,
        height: 630,
        alt: 'Ukuaji Agrovet Distributors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ukuaji Agrovet Distributors | Premium Agricultural Solutions',
    description: 'Leading supplier of animal feeds, veterinary medicines, agrochemicals, seeds, and fertilizers in Murang\'a, Kenya.',
    images: ['/ukuaji.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
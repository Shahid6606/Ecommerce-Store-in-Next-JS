import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AirSound Pro | Premium Wireless Earbuds",
    template: "%s | AirSound Pro",
  },
  description:
    "Shop premium wireless earbuds with Hi-Fi sound, all-day battery life, and cutting-edge technology. Free shipping on orders over $50. 30-day returns.",
  keywords: [
    "wireless earbuds",
    "premium earbuds",
    "AirSound Pro",
    "noise cancelling earbuds",
    "gaming earbuds",
    "Bluetooth earbuds",
  ],
  authors: [{ name: "AirSound Pro" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "AirSound Pro",
    title: "AirSound Pro | Premium Wireless Earbuds",
    description:
      "Experience premium sound with AirSound Pro wireless earbuds. Starting at $39.99.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AirSound Pro | Premium Wireless Earbuds",
    description:
      "Experience premium sound with AirSound Pro wireless earbuds.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

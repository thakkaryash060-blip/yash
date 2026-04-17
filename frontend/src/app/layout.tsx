// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsApp";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SlimVitaOil - 100% Pure & Natural Cooking Oil",
  description: "Premium quality groundnut and sunflower oil. Order directly via WhatsApp for home delivery.",
  keywords: "groundnut oil, sunflower oil, cooking oil, natural oil, pure oil",
  icons: {
    icon: "/images/79.png",
    shortcut: "/images/79.png",
    apple: "/images/79.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/images/79.png" type="image/png" />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
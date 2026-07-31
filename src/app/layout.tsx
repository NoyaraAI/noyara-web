import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { siteConfig } from "@/lib/site";

import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `${siteConfig.name} — AI voice-to-text`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — AI voice-to-text`,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image.png",
        width: 4200,
        height: 700,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — AI voice-to-text`,
    description: siteConfig.description,
    images: ["/opengraph-image.png"],
  },
  icons: {
    icon: "/noyara-icon.png",
    apple: "/noyara-icon.png",
  },
  category: "productivity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

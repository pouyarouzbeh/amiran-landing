import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

import { siteConfig } from "@/content/landing";

const iranSans = localFont({
  src: [
    {
      path: "../public/fonts/IRANSansWeb(FaNum).woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansWeb(FaNum)_Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/IRANSansWeb(FaNum)_Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-iran-sans",
  display: "swap",
  preload: true,
  fallback: ["Tahoma", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "امیران | برنج ایرانی از شالیزار تا سفره",
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: "امیران | برنج ایرانی",
    description: siteConfig.description,
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={iranSans.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}

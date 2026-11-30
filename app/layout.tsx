import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Senpagapandian N | Senior SEO & Digital Marketing Specialist",
  description:
    "7+ years of expertise in Technical SEO, AI Search Optimization, Enterprise SEO, Digital Marketing, and data-driven growth strategies.",
  keywords:
    "SEO Specialist, Digital Marketing, Technical SEO, AI Search, Enterprise SEO, AEO, GEO, Search Optimization",
  authors: [{ name: "Senpagapandian N" }],
  openGraph: {
    title: "Senpagapandian N | Senior SEO & Digital Marketing Specialist",
    description:
      "7+ years of expertise in Technical SEO, AI Search Optimization, Enterprise SEO, and Digital Marketing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

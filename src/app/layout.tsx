import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";
import { ContactFooter } from "@/components/ContactFooter";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Syed Sarib Naveed — AI Engineer",
  description:
    "AI Engineer specializing in Multi-Agent Systems, Real-Time Voice AI, and Bilingual Document Intelligence for enterprise clients in the GCC and Australia.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        <Navbar />
        <RevealObserver />
        <main>{children}</main>
        <ContactFooter />
      </body>
    </html>
  );
}

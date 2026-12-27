import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/TopBar";
import { Foot } from "@/components/Foot";
import { RevealObserver } from "@/components/RevealObserver";

const figtree = Figtree({ variable: "--font-sans", subsets: ["latin"] });

const title = "Syed Sarib Naveed, AI engineer";
const description =
  "I build AI agents, Arabic and English phone lines, and document readers for large companies in the Gulf and Australia. Based in Islamabad.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/icon.svg" },
  openGraph: { type: "website", title, description },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#fc8019" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={figtree.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to the page</a>
        <TopBar />
        <RevealObserver />
        <main id="main">{children}</main>
        <Foot />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import {
  Instrument_Sans,
  IBM_Plex_Sans_Thai,
  Geist_Mono,
} from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/providers";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-thai",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chayanon Bharasarn — MIS / GIS / Full-stack Developer",
  description:
    "Operational systems, map-based tools, and internal platforms with clean data structure. Bangkok-based system builder.",
};

// Runs before paint: applies saved theme + language so there is no flash.
const bootScript = `(function(){try{var m=localStorage.getItem("theme");if(m!=="paper"&&m!=="graphite"&&m!=="system"){m="system"}var d=m==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"graphite":"paper"):m;document.documentElement.dataset.theme=d;var l=localStorage.getItem("lang");if(l==="th"||l==="en"){document.documentElement.lang=l}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body
        className={`${instrument.variable} ${plexThai.variable} ${geistMono.variable} font-sans`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

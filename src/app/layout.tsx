import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1215",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Leadvertize — Turn Missed Opportunities Into Revenue",
  description:
    "AI-powered Revenue Operations for real estate agencies and property developers. Reactivate dormant leads, build investor trust, qualify enquiries, and book qualified appointments.",
  keywords: [
    "Leadvertize",
    "Real Estate Revenue Operations",
    "AI Lead Reactivation",
    "Dubai Real Estate CRM",
    "Property Developer RevOps",
    "AI Sales Agent Real Estate",
  ],
  openGraph: {
    title: "Leadvertize — Turn Missed Opportunities Into Revenue",
    description:
      "Five connected AI engines built for real estate agencies and property developers. Starting in Dubai, UAE — expanding to the UK and Pakistan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-ivory text-obsidian antialiased selection:bg-emerald-500/20 selection:text-obsidian">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-obsidian focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

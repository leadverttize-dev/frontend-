import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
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

export const viewport: Viewport = {
  themeColor: "#143A78",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Leadvertize — Turn Missed Opportunities Into Revenue",
  description:
    "AI-powered Revenue Operations for real estate agencies and property developers. Reactivate dormant leads, qualify buyers, and book appointments in one system.",
  openGraph: {
    title: "Leadvertize — Turn Missed Opportunities Into Revenue",
    description:
      "Turn dormant real estate CRM leads into qualified, calendar-booked appointments with guardrailed AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-ink antialiased selection:bg-brand-blue/15 selection:text-brand-navy">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-brand-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

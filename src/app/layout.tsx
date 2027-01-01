import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-editorial",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F3EFE6",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Leadvertize — Turn Missed Opportunities Into Revenue",
  description:
    "AI-powered Revenue Operations for real estate agencies and property developers. Reactivate dormant CRM leads, qualify buyers, and book appointments in one system.",
  openGraph: {
    title: "Leadvertize — Turn Missed Opportunities Into Revenue",
    description:
      "Turn dormant real estate CRM leads into qualified, calendar-booked appointments.",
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
      className={`${dmSans.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-limestone text-espresso antialiased selection:bg-terracotta/20 selection:text-espresso">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-espresso focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-limestone"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

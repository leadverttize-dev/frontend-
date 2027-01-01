import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted variable fonts (latin subset, woff2) so builds never depend on
// fetching fonts.googleapis.com at build time.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-var.woff2",
  variable: "--font-heading",
  weight: "300 700",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-var.woff2",
  variable: "--font-body",
  weight: "200 800",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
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
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-surface text-petrol antialiased selection:bg-lime/60 selection:text-petrol-fixed">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-petrol-fixed focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

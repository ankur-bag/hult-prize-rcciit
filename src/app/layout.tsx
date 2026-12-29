import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Instrument Sans stands in for Neue (Haas) Grotesk, which needs a paid licence.
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-instrument-serif", weight: "400", display: "swap" });

export const metadata: Metadata = {
  title: "Hult Prize - RCC Institute of Information Technology",
  description: "Empowering the next generation of social entrepreneurs at RCCIIT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}

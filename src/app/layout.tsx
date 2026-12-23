import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-fallback",
  display: "swap",
});

// Google_Sans_Code serves extensionless URLs that crash next@15.5.31's loader;
// JetBrains_Mono binds cleanly to the existing --font-google-sans-code slot.
const monoFallback = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-google-sans-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Q — Omni-Desktop Voice Assistant for Windows 11",
  description:
    "The open-source, Windows-first desktop assistant that controls your PC via UIA text instead of streaming your screen—bring your own local Ollama model or cloud API.",
  icons: {
    icon: {
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%230d0d0d' stroke='%23ffffff' stroke-opacity='0.28' stroke-width='2'/%3E%3Ccircle cx='49' cy='15' r='5' fill='%23ff6161'/%3E%3Ctext x='32' y='42' font-family='system-ui,sans-serif' font-size='30' font-weight='600' text-anchor='middle' fill='%23f4f4f6'%3EQ%3C/text%3E%3C/svg%3E",
      type: "image/svg+xml",
    },
  },
  openGraph: {
    title: "Q — Omni-Desktop Voice Assistant for Windows 11",
    description:
      "Local-first Windows 11 desktop assistant with zero continuous screen streaming, UIA text automation, Dynamic Island, and swappable LLM backends.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${monoFallback.variable} dark`}
    >
      <body className="min-h-screen bg-q-bg font-sans text-q-text antialiased">
        {children}
      </body>
    </html>
  );
}

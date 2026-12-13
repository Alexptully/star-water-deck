import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { config } from "@/content/config";
import { atkinson, leagueGothic } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `${config.productName}: a one-minute pitch`,
  description: "Star Water turns purified Los Angeles water into a glowing bottle, a neighborhood label and a second chance.",
};

export const viewport: Viewport = { themeColor: "#070a14" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${leagueGothic.variable} ${atkinson.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
import { DemoSessionGate } from "@/components/account/demo-session";
import "./globals.css";
import { cn } from "@/lib/utils";

const nunito = localFont({
  src: "./fonts/nunito-variable.ttf",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
});

const zenMaru = localFont({
  src: [
    { path: "./fonts/zen-maru-gothic-bold.woff2", weight: "700" },
    { path: "./fonts/zen-maru-gothic-black.woff2", weight: "900" },
  ],
  display: "swap",
  adjustFontFallback: false,
  variable: "--font-zen-maru",
});

export const metadata: Metadata = {
  title: "PsyPalette | Therapy Workspace",
  description: "Bring therapy to life.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("h-full antialiased", nunito.variable, zenMaru.variable)}>
      <body className="min-h-full font-sans">
        <DemoSessionGate>{children}</DemoSessionGate>
      </body>
    </html>
  );
}

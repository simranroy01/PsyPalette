import type { Metadata } from "next";
import localFont from "next/font/local";
import { AppShell } from "@/components/studio/app-shell";
import "./globals.css";
import { cn } from "@/lib/utils";

const nunito = localFont({
  src: "./fonts/nunito-variable.ttf",
  weight: "200 1000",
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  title: "PsyPalette | Therapy Studio",
  description: "Bring therapy to life.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("h-full antialiased", nunito.variable)}>
      <body className="min-h-full font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}

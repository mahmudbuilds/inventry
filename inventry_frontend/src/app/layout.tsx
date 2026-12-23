import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Golos_Text,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const bricolageHeading = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const golosBody = Golos_Text({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inventry — Real-Time Inventory Management",
  description:
    "Keep your stock counts accurate in real time across every product, category, and order dispatch—with built-in reorder alerts and clear analytics.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full scroll-smooth antialiased font-sans",
        golosBody.variable,
        bricolageHeading.variable,
        jetbrainsMono.variable,
      )}
    >
      <body className="min-h-full bg-background text-foreground antialiased selection:bg-[#2544E8] selection:text-white">
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}

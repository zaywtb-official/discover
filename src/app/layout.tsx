import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Discover — Find & list authentic pairs",
  description:
    "Discover is a night market for sneakers and streetwear. Browse verified finds, list what you don't wear, clear what moves.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full bg-void antialiased">{children}</body>
    </html>
  );
}

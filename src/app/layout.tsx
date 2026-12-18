import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Discover — Buy & Sell Authentic Sneakers",
  description:
    "The marketplace for authentic sneakers and streetwear. Buy verified pairs or sell what you don't wear.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-bg antialiased">{children}</body>
    </html>
  );
}

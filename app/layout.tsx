import type { Metadata } from "next";
import { Jost, Inter } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aesthetics | Dental Laboratory",
  description: "Your reliable partner in the world of prosthetics Aesthetics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${jost.variable} ${inter.variable} font-inter antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}

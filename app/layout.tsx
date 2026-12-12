import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import IntroHook from "./components/IntroHook";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LykosJS — Build Better Backends.",
  description:
    "A lightweight, modular backend framework built with Bun and TypeScript. Designed for performance, developer productivity, and scalable applications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable}`}>
        {/* طبقة bg-bg: مخفية افتراضياً، وتظهر فوق المحيط عندما يكون <html data-bg="plain"> */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 hidden bg-bg [html[data-bg=plain]_&]:block"
        />
        <IntroHook />
        {children}
      </body>
    </html>
  );
}

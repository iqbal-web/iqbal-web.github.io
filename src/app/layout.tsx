import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Iqbal Hossain | Front-End Engineer (React, TypeScript, Next.js)",
  description:
    "Iqbal Hossain is a Front-End Engineer in Dhaka with 6+ years building dashboards, component libraries and complex flows for products used on millions of sites. Open to SaaS, PaaS and fintech roles.",
  openGraph: {
    title: "Iqbal Hossain | Front-End Engineer",
    description: "React, TypeScript and Next.js front ends for products used by millions. Open to SaaS, PaaS and fintech roles.",
    images: ["/images/iqbal-portrait.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${display.variable} ${code.variable} bg-bg text-fg transition-colors`}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen pt-16 print:pt-0">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

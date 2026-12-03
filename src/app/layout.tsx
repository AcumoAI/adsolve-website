import type { Metadata } from "next";
import { Outfit, Jost } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AdSolve Media | Fortune 500 Strategies. Small Business Soul.",
  description:
    "Edmonton's boutique digital marketing agency helping local hidden gems rise into recognized premium brands through SEO, social media, paid ads, and brand strategy.",
  icons: {
    icon: "/brand/adsolve-icon-light.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jost.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#FAF8FF] text-[#1B0536] selection:bg-[#E113FC] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}

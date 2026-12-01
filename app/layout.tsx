import type { Metadata } from "next";
import { generalSans, integralFallback } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHOP.CO | Find Clothes That Matches Your Style",
  description: "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${generalSans.variable} ${integralFallback.variable} overflow-x-hidden`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-black antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

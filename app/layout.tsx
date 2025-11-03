import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teen Investing Guide - Learn to Invest Smart",
  description: "Simple guide for teens to learn investing with Robinhood and Webull",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
        {children}
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boston Housing Price Estimator | HomeValue AI",
  description:
    "An interactive machine learning dashboard for historical Boston housing price estimation using Linear and Ridge Regression.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

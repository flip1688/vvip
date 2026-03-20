import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Royal Member",
  description: "Exclusive VVIP landing page with premium features and fast transactions.",
  icons: {
    icon: "/figma-assets-red/709a517baa8d2812c9c3aea0a145e6a3ed513dac.png",
    shortcut: "/figma-assets-red/709a517baa8d2812c9c3aea0a145e6a3ed513dac.png",
    apple: "/figma-assets-red/709a517baa8d2812c9c3aea0a145e6a3ed513dac.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

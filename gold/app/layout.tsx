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
  title: "The VVIP Gateway",
  description: "Premium VVIP landing page with fast transactions, secure gameplay, and exclusive member promotions.",
  icons: {
    icon: "/figma-assets/99864c830431edc63811ff50de1d1b32209be343.png",
    shortcut: "/figma-assets/99864c830431edc63811ff50de1d1b32209be343.png",
    apple: "/figma-assets/99864c830431edc63811ff50de1d1b32209be343.png",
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

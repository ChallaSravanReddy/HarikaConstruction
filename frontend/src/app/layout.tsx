import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import { Toaster } from "react-hot-toast";
import RazorpayScript from "@/components/ui/RazorpayScript";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Harika Constructions | Premium 3D Smart Flats",
  description: "Explore, customize, and book your dream flat in 3D.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-dark-900 text-white`}>
        <Navbar />
        {children}
        <Toaster position="bottom-right" />
        <RazorpayScript />
      </body>
    </html>
  );
}

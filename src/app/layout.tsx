import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const josefinSans = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin-sans" });



export const metadata: Metadata = {
  title: "Wanderlust",
  description: "Discover breathtaking destinations and create unforgettable memories with our curated travel experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", josefinSans.className)}
    >
      <body className="min-h-full flex flex-col">
           <Navbar />
        {children}
          <Footer />
        </body>
    </html>
  );
}

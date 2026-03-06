import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HackRadar - Discover Hackathons Worldwide",
  description: "Find your next hackathon anywhere. Auto-discovers hackathons across the globe and alerts you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${dmSans.variable} ${syne.variable} font-sans antialiased min-h-screen flex flex-col relative`}
      >
        <div className="fixed inset-0 z-[-1] bg-[url('/hero-pattern.svg')] bg-[length:30px_30px] opacity-20 pointer-events-none"></div>
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

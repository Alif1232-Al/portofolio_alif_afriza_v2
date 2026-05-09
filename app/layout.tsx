import type { Metadata } from "next";
import "./globals.css";

import { Inter, Space_Grotesk } from "next/font/google";
import { Toaster } from "react-hot-toast";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GradientBlob from "@/components/animations/GradientBlob";
import SmoothScroll from "@/components/animations/SmoothScroll";
import ScrollProgress from "@/components/animations/ScrollProgress";
import MouseGlow from "@/components/animations/MouseGlow";
import GridBackground from "@/components/animations/GridBackground";
import NoiseTexture from "@/components/animations/NoiseTexture";
import AuroraBackground from "@/components/animations/AuroraBackground";
import PageTransition from "@/components/animations/PageTransition";
import CustomCursor from "@/components/animations/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "Alif Afriza | FullStack Developer",

  description:
    "Modern portfolio website built with Next.js.",

  openGraph: {
    title:
      "Alif Afriza | Frontend Developer",

    description:
      "Modern portfolio website built with Next.js.",

    images: [
      "/og-image.png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${space.variable} relative bg-background text-foreground antialiased`}
      >
        <SmoothScroll />
        <GridBackground />
        <NoiseTexture />
        <AuroraBackground />
        <GradientBlob />
        <ScrollProgress />
        <Navbar />
        <MouseGlow />
        <CustomCursor />
        <Toaster position="top-right" />

        <main className="pt-20 relative z-10">
          <PageTransition>
            {children}
          </PageTransition>
        </main>

        <Footer />
      </body>
    </html>
  );
}
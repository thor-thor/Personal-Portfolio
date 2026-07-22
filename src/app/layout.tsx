import type { Metadata } from "next";
import { Inter, Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajesh Jindam | Software Engineer & Distributed Systems Architect",
  description:
    "Portfolio of Rajesh Jindam, building high-concurrency event-driven architectures, distributed ML inference platforms, and low-latency systems.",
  keywords: [
    "Rajesh Jindam",
    "Software Engineer",
    "Distributed Systems Architect",
    "Python Backend Developer",
    "AI Inference Pipelines",
    "FastAPI",
    "RabbitMQ Saga",
    "PostgreSQL Explain Analyze",
    "LeetCode Blind 75",
    "Published DL Researcher"
  ],
  authors: [{ name: "Rajesh Jindam" }],
  openGraph: {
    title: "Rajesh Jindam | Software Engineer & Distributed Systems Architect",
    description:
      "Enterprise-grade distributed systems and real-time machine learning inference engines designed by Rajesh Jindam.",
    type: "website",
    url: "https://rajeshjindam.dev",
    siteName: "Rajesh Jindam Developer Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajesh Jindam | Software Engineer",
    description: "Distributed Systems & Machine Learning Inference Platforms.",
  }
};

import { CursorProvider } from "@/hooks/useCursor";
import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${plusJakarta.variable}`} data-theme="dark">
      <body className="antialiased">
        <CursorProvider>
          {children}
          <CustomCursor />
        </CursorProvider>
      </body>
    </html>
  );
}
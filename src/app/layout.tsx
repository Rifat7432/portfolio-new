import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MD Rifat — Full Stack Engineer",
  description:
    "MD Rifat — Full Stack Engineer building scalable web, mobile and AI-powered products with React, Next.js, Node.js, TypeScript and Cloud.",
  openGraph: {
    title: "MD Rifat — Full Stack Engineer",
    description: "Building scalable web and mobile applications with modern technologies and AI-powered features.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
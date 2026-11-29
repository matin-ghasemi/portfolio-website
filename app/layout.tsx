
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { profile } from "@/data/profile";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Research Portfolio`,
    template: `%s | ${profile.name}`,
  },
  description:
    "AI Engineering, Bioinformatics and Computational Biology.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="flex min-h-screen flex-col font-sans antialiased"
      >
        <Header />

        <main className="min-w-0 flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

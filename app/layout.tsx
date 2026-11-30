
import type { Metadata } from "next";
import type { ReactNode } from "react";

import { previewEnabled } from "@/data/preview";
import { profile } from "@/data/profile";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Research Portfolio`,
    template: `%s | ${profile.name}`,
  },
  ...(previewEnabled ? { robots: { index: false, follow: false } } : {}),
  description: profile.description,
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
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[100] focus:bg-surface focus:p-3 focus:text-accent">Skip to content</a>
        <Header />

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

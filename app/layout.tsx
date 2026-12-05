import { content } from "@/lib/content";
import { siteOrigin } from "@/lib/metadata";
import { themeInitScript } from "@/lib/theme";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteOrigin ?? null,
  robots: siteOrigin ? undefined : { index: false, follow: false },
  title: {
    default: `${content.profile.name}`,
    template: `%s | ${content.profile.name}`,
  },
  description: content.profile.description,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="flex min-h-screen flex-col font-sans antialiased"
      >
        <a href="#main-content" className="skip-link sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-[100] focus:bg-surface focus:p-3 focus:text-accent">Skip to content</a>
        <Header />

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

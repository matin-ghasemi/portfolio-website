import type { Metadata } from "next";
import { content } from "./content";

function readOrigin(value?: string) {
  if (!value) return undefined;
  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol) || url.href !== url.origin + "/") {
    throw new Error("SITE_URL must be an HTTP(S) origin without a path, credentials, query or fragment.");
  }
  return url;
}

export const siteOrigin = readOrigin(process.env.SITE_URL);

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteOrigin && new URL(path, siteOrigin);
  const images = siteOrigin && content.profile.avatar ? [new URL(content.profile.avatar, siteOrigin)] : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: content.profile.name, title, description, url, images },
    twitter: { card: "summary", title, description, images },
  };
}

"use client";

import { useSyncExternalStore } from "react";
import { getServerTheme, getTheme, setTheme, subscribeTheme } from "@/lib/theme";
import { MoonStar, SunMedium } from "lucide-react";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerSystemTheme() {
  return "light";
}

function subscribeSystemTheme(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const systemTheme = useSyncExternalStore(subscribeSystemTheme, getSystemTheme, getServerSystemTheme);
  const effectiveTheme = theme === "system" ? systemTheme : theme;
  const nextTheme = effectiveTheme === "dark" ? "light" : "dark";
  const Icon = effectiveTheme === "dark" ? MoonStar : SunMedium;

  return <button type="button" aria-label={`Switch to ${nextTheme} theme`} title={`Switch to ${nextTheme} theme`}
    onClick={(event) => {
      const root = document.documentElement;
      root.style.setProperty("--theme-origin-x", `${event.clientX}px`);
      root.style.setProperty("--theme-origin-y", `${event.clientY}px`);
      const startViewTransition = (document as Document & {
        startViewTransition?: (update: () => void) => unknown;
      }).startViewTransition;
      if (startViewTransition) startViewTransition.call(document, () => setTheme(nextTheme));
      else setTheme(nextTheme);
    }} className="header-control inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted hover:bg-surface-muted hover:text-accent">
    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
  </button>;
}

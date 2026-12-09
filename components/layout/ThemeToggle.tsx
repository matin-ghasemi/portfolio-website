"use client";

import { useSyncExternalStore } from "react";
import { getServerTheme, getTheme, setTheme, subscribeTheme } from "@/lib/theme";
import { MoonStar, SunMedium } from "lucide-react";

const options = [
  { value: "light", label: "Light", Icon: SunMedium },
  { value: "dark", label: "Dark", Icon: MoonStar },
] as const;

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);

  return <div className="theme-toggle" role="group" aria-label="Color theme">
    {options.map(({ value, label, Icon }) => (
      <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}
        className="theme-toggle__button">
        <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
        <span>{label}</span>
      </button>
    ))}
  </div>;
}

"use client";

import { useRef, useSyncExternalStore } from "react";
import { getServerTheme, getTheme, setTheme, subscribeTheme, type ThemePreference } from "@/lib/theme";

const options = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
] as const;

function ThemeIcon({ theme }: { theme: ThemePreference }) {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {theme === "system" ? <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> :
        theme === "light" ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></> :
          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />}
    </svg>
  );
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const label = options.find(option => option.value === theme)?.label;

  function choose(value: ThemePreference) {
    setTheme(value);
    panel.current?.hidePopover();
    button.current?.focus();
  }

  return (
    <>
      <button ref={button} type="button" popoverTarget="theme-options" aria-label={`Appearance: ${label}. Change theme`} title={`Appearance: ${label}`}
        className="header-control inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted hover:bg-surface-muted hover:text-accent">
        <ThemeIcon theme={theme} />
      </button>
      <div ref={panel} id="theme-options" popover="auto" role="group" aria-label="Appearance" className="theme-options rounded-sm border border-border bg-surface p-1.5 text-foreground">
        {options.map(option => (
          <button key={option.value} type="button" aria-pressed={theme === option.value} onClick={() => choose(option.value)}
            className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-sm px-3 text-left text-sm hover:bg-surface-muted aria-pressed:bg-accent-subtle aria-pressed:text-accent">
            <ThemeIcon theme={option.value} />
            <span className="flex-1">{option.label}</span>
            <span aria-hidden="true" className="w-4 text-center">{theme === option.value ? "✓" : ""}</span>
          </button>
        ))}
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import type { NavigationItem } from "@/data/navigation";

export default function Navigation({ navigation }: { navigation: NavigationItem[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Keep this breakpoint aligned with the min-[56rem] utility classes below.
    const desktop = window.matchMedia("(min-width: 56rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpenPath(null);
    };
    desktop.addEventListener("change", closeOnDesktop);
    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        setOpenPath(null);
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, []);

  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <nav ref={nav} aria-label="Main navigation" className="shrink-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenPath(null);
      }}
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          event.preventDefault();
          setOpenPath(null);
          toggle.current?.focus();
        }
      }}>
      <button ref={toggle} type="button" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center min-[56rem]:hidden"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen} aria-controls="primary-links"
        onClick={() => setOpenPath(isOpen ? null : pathname)}>
        {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
      </button>
      <ul id="primary-links" className={`${isOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[max(0px,calc(100dvh_-_5rem))] overflow-y-auto overscroll-contain border-b border-border bg-background px-gutter py-2 min-[56rem]:static min-[56rem]:flex min-[56rem]:max-h-none min-[56rem]:items-center min-[56rem]:gap-[clamp(0.75rem,1.6vw,1.25rem)] min-[56rem]:overflow-visible min-[56rem]:border-0 min-[56rem]:p-0`} data-open={isOpen}>
        {navigation.map((item) => {
          const active = item.kind === "page" && isActive(item.href);
          const className = "flex min-h-11 items-center text-sm text-muted underline-offset-4 hover:text-accent hover:underline aria-[current=page]:text-accent aria-[current=page]:underline min-[56rem]:whitespace-nowrap";
          return (
            <li key={item.href}>
              {item.kind === "document" ? (
                <a href={item.href} onClick={() => setOpenPath(null)} className={className}>{item.label}</a>
              ) : (
                <Link href={item.href} aria-current={active ? "page" : undefined}
                  onClick={() => setOpenPath(null)} className={className}>{item.label}</Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

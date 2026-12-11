"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

import type { NavigationItem } from "@/lib/types";

export default function Navigation({ navigation }: { navigation: NavigationItem[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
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
      if (event.target instanceof Node && !nav.current?.contains(event.target) && !toggle.current?.contains(event.target)) {
        setOpenPath(null);
      }
    };
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, []);

  // The mobile links precede the controls in DOM order. Move focus into the
  // disclosed list so keyboard users can explore it without tabbing backwards.
  useEffect(() => {
    if (isOpen) nav.current?.querySelector<HTMLAnchorElement>("a")?.focus();
  }, [isOpen]);

  function isActive(href: string) {
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionLinks = navigation.filter(item => item.kind === "page" && item.href.startsWith("/#"));
    const updateActiveSection = () => {
      const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      const anchorLine = window.scrollY + rootFontSize * 5;
      let current: string | null = null;
      let closestDistance = Number.POSITIVE_INFINITY;
      for (const item of sectionLinks) {
        const hash = item.href.slice(item.href.indexOf("#") + 1);
        const section = document.getElementById(hash);
        if (!section) continue;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const distance = Math.abs(sectionTop - anchorLine);
        if (distance < closestDistance) {
          closestDistance = distance;
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [navigation, pathname]);

  return (
    <div className="header-actions flex shrink-0 items-center gap-1 min-[56rem]:gap-3"
      onBlur={(event) => {
        if (!nav.current?.contains(event.relatedTarget) && !toggle.current?.contains(event.relatedTarget)) setOpenPath(null);
      }}
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape" && (nav.current?.contains(event.target as Node) || toggle.current?.contains(event.target as Node))) {
          event.preventDefault();
          setOpenPath(null);
          toggle.current?.focus();
        }
      }}>
      <nav ref={nav} aria-label="Main navigation" className="absolute inset-x-0 top-full min-[56rem]:static min-[56rem]:shrink-0">
      <ul id="primary-links" className={`${isOpen ? "block" : "hidden"} site-nav-links max-h-[max(0px,calc(100dvh_-_5rem))] overflow-y-auto overscroll-contain border-b border-border bg-background px-gutter py-2 min-[56rem]:flex min-[56rem]:max-h-none min-[56rem]:items-center min-[56rem]:gap-[clamp(0.75rem,1.6vw,1.25rem)] min-[56rem]:overflow-visible min-[56rem]:border-0 min-[56rem]:p-0`}>
        {navigation.map((item) => {
          const active = item.kind === "page" && (item.href.startsWith("/#") ? pathname === "/" && activeSection === item.href : isActive(item.href));
          const className = "flex min-h-11 items-center site-nav-link text-sm text-muted min-[56rem]:whitespace-nowrap";
          return (
            <li key={item.href}>
              <a href={item.href} aria-current={active ? "page" : undefined}
                target={item.kind === "document" ? "_blank" : undefined}
                rel={item.kind === "document" ? "noopener noreferrer" : undefined}
                onClick={() => setOpenPath(null)} className={className}>{item.label}</a>
            </li>
          );
        })}
      </ul>
      </nav>
      <ThemeToggle />
      <button ref={toggle} type="button" className="header-control inline-flex h-11 w-11 cursor-pointer items-center justify-center min-[56rem]:hidden"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen} aria-controls="primary-links"
        onClick={() => setOpenPath(isOpen ? null : pathname)}>
        {isOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
      </button>
    </div>
  );
}

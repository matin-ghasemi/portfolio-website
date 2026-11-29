
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  function isActive(href: string) {
    return (
      pathname === href ||
      (href !== "/" && pathname.startsWith(`${href}/`))
    );
  }

  return (
    <nav aria-label="Main navigation">

      {/* Desktop navigation */}
      <ul className="hidden items-center gap-6 lg:flex">
        {navigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={
                isActive(item.href) ? "page" : undefined
              }
              className={
                item.href === "/contact"
                  ? "rounded-full border border-accent px-5 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                  : `text-sm transition-colors hover:text-accent ${
                      isActive(item.href)
                        ? "font-semibold text-accent"
                        : "font-medium text-muted"
                    }`
              }
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="rounded-md p-2 text-foreground hover:bg-accent-subtle lg:hidden"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile navigation */}
      <ul
        id="mobile-navigation"
        className={`absolute top-full right-0 left-0 z-50 border-t border-border bg-surface p-6 lg:hidden ${
          isOpen ? "flex flex-col gap-4" : "hidden"
        }`}
      >
        {navigation.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={() => setIsOpen(false)}
              aria-current={
                isActive(item.href) ? "page" : undefined
              }
              className={`block rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent-subtle hover:text-accent ${
                isActive(item.href)
                  ? "font-semibold text-accent"
                  : "text-muted"
              }`}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

    </nav>
  );
}

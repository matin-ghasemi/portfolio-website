"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export type ProjectItem = { id: string; tags: string[]; card: ReactNode };

/** One list markup for all project collections; layout changes only on desktop. */
export default function ProjectList({ cards, layout = "grid" }: { cards: readonly ProjectItem[]; layout?: "grid" | "horizontal" | "home" }) {
  const listRef = useRef<HTMLUListElement>(null);
  const layoutClass = layout === "horizontal" ? "project-list--horizontal" : layout === "home" ? "project-list--home" : "project-list--grid";

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(list.children);
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("project-card-reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [cards]);

  return <ul ref={listRef} className={`project-list ${layoutClass}${cards.length === 1 ? " project-list--single" : ""}`} aria-label="Projects" role="list">
    {cards.map(item => <li key={item.id} className="project-card-reveal">{item.card}</li>)}
  </ul>;
}

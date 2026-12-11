"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export type ProjectItem = { id: string; tags: string[]; card: ReactNode };

/** Shared project list for the homepage and Projects index. */
export default function ProjectList({ cards }: { cards: readonly ProjectItem[] }) {
  const listRef = useRef<HTMLUListElement>(null);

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

  return <ul ref={listRef} className="project-list project-list--home" aria-label="Projects" role="list">
    {cards.map(item => <li key={item.id} className="project-card-reveal">{item.card}</li>)}
  </ul>;
}

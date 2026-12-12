"use client";

import { useEffect, useState } from "react";

type ContentsHeading = { id: string; text: string };

export default function WorkContents({ headings }: { headings: ContentsHeading[] }) {
  const [activeHeading, setActiveHeading] = useState<string | null>(null);

  useEffect(() => {
    const updateActiveHeading = () => {
      const firstHeading = document.getElementById(headings[0]?.id ?? "");
      // Allow for subpixel rounding when a fragment lands at its scroll margin.
      const anchorLine = (firstHeading ? Number.parseFloat(getComputedStyle(firstHeading).scrollMarginBlockStart) : 0) + 1;
      let current: string | null = headings[0]?.id ?? null;

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (element && element.getBoundingClientRect().top <= anchorLine) current = heading.id;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = headings.at(-1)?.id ?? null;
      }
      setActiveHeading(current);
    };

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);
    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  return (
    <nav aria-label="On this page" className="work-detail__contents min-w-0">
      <p className="meta-text font-medium">On this page</p>
      <ul className="work-detail__contents-list m-0 list-none p-0">
        {headings.map(heading => <li key={heading.id}>
          <a className="work-detail__contents-link" href={`#${heading.id}`} aria-current={activeHeading === heading.id ? "location" : undefined}>{heading.text}</a>
        </li>)}
      </ul>
    </nav>
  );
}

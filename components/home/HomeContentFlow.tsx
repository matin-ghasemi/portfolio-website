"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function HomeContentFlow({ children }: { children: ReactNode }) {
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const flow = flowRef.current;
    if (!flow) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const researchSection = flow.querySelector<HTMLElement>(".research-interests-section");
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const sectionTop = researchSection
        ? researchSection.getBoundingClientRect().top + window.scrollY
        : 0;
      const startScroll = sectionTop - window.innerHeight * 0.65;
      const fadeInStart = sectionTop - window.innerHeight * 1.05;
      const range = Math.max(1, maxScroll - startScroll);
      const progress = reduceMotion.matches
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - startScroll) / range));
      const fadeInProgress = reduceMotion.matches
        ? window.scrollY >= startScroll ? 1 : 0
        : Math.min(1, Math.max(0, (window.scrollY - fadeInStart) / Math.max(1, startScroll - fadeInStart)));
      flow.style.setProperty("--protein-x", "0vw");
      flow.style.setProperty("--protein-rotation", "0deg");
      flow.style.setProperty("--protein-opacity", `${0.075 * fadeInProgress * (1 - progress)}`);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduceMotion.addEventListener("change", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduceMotion.removeEventListener("change", onScroll);
    };
  }, []);

  return <div ref={flowRef} className="home-content-flow">{children}</div>;
}

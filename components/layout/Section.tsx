"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  labelledBy: string;
  id?: string;
  className?: string;
}

export default function Section({ children, labelledBy, id, className = "" }: SectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={labelledBy}
      className={`layout-section layout-section--reveal${isVisible ? " layout-section--visible" : ""} ${className}`.trim()}
    >
      {children}
    </section>
  );
}

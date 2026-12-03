"use client";

import { useEffect } from "react";

export function MotionLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const items = entry.target.querySelectorAll("[data-reveal-item]");
          items.forEach((item, index) => {
            const element = item as HTMLElement;
            element.style.animationDelay = `${Math.min(index * 70, 280)}ms`;
            element.classList.add("is-revealed");
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );

    document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}

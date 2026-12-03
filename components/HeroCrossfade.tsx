"use client";

import { useEffect, useState } from "react";
import { bookingUrl } from "@/lib/data";
import { Arrow } from "./Arrow";
import { ResponsiveImage } from "./ResponsiveImage";

const slides = [
  { name: "hero-ocean", alt: "MU’s secluded cliff above the blue ocean at Bingin" },
  { name: "hero-pool", alt: "MU’s tropical pool surrounded by thatched bungalows" },
  { name: "hero-cliff", alt: "Turquoise cliffside pool looking across the Bali coastline" },
];

export function HeroCrossfade() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval>;
    const start = () => {
      timer = setInterval(() => setActive((value) => (value + 1) % slides.length), 5600);
    };
    const onVisibility = () => {
      clearInterval(timer);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section id="home" className="hero frame" aria-label="MU Boutique Resort and Spa">
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <ResponsiveImage
            key={slide.name}
            name={slide.name}
            alt=""
            hero
            priority
            sizes="100vw"
            width={1600}
            height={1066}
            className={`hero-image${active === index ? " is-active" : ""}`}
          />
        ))}
      </div>
      <div className="hero-content">
        <h1>A hidden sanctuary<br />above the waves</h1>
        <div className="hero-bottom">
          <p>Boutique resort &amp; spa on the cliffs of Bingin, Bali.</p>
          <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">
            Book your stay <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

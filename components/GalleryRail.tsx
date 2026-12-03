"use client";

import { useRef } from "react";
import { gallery } from "@/lib/data";
import { Arrow } from "./Arrow";
import { ResponsiveImage } from "./ResponsiveImage";

export function GalleryRail() {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.72, behavior: "smooth" });
  };

  return (
    <section id="gallery" className="gallery frame" data-reveal>
      <div className="gallery-heading" data-reveal-item>
        <h2>A little Bali in your feed</h2>
        <div className="gallery-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous gallery images"><Arrow direction="left" /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next gallery images"><Arrow /></button>
        </div>
      </div>
      <div className="gallery-rail" ref={rail} data-reveal-item>
        {gallery.map((image) => (
          <div className={`gallery-item ${image.shape}`} key={image.name}>
            <ResponsiveImage
              name={image.name}
              alt={image.alt}
              sizes={image.shape === "wide" ? "(max-width: 700px) 86vw, 48vw" : "(max-width: 700px) 68vw, 28vw"}
              width={image.shape === "wide" ? 1000 : 800}
              height={image.shape === "wide" ? 650 : 1000}
            />
          </div>
        ))}
      </div>
      <a className="instagram-link" href="https://www.instagram.com/mu_bali" target="_blank" rel="noreferrer" data-reveal-item>
        Follow @mu_bali <Arrow />
      </a>
    </section>
  );
}

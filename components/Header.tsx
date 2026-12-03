"use client";

import { useEffect, useState } from "react";
import { bookingUrl } from "@/lib/data";
import { Arrow } from "./Arrow";

const links = [
  ["Stay", "#stay"],
  ["Dining", "#dining"],
  ["Wellness", "#wellness"],
  ["Gallery", "#gallery"],
  ["FAQ", "#faq"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="MU Bali home" onClick={() => setOpen(false)}>
        <img src="/logo.svg" alt="MU Bali" width="599" height="207" />
      </a>
      <nav id="main-navigation" className={`main-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>Contact</a>
      </nav>
      <a className="header-book" href={bookingUrl} target="_blank" rel="noreferrer">
        Book now <Arrow />
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}

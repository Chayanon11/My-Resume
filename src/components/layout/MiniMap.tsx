"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { scrollToSection } from "@/lib/keyboard";

const SECTIONS = [
  "hero",
  "about",
  "work",
  "experience",
  "stack",
  "interests",
  "contact",
];

export function MiniMap() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section minimap"
      className="no-print fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {SECTIONS.map((id) => (
        <button
          key={id}
          onClick={() => scrollToSection(id)}
          aria-label={id}
          className="group flex h-3 items-center"
        >
          <span
            className={cn(
              "block h-px bg-line-strong transition-all duration-300 group-hover:w-6 group-hover:bg-accent",
              active === id ? "w-7 bg-accent" : "w-4",
            )}
          />
        </button>
      ))}
    </nav>
  );
}

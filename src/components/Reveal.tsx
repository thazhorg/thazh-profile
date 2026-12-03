"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Restrained scroll-in reveal: fades/slides a section in once when it
 * enters the viewport. Disabled entirely for prefers-reduced-motion
 * (see globals.css). AstryX has no scroll-reveal primitive, so this
 * small client wrapper exists only to observe visibility — it adds no
 * layout of its own.
 */
export default function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={visible ? "reveal reveal-visible" : "reveal"}>
      {children}
    </div>
  );
}

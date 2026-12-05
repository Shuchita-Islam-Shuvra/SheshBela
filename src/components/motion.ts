"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "off" until the element first scrolls into view, then "on". Put both on the
 * chart's root (ref and data-play); the .viz-* classes in globals.css do the
 * motion, and switch it off for "reduce motion" and printing.
 */
export function usePlay<T extends Element>() {
  const ref = useRef<T>(null);
  const [play, setPlay] = useState<"off" | "on">("off");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setPlay("on");
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, play] as const;
}

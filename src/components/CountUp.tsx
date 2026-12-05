"use client";

import { useEffect, useRef, useState } from "react";
import { num } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

/** A number that counts up once when it scrolls into view (Bangla digits in Bangla). */
export function CountUp({ value, pre = "", suf = "", decimals = 0 }: { value: number; pre?: string; suf?: string; decimals?: number }) {
  const { lang } = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 1400);
          setV(value * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return <span ref={ref}>{pre}{num(v, lang, decimals)}{suf}</span>;
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Smooth (inertial) wheel scrolling plus a thin reading-progress bar.
 * No dependency: only a mouse on a fine pointer gets the smoothing; phones,
 * tablets and "reduce motion" users keep native scrolling. Keyboard,
 * scrollbar drags and the in-page anchors all stay in sync.
 */
function insideScroller(el: Element | null) {
  while (el && el !== document.body && el !== document.documentElement) {
    const s = getComputedStyle(el);
    if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
    el = el.parentElement;
  }
  return false;
}

export function SmoothScroll() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const smooth =
      matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const clamp = (v: number) => Math.min(max(), Math.max(0, v));
    let target = scrollY;
    let current = scrollY;
    let lastSet = scrollY;
    let last = 0;
    let raf = 0;

    const paintBar = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${max() > 0 ? Math.min(1, scrollY / max()) : 0})`;
    };
    const onScroll = () => {
      // Scrolled by something other than us (keys, scrollbar, anchor): follow it.
      if (Math.abs(scrollY - lastSet) > 1.5) target = current = lastSet = scrollY;
      paintBar();
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = target - current;
      current = Math.abs(d) < 0.4 ? target : current + d * (1 - Math.exp(-dt * 7));
      lastSet = current;
      scrollTo(0, current);
      raf = current !== target ? requestAnimationFrame(tick) : 0;
    };
    const go = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || insideScroller(e.target as Element)) return;
      // Scroll is locked (the intro is playing): let the lock hold.
      if (document.documentElement.style.overflow === "hidden") return;
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = clamp(target + dy);
      go();
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el || !id) return;
      e.preventDefault();
      target = clamp(el.getBoundingClientRect().top + scrollY - 72);
      history.replaceState(null, "", `#${id}`);
      go();
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", paintBar);
    if (smooth) {
      addEventListener("wheel", onWheel, { passive: false });
      document.addEventListener("click", onClick);
    }
    const first = requestAnimationFrame(paintBar);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", paintBar);
      removeEventListener("wheel", onWheel);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 top-0 z-50 h-1" aria-hidden>
      <div ref={bar} className="h-full origin-left bg-gradient-to-r from-brand-600 to-crust" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

/** sessionStorage key: the intro has already played in this tab. Also read by the script in src/app/layout.tsx. */
const INTRO_KEY = "sheshbela-intro";

/**
 * Logo reveal: the mark pops in, the wordmark rises letter by letter, then the
 * green curtain splits open on the hero. About 2.5 s, scroll is locked meanwhile.
 *
 * It plays once per browser tab session. A tiny script in the root layout
 * marks <html data-intro="off"> before the first paint when it has already
 * played, or when the visitor asked for reduced motion; CSS then hides it and
 * the hero shows at once, with no flash and no locked scroll.
 */
export function Intro() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro === "off" || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.dataset.intro = "off";
      return;
    }
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* private mode: it just plays again next time */
    }
    root.style.overflow = "hidden";
    const id = window.setTimeout(() => {
      root.style.overflow = "";
      root.dataset.intro = "off";
      setOn(false);
    }, 2500);
    return () => {
      window.clearTimeout(id);
      root.style.overflow = "";
    };
  }, []);

  if (!on) return null;
  return (
    <div className="intro no-print" aria-hidden>
      <span className="intro-half intro-top" />
      <span className="intro-half intro-bot" />
      <div className="intro-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon.svg" alt="" width={72} height={72} className="intro-icon" />
        <p className="intro-word">
          {[..."SheshBela"].map((c, i) => (
            <span key={i} className={i > 4 ? "text-crust" : ""} style={{ animationDelay: `${0.35 + i * 0.05}s` }}>{c}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

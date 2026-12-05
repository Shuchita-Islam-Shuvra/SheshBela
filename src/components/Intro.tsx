"use client";

import { useEffect, useState } from "react";

/**
 * Logo reveal: the mark pops in, the wordmark rises letter by letter, then the
 * green curtain splits open on the hero. About 2.5 s, scroll is locked meanwhile.
 * "Reduce motion" users never see it (hidden in CSS).
 */
export function Intro() {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const id = window.setTimeout(() => {
      root.style.overflow = "";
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

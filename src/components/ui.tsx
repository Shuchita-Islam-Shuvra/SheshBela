"use client";

import { type ReactNode, useEffect, useState, useSyncExternalStore } from "react";
import type { Risk } from "@/lib/data";
import { type Text, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

export function Logo({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" width={size} height={size} className="rounded-md" />
      <span>
        Shesh<span className="text-crust">Bela</span>
      </span>
    </span>
  );
}

export function LangToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const base = dark
    ? "border-white/30 text-white"
    : "border-hairline bg-white text-ink";
  return (
    <div
      role="group"
      aria-label="Language"
      className={`inline-flex rounded-full border p-0.5 text-xs font-medium ${base}`}
    >
      {(["en", "bn"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`min-h-8 rounded-full px-2.5 py-1.5 transition min-[400px]:px-3 ${
            lang === l
              ? dark
                ? "bg-white text-brand-700"
                : "bg-brand-600 text-white"
              : "opacity-80 hover:opacity-100"
          }`}
        >
          {l === "en" ? "English" : "বাংলা"}
        </button>
      ))}
    </div>
  );
}

const statusStyle: Record<Risk, { cls: string; icon: string }> = {
  red: { cls: "bg-crit-bg text-crit-text", icon: "▲" },
  yellow: { cls: "bg-warn-bg text-warn-text", icon: "●" },
  green: { cls: "bg-good-bg text-good-text", icon: "✓" },
  soldout: { cls: "bg-brand-50 text-brand-700", icon: "★" },
};

/** Risk state: always icon + label + colour, never colour alone. */
export function StatusBadge({ status }: { status: Risk }) {
  const { t } = useLang();
  const s = statusStyle[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${s.cls}`}
    >
      <span aria-hidden className="text-[12px]">
        {s.icon}
      </span>
      {t(ui.status[status])}
    </span>
  );
}

export const statusBar: Record<Risk, string> = {
  red: "bg-crit",
  yellow: "bg-warn",
  green: "bg-good",
  soldout: "bg-brand-500",
};

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`card-soft p-4 ${
        /(^|\s)bg-/.test(className) ? "" : "bg-white"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function TimeChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-xs font-medium text-white">
      <span aria-hidden>🕒</span>
      {children}
    </span>
  );
}

export function SectionTitle({
  title,
  sub,
  right,
}: {
  title: string;
  sub?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div>
        <h1 className="display-h text-2xl @min-[600px]:text-3xl">{title}</h1>
        {sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

const noop = () => () => {};

/**
 * Reads text aloud with the browser's own speech voices (Web Speech API, no
 * server). Many owners prefer listening to reading. Uses a Bangla voice when
 * the browser has one (Android Chrome, Edge); otherwise falls back to English.
 */
export function SpeakButton({ text, className = "", compact = false }: { text: Text; className?: string; compact?: boolean }) {
  const { lang, t } = useLang();
  const supported = useSyncExternalStore(noop, () => "speechSynthesis" in window, () => false);
  const [speaking, setSpeaking] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!supported) return null;

  const speak = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const voices = synth.getVoices();
    const bnVoice = voices.find((v) => v.lang.toLowerCase().startsWith("bn"));
    const useBn = lang === "bn" && !!bnVoice;
    const u = new SpeechSynthesisUtterance(useBn ? text.bn : text.en);
    u.lang = useBn ? bnVoice!.lang : "en-US";
    const voice = useBn ? bnVoice : voices.find((v) => v.lang.toLowerCase().startsWith("en"));
    if (voice) u.voice = voice;
    u.rate = useBn ? 0.9 : 1;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setFallback(lang === "bn" && !bnVoice);
    setSpeaking(true);
    synth.speak(u);
  };

  const label = speaking ? t({ en: "Stop", bn: "থামুন" }) : t({ en: "Listen", bn: "শুনুন" });
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={speak}
        aria-pressed={speaking}
        aria-label={compact ? label : undefined}
        title={label}
        className={`inline-flex min-h-8 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
          speaking ? "speaking border-brand-600 bg-brand-600 text-white" : "border-brand-100 bg-white text-brand-700 hover:bg-brand-50"
        }`}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {speaking ? (
            <path d="M7 6h3v12H7zM14 6h3v12h-3z" />
          ) : (
            <path d="M11 5 6 9H3v6h3l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
          )}
        </svg>
        {!compact && label}
      </button>
      {speaking && fallback && (
        <span className="text-xs text-muted">{t({ en: "", bn: "এই ব্রাউজারে বাংলা ভয়েস নেই, ইংরেজিতে পড়ছে" })}</span>
      )}
    </span>
  );
}

/* Colour theme (light / dark) for the homepage (.site-ui) and the demo (.demo-ui). Saved in
   localStorage; src/app/layout.tsx applies it before the first paint. */
const THEME_KEY = "sheshbela-theme";
const themeListeners = new Set<() => void>();
const subscribeTheme = (cb: () => void) => {
  themeListeners.add(cb);
  return () => {
    themeListeners.delete(cb);
  };
};
const readTheme = () => document.documentElement.getAttribute("data-demo-theme") === "dark";

export function ThemeToggle({ dark = false }: { dark?: boolean }) {
  const { t } = useLang();
  const isDark = useSyncExternalStore(subscribeTheme, readTheme, () => false);
  const toggle = () => {
    const next = !isDark;
    if (next) document.documentElement.setAttribute("data-demo-theme", "dark");
    else document.documentElement.removeAttribute("data-demo-theme");
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {
      /* private mode: keep it for this page only */
    }
    themeListeners.forEach((l) => l());
  };
  const label = isDark ? t({ en: "Light mode", bn: "লাইট মোড" }) : t({ en: "Dark mode", bn: "ডার্ক মোড" });
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
        dark ? "border-white/30 text-white hover:bg-white/10" : "border-hairline bg-white text-ink hover:bg-cream"
      }`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {isDark ? (
          <path d="M12 3v2m0 14v2M5.6 5.6 7 7m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        )}
      </svg>
    </button>
  );
}

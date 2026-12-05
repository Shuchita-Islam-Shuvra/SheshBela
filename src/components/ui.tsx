"use client";

import type { ReactNode } from "react";
import type { Risk } from "@/lib/data";
import { ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icon.svg" alt="" width={28} height={28} className="rounded-md" />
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
          className={`min-h-8 rounded-full px-3 py-1.5 transition ${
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
      <span aria-hidden className="text-[10px]">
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
      className={`rounded-2xl border border-hairline p-4 shadow-sm ${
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
        <h1 className="text-xl font-bold leading-tight">{title}</h1>
        {sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

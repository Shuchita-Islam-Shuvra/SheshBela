"use client";

import { useState } from "react";
import { type Detail, moduleBreakdown, week } from "@/lib/data";
import type { Text } from "@/lib/i18n";
import { clock, kg, num } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const C = {
  s1: "#257de0",
  s2: "#f47230",
  s3: "#00b894",
  ref: "#666666",
  grid: "#e7e7e7",
  axis: "#c2c2c2",
  muted: "#666666",
  pos: "#ec4647",
  neg: "#257de0",
};

/* ------------------------------------------------------------------ */
/* Hourly sales: today vs normal Thursday, with forecast band            */
/* ------------------------------------------------------------------ */

export function HourlyChart({ hourly }: { hourly: NonNullable<Detail["hourly"]> }) {
  const { lang, t } = useLang();
  const [hover, setHover] = useState<number | null>(null);

  const n = hourly.normalThursday.length; // 14 slots, 8 AM .. 9 PM
  const nowIdx = hourly.now - hourly.startHour; // 7: first forecast slot
  const W = 340;
  const H = 170;
  const pad = { l: 26, r: 10, t: 10, b: 24 };
  const yMax = 5;
  const x = (i: number) => pad.l + ((i + 0.5) / n) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const line = (vals: number[], offset = 0) =>
    vals.map((v, i) => `${i === 0 ? "M" : "L"}${x(i + offset)},${y(v)}`).join(" ");

  const fIdx = (i: number) => i - nowIdx; // index into forecast arrays
  const band =
    hourly.forecastP90.map((v, i) => `${i === 0 ? "M" : "L"}${x(i + nowIdx)},${y(v)}`).join(" ") +
    " " +
    [...hourly.forecastP10]
      .map((v, i) => [v, i] as const)
      .reverse()
      .map(([v, i]) => `L${x(i + nowIdx)},${y(v)}`)
      .join(" ") +
    " Z";

  const rows = Array.from({ length: n }, (_, i) => ({
    hour: hourly.startHour + i,
    normal: hourly.normalThursday[i],
    today: i < nowIdx ? hourly.today[i] : null,
    p50: i >= nowIdx ? hourly.forecastP50[fIdx(i)] : null,
    p10: i >= nowIdx ? hourly.forecastP10[fIdx(i)] : null,
    p90: i >= nowIdx ? hourly.forecastP90[fIdx(i)] : null,
  }));

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * (W - pad.l - pad.r);
    const i = Math.min(n - 1, Math.max(0, Math.floor((px / (W - pad.l - pad.r)) * n)));
    setHover(i);
  };

  const h = hover !== null ? rows[hover] : null;

  return (
    <figure>
      <figcaption className="mb-2 text-sm font-semibold">
        {t({ en: "Pieces sold per hour", bn: "প্রতি ঘণ্টায় বিক্রি (টি)" })}
      </figcaption>
      <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <svg width="18" height="8" aria-hidden>
            <line x1="0" y1="4" x2="18" y2="4" stroke={C.s1} strokeWidth="2" />
          </svg>
          {t({ en: "Today", bn: "আজ" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <svg width="18" height="8" aria-hidden>
            <rect width="18" height="8" fill={C.s1} opacity="0.15" />
            <line x1="0" y1="4" x2="18" y2="4" stroke={C.s1} strokeWidth="2" strokeDasharray="3 2" />
          </svg>
          {t({ en: "Forecast, no discount (P10–P90)", bn: "পূর্বাভাস, ছাড় ছাড়া (P10–P90)" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <svg width="18" height="8" aria-hidden>
            <line x1="0" y1="4" x2="18" y2="4" stroke={C.ref} strokeWidth="2" strokeDasharray="1 2" />
          </svg>
          {t({ en: "Normal Thursday", bn: "সাধারণ বৃহস্পতিবার" })}
        </span>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Hourly sales chart">
          {[0, 1, 2, 3, 4, 5].map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? C.axis : C.grid} strokeWidth="1" />
              <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="9" fill={C.muted}>
                {num(v, lang)}
              </text>
            </g>
          ))}
          {rows.map((r, i) =>
            i % 3 === 0 ? (
              <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="9" fill={C.muted}>
                {clock(r.hour, "en").replace(":00", "").replace(" ", "")}
              </text>
            ) : null,
          )}
          {/* now marker */}
          <line x1={x(nowIdx) - (x(1) - x(0)) / 2} x2={x(nowIdx) - (x(1) - x(0)) / 2} y1={pad.t} y2={H - pad.b} stroke={C.ref} strokeWidth="1" />
          <text x={x(nowIdx) - (x(1) - x(0)) / 2 + 3} y={pad.t + 8} fontSize="9" fill={C.muted}>
            {t({ en: "now", bn: "এখন" })}
          </text>

          <path d={band} fill={C.s1} opacity="0.15" />
          <path d={line(hourly.normalThursday)} fill="none" stroke={C.ref} strokeWidth="2" strokeDasharray="1 3" strokeLinecap="round" />
          <path d={line(hourly.forecastP50, nowIdx)} fill="none" stroke={C.s1} strokeWidth="2" strokeDasharray="4 3" />
          <path d={line(hourly.today)} fill="none" stroke={C.s1} strokeWidth="2" strokeLinejoin="round" />
          <circle cx={x(nowIdx - 1)} cy={y(hourly.today[nowIdx - 1])} r="4" fill={C.s1} stroke="#fff" strokeWidth="2" />

          {h && hover !== null && (
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} stroke="#191919" strokeWidth="1" opacity="0.5" />
          )}
          <rect
            x={pad.l}
            y={pad.t}
            width={W - pad.l - pad.r}
            height={H - pad.t - pad.b}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          />
        </svg>
        {h && hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 w-40 rounded-lg border border-hairline bg-white p-2 text-[11px] shadow-lg"
            style={{ left: `${Math.min(55, Math.max(0, (x(hover) / W) * 100 - 20))}%` }}
          >
            <p className="font-semibold">
              {clock(h.hour, lang)}–{clock(h.hour + 1, lang)}
            </p>
            {h.today !== null && (
              <p>
                {t({ en: "Today", bn: "আজ" })}: <b>{num(h.today, lang)}</b>
              </p>
            )}
            {h.p50 !== null && (
              <p>
                {t({ en: "Forecast", bn: "পূর্বাভাস" })}: <b>{num(h.p50, lang)}</b> ({num(h.p10!, lang)}–{num(h.p90!, lang)})
              </p>
            )}
            <p>
              {t({ en: "Normal Thursday", bn: "সাধারণ বৃহস্পতিবার" })}: <b>{num(h.normal, lang)}</b>
            </p>
          </div>
        )}
      </div>

      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="py-1 font-medium">{t({ en: "Hour", bn: "সময়" })}</th>
              <th className="font-medium">{t({ en: "Today", bn: "আজ" })}</th>
              <th className="font-medium">{t({ en: "Forecast", bn: "পূর্বাভাস" })}</th>
              <th className="font-medium">{t({ en: "Normal", bn: "সাধারণ" })}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.hour} className="border-t border-hairline">
                <td className="py-1">{clock(r.hour, lang)}</td>
                <td>{r.today !== null ? num(r.today, lang) : "–"}</td>
                <td>{r.p50 !== null ? `${num(r.p50, lang)} (${num(r.p10!, lang)}–${num(r.p90!, lang)})` : "–"}</td>
                <td>{num(r.normal, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* "Why" factors: diverging bars (raises risk / lowers risk)            */
/* ------------------------------------------------------------------ */

export function FactorBars({ factors }: { factors: { label: Text; points: number }[] }) {
  const { lang, t } = useLang();
  const max = Math.max(...factors.map((f) => Math.abs(f.points)));
  return (
    <figure>
      <figcaption className="mb-1 text-sm font-semibold">
        {t({ en: "What drives the risk", bn: "ঝুঁকির কারণগুলো" })}
      </figcaption>
      <div className="mb-2 flex gap-4 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: C.pos }} />
          {t({ en: "raises risk", bn: "ঝুঁকি বাড়ায়" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: C.neg }} />
          {t({ en: "lowers risk", bn: "ঝুঁকি কমায়" })}
        </span>
      </div>
      <ul className="space-y-2">
        {factors.map((f) => {
          const w = (Math.abs(f.points) / max) * 50;
          const positive = f.points > 0;
          return (
            <li key={f.label.en} className="text-xs" title={`${f.points > 0 ? "+" : ""}${f.points} pts`}>
              <div className="mb-0.5 flex justify-between gap-2">
                <span>{t(f.label)}</span>
                <span className="shrink-0 font-semibold tabular-nums">
                  {positive ? "+" : "−"}
                  {num(Math.abs(f.points), lang)} {t({ en: "pts", bn: "পয়েন্ট" })}
                </span>
              </div>
              <div className="relative h-2.5">
                <div className="absolute inset-y-0 left-1/2 w-px bg-[#c2c2c2]" />
                <div
                  className="absolute inset-y-0"
                  style={{
                    background: positive ? C.pos : C.neg,
                    left: positive ? "50%" : `${50 - w}%`,
                    width: `${w}%`,
                    borderRadius: positive ? "0 4px 4px 0" : "4px 0 0 4px",
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Weekly waste: grouped bars, before vs with SheshBela                    */
/* ------------------------------------------------------------------ */

export function WeeklyWasteChart() {
  const { lang, t } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const W = 340;
  const H = 180;
  const pad = { l: 26, r: 6, t: 10, b: 22 };
  const yMax = 10;
  const n = week.days.length;
  const slot = (W - pad.l - pad.r) / n;
  const bw = 12;
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const base = y(0);

  // Bar with 4px rounded top, square at the baseline.
  const bar = (x0: number, v: number) => {
    const top = y(v);
    const r = 4;
    return `M${x0},${base} L${x0},${top + r} Q${x0},${top} ${x0 + r},${top} L${x0 + bw - r},${top} Q${x0 + bw},${top} ${x0 + bw},${top + r} L${x0 + bw},${base} Z`;
  };

  return (
    <figure>
      <figcaption className="mb-1 text-sm font-semibold">
        {t({ en: "Food left unsold per day (kg)", bn: "প্রতিদিন অবিক্রীত খাবার (কেজি)" })}
      </figcaption>
      <div className="mb-2 flex gap-4 text-[11px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: C.s2 }} />
          {t({ en: "Usual week (before)", bn: "সাধারণ সপ্তাহ (আগে)" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: C.s1 }} />
          {t({ en: "With SheshBela", bn: "শেষবেলা সহ" })}
        </span>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Weekly waste chart">
          {[0, 2, 4, 6, 8, 10].map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? C.axis : C.grid} />
              <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="9" fill={C.muted}>
                {num(v, lang)}
              </text>
            </g>
          ))}
          {week.days.map((d, i) => {
            const cx = pad.l + slot * i + slot / 2;
            const x1 = cx - bw - 1; // 2px gap between the pair
            const x2 = cx + 1;
            const active = hover === i;
            return (
              <g
                key={d.en}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                tabIndex={0}
                style={{ outline: "none" }}
              >
                <rect x={cx - slot / 2} y={pad.t} width={slot} height={H - pad.t - pad.b} fill={active ? "#f4f4f4" : "transparent"} />
                <path d={bar(x1, week.wasteBefore[i])} fill={C.s2} />
                <path d={bar(x2, week.wasteWith[i])} fill={C.s1} />
                <text x={cx} y={H - 7} textAnchor="middle" fontSize="9" fill={C.muted}>
                  {t(d)}
                </text>
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 w-40 rounded-lg border border-hairline bg-white p-2 text-[11px] shadow-lg"
            style={{ left: `${Math.min(55, Math.max(0, ((pad.l + slot * hover) / W) * 100 - 10))}%` }}
          >
            <p className="font-semibold">{t(week.days[hover])}</p>
            <p>
              {t({ en: "Before", bn: "আগে" })}: <b>{kg(week.wasteBefore[hover], lang)}</b>
            </p>
            <p>
              {t({ en: "With SheshBela", bn: "শেষবেলা সহ" })}: <b>{kg(week.wasteWith[hover], lang)}</b>
            </p>
            <p className="text-muted">
              {t({ en: "Saved", bn: "বাঁচল" })}: {kg(week.wasteBefore[hover] - week.wasteWith[hover], lang)}
            </p>
          </div>
        )}
      </div>
      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="py-1 font-medium">{t({ en: "Day", bn: "দিন" })}</th>
              <th className="font-medium">{t({ en: "Before", bn: "আগে" })}</th>
              <th className="font-medium">{t({ en: "With SheshBela", bn: "শেষবেলা সহ" })}</th>
            </tr>
          </thead>
          <tbody>
            {week.days.map((d, i) => (
              <tr key={d.en} className="border-t border-hairline">
                <td className="py-1">{t(d)}</td>
                <td>{kg(week.wasteBefore[i], lang)}</td>
                <td>{kg(week.wasteWith[i], lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Where the savings came from: one segmented bar, 3 parts               */
/* ------------------------------------------------------------------ */

export function ModuleBar() {
  const { lang, t } = useLang();
  const total = moduleBreakdown.reduce((s, m) => s + m.kg, 0);
  const colors = { plan: C.s1, price: C.s2, rescue: C.s3 };
  return (
    <figure>
      <figcaption className="mb-2 text-sm font-semibold">
        {t({ en: "Where the savings came from", bn: "কোথা থেকে সাশ্রয় এলো" })}
      </figcaption>
      <div className="flex h-4 gap-0.5 overflow-hidden rounded">
        {moduleBreakdown.map((m) => (
          <div
            key={m.key}
            title={`${t(m.label)}: ${kg(m.kg, lang)}`}
            style={{ width: `${(m.kg / total) * 100}%`, background: colors[m.key] }}
          />
        ))}
      </div>
      <ul className="mt-2 space-y-1 text-xs">
        {moduleBreakdown.map((m) => (
          <li key={m.key} className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ background: colors[m.key] }} />
              {t(m.label)}
            </span>
            <span className="font-semibold tabular-nums">
              {kg(m.kg, lang)} · {num(Math.round((m.kg / total) * 100), lang)}%
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

"use client";

import { type CSSProperties, useState } from "react";
import { accuracy, type Detail, moduleBreakdown, type Scenario, week } from "@/lib/data";
import type { Text } from "@/lib/i18n";
import { clock, kg, money, num, pct } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { usePlay } from "./motion";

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
  const [ref, play] = usePlay<HTMLElement>();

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
    <figure ref={ref} data-play={play}>
      <figcaption className="mb-2 text-sm font-semibold">
        {t({ en: "Pieces sold per hour", bn: "প্রতি ঘণ্টায় বিক্রি (টি)" })}
      </figcaption>
      <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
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
              <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="10.5" fill={C.muted}>
                {num(v, lang)}
              </text>
            </g>
          ))}
          {rows.map((r, i) =>
            i % 3 === 0 ? (
              <text key={i} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10.5" fill={C.muted}>
                {clock(r.hour, "en").replace(":00", "").replace(" ", "")}
              </text>
            ) : null,
          )}
          {/* now marker */}
          <line x1={x(nowIdx) - (x(1) - x(0)) / 2} x2={x(nowIdx) - (x(1) - x(0)) / 2} y1={pad.t} y2={H - pad.b} stroke={C.ref} strokeWidth="1" />
          <text x={x(nowIdx) - (x(1) - x(0)) / 2 + 3} y={pad.t + 8} fontSize="10.5" fill={C.muted}>
            {t({ en: "now", bn: "এখন" })}
          </text>

          <g className="viz-draw">
          <path d={band} fill={C.s1} opacity="0.15" />
          <path d={line(hourly.normalThursday)} fill="none" stroke={C.ref} strokeWidth="2" strokeDasharray="1 3" strokeLinecap="round" />
          <path d={line(hourly.forecastP50, nowIdx)} fill="none" stroke={C.s1} strokeWidth="2" strokeDasharray="4 3" />
          <path d={line(hourly.today)} fill="none" stroke={C.s1} strokeWidth="2" strokeLinejoin="round" />
          </g>
          <circle className="viz-fade" style={{ transitionDelay: "0.8s" }} cx={x(nowIdx - 1)} cy={y(hourly.today[nowIdx - 1])} r="4" fill={C.s1} stroke="#fff" strokeWidth="2" />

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
            className="pointer-events-none absolute top-0 z-10 w-40 rounded-lg border border-hairline bg-white p-2 text-xs shadow-lg"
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
        <summary className="-my-1 cursor-pointer py-2 text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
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
  const [ref, play] = usePlay<HTMLElement>();
  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="mb-1 text-sm font-semibold">
        {t({ en: "What drives the risk", bn: "ঝুঁকির কারণগুলো" })}
      </figcaption>
      <div className="mb-2 flex gap-4 text-xs text-muted">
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
        {factors.map((f, i) => {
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
                  className={`absolute inset-y-0 ${positive ? "viz-x" : "viz-x-r"}`}
                  style={{
                    transitionDelay: `${i * 90}ms`,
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
  const [ref, play] = usePlay<HTMLElement>();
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
    <figure ref={ref} data-play={play}>
      <figcaption className="mb-1 text-sm font-semibold">
        {t({ en: "Food left unsold per day (kg)", bn: "প্রতিদিন অবিক্রীত খাবার (কেজি)" })}
      </figcaption>
      <div className="mb-2 flex gap-4 text-xs text-muted">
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
              <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="10.5" fill={C.muted}>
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
                <path className="viz-up" style={{ transitionDelay: `${i * 70}ms` }} d={bar(x1, week.wasteBefore[i])} fill={C.s2} />
                <path className="viz-up" style={{ transitionDelay: `${i * 70 + 120}ms` }} d={bar(x2, week.wasteWith[i])} fill={C.s1} />
                <text x={cx} y={H - 7} textAnchor="middle" fontSize="10.5" fill={C.muted}>
                  {t(d)}
                </text>
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div
            className="pointer-events-none absolute top-0 z-10 w-40 rounded-lg border border-hairline bg-white p-2 text-xs shadow-lg"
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
        <summary className="-my-1 cursor-pointer py-2 text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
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
  const [ref, play] = usePlay<HTMLElement>();
  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="mb-2 text-sm font-semibold">
        {t({ en: "Where the savings came from", bn: "কোথা থেকে সাশ্রয় এলো" })}
      </figcaption>
      <div className="viz-x flex h-4 gap-0.5 overflow-hidden rounded">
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

/* ------------------------------------------------------------------ */
/* Taka recovered per day: one series, so the title names it            */
/* ------------------------------------------------------------------ */

export function RecoveredChart() {
  const { lang, t } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const [ref, play] = usePlay<HTMLElement>();
  const W = 340;
  const H = 180;
  const pad = { l: 28, r: 12, t: 16, b: 22 };
  const yMax = 800;
  const values = week.recovered;
  const step = (W - pad.l - pad.r) / (values.length - 1);
  const x = (i: number) => pad.l + step * i;
  const y = (v: number) => pad.t + (1 - v / yMax) * (H - pad.t - pad.b);
  const path = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`).join(" ");
  const area = `${path} L${x(values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const best = values.indexOf(Math.max(...values));
  const shown = hover ?? best;

  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="mb-1 text-sm font-semibold">
        {t({ en: "Taka recovered per day", bn: "প্রতিদিন ফেরত আসা টাকা" })}
      </figcaption>
      <p className="mb-2 text-xs text-muted">
        {t(week.days[shown])}: <b className="text-ink">{money(values[shown], lang)}</b>
        {hover === null && ` · ${t({ en: "best day", bn: "সেরা দিন" })}`}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Taka recovered per day">
        {[0, 200, 400, 600, 800].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? C.axis : C.grid} />
            <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="10.5" fill={C.muted}>
              {num(v, lang)}
            </text>
          </g>
        ))}
        {week.days.map((d, i) => (
          <text key={d.en} x={x(i)} y={H - 7} textAnchor="middle" fontSize="10.5" fill={C.muted}>
            {t(d)}
          </text>
        ))}
        <g className="viz-draw">
          <path d={area} fill={C.s1} opacity="0.1" />
          <path d={path} fill="none" stroke={C.s1} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <line x1={x(shown)} x2={x(shown)} y1={pad.t} y2={y(0)} stroke="#191919" opacity="0.25" />
        <circle className="viz-fade" style={{ transitionDelay: "1.1s" }} cx={x(shown)} cy={y(values[shown])} r="4.5" fill={C.s1} stroke="#fff" strokeWidth="2" />
        {values.map((v, i) => (
          <rect
            key={i}
            x={x(i) - step / 2}
            y={pad.t}
            width={step}
            height={H - pad.t - pad.b}
            fill="transparent"
            tabIndex={0}
            style={{ outline: "none" }}
            aria-label={`${t(week.days[i])}: ${money(v, lang)}`}
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(i)}
            onBlur={() => setHover(null)}
          />
        ))}
      </svg>
      <details className="mt-2 text-xs">
        <summary className="-my-1 cursor-pointer py-2 text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <tbody>
            {week.days.map((d, i) => (
              <tr key={d.en} className="border-t border-hairline">
                <td className="py-1">{t(d)}</td>
                <td className="text-right">{money(values[i], lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Model quality: forecast error against the baseline, and acceptance   */
/* ------------------------------------------------------------------ */

export function ForecastError() {
  const { lang, t } = useLang();
  const [ref, play] = usePlay<HTMLElement>();
  const rows = [
    { label: t({ en: "SheshBela", bn: "শেষবেলা" }), value: accuracy.wape, color: C.s1 },
    { label: t({ en: "'Same as last week'", bn: "'গত সপ্তাহের মতো'" }), value: accuracy.baselineWape, color: "#b9c0c9" },
  ];
  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="text-sm font-semibold">{t({ en: "Forecast error (WAPE)", bn: "পূর্বাভাসের ভুল (WAPE)" })}</figcaption>
      <p className="mb-3 text-xs text-muted">{t({ en: "Lower is better", bn: "যত কম, তত ভালো" })}</p>
      <ul className="space-y-3">
        {rows.map((r, i) => (
          <li key={r.label} className="text-xs">
            <div className="mb-1 flex justify-between">
              <span>{r.label}</span>
              <span className="font-semibold">{pct(r.value, lang)}</span>
            </div>
            <div className="h-3">
              <div
                className="viz-x h-full rounded-r"
                style={{ width: `${(r.value / accuracy.baselineWape) * 100}%`, background: r.color, transitionDelay: `${i * 150}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function AcceptedMeter() {
  const { lang, t } = useLang();
  const [ref, play] = usePlay<HTMLElement>();
  const share = Math.round((accuracy.accepted / accuracy.suggested) * 100);
  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="text-sm font-semibold">{t({ en: "Suggestions accepted", bn: "গ্রহণ করা পরামর্শ" })}</figcaption>
      <p className="mt-2 text-3xl font-bold">
        {num(accuracy.accepted, lang)}/{num(accuracy.suggested, lang)}
        <span className="ml-2 text-sm font-medium text-muted">{pct(share, lang)}</span>
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-series-1/20">
        <div className="viz-x h-full rounded-full" style={{ width: `${share}%`, background: C.s1 }} />
      </div>
      <p className="mt-2 text-xs text-muted">{t({ en: "Ignored ones teach the model too", bn: "বাদ দেওয়াগুলো থেকেও মডেল শেখে" })}</p>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* What-if: every discount level side by side, from the sample table    */
/* ------------------------------------------------------------------ */

type DiscountProps = {
  rows: Scenario[]; // one start time, all discount levels
  selected: number;
  recommended: number | null; // discount to star, if this start time is the recommended one
  blocked: (discount: number) => boolean; // below the price floor
  onSelect: (discount: number) => void;
};

function DiscountColumns({ title, rows, selected, recommended, blocked, onSelect, value, max, format }: DiscountProps & {
  title: string;
  value: (s: Scenario) => number;
  max: number;
  format: (v: number) => string;
}) {
  const { lang } = useLang();
  const [hover, setHover] = useState<number | null>(null);
  const W = 340;
  const H = 128;
  const pad = { l: 34, r: 6, t: 18, b: 20 };
  const slot = (W - pad.l - pad.r) / rows.length;
  const bw = 22;
  const y = (v: number) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const base = y(0);
  const bar = (x0: number, v: number) => {
    const top = y(v);
    const r = Math.min(4, base - top);
    return `M${x0},${base} L${x0},${top + r} Q${x0},${top} ${x0 + r},${top} L${x0 + bw - r},${top} Q${x0 + bw},${top} ${x0 + bw},${top + r} L${x0 + bw},${base} Z`;
  };

  return (
    <div>
      <p className="mb-1 text-xs font-semibold text-muted">{title}</p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="group" aria-label={title}>
        {[0, max / 2, max].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? C.axis : C.grid} />
            <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize="10.5" fill={C.muted}>
              {num(v, lang)}
            </text>
          </g>
        ))}
        {rows.map((s, i) => {
          const cx = pad.l + slot * i + slot / 2;
          const d = bar(cx - bw / 2, value(s));
          const on = s.discount === selected;
          const labelled = hover === null ? on : hover === s.discount;
          return (
            <g
              key={s.discount}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={`${pct(s.discount, lang)}: ${format(value(s))}`}
              className="cursor-pointer"
              style={{ outline: "none" }}
              onClick={() => onSelect(s.discount)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                onSelect(s.discount);
              }}
              onPointerEnter={() => setHover(s.discount)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(s.discount)}
              onBlur={() => setHover(null)}
            >
              <rect x={cx - slot / 2} y={0} width={slot} height={H} fill="transparent" />
              <g className="viz-up" style={{ transitionDelay: `${i * 60}ms` }}>
                <path
                  className="viz-morph"
                  d={d}
                  style={{ d: `path("${d}")` } as CSSProperties}
                  fill={on ? C.s1 : hover === s.discount ? "#8f9bab" : "#cdd5df"}
                  opacity={blocked(s.discount) ? 0.35 : 1}
                />
              </g>
              {labelled && (
                <text x={cx} y={y(value(s)) - 5} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#191919">
                  {format(value(s))}
                </text>
              )}
              <text x={cx} y={H - 6} textAnchor="middle" fontSize="10.5" fill={on ? "#191919" : C.muted} fontWeight={on ? 700 : 400}>
                {pct(s.discount, lang)}
                {recommended === s.discount ? " ★" : ""}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DiscountChart(props: DiscountProps & { startLabel: string }) {
  const { lang, t } = useLang();
  const [ref, play] = usePlay<HTMLElement>();
  const { rows, startLabel, blocked } = props;
  const revenueMax = Math.ceil(Math.max(...rows.map((s) => s.revenue)) / 400) * 400 + 400;

  return (
    <figure ref={ref} data-play={play}>
      <figcaption className="text-sm font-semibold">{t({ en: "Compare every discount", bn: "সব ছাড় পাশাপাশি দেখুন" })}</figcaption>
      <p className="mb-3 text-xs text-muted">
        {t({ en: `Starting ${startLabel}. Tap a column to try it.`, bn: `শুরু ${startLabel}। যেকোনো কলামে চাপ দিয়ে দেখুন।` })}
      </p>
      <div className="space-y-3">
        <DiscountColumns {...props} title={t({ en: "Leftover risk (%)", bn: "বেঁচে যাওয়ার ঝুঁকি (%)" })} value={(s) => s.leftoverRisk} max={100} format={(v) => pct(v, lang)} />
        <DiscountColumns {...props} title={t({ en: "Revenue until closing", bn: "বন্ধ পর্যন্ত আয়" })} value={(s) => s.revenue} max={revenueMax} format={(v) => money(v, lang)} />
      </div>
      {rows.some((s) => blocked(s.discount)) && (
        <p className="mt-2 text-xs text-muted">{t({ en: "Faded: below the price floor, never suggested.", bn: "ফিকে কলাম: সর্বনিম্ন দামের নিচে, পরামর্শ দেওয়া হয় না।" })}</p>
      )}
      <details className="mt-2 text-xs">
        <summary className="-my-1 cursor-pointer py-2 text-muted">{t({ en: "Show as table", bn: "টেবিল আকারে দেখুন" })}</summary>
        <table className="mt-2 w-full text-left tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="py-1 font-medium">{t({ en: "Discount", bn: "ছাড়" })}</th>
              <th className="font-medium">{t({ en: "Risk", bn: "ঝুঁকি" })}</th>
              <th className="font-medium">{t({ en: "Revenue", bn: "আয়" })}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.discount} className="border-t border-hairline">
                <td className="py-1">{pct(s.discount, lang)}</td>
                <td>{pct(s.leftoverRisk, lang)}</td>
                <td>{money(s.revenue, lang)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { FactorBars, HourlyChart } from "@/components/charts";
import { Card, StatusBadge, TimeChip } from "@/components/ui";
import {
  explanation,
  itemById,
  priceFloor,
  recommended,
  scenarios,
  snapshots,
} from "@/lib/data";
import { clock, kg, money, num, pct, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const STARTS = [17, 18, 19];
const DISCOUNTS = [0, 10, 20, 30, 40, 50];

export function ItemDetail({ id }: { id: string }) {
  const { lang, t } = useLang();
  const item = itemById[id];
  const row = snapshots[0].rows.find((r) => r.id === id)!;
  const [discount, setDiscount] = useState(recommended.discount);
  const [start, setStart] = useState(recommended.start);
  const [decision, setDecision] = useState<"accepted" | "ignored" | null>(null);

  // Look the answer up in the pre-computed sample table (no model runs here).
  const s = scenarios.find((x) => x.start === start && x.discount === discount)!;
  const none = scenarios.find((x) => x.start === start && x.discount === 0)!;
  const isRec = start === recommended.start && discount === recommended.discount;
  const dealPrice = Math.round(item.price * (1 - discount / 100));
  const extraRevenue = s.revenue - none.revenue;
  const riskStatus = s.leftoverRisk >= 60 ? "red" : s.leftoverRisk >= 30 ? "yellow" : "green";

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <Link href="/demo/risk/" className="text-sm text-muted hover:text-ink">
          ← {t({ en: "Risk list", bn: "ঝুঁকির তালিকা" })}
        </Link>
        <TimeChip>{clock(15, lang)}</TimeChip>
      </div>

      <Card className="mb-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">{t(item.name)}</h1>
            <p className="text-sm text-muted">
              {money(item.price, lang)} · {t(item.shelfLife)}
            </p>
          </div>
          <StatusBadge status={row.status} />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-cream p-2">
            <p className="text-lg font-bold">{num(item.planQty, lang)}</p>
            <p className="text-[11px] text-muted">{t({ en: "made today", bn: "আজ বানানো" })}</p>
          </div>
          <div className="rounded-xl bg-cream p-2">
            <p className="text-lg font-bold">{num(row.left, lang)}</p>
            <p className="text-[11px] text-muted">{t({ en: "still left", bn: "এখনও বাকি" })}</p>
          </div>
          <div className="rounded-xl bg-crit-bg p-2 text-crit-text">
            <p className="text-lg font-bold">{pct(row.leftoverRisk, lang)}</p>
            <p className="text-[11px]">{t({ en: "leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}</p>
          </div>
        </div>
      </Card>

      {/* Recommendation + Bangla reason */}
      <Card className="mb-4 border-brand-100 bg-brand-50">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          💡 {t({ en: "Recommendation", bn: "পরামর্শ" })}
        </p>
        <p className="mt-1 text-lg font-bold text-brand-900">
          {t({
            en: `${recommended.discount}% off from ${clock(recommended.start, "en")}`,
            bn: `${clock(recommended.start, "bn")} থেকে ${num(recommended.discount, "bn")}% ছাড়`,
          })}
        </p>
        <p lang="bn" className="mt-2 text-[15px] leading-relaxed text-ink">
          {explanation.bn}
        </p>
        {lang === "en" && <p className="mt-1 text-sm italic text-muted">{explanation.en}</p>}
        <div className="mt-3 flex gap-2">
          {decision ? (
            <p className="text-sm font-medium text-brand-700">
              {decision === "accepted"
                ? `✓ ${t(ui.accepted)} · ${t({ en: "price tag will change at 6 PM", bn: "সন্ধ্যা ৬টায় দাম বদলাবে" })}`
                : `✕ ${t(ui.ignored)}`}
              <button type="button" className="ml-2 text-xs underline" onClick={() => setDecision(null)}>
                {t({ en: "undo", bn: "ফেরত" })}
              </button>
            </p>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setDecision("accepted");
                  setStart(recommended.start);
                  setDiscount(recommended.discount);
                }}
                className="flex-1 rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                {t(ui.accept)}
              </button>
              <button
                type="button"
                onClick={() => setDecision("ignored")}
                className="flex-1 rounded-lg border border-hairline bg-white py-2 text-sm font-medium"
              >
                {t(ui.ignore)}
              </button>
            </>
          )}
        </div>
      </Card>

      {/* What-if */}
      <Card className="mb-4">
        <h2 className="text-sm font-semibold">{t({ en: "Try it yourself (what-if)", bn: "নিজে চেষ্টা করুন (যদি-তাহলে)" })}</h2>

        <label htmlFor="discount" className="mt-3 flex items-baseline justify-between text-sm">
          <span>{t({ en: "Discount", bn: "ছাড়" })}</span>
          <span className="text-lg font-bold">
            {pct(discount, lang)}{" "}
            <span className="text-sm font-medium text-muted">
              → {money(dealPrice, lang)}
            </span>
          </span>
        </label>
        <input
          id="discount"
          type="range"
          min={0}
          max={50}
          step={10}
          value={discount}
          onChange={(e) => setDiscount(Number(e.target.value))}
          className="mt-1 w-full"
          aria-valuetext={`${discount}%`}
        />
        <div className="flex justify-between text-[10px] text-muted">
          {DISCOUNTS.map((d) => (
            <span key={d}>{pct(d, lang)}</span>
          ))}
        </div>

        <p className="mt-3 text-sm">{t({ en: "Start time", bn: "শুরুর সময়" })}</p>
        <div className="mt-1 grid grid-cols-3 gap-2">
          {STARTS.map((h) => (
            <button
              key={h}
              type="button"
              aria-pressed={start === h}
              onClick={() => setStart(h)}
              className={`rounded-lg py-1.5 text-sm ${
                start === h ? "bg-ink font-semibold text-white" : "border border-hairline"
              }`}
            >
              {clock(h, lang)}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-cream p-3">
            <p className="text-[11px] text-muted">{t({ en: "Leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}</p>
            <p className="flex items-center gap-2 text-xl font-bold">
              {pct(s.leftoverRisk, lang)} <StatusBadge status={riskStatus} />
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-[11px] text-muted">{t({ en: "Revenue until closing", bn: "বন্ধ পর্যন্ত আয়" })}</p>
            <p className="text-xl font-bold">{money(s.revenue, lang)}</p>
            <p className={`text-[11px] font-semibold ${extraRevenue >= 0 ? "text-good-text" : "text-crit-text"}`}>
              {extraRevenue >= 0 ? "+" : "−"}
              {money(Math.abs(extraRevenue), lang)} {t({ en: "vs no discount", bn: "ছাড় ছাড়ার তুলনায়" })}
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-[11px] text-muted">{t({ en: "Expected leftover", bn: "সম্ভাব্য বেঁচে যাওয়া" })}</p>
            <p className="text-xl font-bold">
              {num(s.expectedLeftover, lang)} <span className="text-sm font-medium">{t(item.unit)}</span>
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-[11px] text-muted">{t({ en: "Food wasted", bn: "খাবার নষ্ট" })}</p>
            <p className="text-xl font-bold">{kg(s.expectedLeftover * item.unitKg, lang)}</p>
          </div>
        </div>

        <p className={`mt-3 rounded-lg px-3 py-2 text-xs ${isRec ? "bg-good-bg text-good-text" : "bg-cream text-muted"}`}>
          {isRec
            ? `★ ${t({ en: "This is the recommended option: highest revenue with almost no waste.", bn: "এটিই প্রস্তাবিত বিকল্প: প্রায় কোনো অপচয় ছাড়াই সবচেয়ে বেশি আয়।" })}`
            : t({
                en: `Recommended: ${recommended.discount}% from ${clock(recommended.start, "en")} (${money(1190, "en")}).`,
                bn: `প্রস্তাবিত: ${clock(recommended.start, "bn")} থেকে ${num(recommended.discount, "bn")}% (${money(1190, "bn")})।`,
              })}
        </p>
        <p className="mt-2 text-[11px] text-muted">
          {t({
            en: `Guardrails: price never below ${money(priceFloor, "en")} · at most 3 discount days a week per item, so customers don't learn to wait.`,
            bn: `সুরক্ষা: দাম কখনও ${money(priceFloor, "bn")}-এর নিচে নয় · প্রতি আইটেমে সপ্তাহে সর্বোচ্চ ৩ দিন ছাড়, যাতে ক্রেতারা অপেক্ষা করা না শেখে।`,
          })}
        </p>
      </Card>

      <Card className="mb-4">
        <HourlyChart />
      </Card>

      <Card>
        <FactorBars />
      </Card>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, SectionTitle, StatusBadge, statusBar } from "@/components/ui";
import { itemById, snapshots } from "@/lib/data";
import { clock, num, pct } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

// Only the black forest pastry has a detail page in this mockup.
const DETAIL_ID = "black-forest";

export default function RiskPage() {
  const { lang, t } = useLang();
  const [idx, setIdx] = useState(0);
  const snap = snapshots[idx];
  const counts = {
    red: snap.rows.filter((r) => r.status === "red").length,
    yellow: snap.rows.filter((r) => r.status === "yellow").length,
    green: snap.rows.filter((r) => r.status === "green" || r.status === "soldout").length,
  };

  return (
    <div>
      <div className="mb-3 flex items-center gap-2" role="tablist" aria-label="Time of day">
        {snapshots.map((s, i) => (
          <button
            key={s.hour}
            role="tab"
            type="button"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              i === idx ? "bg-ink text-white" : "border border-hairline bg-white text-muted"
            }`}
          >
            🕒 {clock(s.hour, lang)}
          </button>
        ))}
      </div>

      <SectionTitle
        title={t({ en: "Leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}
        sub={t({
          en: "Chance each item is still on the shelf at closing (10 PM)",
          bn: "রাত ১০টায় বন্ধের সময় কোন আইটেম তাকে থেকে যাওয়ার সম্ভাবনা",
        })}
      />

      <div className="mb-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl bg-crit-bg p-2 text-crit-text">
          <p className="text-xl font-bold">{num(counts.red, lang)}</p>▲ {t({ en: "High risk", bn: "বেশি ঝুঁকি" })}
        </div>
        <div className="rounded-xl bg-warn-bg p-2 text-warn-text">
          <p className="text-xl font-bold">{num(counts.yellow, lang)}</p>● {t({ en: "Watch", bn: "নজর রাখুন" })}
        </div>
        <div className="rounded-xl bg-good-bg p-2 text-good-text">
          <p className="text-xl font-bold">{num(counts.green, lang)}</p>✓ {t({ en: "On track", bn: "ঠিক আছে" })}
        </div>
      </div>

      <ul className="space-y-2.5">
        {snap.rows.map((row) => {
          const item = itemById[row.id];
          const hasDetail = row.id === DETAIL_ID && idx === 0;
          const body = (
            <Card className={`relative overflow-hidden ${hasDetail ? "ring-2 ring-crit/40" : ""}`}>
              <span className={`absolute inset-y-0 left-0 w-1.5 ${statusBar[row.status]}`} aria-hidden />
              <div className="flex items-start justify-between gap-2 pl-2">
                <div className="min-w-0">
                  <p className="font-semibold">{t(item.name)}</p>
                  <p className="text-xs text-muted">
                    {row.status === "soldout"
                      ? t({ en: "Sold out at 6:40 PM", bn: "সন্ধ্যা ৬:৪০-এ শেষ" })
                      : t({
                          en: `${row.left} left of ${item.planQty} · ${item.shelfLife.en.toLowerCase()}`,
                          bn: `${num(item.planQty, "bn")}টির মধ্যে ${num(row.left, "bn")}টি বাকি · ${item.shelfLife.bn}`,
                        })}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <StatusBadge status={row.status} />
                  {row.status !== "soldout" && (
                    <p className="mt-1 text-lg font-bold leading-none">{pct(row.leftoverRisk, lang)}</p>
                  )}
                </div>
              </div>
              {(row.suggestion || row.running) && (
                <p className="mt-2 pl-2 text-sm">
                  {row.running ? (
                    <span className="font-medium text-brand-700">
                      ▶ {t({ en: "Running:", bn: "চলছে:" })} {t(row.running)}
                    </span>
                  ) : (
                    <span className="font-medium">
                      💡 {t({ en: "Suggest:", bn: "পরামর্শ:" })} {t(row.suggestion!)}
                    </span>
                  )}
                </p>
              )}
              {hasDetail && (
                <p className="mt-2 pl-2 text-xs font-semibold text-crit-text">
                  {t({ en: "Tap to see why and try a discount →", bn: "কেন, আর ছাড় দিয়ে দেখতে চাপুন →" })}
                </p>
              )}
            </Card>
          );
          return (
            <li key={row.id}>
              {hasDetail ? (
                <Link href={`/demo/item/${DETAIL_ID}/`} className="block transition hover:-translate-y-0.5">
                  {body}
                </Link>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-center text-[11px] text-muted">
        {t({
          en: "In this mockup, the black forest pastry (3 PM) opens the full item view.",
          bn: "এই মকআপে ব্ল্যাক ফরেস্ট পেস্ট্রি (বিকাল ৩টা) চাপলে পূর্ণ বিবরণ খোলে।",
        })}
      </p>
    </div>
  );
}

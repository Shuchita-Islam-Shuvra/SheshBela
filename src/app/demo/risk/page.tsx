"use client";

import Link from "next/link";
import { useState } from "react";
import { useDemo } from "@/components/DemoState";
import { Card, SectionTitle, StatusBadge, statusBar } from "@/components/ui";
import { details, itemById, offLabel, snapshots } from "@/lib/data";
import { clock, num, pct, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

export default function RiskPage() {
  const { lang, t } = useLang();
  const demo = useDemo();
  const [idx, setIdx] = useState(0);
  const snap = snapshots[idx];
  const counts = {
    red: snap.rows.filter((r) => r.status === "red").length,
    yellow: snap.rows.filter((r) => r.status === "yellow").length,
    green: snap.rows.filter((r) => r.status === "green" || r.status === "soldout").length,
  };
  const pending = snapshots[0].rows.filter((r) => r.action === "suggest" && !demo.price[r.id]).length;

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
            className={`min-h-8 rounded-full px-3 py-1.5 text-xs font-semibold ${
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
          <p className="text-xl font-bold">{num(counts.red, lang)}</p>▲ {t(ui.status.red)}
        </div>
        <div className="rounded-xl bg-warn-bg p-2 text-warn-text">
          <p className="text-xl font-bold">{num(counts.yellow, lang)}</p>● {t(ui.status.yellow)}
        </div>
        <div className="rounded-xl bg-good-bg p-2 text-good-text">
          <p className="text-xl font-bold">{num(counts.green, lang)}</p>✓ {t(ui.status.green)}
        </div>
      </div>

      {idx === 0 && pending > 0 && (
        <p className="mb-3 rounded-xl bg-ink px-3 py-2 text-sm text-white">
          🔔{" "}
          {t({
            en: `${pending} discount suggestions waiting. Accept here, or tap an item to see why.`,
            bn: `${num(pending, "bn")}টি ছাড়ের পরামর্শ অপেক্ষায়। এখানেই গ্রহণ করুন, বা কারণ দেখতে আইটেমে চাপুন।`,
          })}
        </p>
      )}
      {idx === 2 && (
        <p className="mb-3 text-xs text-muted">
          {t({
            en: "This 7 PM view assumes the suggested discounts went live.",
            bn: "সন্ধ্যা ৭টার এই চিত্রে ধরা হয়েছে প্রস্তাবিত ছাড়গুলো চালু হয়েছে।",
          })}
        </p>
      )}

      <ul className="demo-stagger grid gap-2.5 @min-[600px]:grid-cols-2">
        {snap.rows.map((row) => {
          const item = itemById[row.id];
          const d = details[row.id];
          const choice = demo.price[row.id];
          const action = choice && choice.decision === "accepted" ? choice : d?.recommended;
          return (
            <li key={row.id}>
              <Card className="demo-lift relative flex h-full flex-col overflow-hidden p-0!">
                <span className={`absolute inset-y-0 left-0 w-1.5 ${statusBar[row.status]}`} aria-hidden />
                <Link
                  href={`/demo/item/${row.id}/`}
                  className="flex items-start justify-between gap-2 py-3 pl-5 pr-3 hover:bg-cream/60"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {t(item.name)} <span className="text-xs font-normal text-muted">›</span>
                    </p>
                    <p className="text-xs text-muted">
                      {row.status === "soldout"
                        ? t({ en: "Sold out at 6:40 PM", bn: "সন্ধ্যা ৬:৪০-এ শেষ" })
                        : t({
                            en: `${row.left} left of ${item.planQty} · ${item.shelfLife.en.toLowerCase()}`,
                            bn: `${num(item.planQty, "bn")}টির মধ্যে ${num(row.left, "bn")}টি বাকি · ${item.shelfLife.bn}`,
                          })}
                    </p>
                    {row.status !== "soldout" && (
                      <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-hairline" aria-hidden>
                        <span
                          className={`demo-grow block h-full rounded-full transition-[width] duration-700 ${statusBar[row.status]}`}
                          style={{ width: `${row.leftoverRisk}%` }}
                        />
                      </span>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <StatusBadge status={row.status} />
                    {row.status !== "soldout" && (
                      <p className="mt-1 text-lg font-bold leading-none">{pct(row.leftoverRisk, lang)}</p>
                    )}
                  </div>
                </Link>

                {row.action && action && (
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-hairline py-2 pl-5 pr-3 text-sm @min-[600px]:text-sm">
                    {row.action === "running" ? (
                      <span className="font-medium text-brand-700">
                        ▶ {t({ en: "Running:", bn: "চলছে:" })} {t(offLabel(action))}
                      </span>
                    ) : choice ? (
                      <>
                        <span className={`font-medium ${choice.decision === "accepted" ? "text-good-text" : "text-muted"}`}>
                          {choice.decision === "accepted"
                            ? `✓ ${t(offLabel(choice))}`
                            : `✕ ${t(ui.ignored)}`}
                        </span>
                        <button type="button" onClick={() => demo.setPrice(row.id, null)} className="text-xs text-muted underline">
                          {t({ en: "undo", bn: "ফেরত" })}
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="font-medium">💡 {t(offLabel(d.recommended))}</span>
                        <span className="flex shrink-0 gap-1">
                          <button
                            type="button"
                            onClick={() => demo.setPrice(row.id, { decision: "accepted", ...d.recommended })}
                            className="min-h-8 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
                          >
                            {t(ui.accept)}
                          </button>
                          <button
                            type="button"
                            onClick={() => demo.setPrice(row.id, { decision: "ignored", ...d.recommended })}
                            className="min-h-8 rounded-lg border border-hairline bg-white px-3 py-1.5 text-xs hover:bg-cream"
                          >
                            {t(ui.ignore)}
                          </button>
                        </span>
                      </>
                    )}
                  </div>
                )}
                {row.note && (
                  <p className="mt-auto border-t border-hairline py-2 pl-5 pr-3 text-sm font-medium">🌙 {t(row.note)}</p>
                )}
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

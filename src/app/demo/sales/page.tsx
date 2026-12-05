"use client";

import { useState } from "react";
import { Card, SectionTitle } from "@/components/ui";
import { items, snapshots } from "@/lib/data";
import { num } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const at3pm = Object.fromEntries(snapshots[0].rows.map((r) => [r.id, r.left]));
const soldBy3pm = Object.fromEntries(items.map((i) => [i.id, i.planQty - at3pm[i.id]]));

export default function SalesPage() {
  const { lang, t } = useLang();
  const [mode, setMode] = useState<"sales" | "closing">("sales");
  const [sold, setSold] = useState<Record<string, number>>(soldBy3pm);
  const [left, setLeft] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState(false);

  const add = (id: string, n: number) => {
    setSaved(false);
    setSold((prev) => {
      const max = items.find((i) => i.id === id)!.planQty;
      return { ...prev, [id]: Math.max(0, Math.min(max, prev[id] + n)) };
    });
  };

  const setLeftover = (id: string, n: number) => {
    setSaved(false);
    setLeft((prev) => ({ ...prev, [id]: Math.max(0, n) }));
  };

  const totalSold = Object.values(sold).reduce((a, b) => a + b, 0);
  const counted = Object.keys(left).length;

  return (
    <div>
      <SectionTitle
        title={t({ en: "Record sales", bn: "বিক্রি লিখুন" })}
        sub={t({
          en: "One tap per sale. No POS needed.",
          bn: "প্রতি বিক্রিতে একটি চাপ। POS লাগবে না।",
        })}
      />

      <div className="mb-4 grid grid-cols-2 rounded-xl border border-hairline bg-white p-1 text-sm" role="tablist">
        {(["sales", "closing"] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-lg py-2 font-medium ${mode === m ? "bg-brand-600 text-white" : "text-muted"}`}
          >
            {m === "sales"
              ? t({ en: "During the day", bn: "দিনের বিক্রি" })
              : t({ en: "Closing count", bn: "বন্ধের সময় গণনা" })}
          </button>
        ))}
      </div>

      {mode === "sales" ? (
        <>
          <Card className="mb-3 flex items-center justify-between py-3!">
            <span className="text-sm text-muted">{t({ en: "Sold so far today", bn: "আজ এ পর্যন্ত বিক্রি" })}</span>
            <span className="text-xl font-bold">{num(totalSold, lang)}</span>
          </Card>
          <ul className="demo-stagger grid gap-2 @min-[600px]:grid-cols-2">
            {items.map((item) => (
              <li key={item.id}>
                <Card className="demo-lift h-full p-3!">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug">{t(item.name)}</p>
                      <p className="text-xs text-muted">
                        {t({
                          en: `${sold[item.id]} of ${item.planQty} sold`,
                          bn: `${num(item.planQty, "bn")}টির মধ্যে ${num(sold[item.id], "bn")}টি বিক্রি`,
                        })}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        aria-label="−1"
                        onClick={() => add(item.id, -1)}
                        className="h-9 w-9 rounded-lg border border-hairline text-sm"
                      >
                        −
                      </button>
                      {[1, 5, 10].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => add(item.id, n)}
                          className="h-9 min-w-9 rounded-lg bg-brand-50 px-2 text-sm font-semibold text-brand-700 hover:bg-brand-100"
                        >
                          +{num(n, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-hairline">
                    <div
                      className="demo-grow h-full rounded-full bg-brand-500 transition-all duration-500"
                      style={{ width: `${(sold[item.id] / item.planQty) * 100}%` }}
                    />
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <Card className="mt-4 border-dashed text-sm">
            <p className="font-semibold">{t({ en: "Have a POS?", bn: "POS আছে?" })}</p>
            <p className="mt-1 text-muted">
              {t({
                en: "Upload the daily CSV export instead of tapping. (Available in the build phase.)",
                bn: "চাপার বদলে প্রতিদিনের CSV এক্সপোর্ট আপলোড করুন। (বিল্ড ফেজে আসবে।)",
              })}
            </p>
            <button type="button" disabled className="mt-2 w-full cursor-not-allowed rounded-lg border border-hairline py-2 text-muted">
              ⬆ {t({ en: "Upload POS CSV", bn: "POS CSV আপলোড" })}
            </button>
          </Card>
        </>
      ) : (
        <>
          <p className="mb-3 text-sm text-muted">
            {t({
              en: "At closing, count what is left on the shelf. Takes under a minute.",
              bn: "বন্ধের সময় তাকে কী বাকি আছে গুনে লিখুন। এক মিনিটও লাগে না।",
            })}
          </p>
          <ul className="demo-stagger grid gap-2 @min-[600px]:grid-cols-2">
            {items.map((item) => (
              <li key={item.id}>
                <Card className="flex h-full items-center justify-between gap-2 p-3!">
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{t(item.name)}</p>
                    <p className="text-xs text-muted">{t(item.shelfLife)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label="−1"
                      onClick={() => setLeftover(item.id, (left[item.id] ?? 0) - 1)}
                      className="h-9 w-9 rounded-lg border border-hairline"
                    >
                      −
                    </button>
                    <span className={`w-10 text-center text-lg font-bold ${left[item.id] === undefined ? "text-muted/50" : ""}`}>
                      {num(left[item.id] ?? 0, lang)}
                    </span>
                    <button
                      type="button"
                      aria-label="+1"
                      onClick={() => setLeftover(item.id, (left[item.id] ?? 0) + 1)}
                      className="h-9 w-9 rounded-lg bg-brand-50 font-semibold text-brand-700"
                    >
                      +
                    </button>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-muted">
            {t({
              en: `${counted} of ${items.length} items counted`,
              bn: `${num(items.length, "bn")}টির মধ্যে ${num(counted, "bn")}টি গোনা হয়েছে`,
            })}
          </p>
        </>
      )}

      <button
        type="button"
        onClick={() => setSaved(true)}
        className="mt-4 w-full rounded-xl bg-brand-700 py-3 font-semibold text-white hover:bg-brand-900"
      >
        {t({ en: "Save", bn: "সংরক্ষণ করুন" })}
      </button>
      {saved && (
        <p role="status" className="mt-2 rounded-lg bg-good-bg px-3 py-2 text-center text-sm text-good-text">
          ✓{" "}
          {t({
            en: "Saved (mockup: kept on this screen only, nothing is sent anywhere).",
            bn: "সংরক্ষিত (মকআপ: শুধু এই স্ক্রিনে থাকে, কোথাও পাঠানো হয় না)।",
          })}
        </p>
      )}
    </div>
  );
}

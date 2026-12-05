"use client";

import { CountUp } from "@/components/CountUp";
import { useDemo } from "@/components/DemoState";
import { Card, SectionTitle, SpeakButton, TimeChip } from "@/components/ui";
import { items } from "@/lib/data";
import { clock, money, num, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

export default function PlanPage() {
  const { lang, t } = useLang();
  const demo = useDemo();
  const decisions = demo.plan;

  const usualTotal = items.reduce((s, i) => s + i.usualQty, 0);
  const planTotal = items.reduce((s, i) => s + i.planQty, 0);
  // Ingredient cost not spent on items we now make fewer of.
  const costAvoided = items.reduce(
    (s, i) => s + Math.max(0, i.usualQty - i.planQty) * i.cost,
    0,
  );
  const changed = items.filter((i) => i.planQty !== i.usualQty).length;
  const decided = Object.keys(decisions).length;

  const decide = demo.setPlan;

  // Spoken summary of the plan, for owners who would rather listen than read.
  const spoken = {
    en: `Today's plan: make ${planTotal} pieces, ${usualTotal - planTotal} fewer than usual. ` +
      items.map((i) => `${i.name.en}: ${i.planQty}`).join(". ") + ".",
    bn: `আজকের পরিকল্পনা: মোট ${num(planTotal, "bn")}টি বানাবেন, সাধারণের চেয়ে ${num(usualTotal - planTotal, "bn")}টি কম। ` +
      items.map((i) => `${i.name.bn} ${num(i.planQty, "bn")}টি`).join("। ") + "।",
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <TimeChip>{clock(7, lang)}</TimeChip>
        <SpeakButton text={spoken} />
      </div>
      <SectionTitle
        title={t({ en: "Today's production plan", bn: "আজকের উৎপাদন পরিকল্পনা" })}
        sub={t({
          en: "Thursday · rain likely 4–8 PM · no festival",
          bn: "বৃহস্পতিবার · বিকাল ৪টা–রাত ৮টা বৃষ্টির সম্ভাবনা · কোনো উৎসব নেই",
        })}
      />

      <Card className="mb-4 bg-brand-700 text-white">
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <p className="whitespace-nowrap text-xl font-bold @min-[400px]:text-2xl"><CountUp value={planTotal} /></p>
            <p className="text-xs text-white/75">
              {t({ en: "pieces to make", bn: "টি বানাবেন" })}
            </p>
          </div>
          <div>
            <p className="whitespace-nowrap text-xl font-bold @min-[400px]:text-2xl"><CountUp value={usualTotal - planTotal} /></p>
            <p className="text-xs text-white/75">
              {t({ en: "fewer than usual", bn: "টি কম, সাধারণের চেয়ে" })}
            </p>
          </div>
          <div>
            <p className="whitespace-nowrap text-xl font-bold @min-[400px]:text-2xl"><CountUp value={costAvoided} pre={t({ en: "Tk ", bn: "৳" })} /></p>
            <p className="text-xs text-white/75">
              {t({ en: "ingredients saved", bn: "উপকরণ খরচ বাঁচল" })}
            </p>
          </div>
        </div>
      </Card>

      <div className="mb-3 flex items-center justify-between text-sm">
        <p className="text-muted">
          {t({ en: `${changed} items changed`, bn: `${num(changed, "bn")}টি আইটেমে পরিবর্তন` })}
          {decided > 0 && ` · ${num(decided, lang)}/${num(items.length, lang)} ✓`}
        </p>
        <button
          type="button"
          onClick={() => items.forEach((i) => decisions[i.id] || decide(i.id, "accepted"))}
          className="min-h-9 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700"
        >
          {t({ en: "Accept all", bn: "সব গ্রহণ করুন" })}
        </button>
      </div>

      <ul className="demo-stagger grid gap-3 @min-[600px]:grid-cols-2">
        {items.map((item) => {
          const delta = item.planQty - item.usualQty;
          const d = decisions[item.id];
          // Position the P10–P90 band on a shared 0..max scale for this item.
          const max = Math.max(item.usualQty, item.p90) * 1.15;
          const pos = (v: number) => `${(v / max) * 100}%`;
          return (
            <li key={item.id}>
              <Card className={`demo-lift flex h-full flex-col ${d === "ignored" ? "opacity-60" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{t(item.name)}</p>
                    <p className="text-xs text-muted">
                      {money(item.price, lang)} · {t(item.shelfLife)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold leading-none text-brand-700">
                      {num(item.planQty, lang)}
                      <span className="ml-1 text-xs font-medium text-muted">{t(item.unit)}</span>
                    </p>
                    <p
                      className={`mt-1 text-xs font-semibold ${
                        delta < 0 ? "text-brand-600" : delta > 0 ? "text-series-1" : "text-muted"
                      }`}
                    >
                      {delta === 0
                        ? t({ en: "same as usual", bn: "আগের মতোই" })
                        : `${delta > 0 ? "▲ +" : "▼ "}${num(Math.abs(delta), lang)} ${t({
                            en: `vs usual ${item.usualQty}`,
                            bn: `(সাধারণত ${num(item.usualQty, "bn")})`,
                          })}`}
                    </p>
                  </div>
                </div>

                {/* forecast range */}
                <div className="mt-3" aria-label="Forecast range">
                  <div className="relative h-2 rounded-full bg-hairline">
                    <div
                      className="demo-grow absolute inset-y-0 rounded-full bg-series-1/25"
                      style={{ left: pos(item.p10), width: `calc(${pos(item.p90)} - ${pos(item.p10)})` }}
                    />
                    <div
                      className="absolute -top-0.5 h-3 w-0.5 rounded bg-series-1"
                      style={{ left: pos(item.p50) }}
                      title="P50"
                    />
                    <div
                      className="absolute -top-1 h-4 w-1 rounded bg-brand-700"
                      style={{ left: pos(item.planQty) }}
                    />
                    <div
                      className="absolute -top-1 h-4 w-0.5 rounded bg-muted/60"
                      style={{ left: pos(item.usualQty) }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-muted">
                    {t({ en: "Likely demand", bn: "সম্ভাব্য চাহিদা" })}{" "}
                    {num(item.p10, lang)}–{num(item.p90, lang)} ·{" "}
                    {t({ en: "most likely", bn: "সবচেয়ে সম্ভাব্য" })} {num(item.p50, lang)}
                  </p>
                </div>

                <div className="mt-2 flex items-start gap-2 rounded-lg bg-cream px-3 py-2 text-sm">
                  <p className="min-w-0 flex-1">
                    <span className="font-semibold">{t(ui.why)} </span>
                    {t(item.reason)}
                  </p>
                  <SpeakButton text={item.reason} compact className="shrink-0" />
                </div>

                <div className="mt-auto flex gap-2 pt-3">
                  {d ? (
                    <p className="flex-1 text-sm font-medium text-muted">
                      {d === "accepted" ? `✓ ${t(ui.accepted)}` : `✕ ${t(ui.ignored)}`}
                      <button
                        type="button"
                        className="ml-2 text-xs underline"
                        onClick={() => decide(item.id, null)}
                      >
                        {t({ en: "undo", bn: "ফেরত" })}
                      </button>
                    </p>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => decide(item.id, "accepted")}
                        className="flex-1 rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
                      >
                        {t(ui.accept)}
                      </button>
                      <button
                        type="button"
                        onClick={() => decide(item.id, "ignored")}
                        className="flex-1 rounded-lg border border-hairline py-2 text-sm font-medium hover:bg-cream"
                      >
                        {t(ui.ignore)}
                      </button>
                    </>
                  )}
                </div>
              </Card>
            </li>
          );
        })}
      </ul>

      <p className="mt-4 text-center text-xs text-muted">
        {t({
          en: "Legend: dark mark = today's plan · grey mark = usual · blue band = likely demand (P10–P90)",
          bn: "চিহ্ন: গাঢ় দাগ = আজকের পরিকল্পনা · ধূসর দাগ = সাধারণ · নীল অংশ = সম্ভাব্য চাহিদা (P10–P90)",
        })}
      </p>
    </div>
  );
}

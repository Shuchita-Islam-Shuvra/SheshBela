"use client";

import { Card, SectionTitle } from "@/components/ui";
import { centralPlan, chainFee, itemById, outlets } from "@/lib/data";
import { kg, money, num, pct } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

export default function ChainPage() {
  const { lang, t } = useLang();

  const totalBefore = outlets.reduce((s, o) => s + o.wasteBefore, 0);
  const totalWith = outlets.reduce((s, o) => s + o.wasteWith, 0);
  const totalRecovered = outlets.reduce((s, o) => s + o.recovered, 0);
  const monthlyRecovered = Math.round((totalRecovered * 30) / 7 / 100) * 100;
  const monthlyFee = chainFee * outlets.length;
  const cuts = outlets.map((o) => Math.round(((o.wasteBefore - o.wasteWith) / o.wasteBefore) * 100));
  const maxCut = Math.max(...cuts);
  const weakest = outlets.reduce((a, b) => (a.accepted < b.accepted ? a : b));

  return (
    <div>
      <SectionTitle
        title={t({ en: "Chain manager view", bn: "চেইন ম্যানেজার ভিউ" })}
        sub={t({
          en: `Mitali Bakery & Sweets · ${outlets.length} outlets · last 7 days`,
          bn: `মিতালী বেকারি অ্যান্ড সুইটস · ${num(outlets.length, "bn")}টি শাখা · গত ৭ দিন`,
        })}
      />

      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card className="bg-brand-700 text-white">
          <p className="text-xs text-white/75">{t({ en: "Food saved, all outlets", bn: "সব শাখায় খাবার বাঁচল" })}</p>
          <p className="mt-1 text-2xl font-bold">{kg(totalBefore - totalWith, lang)}</p>
          <p className="text-xs text-white/85">
            ▼ {pct(Math.round(((totalBefore - totalWith) / totalBefore) * 100), lang)} {t({ en: "less waste", bn: "কম অপচয়" })}
          </p>
        </Card>
        <Card className="bg-crust/90">
          <p className="text-xs text-ink/70">{t({ en: "Taka recovered", bn: "টাকা ফেরত এলো" })}</p>
          <p className="mt-1 text-2xl font-bold">{money(totalRecovered, lang)}</p>
          <p className="text-xs text-ink/80">≈ {money(monthlyRecovered, lang)} {t({ en: "/ month", bn: "/ মাস" })}</p>
        </Card>
      </div>

      <Card className="mb-4">
        <p className="mb-3 text-sm font-semibold">{t({ en: "Waste cut by outlet", bn: "শাখাভিত্তিক অপচয় কমেছে" })}</p>
        <ul className="space-y-3">
          {outlets.map((o, i) => (
            <li key={o.id}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">
                  {t(o.name)}
                  {o.isThisShop && (
                    <span className="ml-1 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                      {t({ en: "this shop", bn: "এই দোকান" })}
                    </span>
                  )}
                </span>
                <span className="font-semibold tabular-nums">{pct(cuts[i], lang)}</span>
              </div>
              <div className="h-2.5 rounded-full bg-hairline">
                <div className="h-full rounded-full bg-series-1" style={{ width: `${(cuts[i] / maxCut) * 100}%` }} />
              </div>
              <p className="mt-1 text-[11px] text-muted">
                {kg(o.wasteBefore, lang)} → {kg(o.wasteWith, lang)} · {money(o.recovered, lang)} ·{" "}
                {t({ en: `${o.accepted}% suggestions accepted`, bn: `${num(o.accepted, "bn")}% পরামর্শ গ্রহণ` })} ·{" "}
                {o.atRisk > 0 && (
                  <span className="text-crit-text">
                    ▲ {t({ en: `${o.atRisk} at risk now`, bn: `এখন ${num(o.atRisk, "bn")}টি ঝুঁকিতে` })}
                  </span>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4 border-warn bg-warn-bg">
        <p className="text-sm font-semibold text-warn-text">
          ● {t({ en: "Manager insight", bn: "ম্যানেজারের জন্য" })}
        </p>
        <p className="mt-1 text-sm">
          {t({
            en: `${weakest.name.en} accepts only ${weakest.accepted}% of suggestions and has the smallest waste cut. A short call with the outlet manager could save about 4 kg a week more.`,
            bn: `${weakest.name.bn} মাত্র ${num(weakest.accepted, "bn")}% পরামর্শ গ্রহণ করে, আর সেখানে অপচয় সবচেয়ে কম কমেছে। শাখার ম্যানেজারের সাথে একটু কথা বললে সপ্তাহে আরও প্রায় ৪ কেজি বাঁচানো যেতে পারে।`,
          })}
        </p>
      </Card>

      <Card className="mb-4">
        <p className="text-sm font-semibold">{t({ en: "Tomorrow's central production plan", bn: "আগামীকালের কেন্দ্রীয় উৎপাদন পরিকল্পনা" })}</p>
        <p className="mb-2 text-xs text-muted">{t({ en: "Sent to the central kitchen at 9 PM", bn: "রাত ৯টায় কেন্দ্রীয় রান্নাঘরে পাঠানো হয়" })}</p>
        <table className="w-full text-left text-sm">
          <thead className="text-[11px] text-muted">
            <tr>
              <th className="py-1 font-medium">{t({ en: "Item", bn: "আইটেম" })}</th>
              <th className="py-1 text-right font-medium">{t({ en: "Usual", bn: "সাধারণত" })}</th>
              <th className="py-1 text-right font-medium">{t({ en: "Plan", bn: "পরিকল্পনা" })}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {centralPlan.map((c) => {
              const delta = c.plan - c.usual;
              return (
                <tr key={c.id}>
                  <td className="py-1.5">{t(itemById[c.id].name)}</td>
                  <td className="py-1.5 text-right tabular-nums text-muted">{num(c.usual, lang)}</td>
                  <td className="py-1.5 text-right font-semibold tabular-nums">
                    {num(c.plan, lang)}{" "}
                    <span className={`text-[11px] ${delta < 0 ? "text-brand-600" : "text-series-1"}`}>
                      {delta < 0 ? "▼" : "▲"}
                      {num(Math.abs(delta), lang)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card className="border-brand-100 bg-brand-50 text-sm text-brand-900">
        {t({
          en: `Chain plan: ${money(chainFee, "en")} per outlet = ${money(monthlyFee, "en")} a month for ${outlets.length} outlets, against about ${money(monthlyRecovered, "en")} recovered (${Math.round(monthlyRecovered / monthlyFee)}×).`,
          bn: `চেইন প্ল্যান: প্রতি শাখা ${money(chainFee, "bn")} = ${num(outlets.length, "bn")}টি শাখায় মাসে ${money(monthlyFee, "bn")}, বিপরীতে প্রায় ${money(monthlyRecovered, "bn")} ফেরত (${num(Math.round(monthlyRecovered / monthlyFee), "bn")} গুণ)।`,
        })}
      </Card>
    </div>
  );
}

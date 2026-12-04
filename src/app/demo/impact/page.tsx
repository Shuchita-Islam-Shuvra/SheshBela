"use client";

import { ModuleBar, WeeklyWasteChart } from "@/components/charts";
import { Card, SectionTitle } from "@/components/ui";
import { accuracy, proFee, week } from "@/lib/data";
import { kg, money, num, pct } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);

export default function ImpactPage() {
  const { lang, t } = useLang();
  const before = sum(week.wasteBefore);
  const withT = sum(week.wasteWith);
  const saved = before - withT;
  const cut = Math.round((saved / before) * 100);
  const recovered = sum(week.recovered);
  const monthly = Math.round((recovered * 30) / 7 / 100) * 100;
  const monthlyKg = (saved * 30) / 7;

  return (
    <div>
      <SectionTitle
        title={t({ en: "This week's impact", bn: "এই সপ্তাহের ফলাফল" })}
        sub={t({ en: "Last 7 days · one outlet", bn: "গত ৭ দিন · একটি দোকান" })}
      />

      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card className="bg-brand-700 text-white">
          <p className="text-xs text-white/75">{t({ en: "Food saved", bn: "খাবার বাঁচল" })}</p>
          <p className="mt-1 text-3xl font-bold">{kg(saved, lang)}</p>
          <p className="mt-1 text-xs text-white/85">
            ▼ {pct(cut, lang)} {t({ en: "less waste", bn: "কম অপচয়" })}
          </p>
        </Card>
        <Card className="bg-crust/90">
          <p className="text-xs text-ink/70">{t({ en: "Taka recovered", bn: "টাকা ফেরত এলো" })}</p>
          <p className="mt-1 text-3xl font-bold">{money(recovered, lang)}</p>
          <p className="mt-1 text-xs text-ink/80">
            ≈ {money(monthly, lang)} {t({ en: "/ month", bn: "/ মাস" })}
          </p>
        </Card>
      </div>

      <Card className="mb-4 border-brand-100 bg-brand-50 text-sm text-brand-900">
        {t({
          en: `At this rate the shop keeps about ${money(monthly, "en")} a month, ${Math.round(monthly / proFee)}× the ${money(proFee, "en")} Pro subscription.`,
          bn: `এই হারে দোকানের মাসে প্রায় ${money(monthly, "bn")} বাঁচে, যা ${money(proFee, "bn")} প্রো সাবস্ক্রিপশনের ${num(Math.round(monthly / proFee), "bn")} গুণ।`,
        })}
      </Card>

      <Card className="mb-4">
        <WeeklyWasteChart />
      </Card>

      <Card className="mb-4">
        <ModuleBar />
      </Card>

      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card>
          <p className="text-xs text-muted">{t({ en: "Forecast error (WAPE)", bn: "পূর্বাভাসের ভুল (WAPE)" })}</p>
          <p className="mt-1 text-2xl font-bold">{pct(accuracy.wape, lang)}</p>
          <p className="text-[11px] text-muted">
            {t({ en: "vs", bn: "বনাম" })} {pct(accuracy.baselineWape, lang)}{" "}
            {t({ en: "for 'same as last week'", bn: "'গত সপ্তাহের মতো' পদ্ধতিতে" })}
          </p>
        </Card>
        <Card>
          <p className="text-xs text-muted">{t({ en: "Suggestions accepted", bn: "গ্রহণ করা পরামর্শ" })}</p>
          <p className="mt-1 text-2xl font-bold">
            {num(accuracy.accepted, lang)}/{num(accuracy.suggested, lang)}
          </p>
          <p className="text-[11px] text-muted">
            {t({ en: "Ignored ones teach the model too", bn: "বাদ দেওয়াগুলো থেকেও মডেল শেখে" })}
          </p>
        </Card>
      </div>

      <Card>
        <div className="flex items-start gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#bf8b2e] text-center text-[10px] font-bold leading-tight text-white">
            SDG
            <br />
            12.3
          </div>
          <div>
            <p className="text-sm font-semibold">
              {t({ en: "UN SDG Target 12.3: halve food waste", bn: "জাতিসংঘ SDG লক্ষ্য ১২.৩: খাদ্য অপচয় অর্ধেক করা" })}
            </p>
            <p className="mt-1 text-xs text-muted">
              {t({
                en: `Indicator 12.3.1(b), Food Waste Index (retail level). This outlet is on track for about ${monthlyKg.toFixed(0)} kg of food saved per month.`,
                bn: `সূচক ১২.৩.১(খ), ফুড ওয়েস্ট ইনডেক্স (খুচরা পর্যায়)। এই দোকানে মাসে প্রায় ${num(Math.round(monthlyKg), "bn")} কেজি খাবার বাঁচার পথে।`,
              })}
            </p>
            <p className="mt-2 text-xs text-muted">
              {t({
                en: "Also supports SDG 8.3: growth of micro and small enterprises.",
                bn: "এছাড়াও SDG ৮.৩: ক্ষুদ্র ও ছোট ব্যবসার প্রবৃদ্ধিতে সহায়তা।",
              })}
            </p>
          </div>
        </div>
      </Card>

      <p className="mt-4 text-center text-[11px] text-muted">
        {t({
          en: "Sample numbers for the mockup. Real figures will come from the pilot bakery (build phase).",
          bn: "মকআপের জন্য নমুনা সংখ্যা। আসল সংখ্যা আসবে পাইলট বেকারি থেকে (বিল্ড ফেজ)।",
        })}
      </p>
    </div>
  );
}

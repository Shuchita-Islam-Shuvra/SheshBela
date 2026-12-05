"use client";

import Link from "next/link";
import { AcceptedMeter, ForecastError, ModuleBar, RecoveredChart, WeeklyWasteChart } from "@/components/charts";
import { CountUp } from "@/components/CountUp";
import { useDemo } from "@/components/DemoState";
import { Card, SectionTitle } from "@/components/ui";
import { details, itemById, items, proFee, rescue, scenarioFor, week } from "@/lib/data";
import { kg, money, num, pct } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);

/** Conversion factors for the "what that means" card. */
const MEAL_KG = 0.42; // WRAP: average meal ≈ 420 g of food
const CO2E_PER_KG = 2.5; // FAO (2013): ≈ 2.5 kg CO2e per kg of food wasted, global average
const CAR_KG_PER_KM = 0.17; // average petrol car, kg CO2e per km

/** Adds up what the owner did in this demo session (sample numbers only). */
function TodayCard() {
  const { lang, t } = useLang();
  const demo = useDemo();

  const planAccepted = items.filter((i) => demo.plan[i.id] === "accepted");
  const ingredientTk = planAccepted.reduce((s, i) => s + Math.max(0, i.usualQty - i.planQty) * i.cost, 0);
  const planKg = planAccepted.reduce((s, i) => s + Math.max(0, i.usualQty - i.planQty) * i.unitKg, 0);

  const priceIds = Object.keys(details);
  const priceAccepted = priceIds.filter((id) => demo.price[id]?.decision === "accepted");
  let priceTk = 0;
  let priceKg = 0;
  for (const id of priceAccepted) {
    const c = demo.price[id];
    const chosen = scenarioFor(id, c.start, c.discount);
    const none = scenarioFor(id, c.start, 0);
    if (chosen && none) {
      priceTk += chosen.revenue - none.revenue;
      priceKg += (none.expectedLeftover - chosen.expectedLeftover) * itemById[id].unitKg;
    }
  }

  const deal = rescue.filter((r) => demo.route[r.id] === "deal");
  const donate = rescue.filter((r) => demo.route[r.id] === "donate");
  const dealTk = demo.dealPosted ? deal.reduce((s, r) => s + r.left * r.dealPrice, 0) : 0;
  const dealKg = demo.dealPosted ? deal.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0) : 0;
  const donateKg = demo.pickupRequested ? donate.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0) : 0;

  const totalKg = planKg + priceKg + dealKg + donateKg;
  const totalTk = ingredientTk + priceTk + dealTk;
  const nothing = planAccepted.length === 0 && priceAccepted.length === 0 && !demo.dealPosted && !demo.pickupRequested;

  const rows = [
    {
      label: t({ en: "Morning plan accepted", bn: "সকালের পরিকল্পনা গ্রহণ" }),
      value: `${num(planAccepted.length, lang)}/${num(items.length, lang)}`,
      href: "/demo/",
    },
    {
      label: t({ en: "Discounts accepted", bn: "ছাড় গ্রহণ" }),
      value: `${num(priceAccepted.length, lang)}/${num(priceIds.length, lang)}`,
      href: "/demo/risk/",
    },
    {
      label: t({ en: "Shesh Bela Deal posted", bn: "শেষ বেলা ডিল পোস্ট" }),
      value: demo.dealPosted ? "✓" : "—",
      href: "/demo/rescue/",
    },
    {
      label: t({ en: "Food partner pickup", bn: "খাদ্য পার্টনারের সংগ্রহ" }),
      value: demo.pickupRequested ? "✓" : "—",
      href: "/demo/rescue/",
    },
  ];

  return (
    <Card className="mb-4 border-2 border-brand-600">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        {t({ en: "Today at this shop", bn: "আজ এই দোকানে" })}
      </p>
      {nothing ? (
        <p className="mt-2 text-sm text-muted">
          {t({
            en: "Nothing accepted yet. Walk through the day (plan → risk → rescue) and your decisions add up here.",
            bn: "এখনও কিছু গ্রহণ করা হয়নি। দিনটা ঘুরে দেখুন (পরিকল্পনা → ঝুঁকি → শেষ বেলা), আপনার সিদ্ধান্তগুলো এখানে যোগ হবে।",
          })}{" "}
          <Link href="/demo/" className="font-semibold text-brand-700 underline">
            {t({ en: "Start at the plan", bn: "পরিকল্পনা থেকে শুরু" })}
          </Link>
        </p>
      ) : (
        <div className="mt-2 grid grid-cols-2 gap-3">
          <div>
            <p className="text-3xl font-bold text-brand-700">{kg(totalKg, lang)}</p>
            <p className="text-xs text-muted">{t({ en: "food kept out of the bin", bn: "খাবার ফেলে দেওয়া থেকে বাঁচল" })}</p>
          </div>
          <div>
            <p className="text-3xl font-bold">{money(Math.round(totalTk), lang)}</p>
            <p className="text-xs text-muted">{t({ en: "saved or recovered", bn: "বাঁচল বা ফেরত এলো" })}</p>
          </div>
        </div>
      )}
      <ul className="mt-3 divide-y divide-hairline text-sm">
        {rows.map((r) => (
          <li key={r.label}>
            <Link href={r.href} className="flex justify-between py-1.5 hover:text-brand-700">
              <span>{r.label}</span>
              <span className="font-semibold tabular-nums">{r.value}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}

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
        title={t({ en: "Impact", bn: "ফলাফল" })}
        sub={t({ en: "Kilograms saved and taka recovered: the SDG 12.3 metric", bn: "বাঁচানো কেজি আর ফেরত টাকা: SDG 12.3-এর মাপকাঠি" })}
      />

      <TodayCard />

      <h2 className="mb-2 mt-6 text-sm font-semibold text-muted">
        {t({ en: "Last 7 days · one outlet", bn: "গত ৭ দিন · একটি দোকান" })}
      </h2>
      <div className="mb-4 grid grid-cols-2 gap-3">
        <Card className="bg-brand-700 text-white">
          <p className="text-xs text-white/75">{t({ en: "Food saved", bn: "খাবার বাঁচল" })}</p>
          <p className="mt-1 whitespace-nowrap text-2xl @min-[400px]:text-3xl font-bold">
            <CountUp value={saved} decimals={1} suf={t({ en: " kg", bn: " কেজি" })} />
          </p>
          <p className="mt-1 text-xs text-white/85">
            ▼ {pct(cut, lang)} {t({ en: "less waste", bn: "কম অপচয়" })}
          </p>
        </Card>
        <Card className="bg-crust/90">
          <p className="text-xs text-ink/70">{t({ en: "Taka recovered", bn: "টাকা ফেরত এলো" })}</p>
          <p className="mt-1 whitespace-nowrap text-2xl @min-[400px]:text-3xl font-bold">
            <CountUp value={recovered} pre={t({ en: "Tk ", bn: "৳" })} />
          </p>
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

      {/* What the monthly kilograms mean, with published conversion factors. */}
      <Card className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          {t({ en: "What that means, every month", bn: "এর মানে, প্রতি মাসে" })}
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            { icon: "🍽️", value: num(Math.round(monthlyKg / MEAL_KG), lang), label: { en: "meals' worth of food", bn: "বেলার খাবারের সমান" } },
            { icon: "🌍", value: kg(monthlyKg * CO2E_PER_KG, lang), label: { en: "CO₂e not emitted", bn: "CO₂e নির্গমন এড়ানো" } },
            { icon: "🚗", value: `${num(Math.round((monthlyKg * CO2E_PER_KG) / CAR_KG_PER_KM), lang)} ${t({ en: "km", bn: "কিমি" })}`, label: { en: "of car driving avoided", bn: "গাড়ি চালানোর সমান" } },
          ].map((x) => (
            <div key={x.label.en} className="rounded-xl bg-cream px-1 py-3">
              <p className="text-2xl" aria-hidden>{x.icon}</p>
              <p className="mt-1 whitespace-nowrap font-bold @min-[400px]:text-lg">{x.value}</p>
              <p className="text-xs leading-snug text-muted">{t(x.label)}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          {t({
            en: "Estimates: 1 meal ≈ 0.42 kg of food (WRAP); ≈ 2.5 kg CO₂e per kg of food wasted (FAO); ≈ 0.17 kg CO₂e per car-km.",
            bn: "আনুমানিক: ১ বেলার খাবার ≈ ০.৪২ কেজি (WRAP); প্রতি কেজি খাদ্য অপচয়ে ≈ ২.৫ কেজি CO₂e (FAO); প্রতি কিমি গাড়িতে ≈ ০.১৭ কেজি CO₂e।",
          })}
        </p>
      </Card>

      <div className="mb-4 grid gap-4 @min-[600px]:grid-cols-2">
        <Card className="demo-lift">
          <WeeklyWasteChart />
        </Card>
        <Card className="demo-lift">
          <RecoveredChart />
        </Card>
        <Card className="demo-lift @min-[600px]:col-span-2">
          <ModuleBar />
        </Card>
        <Card className="demo-lift">
          <ForecastError />
        </Card>
        <Card className="demo-lift">
          <AcceptedMeter />
        </Card>
      </div>

      <Card>
        <div className="flex items-start gap-3">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[#bf8b2e] text-center text-[12px] font-bold leading-tight text-white">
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

      <p className="mt-4 text-center text-xs text-muted">
        {t({
          en: "Sample numbers for the mockup. Real figures will come from the pilot bakery (build phase).",
          bn: "মকআপের জন্য নমুনা সংখ্যা। আসল সংখ্যা আসবে পাইলট বেকারি থেকে (বিল্ড ফেজ)।",
        })}
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { type ShopType, useDemo } from "@/components/DemoState";
import { Card, SectionTitle } from "@/components/ui";
import { items } from "@/lib/data";
import { money, num, type Text } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const shopTypes: { key: ShopType; icon: string; title: Text; sub: Text }[] = [
  { key: "bakery", icon: "🥐", title: { en: "Bakery", bn: "বেকারি" }, sub: { en: "Bread, cakes, pastries, snacks", bn: "পাউরুটি, কেক, পেস্ট্রি, নাস্তা" } },
  { key: "sweets", icon: "🍮", title: { en: "Sweet shop", bn: "মিষ্টির দোকান" }, sub: { en: "Mishti, doi, sandesh", bn: "মিষ্টি, দই, সন্দেশ" } },
  { key: "fresh", icon: "🛒", title: { en: "Supermarket fresh section", bn: "সুপারশপের ফ্রেশ সেকশন" }, sub: { en: "Bakery, dairy, cut fruit", bn: "বেকারি, দুগ্ধজাত, কাটা ফল" } },
  { key: "chain", icon: "🏬", title: { en: "Chain with many outlets", bn: "বহু শাখার চেইন" }, sub: { en: "Central planning for all outlets", bn: "সব শাখার কেন্দ্রীয় পরিকল্পনা" } },
];

const sources: { key: string; icon: string; title: Text; sub: Text }[] = [
  { key: "tap", icon: "👆", title: { en: "Tap entry on the phone", bn: "ফোনে চেপে এন্ট্রি" }, sub: { en: "+1 / +5 / +10 and a closing count", bn: "+১ / +৫ / +১০ আর বন্ধের সময় গণনা" } },
  { key: "pos", icon: "🧾", title: { en: "POS CSV export", bn: "POS CSV এক্সপোর্ট" }, sub: { en: "Upload once a day", bn: "দিনে একবার আপলোড" } },
  { key: "paper", icon: "📒", title: { en: "Paper khata, typed at closing", bn: "কাগজের খাতা, বন্ধের সময় টাইপ" }, sub: { en: "Totals per item", bn: "প্রতি আইটেমের মোট" } },
];

export default function SetupPage() {
  const { lang, t, setLang } = useLang();
  const demo = useDemo();
  const [step, setStep] = useState(demo.setupDone ? 3 : 0);
  const [source, setSource] = useState("tap");

  const stepTitles: Text[] = [
    { en: "Your shop", bn: "আপনার দোকান" },
    { en: "Your items", bn: "আপনার আইটেম" },
    { en: "Sales & language", bn: "বিক্রি ও ভাষা" },
  ];

  return (
    <div>
      <SectionTitle
        title={t({ en: "Welcome to SheshBela", bn: "শেষবেলা-তে স্বাগতম" })}
        sub={t({ en: "Set up in about 2 minutes. Free for up to 15 items.", bn: "প্রায় ২ মিনিটে সেটআপ। ১৫টি আইটেম পর্যন্ত ফ্রি।" })}
      />

      {/* stepper */}
      <ol className="mb-4 grid grid-cols-3 gap-2 text-[13px] leading-tight">
        {stepTitles.map((s, i) => {
          const done = i < step;
          const on = i === step;
          return (
            <li key={s.en}>
              <button
                type="button"
                onClick={() => setStep(Math.min(i, step))}
                aria-current={on ? "step" : undefined}
                className={`flex h-full w-full items-center gap-2 rounded-xl border px-2 py-1.5 text-left font-semibold transition @min-[500px]:px-2.5 ${
                  on
                    ? "border-brand-700 bg-brand-700 text-white shadow-md"
                    : done
                      ? "border-brand-100 bg-brand-50 text-brand-700"
                      : "border-hairline bg-white text-muted"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs @max-[300px]:hidden ${
                    on ? "bg-crust text-ink" : done ? "bg-brand-600 text-white" : "bg-cream text-muted"
                  }`}
                >
                  {done ? "✓" : num(i + 1, lang)}
                </span>
                <span className="min-w-0">{t(s)}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {step === 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">{t({ en: "What kind of shop is it?", bn: "কী ধরনের দোকান?" })}</p>
          <div className="grid gap-2 @min-[600px]:grid-cols-2">
          {shopTypes.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => demo.set("shopType", s.key)}
              aria-pressed={demo.shopType === s.key}
              className={`pick flex w-full items-center gap-3 rounded-2xl border p-3 pr-9 text-left ${
                demo.shopType === s.key ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-hairline bg-white"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-xl" aria-hidden>{s.icon}</span>
              <span>
                <span className="block font-semibold leading-snug">{t(s.title)}</span>
                <span className="text-xs text-muted">{t(s.sub)}</span>
              </span>
            </button>
          ))}
          </div>
          <label className="mt-3 block text-sm">
            <span className="font-semibold">{t({ en: "Shop name", bn: "দোকানের নাম" })}</span>
            <input
              defaultValue={t({ en: "Mitali Bakery & Sweets", bn: "মিতালী বেকারি অ্যান্ড সুইটস" })}
              className="mt-1 w-full rounded-xl border border-hairline bg-white px-3 py-2.5"
            />
          </label>
          <label className="block text-sm">
            <span className="font-semibold">{t({ en: "Area", bn: "এলাকা" })}</span>
            <input defaultValue={t({ en: "Mirpur 10, Dhaka", bn: "মিরপুর ১০, ঢাকা" })} className="mt-1 w-full rounded-xl border border-hairline bg-white px-3 py-2.5" />
          </label>
        </div>
      )}

      {step === 1 && (
        <div>
          <p className="mb-2 text-sm text-muted">
            {t({
              en: "We filled in common items for a bakery. Check the price, your cost and how long each item lasts.",
              bn: "বেকারির সাধারণ আইটেমগুলো আগে থেকে দেওয়া আছে। দাম, আপনার খরচ আর কতদিন ভালো থাকে মিলিয়ে নিন।",
            })}
          </p>
          <Card className="overflow-hidden p-0!">
            <table className="w-full text-left text-sm">
              <thead className="bg-cream text-xs text-muted">
                <tr>
                  <th className="px-3 py-2 font-medium">{t({ en: "Item", bn: "আইটেম" })}</th>
                  <th className="px-1 py-2 font-medium">{t({ en: "Price", bn: "দাম" })}</th>
                  <th className="px-1 py-2 font-medium">{t({ en: "Cost", bn: "খরচ" })}</th>
                  <th className="px-3 py-2 font-medium">{t({ en: "Lasts", bn: "মেয়াদ" })}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {items.map((it) => (
                  <tr key={it.id}>
                    <td className="px-3 py-2 font-medium">{t(it.name)}</td>
                    <td className="px-1 py-2 tabular-nums">{money(it.price, lang)}</td>
                    <td className="px-1 py-2 tabular-nums text-muted">{money(it.cost, lang)}</td>
                    <td className="px-3 py-2 text-xs text-muted">{t(it.shelfLife)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <button type="button" disabled className="mt-2 w-full cursor-not-allowed rounded-lg border border-dashed border-hairline py-2 text-sm text-muted">
            + {t({ en: "Add item", bn: "আইটেম যোগ করুন" })}
          </button>
          <p className="mt-2 text-xs text-muted">
            {t({
              en: "Why cost matters: if an item is cheap to make and sells at a high margin, SheshBela suggests making a little more; if not, a little less.",
              bn: "খরচ কেন লাগে: কম খরচে বেশি লাভের আইটেম একটু বেশি বানাতে বলে, আর উল্টোটা হলে একটু কম।",
            })}
          </p>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold">{t({ en: "How will you record sales?", bn: "বিক্রি কীভাবে লিখবেন?" })}</p>
          {sources.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setSource(s.key)}
              aria-pressed={source === s.key}
              className={`pick flex w-full items-center gap-3 rounded-2xl border p-3 pr-9 text-left ${
                source === s.key ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : "border-hairline bg-white"
              }`}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cream text-xl" aria-hidden>{s.icon}</span>
              <span>
                <span className="block font-semibold leading-snug">{t(s.title)}</span>
                <span className="text-xs text-muted">{t(s.sub)}</span>
              </span>
            </button>
          ))}
          <p className="pt-2 text-sm font-semibold">{t({ en: "App language", bn: "অ্যাপের ভাষা" })}</p>
          <div className="grid grid-cols-2 gap-2">
            {(["bn", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`pick rounded-xl border py-2 font-semibold ${lang === l ? "border-brand-600 bg-brand-50 text-brand-700" : "border-hairline bg-white"}`}
              >
                {l === "bn" ? "বাংলা" : "English"}
              </button>
            ))}
          </div>
          <p className="pt-2 text-sm font-semibold">{t({ en: "Closing time", bn: "বন্ধের সময়" })}</p>
          <p className="rounded-xl border border-hairline bg-white px-3 py-2 text-sm">{t({ en: "10:00 PM", bn: "রাত ১০:০০" })}</p>
        </div>
      )}

      {step === 3 && (
        <Card className="border-brand-100 bg-brand-50 text-center">
          <p className="text-4xl" aria-hidden>✅</p>
          <p className="mt-2 text-lg font-bold">{t({ en: "You're all set", bn: "সব ঠিক হয়ে গেছে" })}</p>
          <p className="mt-1 text-sm text-ink/75">
            {t({
              en: "From tomorrow morning you'll get a production plan at 7 AM, risk alerts from 3 PM, and a rescue list at 8 PM.",
              bn: "কাল সকাল থেকে ৭টায় উৎপাদন পরিকল্পনা, বিকাল ৩টা থেকে ঝুঁকির সতর্কতা, আর রাত ৮টায় উদ্ধার তালিকা পাবেন।",
            })}
          </p>
          <Link href="/demo/" className="mt-4 inline-block rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
            {t({ en: "See tomorrow's plan →", bn: "আগামীকালের পরিকল্পনা দেখুন →" })}
          </Link>
          <button type="button" onClick={() => setStep(0)} className="mt-3 block w-full text-xs text-muted underline">
            {t({ en: "Edit setup", bn: "সেটআপ বদলান" })}
          </button>
        </Card>
      )}

      {step < 3 && (
        <div className="mt-4 flex gap-2">
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="rounded-xl border border-hairline bg-white px-4 py-3 text-sm font-medium hover:bg-cream">
              ← {t({ en: "Back", bn: "পেছনে" })}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (step === 2) demo.set("setupDone", true);
              setStep(step + 1);
            }}
            className="flex-1 rounded-xl bg-brand-700 py-3 text-sm font-semibold text-white transition hover:bg-brand-900"
          >
            {step === 2 ? t({ en: "Finish setup", bn: "সেটআপ শেষ করুন" }) : t({ en: "Continue", bn: "এগিয়ে যান" })}
          </button>
        </div>
      )}
    </div>
  );
}

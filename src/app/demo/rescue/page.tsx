"use client";

import { useState } from "react";
import { Card, SectionTitle, TimeChip } from "@/components/ui";
import { foodPartner, itemById, rescue } from "@/lib/data";
import { clock, digits, kg, money, num, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

type Route = "deal" | "donate" | "keep";

const defaultRoute: Record<string, Route> = {
  roshogolla: "deal",
  kalojam: "deal",
  bread: "deal",
  "black-forest": "deal",
  "cream-roll": "deal",
  "veg-roll": "donate",
  "chicken-patty": "donate",
};

const bnNum = (n: number) => digits(n.toLocaleString("en-IN"), "bn");

export default function RescuePage() {
  const { lang, t } = useLang();
  const [route, setRoute] = useState<Record<string, Route>>(defaultRoute);
  const [copied, setCopied] = useState(false);
  const [pickup, setPickup] = useState(false);

  const deal = rescue.filter((r) => route[r.id] === "deal");
  const donate = rescue.filter((r) => route[r.id] === "donate");

  const totalPieces = rescue.reduce((s, r) => s + r.left, 0);
  const totalKg = rescue.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0);
  const dealRevenue = deal.reduce((s, r) => s + r.left * r.dealPrice, 0);
  const donateKg = donate.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0);

  // The post is written in Bangla for the shop's customers, from a fixed template.
  const postBn = [
    `🌙 শেষ বেলা ডিল · মিতালী বেকারি অ্যান্ড সুইটস, মিরপুর ১০`,
    `আজ রাত ১০টা পর্যন্ত, স্টক থাকা পর্যন্ত:`,
    ...deal.map((r) => {
      const it = itemById[r.id];
      return `• ${it.name.bn} (${bnNum(r.left)}টি) ৳${bnNum(it.price)} এর বদলে মাত্র ৳${bnNum(r.dealPrice)}`;
    }),
    `আজ সকালে বানানো, আজই খেয়ে নিন। আগে এলে আগে পাবেন!`,
    `#শেষবেলাডিল #খাবারনষ্টনয়`,
  ].join("\n");

  const postEn = [
    `🌙 Shesh Bela Deal · Mitali Bakery & Sweets, Mirpur 10`,
    `Until 10 PM tonight, while stock lasts:`,
    ...deal.map((r) => {
      const it = itemById[r.id];
      return `• ${it.name.en} (${r.left} pcs) only Tk ${r.dealPrice} instead of Tk ${it.price}`;
    }),
    `Made fresh this morning, enjoy it today. First come, first served!`,
  ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(postBn);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: user can still select the text */
    }
  };

  const routeLabel: Record<Route, { en: string; bn: string }> = {
    deal: { en: "Deal", bn: "ডিল" },
    donate: { en: "Donate", bn: "দান" },
    keep: { en: "Keep", bn: "রাখুন" },
  };

  return (
    <div>
      <div className="mb-3">
        <TimeChip>{clock(20, lang)}</TimeChip>
      </div>
      <SectionTitle
        title={t({ en: "Shesh Bela rescue", bn: "শেষ বেলা উদ্ধার" })}
        sub={t({
          en: `${rescue.length} items (${totalPieces} pieces, ${totalKg.toFixed(1)} kg) are still at risk of being thrown away`,
          bn: `${num(rescue.length, "bn")}টি আইটেম (${num(totalPieces, "bn")}টি, ${kg(totalKg, "bn")}) এখনও ফেলে দেওয়ার ঝুঁকিতে`,
        })}
      />

      <Card className="mb-4 p-0! overflow-hidden">
        <ul className="divide-y divide-hairline">
          {rescue.map((r) => {
            const it = itemById[r.id];
            return (
              <li key={r.id} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{t(it.name)}</p>
                  <p className="text-xs text-muted">
                    {num(r.left, lang)} {t(it.unit)} · {t({ en: "deal", bn: "ডিল" })} {money(r.dealPrice, lang)}
                  </p>
                </div>
                <div className="flex shrink-0 rounded-lg border border-hairline p-0.5 text-[11px]" role="group" aria-label={t(it.name)}>
                  {(["deal", "donate", "keep"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={route[r.id] === k}
                      onClick={() => setRoute((p) => ({ ...p, [r.id]: k }))}
                      className={`rounded-md px-2 py-1 ${
                        route[r.id] === k
                          ? k === "deal"
                            ? "bg-crust font-semibold text-ink"
                            : k === "donate"
                              ? "bg-brand-600 font-semibold text-white"
                              : "bg-ink font-semibold text-white"
                          : "text-muted"
                      }`}
                    >
                      {t(routeLabel[k])}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* Deal post preview */}
      <Card className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold">
            📣 {t({ en: "Shesh Bela Deal post", bn: "শেষ বেলা ডিল পোস্ট" })}
          </h2>
          <span className="text-xs text-muted">
            {t({ en: "If all sell:", bn: "সব বিক্রি হলে:" })} <b className="text-ink">{money(dealRevenue, lang)}</b>
          </span>
        </div>
        {deal.length === 0 ? (
          <p className="text-sm text-muted">{t({ en: "No items marked as Deal.", bn: "কোনো আইটেম ডিলে নেই।" })}</p>
        ) : (
          <>
            <div className="rounded-xl border border-hairline bg-cream p-3">
              <div className="mb-2 flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon.svg" alt="" width={32} height={32} className="rounded-full" />
                <div>
                  <p className="text-sm font-semibold">{t({ en: "Mitali Bakery & Sweets", bn: "মিতালী বেকারি অ্যান্ড সুইটস" })}</p>
                  <p className="text-[11px] text-muted">{t({ en: "Shop page · post preview", bn: "দোকানের পেজ · পোস্টের প্রিভিউ" })}</p>
                </div>
              </div>
              <p lang="bn" className="whitespace-pre-line text-[15px] leading-relaxed">
                {postBn}
              </p>
              {lang === "en" && (
                <p className="mt-2 whitespace-pre-line border-t border-hairline pt-2 text-xs italic text-muted">{postEn}</p>
              )}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={copy}
                className="rounded-lg bg-crust py-2 text-sm font-semibold text-ink hover:brightness-95"
              >
                {copied ? `✓ ${t({ en: "Copied", bn: "কপি হয়েছে" })}` : t({ en: "Copy post text", bn: "পোস্ট কপি করুন" })}
              </button>
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-lg border border-hairline py-2 text-sm text-muted"
                title={t({ en: "Available in the build phase", bn: "বিল্ড ফেজে আসবে" })}
              >
                {t({ en: "Post to page", bn: "পেজে পোস্ট করুন" })}
              </button>
            </div>
            <p className="mt-2 text-[11px] text-muted">
              {t({
                en: "Also prints as a shelf sign. Deal prices never go below the item's price floor.",
                bn: "দোকানের তাকে লাগানোর জন্য প্রিন্টও করা যায়। ডিলের দাম কখনও নির্ধারিত সর্বনিম্ন দামের নিচে যায় না।",
              })}
            </p>
          </>
        )}
      </Card>

      {/* Partner pickup */}
      <Card>
        <h2 className="text-sm font-semibold">🤝 {t({ en: "Food partner pickup", bn: "খাদ্য পার্টনারের সংগ্রহ" })}</h2>
        <p className="mt-1 text-sm">{t(foodPartner.name)}</p>
        <p className="text-xs text-muted">
          {t({ en: "Pickup", bn: "সংগ্রহ" })} {clock(foodPartner.pickup, lang)} · {t(foodPartner.contact)}
        </p>
        {donate.length === 0 ? (
          <p className="mt-2 text-sm text-muted">{t({ en: "No items marked as Donate.", bn: "কোনো আইটেম দানে নেই।" })}</p>
        ) : (
          <>
            <ul className="mt-3 space-y-1 text-sm">
              {donate.map((r) => (
                <li key={r.id} className="flex justify-between">
                  <span>{t(itemById[r.id].name)}</span>
                  <span className="font-semibold">
                    {num(r.left, lang)} {t(itemById[r.id].unit)}
                  </span>
                </li>
              ))}
              <li className="flex justify-between border-t border-hairline pt-1 text-xs text-muted">
                <span>{t({ en: "Total", bn: "মোট" })}</span>
                <span>{kg(donateKg, lang)}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setPickup((p) => !p)}
              className={`mt-3 w-full rounded-lg py-2 text-sm font-semibold ${
                pickup ? "bg-good-bg text-good-text" : "bg-brand-600 text-white hover:bg-brand-700"
              }`}
            >
              {pickup
                ? `✓ ${t({ en: "Pickup requested (mockup)", bn: "সংগ্রহের অনুরোধ পাঠানো হয়েছে (মকআপ)" })}`
                : t({ en: "Request pickup", bn: "সংগ্রহের অনুরোধ করুন" })}
            </button>
          </>
        )}
      </Card>

      <p className="mt-4 text-center text-[11px] text-muted">{t(ui.sample)}</p>
    </div>
  );
}

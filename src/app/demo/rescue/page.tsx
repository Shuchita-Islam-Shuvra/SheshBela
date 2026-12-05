"use client";

import { useState } from "react";
import { type Route, useDemo } from "@/components/DemoState";
import { Card, SectionTitle, TimeChip } from "@/components/ui";
import { foodPartner, itemById, rescue } from "@/lib/data";
import { clock, digits, kg, money, num, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const bnNum = (n: number) => digits(n.toLocaleString("en-IN"), "bn");

export default function RescuePage() {
  const { lang, t } = useLang();
  const demo = useDemo();
  const route = demo.route;
  const [copied, setCopied] = useState(false);
  const pickup = demo.pickupRequested;

  const deal = rescue.filter((r) => route[r.id] === "deal");
  const donate = rescue.filter((r) => route[r.id] === "donate");

  const totalPieces = rescue.reduce((s, r) => s + r.left, 0);
  const totalKg = rescue.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0);
  const dealRevenue = deal.reduce((s, r) => s + r.left * r.dealPrice, 0);
  const donateKg = donate.reduce((s, r) => s + r.left * itemById[r.id].unitKg, 0);
  // Live split of the pieces, following the Deal / Donate / Keep buttons.
  const split = (["deal", "donate", "keep"] as const).map((k) => ({
    k,
    pieces: rescue.filter((r) => route[r.id] === k).reduce((s, r) => s + r.left, 0),
  }));
  const splitColor: Record<Route, string> = { deal: "bg-crust", donate: "bg-brand-600", keep: "bg-ink" };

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
      demo.set("dealPosted", true);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: user can still select the text */
      demo.set("dealPosted", true);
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

      {/* Wide screens: item routing and pickup on the left, the deal post on the right. */}
      <div className="grid gap-4 @min-[600px]:grid-cols-[7fr_6fr] @min-[600px]:grid-rows-[auto_1fr] @min-[600px]:items-start">
      <Card className="overflow-hidden p-0!">
        <div className="border-b border-hairline px-3 py-3">
          <p className="mb-2 text-xs font-semibold text-muted">
            {t({ en: `Where the ${totalPieces} pieces go`, bn: `${num(totalPieces, "bn")}টি কোথায় যাচ্ছে` })}
          </p>
          <div className="demo-grow flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden>
            {split.map((s) => (
              <span key={s.k} className={`basis-0 transition-[flex-grow] duration-500 ${splitColor[s.k]}`} style={{ flexGrow: s.pieces }} />
            ))}
          </div>
          <ul className="mt-2 flex gap-4 text-xs text-muted">
            {split.map((s) => (
              <li key={s.k} className="inline-flex items-center gap-1.5">
                <span className={`h-2 w-2 rounded-sm ${splitColor[s.k]}`} aria-hidden />
                {t(routeLabel[s.k])} <b className="text-ink">{num(s.pieces, lang)}</b>
              </li>
            ))}
          </ul>
        </div>
        <ul className="demo-stagger divide-y divide-hairline">
          {rescue.map((r) => {
            const it = itemById[r.id];
            return (
              <li key={r.id} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug">{t(it.name)}</p>
                  <p className="text-xs text-muted">
                    {num(r.left, lang)} {t(it.unit)} · {t({ en: "deal", bn: "ডিল" })} {money(r.dealPrice, lang)}
                  </p>
                </div>
                <div className="flex shrink-0 rounded-lg border border-hairline p-0.5 text-xs" role="group" aria-label={t(it.name)}>
                  {(["deal", "donate", "keep"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={route[r.id] === k}
                      onClick={() => demo.setRoute(r.id, k)}
                      className={`min-h-8 rounded-md px-2 py-1.5 @min-[380px]:px-2.5 ${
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
      <Card className="@min-[600px]:col-start-2 @min-[600px]:row-span-2 @min-[600px]:row-start-1">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2">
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
                  <p className="text-xs text-muted">{t({ en: "Shop page · post preview", bn: "দোকানের পেজ · পোস্টের প্রিভিউ" })}</p>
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
                className="min-h-10 rounded-lg bg-crust px-2 py-2 text-sm font-semibold leading-tight text-ink hover:brightness-95"
              >
                {copied ? `✓ ${t({ en: "Copied", bn: "কপি হয়েছে" })}` : t({ en: "Copy post text", bn: "পোস্ট কপি করুন" })}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(postBn)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => demo.set("dealPosted", true)}
                className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1f8f4e] px-2 py-2 text-center text-sm font-semibold leading-tight text-white hover:bg-[#187540]"
              >
                <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
                </svg>
                {t({ en: "Share on WhatsApp", bn: "হোয়াটসঅ্যাপে শেয়ার" })}
              </a>
            </div>
            <p className="mt-2 text-xs text-muted">
              {t({
                en: "Also prints as a shelf sign. Deal prices never go below the item's price floor.",
                bn: "দোকানের তাকে লাগানোর জন্য প্রিন্টও করা যায়। ডিলের দাম কখনও নির্ধারিত সর্বনিম্ন দামের নিচে যায় না।",
              })}
            </p>
          </>
        )}
      </Card>

      {/* Partner pickup */}
      <Card className="@min-[600px]:col-start-1 @min-[600px]:row-start-2">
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
              onClick={() => demo.set("pickupRequested", !pickup)}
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

      </div>

      <p className="mt-4 text-center text-xs text-muted">{t(ui.sample)}</p>
    </div>
  );
}

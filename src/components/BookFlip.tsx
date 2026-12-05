"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { details, itemById, offLabel, rescue, snapshots, weekTotals } from "@/lib/data";
import { digits, num, type Text } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

/**
 * "Flip through one day": a 3D storybook whose pages turn as you scroll
 * (or with the buttons / dots). Every number comes from the demo's sample data
 * in src/lib/data.ts, so the book always matches the app. Static mockup only:
 * nothing here is saved or sent anywhere.
 */
const FLIPS = 4; // leaf 0..3 turn; leaf 4 is the last right-hand page
const LEAVES = FLIPS + 1;
const ease = (x: number) => x * x * (3 - 2 * x);

// The day's headline numbers, taken from the sample data.
const patty = itemById["chicken-patty"];
const pastryRisk = snapshots[0].rows.find((r) => r.id === "black-forest")?.leftoverRisk ?? 0; // 3 PM snapshot
const pastryOffer = offLabel(details["black-forest"].recommended);

type Tone = "cream" | "ink" | "red" | "crust";

function Side({ side, tone = "cream", children }: { side: "l" | "r"; tone?: Tone; children: ReactNode }) {
  const t = tone === "ink" ? "bk-ink" : tone === "red" ? "bk-ink bk-red" : tone === "crust" ? "bk-crust" : "";
  return <div className={`bk-face bk-${side} ${t}`}><div className="bk-in">{children}</div></div>;
}

/** A big number and one short line. */
function Num({ tag, n, unit, cap }: { tag: string; n: string; unit?: string; cap: string }) {
  return (
    <>
      <p className="bk-tag">{tag}</p>
      <p className="bk-big">{n}{unit && <small>{unit}</small>}</p>
      <p className="bk-cap">{cap}</p>
    </>
  );
}

/** A tag, one headline and one short line. */
function Head({ tag, title, cap }: { tag: string; title: string; cap: string }) {
  return (
    <>
      <p className="bk-tag">{tag}</p>
      <h3 className="bk-h">{title}</h3>
      <p className="bk-cap">{cap}</p>
    </>
  );
}

export function BookFlip() {
  const { lang, t } = useLang();
  const outer = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const leaves = useRef<(HTMLDivElement | null)[]>([]);
  const [page, setPage] = useState(0);

  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const range = Math.max(1, el.offsetHeight - innerHeight);
      const f = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) * FLIPS;
      const opened = ease(Math.min(1, Math.max(0, (f - 0.15) / 0.7)));
      if (wrap.current) wrap.current.style.transform = `translateX(${(-25 * (1 - opened)).toFixed(2)}%)`;
      leaves.current.forEach((leaf, k) => {
        if (!leaf) return;
        const a = k < FLIPS ? ease(Math.min(1, Math.max(0, (f - k - 0.15) / 0.7))) : 0;
        const z = a > 0.5 ? k : LEAVES - k;
        leaf.style.zIndex = String(z);
        leaf.style.transform = `translateZ(${z * 0.4}px) rotateY(${(-180 * a).toFixed(2)}deg)`;
      });
      setPage(Math.round(f));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  const go = (k: number) => {
    const el = outer.current;
    if (!el) return;
    const n = Math.min(FLIPS, Math.max(0, k));
    const top = el.getBoundingClientRect().top + scrollY + (n / FLIPS) * (el.offsetHeight - innerHeight);
    scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const T = (en: string, bn: string) => t({ en, bn } as Text);
  const n = (v: number, dec = 0) => num(v, lang, dec);
  const time = (hhmm: string) => digits(hhmm, lang);
  const stops = [T("Cover", "প্রচ্ছদ"), T("7 AM · Plan", "সকাল ৭টা · পরিকল্পনা"), T("3 PM · Price", "বিকাল ৩টা · দাম"), T("8 PM · Rescue", "রাত ৮টা · শেষ বেলা"), T("Impact", "ফলাফল")];

  return (
    <section ref={outer} id="story" className="bk-outer relative bg-cream" aria-label={T("A day at Mitali Bakery, as a book", "মিতালী বেকারির একটি দিন, বইয়ের মতো")}>
      <div className="bk-sticky">
        <p className="bk-label">{T("One day at Mitali Bakery", "মিতালী বেকারির একটি দিন")}</p>

        <div className="bk-wrap">
          <div ref={wrap} className="bk-move">
            <div className="bk">
              <div ref={(e) => { leaves.current[0] = e; }} className="bk-leaf">
                <Side side="r" tone="ink">
                  <p className="bk-tag">{T("SheshBela", "শেষবেলা")}</p>
                  <h2 className="bk-cover-title">{T("A day at Mitali Bakery", "মিতালী বেকারির একটি দিন")}</h2>
                  <p className="bk-cap">{T("Scroll to turn the page", "পাতা ওল্টাতে স্ক্রল করুন")} ↓</p>
                </Side>
                <Side side="l" tone="ink"><Num tag={time("07:00")} n={n(patty.planQty)} unit={T(` not ${patty.usualQty}`, `টি, ${n(patty.usualQty)}টি নয়`)} cap={T("chicken patties to bake today", "আজ বানানোর চিকেন প্যাটিস")} /></Side>
              </div>
              <div ref={(e) => { leaves.current[1] = e; }} className="bk-leaf">
                <Side side="r"><Head tag={T("01 · Plan", "০১ · পরিকল্পনা")} title={T("Bake what will sell.", "যা বিক্রি হবে, তাই বানান।")} cap={T("Quantities from demand, not habit.", "অভ্যাস নয়, চাহিদা থেকে পরিমাণ।")} /></Side>
                <Side side="l" tone="red"><Num tag={time("15:00")} n={`${n(pastryRisk)}%`} cap={T("leftover risk, black forest pastry", "ব্ল্যাক ফরেস্ট পেস্ট্রির বেঁচে যাওয়ার ঝুঁকি")} /></Side>
              </div>
              <div ref={(e) => { leaves.current[2] = e; }} className="bk-leaf">
                <Side side="r"><Head tag={T("02 · Price", "০২ · দাম")} title={T("Discount only when needed.", "ছাড় দিন, শুধু যখন দরকার।")} cap={`${t(pastryOffer)}${lang === "bn" ? "।" : "."}`} /></Side>
                <Side side="l" tone="ink"><Num tag={time("20:00")} n={n(rescue.length)} unit={T(" items", "টি আইটেম")} cap={T("still at risk at 8 PM", "রাত ৮টায়ও ঝুঁকিতে")} /></Side>
              </div>
              <div ref={(e) => { leaves.current[3] = e; }} className="bk-leaf">
                <Side side="r"><Head tag={T("03 · Rescue", "০৩ · শেষ বেলা")} title={T("Sell it, or give it away.", "বিক্রি করুন, নয়তো দান করুন।")} cap={T("A Bangla deal post in one tap.", "এক চাপে বাংলায় ডিল পোস্ট।")} /></Side>
                <Side side="l" tone="ink"><Num tag={T("One sample week", "এক নমুনা সপ্তাহ")} n={n(weekTotals.savedKg, weekTotals.savedKg % 1 ? 1 : 0)} unit={T(" kg", " কেজি")} cap={T("less food wasted", "কম খাবার নষ্ট")} /></Side>
              </div>
              <div ref={(e) => { leaves.current[4] = e; }} className="bk-leaf">
                <Side side="r" tone="crust">
                  <p className="bk-tag">SDG 12.3 · {T("sample data", "নমুনা ডেটা")}</p>
                  <p className="bk-big">−{n(weekTotals.cutPct)}<small>%</small></p>
                  <div>
                    <p className="bk-cap">{T("less waste at one outlet", "একটি আউটলেটে কম অপচয়")}</p>
                    <Link href="/demo/setup/" className="bk-cta">{T("Open the app demo", "অ্যাপ ডেমো দেখুন")} →</Link>
                  </div>
                </Side>
                <div className="bk-face bk-l" aria-hidden />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3" role="group" aria-label={T("Turn the pages", "পাতা ওল্টান")}>
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} className="bk-btn" aria-label={T("Previous page", "আগের পাতা")}>←</button>
          <div className="flex items-center gap-2">
            {stops.map((s, i) => (
              <button key={s} type="button" onClick={() => go(i)} aria-label={s} aria-current={page === i} title={s} className={`bk-dot ${page === i ? "is-on" : ""}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(page + 1)} disabled={page === FLIPS} className="bk-btn" aria-label={T("Next page", "পরের পাতা")}>→</button>
        </div>
      </div>
    </section>
  );
}

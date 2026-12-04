"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { type Text, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { LangToggle, Logo } from "./ui";

const tabs = [
  { href: "/demo/", key: "plan", icon: "🌅" },
  { href: "/demo/risk/", key: "risk", icon: "⚠️" },
  { href: "/demo/sales/", key: "sales", icon: "➕" },
  { href: "/demo/rescue/", key: "rescue", icon: "🌙" },
  { href: "/demo/impact/", key: "impact", icon: "📊" },
] as const;

type Guide = { step: Text; title: Text; body: Text; ai: Text };

const guides: Record<string, Guide> = {
  plan: {
    step: { en: "Morning · 7 AM", bn: "সকাল · ৭টা" },
    title: { en: "Today's production plan", bn: "আজকের উৎপাদন পরিকল্পনা" },
    body: {
      en: "Instead of baking the same amount by habit, the owner sees how many of each item to make today, with a one-line reason. Butter bun goes UP: it kept selling out, so the sales book hid real demand.",
      bn: "অভ্যাসমতো একই পরিমাণ না বানিয়ে মালিক দেখেন আজ কোনটা কতটি বানাবেন, সাথে এক লাইনের কারণ। বাটার বন বাড়ানো হয়েছে: এটি প্রায়ই আগেভাগে শেষ হয়ে যায়, তাই খাতায় আসল চাহিদা দেখা যায় না।",
    },
    ai: {
      en: "Planned model (build phase): M1 quantile demand forecast (P10/P50/P90) with stockout (censored-demand) correction → newsvendor quantity from cost and margin.",
      bn: "পরিকল্পিত মডেল (বিল্ড ফেজ): M1 কোয়ান্টাইল চাহিদা পূর্বাভাস (P10/P50/P90), স্টকআউট সংশোধনসহ → খরচ ও লাভ থেকে নিউজভেন্ডর পরিমাণ।",
    },
  },
  risk: {
    step: { en: "Afternoon · from 3 PM", bn: "বিকাল · ৩টা থেকে" },
    title: { en: "Leftover risk list", bn: "বেঁচে যাওয়ার ঝুঁকির তালিকা" },
    body: {
      en: "Every item turns green, yellow or red by its chance of being left over at closing. Switch between 3 PM, 5 PM and 7 PM to watch the list change as discounts go live. Tap a red item.",
      bn: "বন্ধের সময় বেঁচে যাওয়ার সম্ভাবনা অনুযায়ী প্রতিটি আইটেম সবুজ, হলুদ বা লাল হয়। ৩টা, ৫টা, ৭টা বদলে দেখুন ছাড় চালু হলে তালিকা কীভাবে বদলায়। একটি লাল আইটেমে চাপুন।",
    },
    ai: {
      en: "Planned model: M2 sell-out survival model (discrete-time hazard, LightGBM; Weibull AFT as an interpretable comparison).",
      bn: "পরিকল্পিত মডেল: M2 সেল-আউট সারভাইভাল মডেল (ডিসক্রিট-টাইম হ্যাজার্ড, LightGBM; তুলনার জন্য Weibull AFT)।",
    },
  },
  item: {
    step: { en: "Afternoon · 3 PM", bn: "বিকাল · ৩টা" },
    title: { en: "Item detail & what-if", bn: "আইটেমের বিস্তারিত ও যদি-তাহলে" },
    body: {
      en: "The suggestion comes with a plain Bangla reason and the factors behind it. Drag the discount slider or change the start time: leftover risk, expected revenue and waste update from a pre-computed sample table.",
      bn: "পরামর্শের সাথে সহজ বাংলায় কারণ ও তার পেছনের বিষয়গুলো দেখানো হয়। ছাড়ের স্লাইডার টানুন বা শুরুর সময় বদলান: ঝুঁকি, আয় ও অপচয় আগে থেকে তৈরি নমুনা টেবিল থেকে বদলায়।",
    },
    ai: {
      en: "Planned: M3 discount-response model (monotonic: more discount never predicts fewer sales) + optimiser over discount and start hour, with a price floor and discount-frequency cap. SHAP → Bangla templates for the reason.",
      bn: "পরিকল্পিত: M3 ছাড়-প্রতিক্রিয়া মডেল + ছাড় ও শুরুর সময়ের উপর অপটিমাইজার, মূল্যের নিচের সীমা ও ছাড়ের সংখ্যার সীমাসহ। কারণের জন্য SHAP → বাংলা টেমপ্লেট।",
    },
  },
  sales: {
    step: { en: "During the day", bn: "সারাদিন" },
    title: { en: "Quick sales entry", bn: "দ্রুত বিক্রি এন্ট্রি" },
    body: {
      en: "Shops with a POS upload a CSV export. Shops without one tap +1 / +5 / +10, and count leftovers at closing in under a minute.",
      bn: "যাদের POS আছে তারা CSV আপলোড করবেন। যাদের নেই তারা +১ / +৫ / +১০ চাপবেন, আর বন্ধের সময় এক মিনিটে বেঁচে যাওয়া গুনবেন।",
    },
    ai: {
      en: "This data is what the models learn from each day. Accepted or ignored suggestions are logged as feedback.",
      bn: "এই ডেটা থেকেই মডেল প্রতিদিন শেখে। গ্রহণ বা বাদ দেওয়া পরামর্শগুলোও ফিডব্যাক হিসেবে রাখা হয়।",
    },
  },
  rescue: {
    step: { en: "Evening · 8 PM", bn: "রাত · ৮টা" },
    title: { en: "Shesh Bela rescue", bn: "শেষ বেলা উদ্ধার" },
    body: {
      en: "Whatever is still at risk becomes a ready-to-post Bangla 'Shesh Bela Deal' for the shop's Facebook page, or a pickup list for a partner food kitchen.",
      bn: "যা এখনও বেঁচে যাওয়ার ঝুঁকিতে আছে, তা দিয়ে দোকানের ফেসবুক পেজের জন্য তৈরি বাংলা 'শেষ বেলা ডিল' পোস্ট, অথবা পার্টনার রান্নাঘরের জন্য সংগ্রহ তালিকা।",
    },
    ai: {
      en: "Planned: residual-risk ranking decides deal vs donation; the post is generated from templates (an LLM may only polish wording).",
      bn: "পরিকল্পিত: বাকি ঝুঁকির ক্রম অনুযায়ী ডিল নাকি দান ঠিক হয়; পোস্ট টেমপ্লেট থেকে তৈরি (LLM শুধু ভাষা মসৃণ করতে পারে)।",
    },
  },
  impact: {
    step: { en: "Weekly", bn: "সাপ্তাহিক" },
    title: { en: "Impact dashboard (SDG 12.3)", bn: "ফলাফল ড্যাশবোর্ড (SDG 12.3)" },
    body: {
      en: "Kilograms of food saved and taka recovered: the SDG 12.3 metric, per outlet. Forecast accuracy is shown against a 'same as last week' baseline.",
      bn: "কত কেজি খাবার বাঁচল আর কত টাকা ফিরল: প্রতি দোকানে SDG 12.3-এর মাপকাঠি। পূর্বাভাসের নির্ভুলতা 'গত সপ্তাহের মতো' পদ্ধতির সাথে তুলনা করা হয়।",
    },
    ai: {
      en: "Planned evaluation: WAPE and pinball loss (forecast), C-index and Brier score (survival), and a waste/revenue backtest against 'no discount' and 'flat 50% off' baselines.",
      bn: "পরিকল্পিত মূল্যায়ন: WAPE ও পিনবল লস (পূর্বাভাস), C-index ও Brier স্কোর (সারভাইভাল), এবং 'ছাড় নেই' ও 'সরাসরি ৫০% ছাড়' এর বিপরীতে অপচয়/আয় ব্যাকটেস্ট।",
    },
  },
};

function currentKey(path: string): string {
  if (path.startsWith("/demo/item")) return "item";
  const seg = path.replace(/^\/demo\/?/, "").split("/")[0];
  return seg || "plan";
}

export function DemoShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { t } = useLang();
  const key = currentKey(path);
  const guide = guides[key] ?? guides.plan;
  const activeTab = key === "item" ? "risk" : key;

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl justify-center gap-12 lg:px-6 lg:py-8">
      {/* Guide panel for judges, desktop only */}
      <aside className="hidden w-80 shrink-0 lg:block">
        <div className="sticky top-8 space-y-5">
          <Link href="/" className="inline-block">
            <Logo className="text-lg" />
          </Link>
          <div className="rounded-2xl border border-hairline bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
              {t(guide.step)}
            </p>
            <h2 className="mt-1 text-lg font-bold">{t(guide.title)}</h2>
            <p className="mt-2 text-sm text-ink/80">{t(guide.body)}</p>
            <div className="mt-4 rounded-xl bg-brand-50 p-3 text-xs text-brand-900">
              <span className="font-semibold">AI · </span>
              {t(guide.ai)}
            </div>
          </div>
          <nav className="space-y-1 text-sm" aria-label="Demo steps">
            {tabs.map((tab, i) => (
              <Link
                key={tab.key}
                href={tab.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 ${
                  activeTab === tab.key ? "bg-white font-semibold shadow-sm" : "text-muted hover:bg-white/60"
                }`}
              >
                <span className="w-5 text-center text-xs text-muted">{i + 1}</span>
                {t(guides[tab.key].title)}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-muted">
            {t({
              en: "Round 1 static mockup: every number is hand-written sample data. No backend, database, API or AI code exists yet (rulebook 3.2 & 5.3).",
              bn: "রাউন্ড ১ স্ট্যাটিক মকআপ: সব সংখ্যা হাতে লেখা নমুনা ডেটা। এখনও কোনো ব্যাকএন্ড, ডেটাবেস, API বা AI কোড নেই (রুলবুক ৩.২ ও ৫.৩)।",
            })}
          </p>
        </div>
      </aside>

      {/* Phone */}
      <div className="relative mx-auto w-full max-w-md lg:mx-0">
        <div className="flex min-h-screen flex-col bg-cream lg:h-[860px] lg:min-h-0 lg:overflow-hidden lg:rounded-[2.5rem] lg:border-8 lg:border-ink lg:shadow-2xl">
          <header className="sticky top-0 z-20 bg-brand-700 px-4 pb-3 pt-3 text-white">
            <div className="flex items-center justify-between gap-2">
              <Link href="/" className="lg:hidden" aria-label={t(ui.overview)}>
                <Logo className="text-base" />
              </Link>
              <div className="hidden lg:block">
                <p className="text-sm font-semibold leading-tight">{t(ui.shop)}</p>
                <p className="text-xs text-white/70">{t(ui.shopArea)}</p>
              </div>
              <LangToggle dark />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-white/80 lg:hidden">
              <span>
                {t(ui.shop)} · {t(ui.shopArea)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-white/80">{t(ui.day)}</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">{t(ui.sample)}</span>
            </div>
          </header>

          <main className="flex-1 px-4 pb-28 pt-4 lg:min-h-0 lg:overflow-y-auto lg:pb-6">
            <div className="mb-4 rounded-xl border border-hairline bg-white p-3 text-sm lg:hidden">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                {t(guide.step)}
              </p>
              <p className="mt-1 text-ink/80">{t(guide.body)}</p>
            </div>
            {children}
          </main>

          <nav
            aria-label="App"
            className="fixed inset-x-0 bottom-0 z-20 mx-auto grid max-w-md grid-cols-5 border-t border-hairline bg-white lg:static lg:w-full lg:max-w-none"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-0.5 py-2 text-[11px] ${
                    active ? "font-semibold text-brand-700" : "text-muted"
                  }`}
                >
                  <span aria-hidden className={`text-lg ${active ? "" : "grayscale opacity-70"}`}>
                    {tab.icon}
                  </span>
                  {t(ui.nav[tab.key])}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { weekTotals } from "@/lib/data";
import { type Text, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { BookFlip } from "./BookFlip";
import { CountUp } from "./CountUp";
import { Intro } from "./Intro";
import { Reveal } from "./Reveal";
import { SmoothScroll } from "./SmoothScroll";
import { LangToggle, Logo, StatusBadge, ThemeToggle } from "./ui";

const REPO = "https://github.com/Shuchita-Islam-Shuvra/SheshBela";

function Section({ id, eyebrow, title, children, className = "" }: {
  id?: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-20 px-5 py-16 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <p className="inline-block -rotate-1 rounded-full bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">{eyebrow}</p>
        <h2 className="display-h mt-2 max-w-3xl text-3xl sm:text-5xl">{title}</h2>
        <Reveal className="mt-8">{children}</Reveal>
      </div>
    </section>
  );
}

const problems: { icon: string; title: Text; body: Text }[] = [
  {
    icon: "🍞",
    title: { en: "Over-production by habit", bn: "অভ্যাসে অতিরিক্ত উৎপাদন" },
    body: {
      en: "Bakeries and sweet shops make the same quantity every day. No forecast accounts for Friday, rain, Eid, Puja, Pohela Boishakh or the Ramadan iftar shift.",
      bn: "বেকারি ও মিষ্টির দোকান প্রতিদিন একই পরিমাণ বানায়। শুক্রবার, বৃষ্টি, ঈদ, পূজা, পহেলা বৈশাখ বা রমজানের ইফতারের সময় বদল কেউ হিসাব করে না।",
    },
  },
  {
    icon: "🏷️",
    title: { en: "Late, blunt discounts", bn: "দেরিতে, এলোমেলো ছাড়" },
    body: {
      en: "\"Half price after 9\" gives away margin on items that would have sold anyway, and comes too late for the rest.",
      bn: "\"৯টার পর অর্ধেক দাম\" এমন জিনিসেও লাভ কমায় যা এমনিতেই বিক্রি হতো, আর বাকিগুলোর জন্য খুব দেরি হয়ে যায়।",
    },
  },
  {
    icon: "🙈",
    title: { en: "Hidden stockouts", bn: "লুকানো স্টকআউট" },
    body: {
      en: "When an item sells out at 5 PM the book says \"sold 40\", but real demand was higher. Plans built on that under-make fast items and over-make slow ones.",
      bn: "বিকাল ৫টায় শেষ হলে খাতায় লেখা হয় \"৪০টি বিক্রি\", কিন্তু আসল চাহিদা আরও বেশি ছিল। এর ভিত্তিতে পরিকল্পনা করলে দ্রুত-চলা জিনিস কম আর ধীর-চলা জিনিস বেশি বানানো হয়।",
    },
  },
  {
    icon: "🌫️",
    title: { en: "No visibility until closing", bn: "বন্ধের আগে কিছুই বোঝা যায় না" },
    body: {
      en: "Owners don't know which batches are at risk until the shutter comes down, when it's too late to act.",
      bn: "শাটার নামানোর আগে মালিক বুঝতে পারেন না কোন ব্যাচ ঝুঁকিতে আছে, তখন আর কিছু করার থাকে না।",
    },
  },
];

const loop: {
  time: Text;
  module: Text;
  sees: Text;
  ai: Text;
  href: string;
  color: string;
}[] = [
  {
    time: { en: "Morning", bn: "সকাল" },
    module: { en: "Plan", bn: "পরিকল্পনা" },
    sees: { en: "\"Make 42 chicken patties today, not 55.\"", bn: "\"আজ ৫৫টি নয়, ৪২টি চিকেন প্যাটিস বানান।\"" },
    ai: {
      en: "Quantile demand forecast with stockout (censored-demand) correction, then a newsvendor quantity.",
      bn: "স্টকআউট সংশোধনসহ কোয়ান্টাইল চাহিদা পূর্বাভাস, তারপর নিউজভেন্ডর পরিমাণ।",
    },
    href: "/demo/",
    color: "bg-crust/20",
  },
  {
    time: { en: "Afternoon", bn: "বিকাল" },
    module: { en: "Price", bn: "দাম" },
    sees: {
      en: "\"Black forest pastry: 68% risk of being left over. Give 20% off from 6 PM.\"",
      bn: "\"ব্ল্যাক ফরেস্ট পেস্ট্রি: ৬৮% বেঁচে যাওয়ার ঝুঁকি। সন্ধ্যা ৬টা থেকে ২০% ছাড় দিন।\"",
    },
    ai: {
      en: "Survival model for time-to-sell-out + learned discount response + revenue/waste optimiser.",
      bn: "সেল-আউট সময়ের সারভাইভাল মডেল + শেখা ছাড়-প্রতিক্রিয়া + আয়/অপচয় অপটিমাইজার।",
    },
    href: "/demo/risk/",
    color: "bg-series-2/10",
  },
  {
    time: { en: "Evening", bn: "সন্ধ্যা" },
    module: { en: "Rescue", bn: "শেষ বেলা" },
    sees: {
      en: "\"7 items still at risk: post a Shesh Bela Deal, or hand over to a food partner.\"",
      bn: "\"৭টি আইটেম এখনও ঝুঁকিতে: শেষ বেলা ডিল পোস্ট করুন, বা খাদ্য পার্টনারকে দিন।\"",
    },
    ai: {
      en: "Residual-risk ranking; auto-generated Bangla deal post and donation list.",
      bn: "বাকি ঝুঁকির ক্রম; স্বয়ংক্রিয় বাংলা ডিল পোস্ট ও দানের তালিকা।",
    },
    href: "/demo/rescue/",
    color: "bg-brand-100/60",
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <div aria-hidden className={`flex items-center justify-center text-muted ${down ? "py-1" : "px-1"}`}>
      {down ? "↓" : "→"}
    </div>
  );
}

function Box({ title, sub, tone = "white" }: { title: string; sub?: string; tone?: "white" | "brand" | "dark" | "amber" }) {
  const tones = {
    white: "bg-white border-hairline",
    brand: "bg-brand-50 border-brand-100",
    dark: "bg-brand-700 border-brand-700 text-white",
    amber: "bg-crust/15 border-crust/40",
  };
  return (
    <div className={`rounded-xl border p-3 text-sm ${tones[tone]}`}>
      <p className="font-semibold">{title}</p>
      {sub && <p className={`mt-0.5 text-xs ${tone === "dark" ? "text-white/80" : "text-muted"}`}>{sub}</p>}
    </div>
  );
}

export function Landing() {
  const { lang, t } = useLang();

  return (
    <div className="site-ui overflow-x-clip bg-cream">
      <Intro />
      <SmoothScroll />
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-hairline/80 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-5">
          {/* Phones: a smaller wordmark so it is not covered by the toggles; under 360px only the icon. */}
          <Logo
            className="display-h shrink-0 text-xl min-[400px]:text-2xl sm:text-3xl [&_img]:size-8 sm:[&_img]:size-10 max-[359px]:[&>span]:sr-only"
            size={40}
          />
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a href="#problem" className="rounded-full px-3 py-1.5 transition hover:bg-brand-600 hover:text-white">{t({ en: "Problem", bn: "সমস্যা" })}</a>
            <a href="#solution" className="rounded-full px-3 py-1.5 transition hover:bg-brand-600 hover:text-white">{t({ en: "Solution", bn: "সমাধান" })}</a>
            <a href="#how" className="rounded-full px-3 py-1.5 transition hover:bg-brand-600 hover:text-white">{t({ en: "How it works", bn: "কীভাবে কাজ করে" })}</a>
            <a href="#business" className="rounded-full px-3 py-1.5 transition hover:bg-brand-600 hover:text-white">{t({ en: "Business", bn: "ব্যবসা" })}</a>
            <a href="#impact" className="rounded-full px-3 py-1.5 transition hover:bg-brand-600 hover:text-white">SDG 12.3</a>
          </nav>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <LangToggle />
            <Link href="/demo/setup/" className="hidden rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 sm:inline-block">
              {t(ui.openDemo)}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      {/* On large screens the hero fills exactly one window (minus the nav), so the ribbon starts just below the fold instead of peeking in cut off. */}
      <section className="dots px-5 pb-16 pt-12 sm:pt-20 lg:flex lg:min-h-[calc(100svh-4.1rem)] lg:items-center lg:py-10">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-2 text-xs font-medium">
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">Aethermind 2026</span>
              <span className="rounded-full bg-white px-3 py-1 shadow-sm">
                {t({ en: "Category 2.3 · FMCG & Retail", bn: "ক্যাটাগরি ২.৩ · FMCG ও খুচরা" })}
              </span>
              <span className="rounded-full bg-[#bf8b2e] px-3 py-1 text-white">SDG 12.3</span>
            </div>
            {/* The product name is in the nav (top left); the hero leads with the tagline. */}
            <h1 className="hero-rise display-h mt-5 max-w-xl text-balance text-4xl text-ink sm:text-5xl">
              {t(ui.tagline)}
            </h1>
            <p className="hero-rise mt-5 max-w-xl text-lg text-ink/75" style={{ "--d": "2.15s" } as CSSProperties}>
              {t({
                en: "SheshBela is a phone-first, Bangla-first AI assistant that helps bakeries, sweet shops and supermarket fresh sections in Bangladesh cut perishable food waste and recover lost revenue, every single day.",
                bn: "শেষবেলা একটি মোবাইল-প্রথম, বাংলা-প্রথম AI সহকারী, যা বাংলাদেশের বেকারি, মিষ্টির দোকান ও সুপারশপের ফ্রেশ সেকশনকে প্রতিদিন পচনশীল খাবারের অপচয় কমাতে আর হারানো আয় ফেরাতে সাহায্য করে।",
              })}
            </p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ "--d": "2.3s" } as CSSProperties}>
              <Link href="/demo/setup/" className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700">
                {t({ en: "Start the guided demo", bn: "গাইডেড ডেমো শুরু করুন" })} →
              </Link>
              <Link href="/demo/setup/?lang=bn" lang="bn" className="rounded-full border border-ink/15 bg-white px-6 py-3 font-semibold hover:bg-white/70">
                বাংলায় দেখুন
              </Link>
            </div>
          </div>

          {/* Hero preview card */}
          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-crust/30 via-brand-100 to-transparent blur-2xl" />
            <span className="sticker bg-crust text-ink -right-2 -top-5 sm:-top-6" style={{ "--r": "5deg" } as CSSProperties}>{t({ en: "+Tk 110 revenue", bn: "+৳১১০ আয়" })}</span>
            <span className="sticker bg-tomato text-white -bottom-4 -left-3" style={{ "--r": "-5deg" } as CSSProperties}>{t({ en: "0 pieces wasted", bn: "০টি নষ্ট" })}</span>
            <div className="rounded-3xl border border-hairline bg-white px-5 pb-7 pt-8 shadow-xl">
              <div className="flex items-center justify-between text-xs text-muted">
                <span>{t(ui.shop)}</span>
                <span>🕒 {t({ en: "3:00 PM", bn: "বিকাল ৩:০০" })}</span>
              </div>
              <div className="mt-4 flex items-start justify-between">
                <div>
                  <p className="text-lg font-bold">{t({ en: "Black forest pastry", bn: "ব্ল্যাক ফরেস্ট পেস্ট্রি" })}</p>
                  <p className="text-sm text-muted">{t({ en: "15 left · expires tonight", bn: "১৫টি বাকি · আজ রাতেই মেয়াদ শেষ" })}</p>
                </div>
                <StatusBadge status="red" />
              </div>
              <p className="mt-3 text-4xl font-extrabold text-crit-text">
                {t({ en: "68%", bn: "৬৮%" })}
                <span className="ml-2 text-sm font-medium text-muted">{t({ en: "leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}</span>
              </p>
              <div className="mt-4 rounded-2xl bg-brand-50 p-4">
                <p className="text-sm font-bold text-brand-900">💡 {t({ en: "20% off from 6 PM", bn: "সন্ধ্যা ৬টা থেকে ২০% ছাড়" })}</p>
                <p lang="bn" className="mt-1 text-sm leading-relaxed">
                  আজ সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি হয়েছে, আর এই পেস্ট্রির মেয়াদ আজ রাতেই শেষ।
                </p>
                {/* The owner always reads the reason in Bangla; English visitors get a translation, as in the app. */}
                {lang === "en" && (
                  <p className="mt-1 text-xs italic text-muted">Sales are 40% below a normal Thursday and this pastry expires tonight.</p>
                )}
                <p className="mt-2 text-xs font-semibold text-good-text">
                  {t({ en: "+Tk 110 revenue · 0 pieces wasted (expected)", bn: "+৳১১০ আয় · ০টি নষ্ট (সম্ভাব্য)" })}
                </p>
              </div>
              <p className="mt-3 text-center text-[11px] text-muted">{t(ui.sample)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Running ribbon */}
      <div className="marquee no-print" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((i) => (
            <span key={i} className="marquee-run">
              {[0, 1].flatMap(() => [t({ en: "Plan the bake", bn: "হিসাব করে বানান" }), t({ en: "Price the leftovers", bn: "সময়মতো দাম কমান" }), t({ en: "Rescue the rest", bn: "বাকিটা বাঁচান" }), "SDG 12.3", t({ en: "Made for Bangladesh", bn: "বাংলাদেশের জন্য" })]).map((w, k) => (
                <span key={k}>{w}<i>✦</i></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Book flip: one day at the bakery */}
      <BookFlip />

      {/* Problem */}
      <Section
        id="problem"
        eyebrow={t({ en: "The problem", bn: "সমস্যা" })}
        title={t({
          en: "Every evening, good food goes in the bin, and the shop's margin goes with it.",
          bn: "প্রতি সন্ধ্যায় ভালো খাবার ডাস্টবিনে যায়, সাথে যায় দোকানের লাভও।",
        })}
        className="bg-white"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p) => (
            <div key={p.title.en} className="card bg-cream p-5">
              <p className="text-2xl" aria-hidden>{p.icon}</p>
              <h3 className="mt-3 font-bold">{t(p.title)}</h3>
              <p className="mt-2 text-sm text-ink/75">{t(p.body)}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-muted">
          {t({
            en: "Bread, cakes, pastries, mishti, dairy and cut fruit have a 1–3 day shelf life. Owners decide quantities by habit and discount by guesswork, usually too late.",
            bn: "পাউরুটি, কেক, পেস্ট্রি, মিষ্টি, দুগ্ধজাত ও কাটা ফলের মেয়াদ ১–৩ দিন। মালিকরা অভ্যাসে পরিমাণ ঠিক করেন আর আন্দাজে ছাড় দেন, সাধারণত অনেক দেরিতে।",
          })}
        </p>
      </Section>

      {/* Solution loop */}
      <Section
        id="solution"
        eyebrow={t({ en: "The solution", bn: "সমাধান" })}
        title={t({ en: "One simple loop, every day, for every perishable item.", bn: "প্রতিদিন, প্রতিটি পচনশীল আইটেমের জন্য একটি সহজ চক্র।" })}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {loop.map((l, i) => (
            <Link key={l.module.en} href={l.href} className={`group card p-6 ${l.color}`}>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {i + 1} · {t(l.time)}
              </p>
              <h3 className="mt-1 text-2xl font-extrabold">{t(l.module)}</h3>
              <p className="mt-4 rounded-xl bg-white p-3 text-sm font-medium shadow-sm">{t(l.sees)}</p>
              <p className="mt-4 text-xs text-ink/70">
                <span className="font-semibold">AI · </span>
                {t(l.ai)}
              </p>
              <p className="mt-4 text-sm font-semibold text-brand-700 group-hover:underline">
                {t({ en: "See this screen →", bn: "এই স্ক্রিন দেখুন →" })}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="card bg-white p-5 text-sm">
            <p className="font-bold">🗣️ {t({ en: "Explained in Bangla", bn: "বাংলায় ব্যাখ্যা" })}</p>
            <p className="mt-1 text-ink/70">
              {t({
                en: "Every suggestion has a short reason: \"sales are 40% below a normal Thursday and the item expires tonight\".",
                bn: "প্রতিটি পরামর্শের সাথে ছোট কারণ: \"সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি, আর আইটেমটির মেয়াদ আজ রাতেই শেষ\"।",
              })}
            </p>
          </div>
          <div className="card bg-white p-5 text-sm">
            <p className="font-bold">👆 {t({ en: "Owner stays in control", bn: "সিদ্ধান্ত মালিকের হাতে" })}</p>
            <p className="mt-1 text-ink/70">
              {t({
                en: "Accept or ignore. Price floors and a cap on discount days keep customers from learning to wait.",
                bn: "গ্রহণ করুন বা বাদ দিন। সর্বনিম্ন দাম ও ছাড়ের দিনের সীমা থাকায় ক্রেতারা অপেক্ষা করা শেখে না।",
              })}
            </p>
          </div>
          <div className="card bg-white p-5 text-sm">
            <p className="font-bold">📱 {t({ en: "Works without a POS", bn: "POS ছাড়াও চলে" })}</p>
            <p className="mt-1 text-ink/70">
              {t({
                en: "POS CSV upload, or tap +5 / +10 during the day and count leftovers at closing in under a minute.",
                bn: "POS CSV আপলোড, অথবা দিনে +৫ / +১০ চাপুন আর বন্ধের সময় এক মিনিটে বাকি গুনুন।",
              })}
            </p>
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section
        id="how"
        eyebrow={t({ en: "How it works", bn: "কীভাবে কাজ করে" })}
        title={t({ en: "Three trained models and an optimiser. Not an AI wrapper.", bn: "তিনটি প্রশিক্ষিত মডেল ও একটি অপটিমাইজার। শুধু AI র‍্যাপার নয়।" })}
        className="bg-white"
      >
        <div className="grid items-stretch gap-2 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr_auto_1fr]">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted">{t({ en: "Data in", bn: "ডেটা" })}</p>
            <Box title={t({ en: "Shop sales", bn: "দোকানের বিক্রি" })} sub={t({ en: "POS CSV or tap entry; closing leftovers", bn: "POS CSV বা ট্যাপ এন্ট্রি; বন্ধের সময় বাকি" })} />
            <Box title="FreshRetailNet-50K" sub={t({ en: "4.5M rows of real hourly perishable sales, CC BY 4.0", bn: "৪৫ লাখ সারি আসল ঘণ্টাভিত্তিক পচনশীল বিক্রি, CC BY 4.0" })} />
            <Box title={t({ en: "Bangladesh context", bn: "বাংলাদেশের প্রেক্ষাপট" })} sub={t({ en: "Friday, Eid, Puja, Boishakh, Ramadan calendar; Open-Meteo weather", bn: "শুক্রবার, ঈদ, পূজা, বৈশাখ, রমজান ক্যালেন্ডার; Open-Meteo আবহাওয়া" })} />
          </div>
          <Arrow />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted">{t({ en: "Models", bn: "মডেল" })}</p>
            <Box tone="brand" title={t({ en: "M1 · Demand forecast", bn: "M1 · চাহিদা পূর্বাভাস" })} sub={t({ en: "LightGBM quantile (P10/P50/P90) + censored-demand correction", bn: "LightGBM কোয়ান্টাইল (P10/P50/P90) + স্টকআউট সংশোধন" })} />
            <Box tone="brand" title={t({ en: "M2 · Sell-out risk", bn: "M2 · সেল-আউট ঝুঁকি" })} sub={t({ en: "Discrete-time hazard (LightGBM) vs Weibull AFT", bn: "ডিসক্রিট-টাইম হ্যাজার্ড (LightGBM) বনাম Weibull AFT" })} />
            <Box tone="brand" title={t({ en: "M3 · Discount response", bn: "M3 · ছাড়-প্রতিক্রিয়া" })} sub={t({ en: "Monotonic uplift learned from real discount data", bn: "আসল ছাড়ের ডেটা থেকে শেখা মনোটোনিক প্রভাব" })} />
          </div>
          <Arrow />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted">{t({ en: "Decide", bn: "সিদ্ধান্ত" })}</p>
            <Box tone="amber" title={t({ en: "Optimiser", bn: "অপটিমাইজার" })} sub={t({ en: "Newsvendor quantity; discount × start-hour search for revenue minus waste penalty; price floor", bn: "নিউজভেন্ডর পরিমাণ; আয় বিয়োগ অপচয়-জরিমানা সর্বোচ্চ করতে ছাড় × সময় খোঁজা; সর্বনিম্ন দাম" })} />
            <Box tone="amber" title={t({ en: "Bangla explainer", bn: "বাংলা ব্যাখ্যা" })} sub={t({ en: "SHAP contributions → Bangla sentence templates. An LLM may only polish wording; it never decides.", bn: "SHAP অবদান → বাংলা বাক্যের টেমপ্লেট। LLM শুধু ভাষা মসৃণ করে; সিদ্ধান্ত নেয় না।" })} />
          </div>
          <Arrow />
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-muted">{t({ en: "Owner", bn: "মালিক" })}</p>
            <Box tone="dark" title={t({ en: "Phone app (PWA)", bn: "ফোন অ্যাপ (PWA)" })} sub={t({ en: "Plan · Risk · Rescue · Impact", bn: "পরিকল্পনা · ঝুঁকি · শেষ বেলা · ফলাফল" })} />
            <Box title={t({ en: "Accept / ignore", bn: "গ্রহণ / বাদ" })} sub={t({ en: "Every decision feeds back into training", bn: "প্রতিটি সিদ্ধান্ত আবার প্রশিক্ষণে যায়" })} />
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="card p-5">
            <h3 className="font-bold">{t({ en: "How we will prove it works", bn: "কীভাবে প্রমাণ করব এটি কাজ করে" })}</h3>
            <ul className="mt-3 space-y-2 text-sm text-ink/80">
              <li>• {t({ en: "Forecast: WAPE and pinball loss vs a \"same as last week\" baseline", bn: "পূর্বাভাস: \"গত সপ্তাহের মতো\" এর বিপরীতে WAPE ও পিনবল লস" })}</li>
              <li>• {t({ en: "Survival: C-index and Brier score, LightGBM hazard vs Weibull AFT", bn: "সারভাইভাল: C-index ও Brier স্কোর, LightGBM হ্যাজার্ড বনাম Weibull AFT" })}</li>
              <li>• {t({ en: "Backtest: waste & revenue vs no discount and flat \"50% off at the end\"", bn: "ব্যাকটেস্ট: ছাড় নেই ও \"শেষে ৫০% ছাড়\" এর বিপরীতে অপচয় ও আয়" })}</li>
              <li>• {t({ en: "Ablation: with vs without censored-demand correction", bn: "অ্যাবলেশন: স্টকআউট সংশোধনসহ বনাম ছাড়া" })}</li>
              <li>• {t({ en: "Pilot: same metrics on a partner Dhaka bakery, reported honestly", bn: "পাইলট: ঢাকার পার্টনার বেকারিতে একই মাপকাঠি, সৎভাবে রিপোর্ট" })}</li>
            </ul>
          </div>
          <div className="card p-5">
            <h3 className="font-bold">{t({ en: "Technology", bn: "প্রযুক্তি" })}</h3>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-muted">{t({ en: "Modelling", bn: "মডেলিং" })}</dt>
              <dd>Python, pandas, LightGBM, lifelines, scikit-learn, SHAP</dd>
              <dt className="text-muted">{t({ en: "Backend", bn: "ব্যাকএন্ড" })}</dt>
              <dd>FastAPI, PostgreSQL / SQLite, APScheduler</dd>
              <dt className="text-muted">{t({ en: "Frontend", bn: "ফ্রন্টএন্ড" })}</dt>
              <dd>Next.js PWA, Tailwind CSS · {t({ en: "Bangla + English", bn: "বাংলা + ইংরেজি" })}</dd>
              <dt className="text-muted">{t({ en: "Deploy", bn: "ডিপ্লয়" })}</dt>
              <dd>Vercel (web), Render / Railway (API & models)</dd>
            </dl>
            <p className="mt-4 rounded-lg bg-cream p-3 text-xs text-muted">
              {t({
                en: "Round 1 contains only this static frontend and documentation. All backend, database and AI code will be written during the 11–20 December build window, as the rulebook requires.",
                bn: "রাউন্ড ১-এ শুধু এই স্ট্যাটিক ফ্রন্টএন্ড ও ডকুমেন্টেশন আছে। সব ব্যাকএন্ড, ডেটাবেস ও AI কোড রুলবুক অনুযায়ী ১১–২০ ডিসেম্বরের বিল্ড সময়ে লেখা হবে।",
              })}
            </p>
          </div>
        </div>
      </Section>

      {/* Market */}
      <Section
        id="market"
        eyebrow={t({ en: "Who it's for", bn: "কাদের জন্য" })}
        title={t({ en: "Shops that throw away short-shelf-life food every day.", bn: "যেসব দোকান প্রতিদিন স্বল্প-মেয়াদি খাবার ফেলে দেয়।" })}
      >
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: { en: "Neighbourhood & live bakeries", bn: "পাড়ার ও লাইভ বেকারি" },
              why: { en: "1–3 day shelf life, daily production decision, thin margins", bn: "১–৩ দিনের মেয়াদ, প্রতিদিন উৎপাদনের সিদ্ধান্ত, কম লাভ" },
              role: { en: "Beachhead · free tier, fast adoption", bn: "শুরুর বাজার · ফ্রি প্ল্যান, দ্রুত ব্যবহার" },
            },
            {
              title: { en: "Bakery & sweet-shop chains", bn: "বেকারি ও মিষ্টির চেইন" },
              why: { en: "Many outlets, same items, a manager who wants reports", bn: "অনেক শাখা, একই আইটেম, রিপোর্ট চান এমন ম্যানেজার" },
              role: { en: "Main paying customer", bn: "প্রধান পেইং গ্রাহক" },
            },
            {
              title: { en: "Supermarket franchise outlets", bn: "সুপারশপ ফ্র্যাঞ্চাইজি শাখা" },
              why: { en: "Fresh, bakery and dairy sections; owner sees the P&L; POS data exists", bn: "ফ্রেশ, বেকারি ও দুগ্ধ সেকশন; মালিক লাভ-ক্ষতি দেখেন; POS ডেটা আছে" },
              role: { en: "Second paying segment", bn: "দ্বিতীয় পেইং সেগমেন্ট" },
            },
          ].map((s) => (
            <div key={s.title.en} className="card bg-white p-5">
              <h3 className="font-bold">{t(s.title)}</h3>
              <p className="mt-2 text-sm text-ink/75">{t(s.why)}</p>
              <p className="mt-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{t(s.role)}</p>
              {s.title.en.startsWith("Bakery & sweet") && (
                <Link href="/demo/chain/" className="mt-3 block text-sm font-semibold text-brand-700 hover:underline">
                  {t({ en: "See the chain manager view →", bn: "চেইন ম্যানেজার ভিউ দেখুন →" })}
                </Link>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card bg-white p-5">
            <h3 className="font-bold">{t({ en: "Size of the opportunity", bn: "সুযোগের আকার" })}</h3>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <b>{t({ en: "~Tk 8,000 crore", bn: "~৮,০০০ কোটি টাকা" })}</b> · {t({ en: "Bangladesh bakery market", bn: "বাংলাদেশের বেকারি বাজার" })}
                <span className="block text-xs text-muted">The Business Standard</span>
              </li>
              <li>
                <b>{t({ en: "~4,500", bn: "~৪,৫০০" })}</b> · {t({ en: "traditional bakeries (2019)", bn: "ঐতিহ্যবাহী বেকারি (২০১৯)" })}
                <span className="block text-xs text-muted">BBBCMA, via The Business Standard</span>
              </li>
              <li>
                <b>{t({ en: "750+ → 1,500+", bn: "৭৫০+ → ১,৫০০+" })}</b> · {t({ en: "supermarket chain outlets, 2024 → 2025", bn: "সুপারশপ চেইনের শাখা, ২০২৪ → ২০২৫" })}
                <span className="block text-xs text-muted">USDA, as reported by The Daily Star</span>
              </li>
              <li>
                <b>{t({ en: "82 kg", bn: "৮২ কেজি" })}</b> · {t({ en: "household food waste per person per year in Bangladesh", bn: "বাংলাদেশে মাথাপিছু বছরে গৃহস্থালি খাদ্য অপচয়" })}
                <span className="block text-xs text-muted">UNEP Food Waste Index Report 2024</span>
              </li>
            </ul>
          </div>
          <div className="card bg-white p-5">
            <h3 className="font-bold">{t({ en: "Alternatives today", bn: "এখনকার বিকল্প" })}</h3>
            <table className="mt-3 w-full text-left text-sm">
              <tbody className="divide-y divide-hairline">
                <tr>
                  <td className="py-2 pr-3 font-medium">{t({ en: "Paper khata / habit", bn: "কাগজের খাতা / অভ্যাস" })}</td>
                  <td className="py-2 text-ink/70">{t({ en: "Records the past; no forecast, no pricing", bn: "অতীত লেখে; পূর্বাভাস বা দাম নেই" })}</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium">{t({ en: "Ledger apps (e.g. TallyKhata)", bn: "লেজার অ্যাপ (যেমন TallyKhata)" })}</td>
                  <td className="py-2 text-ink/70">{t({ en: "Digital records; no perishable pricing", bn: "ডিজিটাল হিসাব; পচনশীল দামের কাজ নেই" })}</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium">{t({ en: "Dynamic markdown abroad (e.g. Wasteless)", bn: "বিদেশে ডায়নামিক মার্কডাউন (যেমন Wasteless)" })}</td>
                  <td className="py-2 text-ink/70">{t({ en: "Proven in Europe; not built for Bangla, phones or BD shops", bn: "ইউরোপে প্রমাণিত; বাংলা, ফোন বা দেশি দোকানের জন্য নয়" })}</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-semibold text-brand-700">SheshBela</td>
                  <td className="py-2 font-medium">{t({ en: "Decides tomorrow's quantity and today's discount, in Bangla, on a phone", bn: "আগামীকালের পরিমাণ ও আজকের ছাড় ঠিক করে, বাংলায়, ফোনে" })}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* Business */}
      <Section
        id="business"
        eyebrow={t({ en: "Business model", bn: "ব্যবসায়িক মডেল" })}
        title={t({ en: "The shop saves several times what it pays.", bn: "দোকান যা দেয় তার কয়েক গুণ বাঁচায়।" })}
        className="bg-white"
      >
        <div className="grid gap-4 md:grid-cols-4">
          {[
            { name: "Free", price: { en: "Tk 0", bn: "৳০" }, who: { en: "Single small bakery or sweet shop, up to 15 items", bn: "একটি ছোট বেকারি বা মিষ্টির দোকান, ১৫টি আইটেম পর্যন্ত" } },
            { name: "Pro", price: { en: "Tk 1,200 / outlet / month", bn: "৳১,২০০ / শাখা / মাস" }, who: { en: "Unlimited items, Rescue module, weekly report", bn: "সীমাহীন আইটেম, শেষ বেলা মডিউল, সাপ্তাহিক রিপোর্ট" }, highlight: true },
            { name: "Chain", price: { en: "Tk 900 / outlet / month", bn: "৳৯০০ / শাখা / মাস" }, who: { en: "Multi-outlet dashboard, central production planning, POS integration", bn: "বহু-শাখা ড্যাশবোর্ড, কেন্দ্রীয় উৎপাদন পরিকল্পনা, POS সংযোগ" } },
            { name: "Impact report", price: { en: "Add-on, per report", bn: "অ্যাড-অন, প্রতি রিপোর্ট" }, who: { en: "Verified waste-reduction figures for chains with sustainability goals", bn: "টেকসই লক্ষ্যওয়ালা চেইনের জন্য যাচাই করা অপচয়-হ্রাসের হিসাব" } },
          ].map((tier) => (
            <div key={tier.name} className={`card p-5 ${tier.highlight ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600" : ""}`}>
              <p className="text-sm font-semibold text-muted">{tier.name}</p>
              <p className="mt-1 text-xl font-bold">{t(tier.price)}</p>
              <p className="mt-2 text-sm text-ink/75">{t(tier.who)}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">{t({ en: "Draft prices, being tested in owner interviews.", bn: "খসড়া দাম, মালিকদের সাক্ষাৎকারে যাচাই চলছে।" })}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card bg-cream p-6">
            <h3 className="font-bold">{t({ en: "Unit economics (illustrative)", bn: "ইউনিট ইকোনমিক্স (উদাহরণ)" })}</h3>
            <div className="mt-4 space-y-2 text-sm">
              {[
                [{ en: "Perishables made per day", bn: "প্রতিদিন পচনশীল উৎপাদন" }, { en: "Tk 20,000", bn: "৳২০,০০০" }],
                [{ en: "Left unsold (8%)", bn: "অবিক্রীত (৮%)" }, { en: "Tk 1,600 / day ≈ Tk 48,000 / month", bn: "৳১,৬০০ / দিন ≈ ৳৪৮,০০০ / মাস" }],
                [{ en: "SheshBela cuts loss by 30%", bn: "শেষবেলা ক্ষতি ৩০% কমায়" }, { en: "≈ Tk 14,400 / month kept", bn: "≈ ৳১৪,৪০০ / মাস বাঁচে" }],
                [{ en: "Pro fee", bn: "প্রো ফি" }, { en: "Tk 1,200 / month → 12× return", bn: "৳১,২০০ / মাস → ১২ গুণ লাভ" }],
              ].map(([k, v]) => (
                <div key={k.en} className="flex justify-between gap-4 border-b border-hairline pb-2 last:border-0">
                  <span className="text-ink/70">{t(k)}</span>
                  <span className="text-right font-semibold">{t(v)}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted">
              {t({
                en: "We use a cautious 30%; Wasteless has publicly reported close to 40% waste reduction in European test stores.",
                bn: "আমরা সতর্কভাবে ৩০% ধরেছি; Wasteless ইউরোপের পরীক্ষামূলক দোকানে প্রায় ৪০% অপচয় কমার কথা জানিয়েছে।",
              })}
            </p>
          </div>
          <div className="card bg-cream p-6">
            <h3 className="font-bold">{t({ en: "Growth path", bn: "বৃদ্ধির পথ" })}</h3>
            <ol className="mt-4 space-y-4 text-sm">
              <li>
                <p className="font-semibold">{t({ en: "Year 1", bn: "১ম বছর" })}</p>
                <p className="text-ink/75">{t({ en: "2 pilot bakeries, then 100 paying outlets in Dhaka via bakery associations and direct sales (~Tk 14 lakh a year recurring).", bn: "২টি পাইলট বেকারি, তারপর বেকারি সমিতি ও সরাসরি বিক্রির মাধ্যমে ঢাকায় ১০০টি পেইং শাখা (~বছরে ১৪ লাখ টাকা)।" })}</p>
              </li>
              <li>
                <p className="font-semibold">{t({ en: "Years 2–3", bn: "২য়–৩য় বছর" })}</p>
                <p className="text-ink/75">{t({ en: "Bakery chains and supermarket franchise outlets; POS partnerships; Chattogram and Sylhet.", bn: "বেকারি চেইন ও সুপারশপ ফ্র্যাঞ্চাইজি; POS পার্টনারশিপ; চট্টগ্রাম ও সিলেট।" })}</p>
              </li>
              <li>
                <p className="font-semibold">{t({ en: "Later", bn: "পরে" })}</p>
                <p className="text-ink/75">{t({ en: "Anonymised demand insights for ingredient suppliers, with owner consent.", bn: "মালিকের সম্মতিতে উপকরণ সরবরাহকারীদের জন্য বেনামি চাহিদার তথ্য।" })}</p>
              </li>
            </ol>
          </div>
        </div>
      </Section>

      {/* SDG */}
      <Section
        id="impact"
        eyebrow={t({ en: "Impact", bn: "প্রভাব" })}
        title={t({ en: "Measured in kilograms saved and taka recovered.", bn: "মাপা হয় বাঁচানো কেজি আর ফেরত আসা টাকায়।" })}
      >
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          {[
            { v: weekTotals.savedKg, dec: weekTotals.savedKg % 1 ? 1 : 0, suf: { en: " kg", bn: " কেজি" }, pre: { en: "", bn: "" }, label: { en: "food saved in one sample week", bn: "এক নমুনা সপ্তাহে বাঁচানো খাবার" } },
            { v: weekTotals.recovered, dec: 0, suf: { en: "", bn: "" }, pre: { en: "Tk ", bn: "৳" }, label: { en: "recovered in the same week", bn: "একই সপ্তাহে ফেরত আসা টাকা" } },
            { v: weekTotals.cutPct, dec: 0, suf: { en: "%", bn: "%" }, pre: { en: "−", bn: "−" }, label: { en: "less waste at one outlet", bn: "একটি আউটলেটে কম অপচয়" } },
          ].map((x) => (
            <div key={x.label.en} className="card bg-brand-700 p-5 text-white">
              <p className="display-h text-5xl text-crust"><CountUp value={x.v} decimals={x.dec} pre={t(x.pre)} suf={t(x.suf)} /></p>
              <p className="mt-2 text-sm text-white/85">{t(x.label)}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-[auto_1fr]">
          <div className="grid h-40 w-40 place-items-center card bg-[#bf8b2e] text-center text-white">
            <div>
              <p className="text-sm font-semibold">SDG</p>
              <p className="text-5xl font-extrabold">12.3</p>
              <p className="mt-1 text-[11px] uppercase tracking-wide">{t({ en: "Food waste", bn: "খাদ্য অপচয়" })}</p>
            </div>
          </div>
          <div className="card bg-white p-6">
            <p className="font-bold">
              {t({
                en: "Target 12.3: halve per capita food waste at retail and consumer levels and reduce food losses along supply chains.",
                bn: "লক্ষ্য ১২.৩: খুচরা ও ভোক্তা পর্যায়ে মাথাপিছু খাদ্য অপচয় অর্ধেক করা এবং সরবরাহ চেইনে খাদ্য ক্ষতি কমানো।",
              })}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-ink/80">
              <li>• {t({ en: "Indicator 12.3.1(b), Food Waste Index: SheshBela reports kg of food saved per outlet per month", bn: "সূচক ১২.৩.১(খ), ফুড ওয়েস্ট ইনডেক্স: শেষবেলা প্রতি শাখায় মাসে কত কেজি খাবার বাঁচল তা জানায়" })}</li>
              <li>• {t({ en: "Taka recovered per outlet (sold instead of binned, less over-production)", bn: "প্রতি শাখায় ফেরত আসা টাকা (ফেলে না দিয়ে বিক্রি, কম অতিরিক্ত উৎপাদন)" })}</li>
              <li>• {t({ en: "Food donated through the Rescue channel", bn: "শেষ বেলা চ্যানেলে দান করা খাবার" })}</li>
              <li>• {t({ en: "Secondary: SDG 8.3, growth of micro and small enterprises", bn: "দ্বিতীয়: SDG ৮.৩, ক্ষুদ্র ও ছোট ব্যবসার প্রবৃদ্ধি" })}</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Roadmap */}
      <Section
        id="roadmap"
        eyebrow={t({ en: "Roadmap", bn: "রোডম্যাপ" })}
        title={t({ en: "From mockup to a working product in 10 days.", bn: "১০ দিনে মকআপ থেকে চালু পণ্য।" })}
        className="bg-white"
      >
        <ol className="grid gap-4 md:grid-cols-4">
          {[
            { date: { en: "5 Dec", bn: "৫ ডিসেম্বর" }, title: { en: "Round 1", bn: "রাউন্ড ১" }, body: { en: "This static mockup, pitch deck and video. Pilot data logging starts at partner bakeries.", bn: "এই স্ট্যাটিক মকআপ, পিচ ডেক ও ভিডিও। পার্টনার বেকারিতে পাইলট ডেটা সংগ্রহ শুরু।" }, done: true },
            { date: { en: "11–15 Dec", bn: "১১–১৫ ডিসেম্বর" }, title: { en: "Build: core", bn: "বিল্ড: মূল অংশ" }, body: { en: "API, database, data pipeline, M1 forecast, M2 survival, M3 discount response, optimiser.", bn: "API, ডেটাবেস, ডেটা পাইপলাইন, M1 পূর্বাভাস, M2 সারভাইভাল, M3 ছাড়-প্রতিক্রিয়া, অপটিমাইজার।" } },
            { date: { en: "16–20 Dec", bn: "১৬–২০ ডিসেম্বর" }, title: { en: "Build: polish", bn: "বিল্ড: পরিপূর্ণতা" }, body: { en: "Backtest, Bangla explanations, BD calendar & weather, Rescue, pilot fine-tune, replay mode.", bn: "ব্যাকটেস্ট, বাংলা ব্যাখ্যা, দেশি ক্যালেন্ডার ও আবহাওয়া, শেষ বেলা, পাইলট ফাইন-টিউন, রিপ্লে মোড।" } },
            { date: { en: "21 Dec", bn: "২১ ডিসেম্বর" }, title: { en: "Demo Day", bn: "ডেমো ডে" }, body: { en: "Live replay of a real pilot day, backtest results and kg saved.", bn: "আসল পাইলট দিনের লাইভ রিপ্লে, ব্যাকটেস্টের ফল ও বাঁচানো কেজি।" } },
          ].map((s) => (
            <li key={s.date.en} className={`card p-5 ${s.done ? "border-brand-600 bg-brand-50" : ""}`}>
              <p className="text-xs font-semibold text-brand-700">{t(s.date)}{s.done ? " · ✓" : ""}</p>
              <p className="mt-1 font-bold">{t(s.title)}</p>
              <p className="mt-2 text-sm text-ink/75">{t(s.body)}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* CTA */}
      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl border-2 border-ink bg-brand-700 p-10 text-center text-white shadow-[8px_8px_0_#191919]">
          <h2 className="display-h text-4xl sm:text-6xl">{t({ en: "Walk through a day at Mitali Bakery", bn: "মিতালী বেকারির একটি দিন ঘুরে দেখুন" })}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            {t({
              en: "7 short steps, about 3 minutes: setup → morning plan → sales → afternoon risk → discount what-if → evening rescue → impact. Works on any phone.",
              bn: "৭টি ছোট ধাপ, প্রায় ৩ মিনিট: সেটআপ → সকালের পরিকল্পনা → বিক্রি → বিকালের ঝুঁকি → ছাড়ের যদি-তাহলে → সন্ধ্যার উদ্ধার → ফলাফল। যেকোনো ফোনে চলে।",
            })}
          </p>
          <Link href="/demo/setup/" className="mt-6 inline-block rounded-full bg-crust px-7 py-3.5 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white">
            {t(ui.openDemo)} →
          </Link>
        </div>
      </section>

      <footer className="overflow-hidden border-t border-hairline px-5 pt-8 text-sm text-muted">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Logo />
          <a href={REPO} className="text-xs hover:text-ink" target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <p aria-hidden className="display-h mt-6 select-none text-center text-[19vw] leading-[0.8] text-brand-700/10">{t(ui.brand)}</p>
      </footer>
    </div>
  );
}

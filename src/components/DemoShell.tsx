"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useSyncExternalStore } from "react";
import { guides, stepFromPath, steps } from "@/lib/guides";
import { clock, num, type Text, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { DemoStateProvider, useDemo } from "./DemoState";
import { LangToggle, Logo, ThemeToggle } from "./ui";

// Line icons drawn as SVG paths so the navigation looks the same on Android,
// iPhone and desktop (emoji differ a lot between platforms).
const icons = {
  // shop front
  setup: "M4 10v10h16V10M3 10l2-6h14l2 6M3 10h18M10 20v-5h4v5",
  // sunrise
  plan: "M3 18h18M5.6 12.6l-1.4-1.4M12 6V4m6.4 8.6 1.4-1.4M7 18a5 5 0 0 1 10 0M3 21h18",
  // plus in a rounded square
  sales: "M12 8v8m-4-4h8M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
  // warning triangle
  risk: "M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  // sliders
  item: "M4 6h10m4 0h2M16 4v4M4 12h4m4 0h8M10 10v4M4 18h12m4 0h0M18 16v4",
  // moon
  rescue: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  // bar chart
  impact: "M4 20V10m6 10V4m6 16v-7m4 7H2",
  // four outlets
  chain: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  // arrow left
  back: "M19 12H5m6-6-6 6 6 6",
  // circular arrow
  reset: "M3 12a9 9 0 1 0 2.6-6.4L3 8M3 3v5h5",
  // double chevron left
  collapse: "M11 17l-5-5 5-5M18 17l-5-5 5-5",
} as const;

/** Phone tab bar. */
const tabs = [
  { href: "/demo/", key: "plan" },
  { href: "/demo/sales/", key: "sales" },
  { href: "/demo/risk/", key: "risk" },
  { href: "/demo/rescue/", key: "rescue" },
  { href: "/demo/impact/", key: "impact" },
] as const;

/** Desktop sidebar: every screen, in the order of a shop's day. */
const sideLinks = [...steps, { key: "chain" as const, href: "/demo/chain/" }];
type ScreenKey = (typeof sideLinks)[number]["key"];

/** Short names, so the sidebar stays airy. */
const sideLabels: Record<ScreenKey, Text> = {
  setup: { en: "Shop setup", bn: "দোকান সেটআপ" },
  plan: { en: "Production plan", bn: "উৎপাদন পরিকল্পনা" },
  sales: { en: "Sales entry", bn: "বিক্রি এন্ট্রি" },
  risk: { en: "Leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" },
  item: { en: "Discount what-if", bn: "ছাড়ের যদি-তাহলে" },
  rescue: { en: "Shesh Bela rescue", bn: "শেষ বেলা উদ্ধার" },
  impact: { en: "Impact", bn: "ফলাফল" },
  chain: { en: "Chain view", bn: "চেইন ভিউ" },
};

const sideGroups: { title: Text; keys: ScreenKey[] }[] = [
  { title: { en: "A day at the shop", bn: "দোকানের একটি দিন" }, keys: ["setup", "plan", "sales", "risk", "item", "rescue"] },
  { title: { en: "Results", bn: "ফলাফল" }, keys: ["impact", "chain"] },
];

function Icon({ name, className, strokeWidth = 1.8 }: { name: keyof typeof icons; className: string; strokeWidth?: number }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

/** "Step 3 of 7 · Next: …" bar. */
function NextStep({ current }: { current: ReturnType<typeof stepFromPath> }) {
  const { t, lang } = useLang();
  if (current === "chain") {
    return (
      <Link
        href="/demo/impact/"
        className="mt-6 block rounded-2xl border border-hairline bg-white p-4 text-sm font-semibold text-brand-700 hover:bg-brand-50"
      >
        ← {t({ en: "Back to this shop's impact", bn: "এই দোকানের ফলাফলে ফিরুন" })}
      </Link>
    );
  }
  const i = steps.findIndex((s) => s.key === current);
  const next = steps[i + 1];
  const g = guides[current];
  return (
    <div className="mt-6">
      <div className="mb-2 flex gap-1" aria-hidden>
        {steps.map((s, j) => (
          <span key={s.key} className={`h-1 flex-1 rounded-full ${j <= i ? "bg-brand-600" : "bg-hairline"}`} />
        ))}
      </div>
      {next && g.next ? (
        <Link
          href={next.href}
          className="group flex items-center justify-between gap-2 rounded-2xl bg-ink px-4 py-3 text-white shadow-[4px_4px_0_#f2a600] transition hover:bg-brand-900"
        >
          <span>
            <span className="block text-xs text-white/60">
              {t({ en: `Step ${i + 1} of ${steps.length}`, bn: `ধাপ ${num(i + 1, "bn")} / ${num(steps.length, "bn")}` })}
            </span>
            <span className="text-sm font-semibold leading-snug">
              {t({ en: "Next", bn: "পরের ধাপ" })}: {t(g.next)}
            </span>
          </span>
          <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-crust text-lg font-bold text-ink transition group-hover:translate-x-0.5">→</span>
        </Link>
      ) : (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <Link href="/demo/chain/" className="rounded-2xl bg-ink px-4 py-3 font-semibold text-white hover:bg-brand-900">
            {t({ en: "Bonus: chain manager view →", bn: "বোনাস: চেইন ম্যানেজার ভিউ →" })}
          </Link>
          <Link href="/" className="rounded-2xl border border-hairline bg-white px-4 py-3 font-semibold hover:bg-cream">
            {t({ en: "Back to overview", bn: "পরিচিতিতে ফিরুন" })}
          </Link>
        </div>
      )}
      {lang === "en" && i === 0 && (
        <p className="mt-2 text-center text-xs text-muted">Tip: switch to বাংলা at the top to see the app as an owner would.</p>
      )}
    </div>
  );
}

/** Hour of the shop's day each screen belongs to (setup happens the day before). */
const stepHour: Record<ReturnType<typeof stepFromPath>, number | null> = {
  setup: null,
  plan: 7,
  sales: 12,
  risk: 15,
  item: 15.5,
  rescue: 20,
  impact: 22,
  chain: 22,
};
const dayMarks = [
  { h: 7, href: "/demo/", label: { en: "Plan", bn: "পরিকল্পনা" } },
  { h: 15, href: "/demo/risk/", label: { en: "Risk", bn: "ঝুঁকি" } },
  { h: 20, href: "/demo/rescue/", label: { en: "Rescue", bn: "শেষ বেলা" } },
];
const DAY_START = 6;
const DAY_END = 22; // closing time: the right end of the track
const dayPos = (h: number) => `${((h - DAY_START) / (DAY_END - DAY_START)) * 100}%`;

/** The shop's day from 6 AM to 11 PM, with a sun or moon at the current screen's hour. */
function DayTimeline({ current }: { current: ReturnType<typeof stepFromPath> }) {
  const { t, lang } = useLang();
  const hour = stepHour[current];
  return (
    <div className="hidden min-w-0 max-w-sm flex-1 px-6 xl:block" aria-label={t({ en: "Time of day", bn: "দিনের সময়" })}>
      <div className="relative h-1.5 rounded-full bg-gradient-to-r from-crust/70 via-brand-500/60 to-brand-900">
        {hour !== null && (
          <>
            <span className="absolute inset-y-0 left-0 rounded-full bg-white/40" style={{ width: dayPos(hour) }} aria-hidden />
            <span
              className="absolute top-1/2 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink text-xs shadow-md transition-[left] duration-700"
              style={{ left: dayPos(hour) }}
              title={clock(hour, lang)}
            >
              <span aria-hidden>{hour >= 18 ? "🌙" : "☀️"}</span>
            </span>
          </>
        )}
      </div>
      <div className="relative mt-2 h-4 text-xs leading-none">
        {dayMarks.map((m) => (
          <Link
            key={m.h}
            href={m.href}
            className={`absolute -translate-x-1/2 whitespace-nowrap text-center hover:text-brand-700 ${
              hour !== null && hour >= m.h && (m.h === 20 || hour < (dayMarks.find((x) => x.h > m.h)?.h ?? 99)) ? "font-semibold text-ink" : "text-muted"
            }`}
            style={{ left: dayPos(m.h) }}
            title={clock(m.h, lang)}
          >
            {t(m.label)}
          </Link>
        ))}
      </div>
      {hour === null && (
        <p className="sr-only">{t({ en: "Setup happens before the first day", bn: "প্রথম দিনের আগে সেটআপ" })}</p>
      )}
    </div>
  );
}

/* Sidebar collapse, remembered across visits (localStorage). */
const SIDE_KEY = "sheshbela-sidebar";
const sideListeners = new Set<() => void>();
const subscribeSide = (cb: () => void) => {
  sideListeners.add(cb);
  return () => {
    sideListeners.delete(cb);
  };
};
const readSide = () => {
  try {
    return localStorage.getItem(SIDE_KEY) === "collapsed";
  } catch {
    return false;
  }
};
const writeSide = (collapsed: boolean) => {
  try {
    localStorage.setItem(SIDE_KEY, collapsed ? "collapsed" : "open");
  } catch {
    /* private mode: keep it for this page only */
  }
  sideListeners.forEach((l) => l());
};

/** Desktop sidebar: full-width rows, collapses to icons with the « button. */
function Sidebar({ current }: { current: ReturnType<typeof stepFromPath> }) {
  const { t, lang } = useLang();
  const { reset } = useDemo();
  const collapsed = useSyncExternalStore(subscribeSide, readSide, () => false);
  const label = `whitespace-nowrap transition-opacity duration-200 ${collapsed ? "pointer-events-none opacity-0" : "opacity-100"}`;
  // side-link (globals.css): a green fill wipes in from the left on hover and stays on the current screen.
  const row = "side-link flex h-11 items-center gap-3.5 px-6 text-[15px]";

  return (
    <aside
      className={`side no-print sticky top-0 hidden h-dvh shrink-0 flex-col overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:flex ${
        collapsed ? "w-[68px]" : "w-64"
      }`}
    >
      <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto overflow-x-hidden pb-4">
        <div className={`flex px-4 pt-6 ${collapsed ? "flex-col items-start gap-4" : "items-center justify-between"}`}>
          <Link href="/" className="flex items-center gap-3" aria-label={t(ui.overview)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={36} height={36} className="shrink-0 rounded-lg" />
            <span className={`display-h text-xl ${label}`}>
              Shesh<span className="text-crust">Bela</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => writeSide(!collapsed)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? t({ en: "Expand sidebar", bn: "সাইডবার খুলুন" }) : t({ en: "Collapse sidebar", bn: "সাইডবার গুটান" })}
            title={collapsed ? t({ en: "Expand", bn: "খুলুন" }) : t({ en: "Collapse", bn: "গুটান" })}
            className="side-btn grid h-9 w-9 shrink-0 place-items-center rounded-lg"
          >
            <Icon name="collapse" className={`h-5 w-5 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`} strokeWidth={2} />
          </button>
        </div>

        <Link href="/" className={`${row} mt-6`} title={collapsed ? t({ en: "Back to homepage", bn: "হোমপেজে ফিরুন" }) : undefined}>
          <Icon name="back" className="h-5 w-5 shrink-0" />
          <span className={label}>{t({ en: "Back to homepage", bn: "হোমপেজে ফিরুন" })}</span>
        </Link>

        <nav aria-label={t({ en: "Screens", bn: "স্ক্রিনগুলো" })}>
          {sideGroups.map((group) => (
            <div key={group.title.en} className="mt-6">
              <div className="relative mb-2 h-4 px-6">
                <p className={`side-title text-[11px] font-semibold uppercase tracking-[0.18em] ${label}`}>{t(group.title)}</p>
                <span aria-hidden className={`side-rule absolute left-5 right-5 top-1/2 h-px transition-opacity ${collapsed ? "opacity-100" : "opacity-0"}`} />
              </div>
              <ul>
                {group.keys.map((k) => {
                  const i = sideLinks.findIndex((s) => s.key === k);
                  const active = current === k;
                  return (
                    <li key={k}>
                      <Link
                        href={sideLinks[i].href}
                        aria-current={active ? "page" : undefined}
                        title={collapsed ? t(sideLabels[k]) : undefined}
                        className={`${row} ${active ? "font-semibold" : ""}`}
                      >
                        <Icon name={k} className="h-5 w-5 shrink-0" strokeWidth={active ? 2.2 : 1.8} />
                        <span className={`flex-1 ${label}`}>{t(sideLabels[k])}</span>
                        <span aria-hidden className={`side-num text-xs ${label}`}>
                          {k === "chain" ? "★" : num(i + 1, lang)}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <button
          type="button"
          onClick={reset}
          title={collapsed ? t({ en: "Reset demo", bn: "ডেমো আবার শুরু" }) : undefined}
          className={`${row} mt-auto text-sm`}
        >
          <Icon name="reset" className="h-5 w-5 shrink-0" />
          <span className={label}>{t({ en: "Reset demo", bn: "ডেমো আবার শুরু" })}</span>
        </button>
      </div>
    </aside>
  );
}

export function DemoShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { t } = useLang();
  const key = stepFromPath(path);
  const guide = guides[key];
  const activeTab = key === "item" ? "risk" : key;

  // Every screen starts at its top (the window scrolls, under a sticky header).
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <DemoStateProvider>
      {/*
        Large screens (lg): a web dashboard with a sidebar; from xl a panel on
        the right explains each screen to judges. Phones and small tablets: an
        app-like column with its own header and bottom tab bar.
      */}
      <div className="demo-ui dots min-h-screen lg:flex">
        <Sidebar current={key} />

        <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-cream lg:mx-0 lg:min-w-0 lg:max-w-none lg:flex-1 lg:bg-transparent">
          {/* Phone header */}
          <header className="sticky top-0 z-20 bg-gradient-to-br from-brand-700 to-brand-900 px-4 pb-2.5 pt-2.5 text-white lg:hidden">
            <div className="flex items-center justify-between gap-2">
              <Link href="/" className="flex items-center gap-2" aria-label={t(ui.overview)}>
                <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-base font-bold">←</span>
                {/* Under 360px only the icon, so the toggles never cover the wordmark. */}
                <Logo className="text-base max-[359px]:[&>span]:sr-only" />
              </Link>
              <div className="flex shrink-0 items-center gap-2">
                <ThemeToggle dark />
                <LangToggle dark />
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-[13px]">
              <span className="text-white/80">
                {t(ui.shop)} · {t(ui.day)}
              </span>
              <span className="shrink-0 rounded-full bg-white/15 px-2 py-0.5 text-xs">{t({ en: "Sample data", bn: "নমুনা ডেটা" })}</span>
            </div>
          </header>

          {/* Desktop header */}
          <header className="no-print sticky top-0 z-20 hidden items-center justify-between gap-6 border-b border-hairline bg-white/90 px-6 py-3 backdrop-blur lg:flex">
            <div className="flex min-w-0 items-center gap-3">
              <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-lg">🥐</span>
              <div className="min-w-0">
                <p className="truncate font-semibold leading-tight">{t(ui.shop)}</p>
                <p className="truncate text-[13px] text-muted">
                  {t(ui.shopArea)} · {t(ui.day)}
                </p>
              </div>
            </div>
            <DayTimeline current={key} />
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 2xl:inline">{t(ui.sample)}</span>
              <span
                className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 2xl:hidden"
                title={t(ui.sample)}
              >
                {t({ en: "Sample data", bn: "নমুনা ডেটা" })}
              </span>
              <ThemeToggle />
              <LangToggle />
            </div>
          </header>

          <div className="flex flex-1 justify-center lg:gap-6 lg:px-6 lg:py-6">
            {/* @container: screens lay out by the width of this column, not the browser window's. */}
            <main className="@container w-full min-w-0 px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4 lg:max-w-3xl lg:px-0 lg:pb-6 lg:pt-0">
              <details className="mb-4 rounded-xl border border-hairline bg-white px-3 text-sm xl:hidden [&[open]]:pb-3">
                {/* The whole row is the tap target, not just the line of text. */}
                <summary className="-mx-3 cursor-pointer px-3 py-3 text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {t(guide.step)} · {t({ en: "what is this screen?", bn: "এই স্ক্রিন কী?" })}
                </summary>
                <p className="text-ink/80">{t(guide.body)}</p>
                <p className="mt-2 rounded-lg bg-brand-50 p-2 text-xs text-brand-900">
                  <span className="font-semibold">AI · </span>
                  {t(guide.ai)}
                </p>
              </details>
              <div key={path} className="screen-in">{children}</div>
              <div className="xl:hidden">
                <NextStep current={key} />
              </div>
            </main>

            {/* Guide panel for judges, wide screens only */}
            <aside className="no-print hidden w-72 shrink-0 xl:block" aria-label={t({ en: "About this screen", bn: "এই স্ক্রিন সম্পর্কে" })}>
              <div className="no-scrollbar sticky top-[5.75rem] max-h-[calc(100dvh-6.5rem)] overflow-y-auto pb-1 pr-1">
                <div className="card-soft bg-white p-4">
                  <p className="inline-block -rotate-1 rounded-full bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">{t(guide.step)}</p>
                  <h2 className="display-h mt-2.5 text-xl">{t(guide.title)}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">{t(guide.body)}</p>
                  <p className="mt-3 rounded-xl bg-brand-50 p-3 text-xs leading-relaxed text-brand-900">
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wide text-brand-700">{t({ en: "The AI behind it", bn: "পেছনের AI" })}</span>
                    {t(guide.ai)}
                  </p>
                </div>
                <NextStep current={key} />
              </div>
            </aside>
          </div>

          {/* Phone tab bar */}
          <nav
            aria-label="App"
            className="no-print fixed inset-x-0 bottom-0 z-20 mx-auto grid max-w-md grid-cols-5 border-t border-hairline bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs transition-colors ${
                    active ? "bg-brand-50 font-semibold text-brand-700" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && <span aria-hidden className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-brand-600" />}
                  <Icon name={tab.key} className={`h-6 w-6 ${active ? "" : "opacity-80"}`} strokeWidth={active ? 2.2 : 1.8} />
                  {t(ui.nav[tab.key])}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </DemoStateProvider>
  );
}

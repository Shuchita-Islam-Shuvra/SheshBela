"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { guides, stepFromPath, steps } from "@/lib/guides";
import { num, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";
import { DemoStateProvider, useDemo } from "./DemoState";
import { LangToggle, Logo } from "./ui";

// Line icons drawn as SVG paths so the tab bar looks the same on Android,
// iPhone and desktop (emoji differ a lot between platforms).
const tabIcons = {
  // sunrise
  plan: "M3 18h18M5.6 12.6l-1.4-1.4M12 6V4m6.4 8.6 1.4-1.4M7 18a5 5 0 0 1 10 0M3 21h18",
  // plus in a rounded square
  sales: "M12 8v8m-4-4h8M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
  // warning triangle
  risk: "M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
  // moon
  rescue: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  // bar chart
  impact: "M4 20V10m6 10V4m6 16v-7m4 7H2",
} as const;

const tabs = [
  { href: "/demo/", key: "plan" },
  { href: "/demo/sales/", key: "sales" },
  { href: "/demo/risk/", key: "risk" },
  { href: "/demo/rescue/", key: "rescue" },
  { href: "/demo/impact/", key: "impact" },
] as const;

/** "Step 3 of 7 · Next: …" bar at the end of every screen. */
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
          className="group flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white shadow-[4px_4px_0_#f2a600] transition hover:bg-brand-900"
        >
          <span>
            <span className="block text-[11px] text-white/60">
              {t({ en: `Step ${i + 1} of ${steps.length}`, bn: `ধাপ ${num(i + 1, "bn")} / ${num(steps.length, "bn")}` })}
            </span>
            <span className="text-sm font-semibold">
              {t({ en: "Next", bn: "পরের ধাপ" })}: {t(g.next)}
            </span>
          </span>
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-crust text-lg font-bold text-ink transition group-hover:translate-x-0.5">→</span>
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
        <p className="mt-2 text-center text-[11px] text-muted">Tip: switch to বাংলা in the header to see the app as an owner would.</p>
      )}
    </div>
  );
}

function ResetButton() {
  const { reset } = useDemo();
  const { t } = useLang();
  return (
    <button type="button" onClick={reset} className="text-xs text-muted underline hover:text-ink">
      {t({ en: "Reset demo", bn: "ডেমো আবার শুরু" })}
    </button>
  );
}

export function DemoShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const { t } = useLang();
  const key = stepFromPath(path);
  const guide = guides[key];
  const activeTab = key === "item" ? "risk" : key;

  return (
    <DemoStateProvider>
      <div className="dots">
      {/*
        Desktop (lg): the whole demo fits in one screen. The phone frame grows
        with the window up to 860px tall, so on a short or display-scaled laptop
        (e.g. 1280x650 at 150%) its header and tab bar stay visible and only the
        phone content scrolls. Below 36rem of height the page itself scrolls.
        Mobile layout is unchanged.
      */}
      <div className="mx-auto flex min-h-screen max-w-6xl justify-center gap-12 lg:h-dvh lg:min-h-[36rem] lg:items-center lg:px-6 lg:py-6">
        {/* Guide panel for judges, desktop only */}
        <aside className="hidden w-80 shrink-0 lg:flex lg:max-h-full lg:flex-col">
          <div className="min-h-0 space-y-5 overflow-y-auto pr-1 [scrollbar-width:thin] [@media(max-height:780px)]:space-y-3">
            <Link href="/" className="inline-block">
              <Logo className="text-lg" />
            </Link>
            <div className="card bg-white p-5 [@media(max-height:780px)]:p-4">
              <p className="inline-block -rotate-1 rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">{t(guide.step)}</p>
              <h2 className="display-h mt-2 text-2xl">{t(guide.title)}</h2>
              <p className="mt-2 text-sm text-ink/80">{t(guide.body)}</p>
              <div className="mt-4 rounded-xl bg-brand-50 p-3 text-xs text-brand-900">
                <span className="font-semibold">AI · </span>
                {t(guide.ai)}
              </div>
            </div>
            <nav className="space-y-0.5 text-sm" aria-label="Demo steps">
              {steps.map((s, i) => (
                <Link
                  key={s.key}
                  href={s.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-1.5 [@media(max-height:780px)]:py-1 ${
                    key === s.key ? "bg-white font-semibold shadow-[3px_3px_0_#191919] ring-2 ring-ink" : "text-muted hover:bg-white/60"
                  }`}
                >
                  <span className="w-5 text-center text-xs text-muted">{i + 1}</span>
                  {t(guides[s.key].title)}
                </Link>
              ))}
              <Link
                href="/demo/chain/"
                className={`flex items-center gap-3 rounded-lg px-3 py-1.5 [@media(max-height:780px)]:py-1 ${
                  key === "chain" ? "bg-white font-semibold shadow-[3px_3px_0_#191919] ring-2 ring-ink" : "text-muted hover:bg-white/60"
                }`}
              >
                <span className="w-5 text-center text-xs text-muted">★</span>
                {t(guides.chain.title)}
              </Link>
            </nav>
            <div className="flex items-center justify-between">
              <ResetButton />
              <Link href="/" className="text-xs text-muted underline hover:text-ink">
                {t({ en: "Overview", bn: "পরিচিতি" })}
              </Link>
            </div>
            <p className="text-xs text-muted">
              {t({
                en: "Round 1 static mockup: every number is hand-written sample data. No backend, database, API or AI code exists yet (rulebook 3.2 & 5.3).",
                bn: "রাউন্ড ১ স্ট্যাটিক মকআপ: সব সংখ্যা হাতে লেখা নমুনা ডেটা। এখনও কোনো ব্যাকএন্ড, ডেটাবেস, API বা AI কোড নেই (রুলবুক ৩.২ ও ৫.৩)।",
              })}
            </p>
          </div>
        </aside>

        {/* Phone */}
        {/* Width follows height (about 0.52 : 1, like a phone), 360-448px. */}
        <div className="relative w-full max-w-md lg:h-full lg:max-h-[860px] lg:w-[clamp(22.5rem,calc((100dvh_-_3rem)*0.52),28rem)] lg:shrink-0">
          {/* @container: screens size their text by the phone's width, not the browser window's. */}
          <div className="@container relative flex min-h-screen flex-col bg-cream lg:h-full lg:min-h-0 lg:overflow-hidden lg:rounded-[2.5rem] lg:border-8 lg:border-ink lg:shadow-[10px_10px_0_#191919]">
            <span aria-hidden className="absolute left-1/2 top-1.5 z-30 hidden h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/40 lg:block" />
            <header className="sticky top-0 z-20 bg-gradient-to-br from-brand-700 to-brand-900 px-4 pb-3 pt-3 text-white lg:pt-5">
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
              <p className="mt-2 text-xs text-white/80 lg:hidden">
                {t(ui.shop)} · {t(ui.shopArea)}
              </p>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-white/80">{t(ui.day)}</span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px]">{t(ui.sample)}</span>
              </div>
            </header>

            <main className="flex-1 px-4 pb-[calc(7rem+env(safe-area-inset-bottom))] pt-4 lg:min-h-0 lg:overflow-y-auto lg:pb-6">
              <details className="mb-4 rounded-xl border border-hairline bg-white p-3 text-sm lg:hidden">
                <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {t(guide.step)} · {t({ en: "what is this screen?", bn: "এই স্ক্রিন কী?" })}
                </summary>
                <p className="mt-2 text-ink/80">{t(guide.body)}</p>
                <p className="mt-2 rounded-lg bg-brand-50 p-2 text-xs text-brand-900">
                  <span className="font-semibold">AI · </span>
                  {t(guide.ai)}
                </p>
              </details>
              <div key={path} className="screen-in">{children}</div>
              <NextStep current={key} />
            </main>

            <nav
              aria-label="App"
              className="fixed inset-x-0 bottom-0 z-20 mx-auto grid max-w-md grid-cols-5 border-t border-hairline bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:static lg:w-full lg:max-w-none lg:pb-0"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.key;
                return (
                  <Link
                    key={tab.key}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-[11px] transition-colors ${
                      active ? "bg-brand-50 font-semibold text-brand-700" : "text-muted hover:text-ink"
                    }`}
                  >
                    {active && <span aria-hidden className="absolute inset-x-4 top-0 h-0.5 rounded-full bg-brand-600" />}
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className={`h-6 w-6 ${active ? "" : "opacity-80"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={active ? 2.2 : 1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={tabIcons[tab.key]} />
                    </svg>
                    {t(ui.nav[tab.key])}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
      </div>
    </DemoStateProvider>
  );
}

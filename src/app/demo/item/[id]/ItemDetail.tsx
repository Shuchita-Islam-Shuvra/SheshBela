"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";
import { DiscountChart, FactorBars, HourlyChart } from "@/components/charts";
import { useDemo } from "@/components/DemoState";
import { Card, SpeakButton, StatusBadge, TimeChip } from "@/components/ui";
import { type Detail, details, type Item, itemById, offLabel, snapshots } from "@/lib/data";
import { clock, kg, money, num, pct, ui } from "@/lib/i18n";
import { useLang } from "@/lib/lang";

const DISCOUNTS = [0, 10, 20, 30, 40, 50];

export function ItemDetail({ id }: { id: string }) {
  const { lang, t } = useLang();
  const item = itemById[id];
  const row = snapshots[0].rows.find((r) => r.id === id)!;
  const detail = details[id];

  const head = (
    <Card className="order-1">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">{t(item.name)}</h1>
          <p className="text-sm text-muted">
            {money(item.price, lang)} · {t(item.shelfLife)}
          </p>
        </div>
        <StatusBadge status={row.status} />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-cream px-0.5 py-2 [&>span]:whitespace-nowrap [&>span]:px-1.5 [&>span]:text-xs">
          <p className="text-lg font-bold">{num(item.planQty, lang)}</p>
          <p className="text-xs text-muted">{t({ en: "made today", bn: "আজ বানানো" })}</p>
        </div>
        <div className="rounded-xl bg-cream px-0.5 py-2 [&>span]:whitespace-nowrap [&>span]:px-1.5 [&>span]:text-xs">
          <p className="text-lg font-bold">{num(row.left, lang)}</p>
          <p className="text-xs text-muted">{t({ en: "still left", bn: "এখনও বাকি" })}</p>
        </div>
        <div
          className={`rounded-xl p-2 ${
            row.status === "red" ? "bg-crit-bg text-crit-text" : row.status === "yellow" ? "bg-warn-bg text-warn-text" : "bg-good-bg text-good-text"
          }`}
        >
          <p className="text-lg font-bold">{pct(row.leftoverRisk, lang)}</p>
          <p className="text-xs">{t({ en: "leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}</p>
        </div>
      </div>
    </Card>
  );

  const day = (
    <Card className="order-5">
      <p className="mb-2 text-sm font-semibold">{t({ en: "Through the day", bn: "সারাদিনে" })}</p>
      <ol className="grid grid-cols-3 gap-2 text-center text-xs">
        {snapshots.map((s) => {
          const r = s.rows.find((x) => x.id === id)!;
          return (
            <li key={s.hour} className="rounded-xl bg-cream px-0.5 py-2 [&>span]:whitespace-nowrap [&>span]:px-1.5 [&>span]:text-xs">
              <p className="text-muted">{clock(s.hour, lang)}</p>
              <p className="my-1 text-base font-bold">{r.status === "soldout" ? "—" : pct(r.leftoverRisk, lang)}</p>
              <StatusBadge status={r.status} />
            </li>
          );
        })}
      </ol>
    </Card>
  );

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <Link href="/demo/risk/" className="-ml-2 rounded-lg px-2 py-2 text-sm text-muted hover:bg-white hover:text-ink">
          ← {t({ en: "Risk list", bn: "ঝুঁকির তালিকা" })}
        </Link>
        <TimeChip>{clock(15, lang)}</TimeChip>
      </div>

      {/* One column on phones; two on wide screens (see Columns). */}
      <div className="flex flex-col gap-4 @min-[600px]:grid @min-[600px]:grid-cols-2 @min-[600px]:items-start">
        {detail ? (
          <PriceSuggestion id={id} item={item} detail={detail} head={head} day={day} />
        ) : (
          <Columns
            left={
              <>
                {head}
                <NoAction item={item} id={id} />
              </>
            }
            right={day}
          />
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Two columns on wide screens. On phones the wrappers disappear (display:
 * contents) and the cards stack in the order given by their order-N class.
 */
function Columns({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <>
      <div className="contents @min-[600px]:flex @min-[600px]:flex-col @min-[600px]:gap-4">{left}</div>
      <div className="contents @min-[600px]:flex @min-[600px]:flex-col @min-[600px]:gap-4">{right}</div>
    </>
  );
}

/* ------------------------------------------------------------------ */

function PriceSuggestion({ id, item, detail, head, day }: { id: string; item: Item; detail: Detail; head: ReactNode; day: ReactNode }) {
  const { lang, t } = useLang();
  const demo = useDemo();
  const saved = demo.price[id];
  const rec = detail.recommended;
  const [discount, setDiscount] = useState(saved?.discount ?? rec.discount);
  const [start, setStart] = useState(saved?.start ?? rec.start);

  // Look the answer up in the pre-computed sample table (no model runs here).
  const s = detail.scenarios.find((x) => x.start === start && x.discount === discount)!;
  const none = detail.scenarios.find((x) => x.start === start && x.discount === 0)!;
  const best = detail.scenarios.find((x) => x.start === rec.start && x.discount === rec.discount)!;
  const isRec = start === rec.start && discount === rec.discount;
  const dealPrice = Math.round(item.price * (1 - discount / 100));
  const belowFloor = dealPrice < detail.priceFloor;
  const extraRevenue = s.revenue - none.revenue;
  const riskStatus = s.leftoverRisk >= 60 ? "red" : s.leftoverRisk >= 30 ? "yellow" : "green";
  const salesGap = Math.round((1 - detail.soldBy3pm / detail.normalBy3pm) * 100);

  const decide = (decision: "accepted" | "ignored") => demo.setPrice(id, { decision, start, discount });

  const recommendation = (
    <Card className="order-2 border-brand-100 bg-brand-50">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
        💡 {t({ en: "Recommendation", bn: "পরামর্শ" })}
      </p>
      <div className="mt-1 flex items-start justify-between gap-2">
        <p className="text-lg font-bold text-brand-900">{t(offLabel(rec))}</p>
        <SpeakButton text={detail.explanation} className="shrink-0" />
      </div>
      <p lang="bn" className="mt-2 text-[15px] leading-relaxed text-ink">
        {detail.explanation.bn}
      </p>
      {lang === "en" && <p className="mt-1 text-sm italic text-muted">{detail.explanation.en}</p>}
      <p className="mt-2 text-xs text-muted">
        {t({
          en: `Sold by 3 PM: ${detail.soldBy3pm} (a normal Thursday: ${detail.normalBy3pm}, ${salesGap}% lower)`,
          bn: `বিকাল ৩টা পর্যন্ত বিক্রি: ${num(detail.soldBy3pm, "bn")}টি (সাধারণ বৃহস্পতিবার: ${num(detail.normalBy3pm, "bn")}টি, ${num(salesGap, "bn")}% কম)`,
        })}
      </p>
      <div className="mt-3 flex gap-2">
        {saved ? (
          <p className="text-sm font-medium text-brand-700">
            {saved.decision === "accepted"
              ? `✓ ${t(ui.accepted)}: ${t(offLabel(saved))}`
              : `✕ ${t(ui.ignored)}`}
            <button type="button" className="ml-2 text-xs underline" onClick={() => demo.setPrice(id, null)}>
              {t({ en: "undo", bn: "ফেরত" })}
            </button>
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setStart(rec.start);
                setDiscount(rec.discount);
                demo.setPrice(id, { decision: "accepted", ...rec });
              }}
              className="flex-1 rounded-lg bg-brand-600 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              {t(ui.accept)}
            </button>
            <button
              type="button"
              onClick={() => decide("ignored")}
              className="flex-1 rounded-lg border border-hairline bg-white py-2 text-sm font-medium"
            >
              {t(ui.ignore)}
            </button>
          </>
        )}
      </div>
    </Card>
  );

  const whatIf = (
    <Card className="order-3">
      <h2 className="text-sm font-semibold">{t({ en: "Try it yourself (what-if)", bn: "নিজে চেষ্টা করুন (যদি-তাহলে)" })}</h2>

      <label htmlFor="discount" className="mt-3 flex items-baseline justify-between text-sm">
        <span>{t({ en: "Discount", bn: "ছাড়" })}</span>
        <span className="text-lg font-bold">
          {pct(discount, lang)}{" "}
          <span className={`text-sm font-medium ${belowFloor ? "text-crit-text" : "text-muted"}`}>→ {money(dealPrice, lang)}</span>
        </span>
      </label>
      <input
        id="discount"
        type="range"
        min={0}
        max={50}
        step={10}
        value={discount}
        onChange={(e) => setDiscount(Number(e.target.value))}
        className="mt-1 w-full"
        aria-valuetext={`${discount}%`}
      />
      <div className="flex justify-between text-[12px] text-muted">
        {DISCOUNTS.map((d) => (
          <span key={d}>{pct(d, lang)}</span>
        ))}
      </div>

      <p className="mt-3 text-sm">{t({ en: "Start time", bn: "শুরুর সময়" })}</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        {detail.starts.map((h) => (
          <button
            key={h}
            type="button"
            aria-pressed={start === h}
            onClick={() => setStart(h)}
            className={`rounded-lg py-1.5 text-sm ${start === h ? "bg-ink font-semibold text-white" : "border border-hairline"}`}
          >
            {clock(h, lang)}
          </button>
        ))}
      </div>

      {belowFloor ? (
        <p className="mt-4 rounded-xl bg-crit-bg p-3 text-sm text-crit-text">
          ▲{" "}
          {t({
            en: `Not allowed: ${money(dealPrice, "en")} is below this item's price floor of ${money(detail.priceFloor, "en")}. SheshBela never suggests selling below cost.`,
            bn: `অনুমতি নেই: ${money(dealPrice, "bn")} এই আইটেমের সর্বনিম্ন দাম ${money(detail.priceFloor, "bn")}-এর নিচে। শেষবেলা কখনও খরচের নিচে বিক্রির পরামর্শ দেয় না।`,
          })}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-xl bg-cream p-3">
            <p className="text-xs text-muted">{t({ en: "Leftover risk", bn: "বেঁচে যাওয়ার ঝুঁকি" })}</p>
            <p className="flex flex-wrap items-center gap-x-2 text-xl font-bold">
              {pct(s.leftoverRisk, lang)} <StatusBadge status={riskStatus} />
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-xs text-muted">{t({ en: "Revenue until closing", bn: "বন্ধ পর্যন্ত আয়" })}</p>
            <p className="text-xl font-bold">{money(s.revenue, lang)}</p>
            <p className={`text-xs font-semibold ${extraRevenue >= 0 ? "text-good-text" : "text-crit-text"}`}>
              {extraRevenue >= 0 ? "+" : "−"}
              {money(Math.abs(extraRevenue), lang)} {t({ en: "vs no discount", bn: "ছাড় ছাড়ার তুলনায়" })}
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-xs text-muted">{t({ en: "Expected leftover", bn: "সম্ভাব্য বেঁচে যাওয়া" })}</p>
            <p className="text-xl font-bold">
              {num(s.expectedLeftover, lang)} <span className="text-sm font-medium">{t(item.unit)}</span>
            </p>
          </div>
          <div className="rounded-xl bg-cream p-3">
            <p className="text-xs text-muted">{t({ en: "Food wasted", bn: "খাবার নষ্ট" })}</p>
            <p className="text-xl font-bold">{kg(s.expectedLeftover * item.unitKg, lang)}</p>
          </div>
        </div>
      )}

      <p className={`mt-3 rounded-lg px-3 py-2 text-xs ${isRec ? "bg-good-bg text-good-text" : "bg-cream text-muted"}`}>
        {isRec
          ? `★ ${t({ en: "This is the recommended option: highest revenue with almost no waste.", bn: "এটিই প্রস্তাবিত বিকল্প: প্রায় কোনো অপচয় ছাড়াই সবচেয়ে বেশি আয়।" })}`
          : t({
              en: `Recommended: ${offLabel(rec).en} (${money(best.revenue, "en")}).`,
              bn: `প্রস্তাবিত: ${offLabel(rec).bn} (${money(best.revenue, "bn")})।`,
            })}
      </p>
      {!saved && !isRec && !belowFloor && (
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="mt-2 w-full rounded-lg border border-brand-600 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
        >
          {t({ en: `Use my choice: ${offLabel({ start, discount }).en}`, bn: `আমার পছন্দ নিন: ${offLabel({ start, discount }).bn}` })}
        </button>
      )}
      <p className="mt-2 text-xs text-muted">
        {t({
          en: `Guardrails: price never below ${money(detail.priceFloor, "en")} · at most 3 discount days a week per item, so customers don't learn to wait.`,
          bn: `সুরক্ষা: দাম কখনও ${money(detail.priceFloor, "bn")}-এর নিচে নয় · প্রতি আইটেমে সপ্তাহে সর্বোচ্চ ৩ দিন ছাড়, যাতে ক্রেতারা অপেক্ষা করা না শেখে।`,
        })}
      </p>
    </Card>
  );

  const compare = (
    <Card className="order-3">
      <DiscountChart
        rows={detail.scenarios.filter((x) => x.start === start)}
        startLabel={clock(start, lang)}
        selected={discount}
        recommended={start === rec.start ? rec.discount : null}
        blocked={(d) => Math.round(item.price * (1 - d / 100)) < detail.priceFloor}
        onSelect={setDiscount}
      />
    </Card>
  );

  return (
    <Columns
      left={
        <>
          {head}
          {recommendation}
          <Card className="order-4">
            <FactorBars factors={detail.factors} />
          </Card>
          {day}
        </>
      }
      right={
        <>
          {whatIf}
          {compare}
          {detail.hourly && (
            <Card className="order-3">
              <HourlyChart hourly={detail.hourly} />
            </Card>
          )}
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ */

function NoAction({ item, id }: { item: Item; id: string }) {
  const { t } = useLang();
  const late = snapshots[2].rows.find((r) => r.id === id)!;
  return (
    <Card className="order-2 border-good-bg bg-good-bg/60">
      <p className="text-xs font-semibold uppercase tracking-wide text-good-text">
        ✓ {t({ en: "No discount needed now", bn: "এখন ছাড় লাগবে না" })}
      </p>
      <p className="mt-1 text-sm">
        {t({
          en: "This item is selling close to normal. SheshBela keeps watching and will alert you if the risk rises.",
          bn: "এই আইটেম প্রায় স্বাভাবিকভাবে বিক্রি হচ্ছে। শেষবেলা নজর রাখবে আর ঝুঁকি বাড়লে জানাবে।",
        })}
      </p>
      <p className="mt-2 rounded-lg bg-white px-3 py-2 text-sm">
        <span className="font-semibold">{t({ en: "This morning's plan:", bn: "আজ সকালের পরিকল্পনা:" })} </span>
        {t(item.reason)}
      </p>
      {late.note && (
        <p className="mt-2 text-sm font-medium">
          🌙 {t({ en: "Later today:", bn: "আজ পরে:" })} {t(late.note)}
        </p>
      )}
      {late.status === "soldout" && (
        <p className="mt-2 text-sm font-medium text-brand-700">
          ★ {t({ en: "Sold out at 6:40 PM. Tomorrow's plan makes 8 more.", bn: "সন্ধ্যা ৬:৪০-এ শেষ। কালকের পরিকল্পনায় ৮টি বেশি।" })}
        </p>
      )}
    </Card>
  );
}

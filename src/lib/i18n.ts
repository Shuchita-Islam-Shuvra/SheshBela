export type Lang = "en" | "bn";

/** A piece of text in both languages. */
export type Text = { en: string; bn: string };

export function tx(text: Text, lang: Lang): string {
  return text[lang];
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Swap ASCII digits for Bangla digits when the UI is in Bangla. */
export function digits(value: string, lang: Lang): string {
  if (lang === "en") return value;
  return value.replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

export function num(n: number, lang: Lang, fractionDigits = 0): string {
  const s = n.toLocaleString("en-IN", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
  return digits(s, lang);
}

export function money(n: number, lang: Lang): string {
  return lang === "bn" ? `৳${num(n, lang)}` : `Tk ${num(n, lang)}`;
}

export function pct(n: number, lang: Lang): string {
  return `${num(n, lang)}%`;
}

export function kg(n: number, lang: Lang): string {
  return lang === "bn" ? `${num(n, lang, 1)} কেজি` : `${num(n, lang, 1)} kg`;
}

/** Clock time from a decimal hour, e.g. 18.5 -> "6:30 PM" / "সন্ধ্যা ৬:৩০". */
export function clock(hour: number, lang: Lang): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const h12 = ((h + 11) % 12) + 1;
  const mm = m.toString().padStart(2, "0");
  if (lang === "en") return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
  const part =
    h < 12 ? "সকাল" : h < 15 ? "দুপুর" : h < 18 ? "বিকাল" : h < 20 ? "সন্ধ্যা" : "রাত";
  return `${part} ${digits(`${h12}:${mm}`, lang)}`;
}

/** UI strings used across the app. */
export const ui = {
  brand: { en: "SheshBela", bn: "শেষবেলা" },
  tagline: {
    en: "Plan the bake. Price the leftovers. Rescue the rest.",
    bn: "হিসাব করে বানান। সময়মতো দাম কমান। বাকিটা বাঁচান।",
  },
  shop: { en: "Mitali Bakery & Sweets", bn: "মিতালী বেকারি অ্যান্ড সুইটস" },
  shopArea: { en: "Mirpur 10, Dhaka", bn: "মিরপুর ১০, ঢাকা" },
  day: { en: "Thursday, 10 Dec", bn: "বৃহস্পতিবার, ১০ ডিসেম্বর" },
  sample: { en: "Static mockup · sample data", bn: "স্ট্যাটিক মকআপ · নমুনা ডেটা" },
  overview: { en: "Overview", bn: "পরিচিতি" },
  openDemo: { en: "Open the app demo", bn: "অ্যাপ ডেমো দেখুন" },
  nav: {
    plan: { en: "Plan", bn: "পরিকল্পনা" },
    risk: { en: "Risk", bn: "ঝুঁকি" },
    sales: { en: "Sales", bn: "বিক্রি" },
    rescue: { en: "Rescue", bn: "শেষ বেলা" },
    impact: { en: "Impact", bn: "ফলাফল" },
  },
  status: {
    red: { en: "High risk", bn: "বেশি ঝুঁকি" },
    yellow: { en: "Watch", bn: "নজর রাখুন" },
    green: { en: "On track", bn: "ঠিক আছে" },
    soldout: { en: "Sold out", bn: "শেষ" },
  },
  accept: { en: "Accept", bn: "গ্রহণ করুন" },
  ignore: { en: "Ignore", bn: "বাদ দিন" },
  accepted: { en: "Accepted", bn: "গ্রহণ করা হয়েছে" },
  ignored: { en: "Ignored", bn: "বাদ দেওয়া হয়েছে" },
  why: { en: "Why?", bn: "কেন?" },
} satisfies Record<string, Text | Record<string, Text>>;

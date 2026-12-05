/**
 * SAMPLE DATA FOR THE ROUND 1 STATIC MOCKUP.
 *
 * Every number in this file is hand-written for illustration. Nothing here is
 * produced by a model, an API or a database: per the Aethermind 2026 rulebook
 * (sections 3.2 and 5.3), backend, database and AI code may only be written
 * from 11 December 2026, 12:00 PM. In the build phase these values will come
 * from the forecast, survival and discount-response models instead.
 *
 * The shop "Mitali Bakery & Sweets" is fictional.
 */
import { digits, type Text } from "./i18n";

export type Risk = "green" | "yellow" | "red" | "soldout";

export type Item = {
  id: string;
  name: Text;
  unit: Text;
  category: "bakery" | "sweets" | "dairy" | "snacks";
  price: number; // Tk per unit
  cost: number; // Tk per unit
  unitKg: number; // weight per unit, for kg-saved reporting
  shelfLife: Text;
  usualQty: number; // what the owner makes by habit
  planQty: number; // recommended quantity for today
  p10: number;
  p50: number;
  p90: number;
  reason: Text; // one-line reason shown on the plan screen
};

export const items: Item[] = [
  {
    id: "chicken-patty",
    name: { en: "Chicken patty", bn: "চিকেন প্যাটিস" },
    unit: { en: "pcs", bn: "টি" },
    category: "snacks",
    price: 40,
    cost: 18,
    unitKg: 0.08,
    shelfLife: { en: "Same day", bn: "আজকের মধ্যে" },
    usualQty: 55,
    planQty: 42,
    p10: 34,
    p50: 40,
    p90: 47,
    reason: {
      en: "Rain likely from 4 PM; the last 3 Thursdays sold 38–44.",
      bn: "বিকাল ৪টা থেকে বৃষ্টির সম্ভাবনা; গত ৩ বৃহস্পতিবার বিক্রি ৩৮–৪৪টি।",
    },
  },
  {
    id: "butter-bun",
    name: { en: "Butter bun", bn: "বাটার বন" },
    unit: { en: "pcs", bn: "টি" },
    category: "bakery",
    price: 25,
    cost: 10,
    unitKg: 0.06,
    shelfLife: { en: "Same day", bn: "আজকের মধ্যে" },
    usualQty: 80,
    planQty: 88,
    p10: 74,
    p50: 84,
    p90: 95,
    reason: {
      en: "Sold out before 5 PM on 4 of the last 7 days: real demand is higher than the sales book shows.",
      bn: "গত ৭ দিনের ৪ দিন বিকাল ৫টার আগেই শেষ: আসল চাহিদা খাতার হিসাবের চেয়ে বেশি।",
    },
  },
  {
    id: "black-forest",
    name: { en: "Black forest pastry", bn: "ব্ল্যাক ফরেস্ট পেস্ট্রি" },
    unit: { en: "pcs", bn: "টি" },
    category: "bakery",
    price: 90,
    cost: 40,
    unitKg: 0.09,
    shelfLife: { en: "Expires tonight", bn: "আজ রাতেই মেয়াদ শেষ" },
    usualQty: 30,
    planQty: 24,
    p10: 18,
    p50: 22,
    p90: 27,
    reason: {
      en: "Pastry sales drop about 25% on rainy weekdays.",
      bn: "বৃষ্টির দিনে সপ্তাহের মাঝে পেস্ট্রি বিক্রি প্রায় ২৫% কমে।",
    },
  },
  {
    id: "bread",
    name: { en: "Sandwich bread (large)", bn: "বড় পাউরুটি" },
    unit: { en: "loaves", bn: "টি" },
    category: "bakery",
    price: 70,
    cost: 38,
    unitKg: 0.4,
    shelfLife: { en: "2 days", bn: "২ দিন" },
    usualQty: 60,
    planQty: 54,
    p10: 47,
    p50: 53,
    p90: 60,
    reason: {
      en: "4 loaves left from yesterday can still be sold today.",
      bn: "গতকালের ৪টি পাউরুটি আজও বিক্রি করা যাবে।",
    },
  },
  {
    id: "roshogolla",
    name: { en: "Roshogolla", bn: "রসগোল্লা" },
    unit: { en: "pcs", bn: "টি" },
    category: "sweets",
    price: 20,
    cost: 9,
    unitKg: 0.05,
    shelfLife: { en: "2 days", bn: "২ দিন" },
    usualQty: 200,
    planQty: 170,
    p10: 148,
    p50: 166,
    p90: 184,
    reason: {
      en: "No festival or wedding orders this week; Thursday is lower than Friday.",
      bn: "এই সপ্তাহে কোনো উৎসব বা বিয়ের অর্ডার নেই; বৃহস্পতিবার শুক্রবারের চেয়ে কম চলে।",
    },
  },
  {
    id: "mishti-doi",
    name: { en: "Mishti doi (500 g)", bn: "মিষ্টি দই (৫০০ গ্রাম)" },
    unit: { en: "pots", bn: "পাতিল" },
    category: "dairy",
    price: 120,
    cost: 60,
    unitKg: 0.5,
    shelfLife: { en: "3 days", bn: "৩ দিন" },
    usualQty: 40,
    planQty: 36,
    p10: 30,
    p50: 35,
    p90: 40,
    reason: {
      en: "11 pots from Tuesday's batch are still in the fridge.",
      bn: "মঙ্গলবারের ১১টি পাতিল এখনও ফ্রিজে আছে।",
    },
  },
  {
    id: "cream-roll",
    name: { en: "Cream roll", bn: "ক্রিম রোল" },
    unit: { en: "pcs", bn: "টি" },
    category: "bakery",
    price: 30,
    cost: 13,
    unitKg: 0.07,
    shelfLife: { en: "Same day", bn: "আজকের মধ্যে" },
    usualQty: 50,
    planQty: 44,
    p10: 36,
    p50: 42,
    p90: 49,
    reason: {
      en: "Leftovers on 5 of the last 6 Thursdays (average 7).",
      bn: "গত ৬ বৃহস্পতিবারের ৫ দিন গড়ে ৭টি করে বেঁচে গেছে।",
    },
  },
  {
    id: "kalojam",
    name: { en: "Kalojam", bn: "কালোজাম" },
    unit: { en: "pcs", bn: "টি" },
    category: "sweets",
    price: 25,
    cost: 11,
    unitKg: 0.05,
    shelfLife: { en: "2 days", bn: "২ দিন" },
    usualQty: 120,
    planQty: 120,
    p10: 104,
    p50: 117,
    p90: 131,
    reason: {
      en: "Forecast matches your usual quantity. No change.",
      bn: "পূর্বাভাস আপনার সাধারণ পরিমাণের সাথে মিলে যায়। পরিবর্তন নেই।",
    },
  },
  {
    id: "veg-roll",
    name: { en: "Vegetable roll", bn: "ভেজিটেবল রোল" },
    unit: { en: "pcs", bn: "টি" },
    category: "snacks",
    price: 30,
    cost: 12,
    unitKg: 0.08,
    shelfLife: { en: "Same day", bn: "আজকের মধ্যে" },
    usualQty: 45,
    planQty: 40,
    p10: 33,
    p50: 38,
    p90: 44,
    reason: {
      en: "Rain lowers evening walk-in snack sales.",
      bn: "বৃষ্টিতে সন্ধ্যার নাস্তার বিক্রি কমে যায়।",
    },
  },
  {
    id: "chicken-sandwich",
    name: { en: "Chicken sandwich", bn: "চিকেন স্যান্ডউইচ" },
    unit: { en: "pcs", bn: "টি" },
    category: "snacks",
    price: 80,
    cost: 38,
    unitKg: 0.15,
    shelfLife: { en: "Same day", bn: "আজকের মধ্যে" },
    usualQty: 25,
    planQty: 22,
    p10: 17,
    p50: 21,
    p90: 25,
    reason: {
      en: "Office lunch orders are usually low on Thursdays.",
      bn: "বৃহস্পতিবার অফিসের দুপুরের অর্ডার সাধারণত কম থাকে।",
    },
  },
];

export const itemById = Object.fromEntries(items.map((i) => [i.id, i])) as Record<
  string,
  Item
>;

/* ------------------------------------------------------------------ */
/* Risk list: three snapshots of the same day (3 PM, 5 PM, 7 PM).       */
/* ------------------------------------------------------------------ */

export type RiskRow = {
  id: string;
  left: number; // units still on the shelf
  leftoverRisk: number; // % chance the batch is NOT sold out by closing
  status: Risk;
  /** A discount that is suggested (or, later in the day, already running). */
  action?: "suggest" | "running";
  note?: Text; // any other hint, e.g. "send to Rescue"
};

export type Snapshot = { hour: number; rows: RiskRow[] };

export const snapshots: Snapshot[] = [
  {
    hour: 15,
    rows: [
      { id: "chicken-sandwich", left: 14, leftoverRisk: 72, status: "red", action: "suggest" },
      { id: "black-forest", left: 15, leftoverRisk: 68, status: "red", action: "suggest" },
      { id: "cream-roll", left: 26, leftoverRisk: 61, status: "red", action: "suggest" },
      { id: "veg-roll", left: 19, leftoverRisk: 52, status: "yellow", action: "suggest" },
      { id: "bread", left: 31, leftoverRisk: 44, status: "yellow", action: "suggest" },
      { id: "roshogolla", left: 96, leftoverRisk: 37, status: "yellow" },
      { id: "kalojam", left: 70, leftoverRisk: 33, status: "yellow" },
      { id: "chicken-patty", left: 18, leftoverRisk: 22, status: "green" },
      { id: "mishti-doi", left: 21, leftoverRisk: 18, status: "green" },
      { id: "butter-bun", left: 30, leftoverRisk: 9, status: "green" },
    ],
  },
  {
    hour: 17,
    rows: [
      { id: "black-forest", left: 11, leftoverRisk: 61, status: "red", action: "suggest" },
      { id: "cream-roll", left: 17, leftoverRisk: 58, status: "yellow", action: "suggest" },
      { id: "bread", left: 20, leftoverRisk: 47, status: "yellow", action: "suggest" },
      { id: "chicken-sandwich", left: 9, leftoverRisk: 41, status: "yellow", action: "running" },
      { id: "veg-roll", left: 10, leftoverRisk: 39, status: "yellow", action: "suggest" },
      { id: "roshogolla", left: 58, leftoverRisk: 35, status: "yellow" },
      { id: "kalojam", left: 40, leftoverRisk: 29, status: "green" },
      { id: "mishti-doi", left: 15, leftoverRisk: 15, status: "green" },
      { id: "chicken-patty", left: 9, leftoverRisk: 14, status: "green" },
      { id: "butter-bun", left: 12, leftoverRisk: 4, status: "green" },
    ],
  },
  {
    hour: 19,
    rows: [
      {
        id: "roshogolla",
        left: 31,
        leftoverRisk: 46,
        status: "yellow",
        note: { en: "Send to Rescue at 8 PM", bn: "রাত ৮টায় শেষ বেলায় পাঠান" },
      },
      { id: "kalojam", left: 19, leftoverRisk: 38, status: "yellow" },
      { id: "veg-roll", left: 7, leftoverRisk: 33, status: "yellow", action: "running" },
      { id: "cream-roll", left: 9, leftoverRisk: 29, status: "green", action: "running" },
      { id: "black-forest", left: 4, leftoverRisk: 24, status: "green", action: "running" },
      { id: "bread", left: 11, leftoverRisk: 21, status: "green", action: "running" },
      { id: "chicken-sandwich", left: 2, leftoverRisk: 12, status: "green", action: "running" },
      { id: "mishti-doi", left: 9, leftoverRisk: 12, status: "green" },
      { id: "chicken-patty", left: 3, leftoverRisk: 8, status: "green" },
      { id: "butter-bun", left: 0, leftoverRisk: 0, status: "soldout" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Item detail: price suggestions at 3 PM.                              */
/* ------------------------------------------------------------------ */

export type Scenario = {
  start: number; // hour the discount starts
  discount: number; // % off
  leftoverRisk: number; // %
  expectedLeftover: number; // units at closing
  revenue: number; // Tk from 3 PM to closing
};

export type Detail = {
  recommended: { start: number; discount: number };
  starts: number[]; // start-time options shown in the what-if
  priceFloor: number; // Tk; a deal price is never allowed below this
  soldBy3pm: number;
  normalBy3pm: number; // a normal Thursday by 3 PM
  explanation: Text;
  factors: { label: Text; points: number }[]; // effect on leftover risk, in points
  scenarios: Scenario[]; // pre-computed what-if table (sample numbers)
  hourly?: {
    startHour: number;
    now: number;
    normalThursday: number[];
    today: number[];
    forecastP10: number[];
    forecastP50: number[];
    forecastP90: number[];
  };
};

/** Short label for a discount action, e.g. "20% off from 6 PM". */
export function offLabel(d: { start: number; discount: number }): Text {
  const h12 = ((d.start + 11) % 12) + 1;
  const bnPart = d.start < 18 ? "বিকাল" : d.start < 20 ? "সন্ধ্যা" : "রাত";
  return {
    en: `${d.discount}% off from ${h12} PM`,
    bn: `${bnPart} ${digits(String(h12), "bn")}টা থেকে ${digits(String(d.discount), "bn")}% ছাড়`,
  };
}

export const details: Record<string, Detail> = {
  "black-forest": {
    recommended: { start: 18, discount: 20 },
    starts: [17, 18, 19],
    priceFloor: 45,
    soldBy3pm: 9,
    normalBy3pm: 15,
    explanation: {
      en: "Sales are 40% below a normal Thursday and this pastry expires tonight. 20% off from 6 PM is likely to sell it all and still earn more than no discount.",
      bn: "আজ সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি হয়েছে, আর এই পেস্ট্রির মেয়াদ আজ রাতেই শেষ। সন্ধ্যা ৬টা থেকে ২০% ছাড় দিলে সবগুলো বিক্রি হয়ে যাওয়ার সম্ভাবনা বেশি, আর ছাড় না দেওয়ার চেয়েও বেশি টাকা আসবে।",
    },
    factors: [
      { label: { en: "Sales 40% below a normal Thursday", bn: "সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি" }, points: 22 },
      { label: { en: "Expires tonight", bn: "আজ রাতেই মেয়াদ শেষ" }, points: 14 },
      { label: { en: "Rain expected 4–8 PM", bn: "বিকাল ৪টা–রাত ৮টা বৃষ্টির সম্ভাবনা" }, points: 9 },
      { label: { en: "Evening is usually this item's best time", bn: "সন্ধ্যায় সাধারণত এটি বেশি বিক্রি হয়" }, points: -6 },
      { label: { en: "No discount on this item in the last 3 days", bn: "গত ৩ দিনে এই আইটেমে ছাড় দেওয়া হয়নি" }, points: -3 },
    ],
    scenarios: [
      { start: 17, discount: 0, leftoverRisk: 68, expectedLeftover: 3, revenue: 1080 },
      { start: 17, discount: 10, leftoverRisk: 35, expectedLeftover: 1, revenue: 1170 },
      { start: 17, discount: 20, leftoverRisk: 14, expectedLeftover: 0, revenue: 1150 },
      { start: 17, discount: 30, leftoverRisk: 9, expectedLeftover: 0, revenue: 1050 },
      { start: 17, discount: 40, leftoverRisk: 6, expectedLeftover: 0, revenue: 950 },
      { start: 17, discount: 50, leftoverRisk: 5, expectedLeftover: 0, revenue: 860 },
      { start: 18, discount: 0, leftoverRisk: 68, expectedLeftover: 3, revenue: 1080 },
      { start: 18, discount: 10, leftoverRisk: 49, expectedLeftover: 2, revenue: 1110 },
      { start: 18, discount: 20, leftoverRisk: 21, expectedLeftover: 0, revenue: 1190 },
      { start: 18, discount: 30, leftoverRisk: 12, expectedLeftover: 0, revenue: 1110 },
      { start: 18, discount: 40, leftoverRisk: 8, expectedLeftover: 0, revenue: 1030 },
      { start: 18, discount: 50, leftoverRisk: 6, expectedLeftover: 0, revenue: 950 },
      { start: 19, discount: 0, leftoverRisk: 68, expectedLeftover: 3, revenue: 1080 },
      { start: 19, discount: 10, leftoverRisk: 55, expectedLeftover: 2, revenue: 1130 },
      { start: 19, discount: 20, leftoverRisk: 41, expectedLeftover: 1, revenue: 1170 },
      { start: 19, discount: 30, leftoverRisk: 36, expectedLeftover: 1, revenue: 1130 },
      { start: 19, discount: 40, leftoverRisk: 27, expectedLeftover: 0, revenue: 1130 },
      { start: 19, discount: 50, leftoverRisk: 22, expectedLeftover: 0, revenue: 1080 },
    ],
    hourly: {
      startHour: 8,
      now: 15,
      normalThursday: [1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 4, 3, 2, 1],
      today: [0, 1, 1, 1, 2, 2, 2],
      forecastP10: [0, 1, 1, 2, 1, 1, 0],
      forecastP50: [1, 2, 2, 3, 2, 1, 1],
      forecastP90: [2, 3, 3, 4, 3, 2, 2],
    },
  },
  "chicken-sandwich": {
    recommended: { start: 17, discount: 30 },
    starts: [16, 17, 18],
    priceFloor: 45,
    soldBy3pm: 8,
    normalBy3pm: 12,
    explanation: {
      en: "Lunch orders were 33% below a normal Thursday and sandwiches cannot be sold tomorrow. 30% off from 5 PM reaches people leaving offices and sells the rest.",
      bn: "দুপুরের অর্ডার সাধারণ বৃহস্পতিবারের চেয়ে ৩৩% কম, আর স্যান্ডউইচ কাল বিক্রি করা যাবে না। বিকাল ৫টা থেকে ৩০% ছাড় দিলে অফিস-ফেরত ক্রেতাদের কাছে বাকিগুলো বিক্রি হয়ে যাবে।",
    },
    factors: [
      { label: { en: "Lunch orders 33% below normal", bn: "দুপুরের অর্ডার সাধারণের চেয়ে ৩৩% কম" }, points: 24 },
      { label: { en: "Cannot be sold tomorrow", bn: "কাল বিক্রি করা যাবে না" }, points: 16 },
      { label: { en: "Rain expected 4–8 PM", bn: "বিকাল ৪টা–রাত ৮টা বৃষ্টির সম্ভাবনা" }, points: 6 },
      { label: { en: "Office crowd buys between 5 and 7 PM", bn: "বিকাল ৫টা–৭টায় অফিস-ফেরত ক্রেতা আসে" }, points: -8 },
    ],
    scenarios: [
      { start: 16, discount: 0, leftoverRisk: 72, expectedLeftover: 5, revenue: 720 },
      { start: 16, discount: 10, leftoverRisk: 36, expectedLeftover: 3, revenue: 770 },
      { start: 16, discount: 20, leftoverRisk: 5, expectedLeftover: 1, revenue: 830 },
      { start: 16, discount: 30, leftoverRisk: 3, expectedLeftover: 0, revenue: 810 },
      { start: 16, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 710 },
      { start: 16, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 610 },
      { start: 17, discount: 0, leftoverRisk: 72, expectedLeftover: 5, revenue: 720 },
      { start: 17, discount: 10, leftoverRisk: 42, expectedLeftover: 4, revenue: 760 },
      { start: 17, discount: 20, leftoverRisk: 9, expectedLeftover: 2, revenue: 820 },
      { start: 17, discount: 30, leftoverRisk: 3, expectedLeftover: 0, revenue: 840 },
      { start: 17, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 750 },
      { start: 17, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 660 },
      { start: 18, discount: 0, leftoverRisk: 72, expectedLeftover: 5, revenue: 720 },
      { start: 18, discount: 10, leftoverRisk: 48, expectedLeftover: 4, revenue: 750 },
      { start: 18, discount: 20, leftoverRisk: 16, expectedLeftover: 2, revenue: 800 },
      { start: 18, discount: 30, leftoverRisk: 3, expectedLeftover: 1, revenue: 830 },
      { start: 18, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 790 },
      { start: 18, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 710 },
    ],
  },
  "cream-roll": {
    recommended: { start: 19, discount: 20 },
    starts: [17, 18, 19],
    priceFloor: 16,
    soldBy3pm: 18,
    normalBy3pm: 24,
    explanation: {
      en: "Sales are 25% below normal and cream rolls must be sold today. Rain will keep customers away until about 7 PM, so 20% off from 7 PM earns more than discounting now.",
      bn: "বিক্রি সাধারণের চেয়ে ২৫% কম, আর ক্রিম রোল আজকেই বিক্রি করতে হবে। সন্ধ্যা ৭টা পর্যন্ত বৃষ্টিতে ক্রেতা কম আসবে, তাই এখনই না দিয়ে ৭টা থেকে ২০% ছাড় দিলে বেশি আয় হবে।",
    },
    factors: [
      { label: { en: "Sales 25% below normal", bn: "সাধারণের চেয়ে ২৫% কম বিক্রি" }, points: 18 },
      { label: { en: "Must be sold today", bn: "আজকেই বিক্রি করতে হবে" }, points: 12 },
      { label: { en: "Rain expected until 7 PM", bn: "সন্ধ্যা ৭টা পর্যন্ত বৃষ্টির সম্ভাবনা" }, points: 7 },
      { label: { en: "Evening tea-time buyers", bn: "সন্ধ্যার চায়ের সময়ের ক্রেতা" }, points: -6 },
    ],
    scenarios: [
      { start: 17, discount: 0, leftoverRisk: 61, expectedLeftover: 5, revenue: 630 },
      { start: 17, discount: 10, leftoverRisk: 7, expectedLeftover: 2, revenue: 660 },
      { start: 17, discount: 20, leftoverRisk: 3, expectedLeftover: 0, revenue: 660 },
      { start: 17, discount: 30, leftoverRisk: 3, expectedLeftover: 0, revenue: 600 },
      { start: 17, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 540 },
      { start: 17, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 480 },
      { start: 18, discount: 0, leftoverRisk: 61, expectedLeftover: 5, revenue: 630 },
      { start: 18, discount: 10, leftoverRisk: 12, expectedLeftover: 3, revenue: 660 },
      { start: 18, discount: 20, leftoverRisk: 3, expectedLeftover: 0, revenue: 680 },
      { start: 18, discount: 30, leftoverRisk: 3, expectedLeftover: 0, revenue: 620 },
      { start: 18, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 570 },
      { start: 18, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 520 },
      { start: 19, discount: 0, leftoverRisk: 61, expectedLeftover: 5, revenue: 630 },
      { start: 19, discount: 10, leftoverRisk: 19, expectedLeftover: 3, revenue: 650 },
      { start: 19, discount: 20, leftoverRisk: 3, expectedLeftover: 0, revenue: 690 },
      { start: 19, discount: 30, leftoverRisk: 3, expectedLeftover: 0, revenue: 650 },
      { start: 19, discount: 40, leftoverRisk: 3, expectedLeftover: 0, revenue: 600 },
      { start: 19, discount: 50, leftoverRisk: 3, expectedLeftover: 0, revenue: 560 },
    ],
  },
  "veg-roll": {
    recommended: { start: 19, discount: 20 },
    starts: [18, 19, 20],
    priceFloor: 15,
    soldBy3pm: 21,
    normalBy3pm: 23,
    explanation: {
      en: "Snack sales normally rise after 7 PM, but rain is likely tonight. 20% off from 7 PM should clear the last rolls without cutting the afternoon price.",
      bn: "সাধারণত সন্ধ্যা ৭টার পর নাস্তার বিক্রি বাড়ে, কিন্তু আজ রাতে বৃষ্টির সম্ভাবনা আছে। ৭টা থেকে ২০% ছাড় দিলে বিকালের দাম না কমিয়েই শেষ রোলগুলো বিক্রি হয়ে যাবে।",
    },
    factors: [
      { label: { en: "Rain expected 4–8 PM", bn: "বিকাল ৪টা–রাত ৮টা বৃষ্টির সম্ভাবনা" }, points: 10 },
      { label: { en: "Cannot be sold tomorrow", bn: "কাল বিক্রি করা যাবে না" }, points: 8 },
      { label: { en: "Sales 9% below normal", bn: "সাধারণের চেয়ে ৯% কম বিক্রি" }, points: 4 },
      { label: { en: "Evening is peak snack time", bn: "সন্ধ্যায় নাস্তার বিক্রি সবচেয়ে বেশি" }, points: -9 },
    ],
    scenarios: [
      { start: 18, discount: 0, leftoverRisk: 52, expectedLeftover: 3, revenue: 480 },
      { start: 18, discount: 10, leftoverRisk: 15, expectedLeftover: 1, revenue: 500 },
      { start: 18, discount: 20, leftoverRisk: 5, expectedLeftover: 0, revenue: 500 },
      { start: 18, discount: 30, leftoverRisk: 5, expectedLeftover: 0, revenue: 460 },
      { start: 18, discount: 40, leftoverRisk: 5, expectedLeftover: 0, revenue: 420 },
      { start: 18, discount: 50, leftoverRisk: 5, expectedLeftover: 0, revenue: 380 },
      { start: 19, discount: 0, leftoverRisk: 52, expectedLeftover: 3, revenue: 480 },
      { start: 19, discount: 10, leftoverRisk: 21, expectedLeftover: 2, revenue: 500 },
      { start: 19, discount: 20, leftoverRisk: 5, expectedLeftover: 0, revenue: 510 },
      { start: 19, discount: 30, leftoverRisk: 5, expectedLeftover: 0, revenue: 480 },
      { start: 19, discount: 40, leftoverRisk: 5, expectedLeftover: 0, revenue: 450 },
      { start: 19, discount: 50, leftoverRisk: 5, expectedLeftover: 0, revenue: 420 },
      { start: 20, discount: 0, leftoverRisk: 52, expectedLeftover: 3, revenue: 480 },
      { start: 20, discount: 10, leftoverRisk: 28, expectedLeftover: 2, revenue: 490 },
      { start: 20, discount: 20, leftoverRisk: 8, expectedLeftover: 0, revenue: 505 },
      { start: 20, discount: 30, leftoverRisk: 5, expectedLeftover: 0, revenue: 500 },
      { start: 20, discount: 40, leftoverRisk: 5, expectedLeftover: 0, revenue: 470 },
      { start: 20, discount: 50, leftoverRisk: 5, expectedLeftover: 0, revenue: 450 },
    ],
  },
  bread: {
    recommended: { start: 18, discount: 10 },
    starts: [18, 19, 20],
    priceFloor: 42,
    soldBy3pm: 23,
    normalBy3pm: 27,
    explanation: {
      en: "Bread keeps until tomorrow, but 4 loaves are already from yesterday. A small 10% off from 6 PM, when people buy for breakfast, avoids a bigger loss tomorrow.",
      bn: "পাউরুটি কাল পর্যন্ত থাকে, কিন্তু ৪টি গতকালের। সন্ধ্যা ৬টা থেকে, যখন লোকে সকালের নাস্তার জন্য কেনে, ১০% ছাড় দিলে কাল বড় ক্ষতি এড়ানো যাবে।",
    },
    factors: [
      { label: { en: "4 loaves from yesterday", bn: "৪টি গতকালের পাউরুটি" }, points: 12 },
      { label: { en: "Sales 15% below normal", bn: "সাধারণের চেয়ে ১৫% কম বিক্রি" }, points: 7 },
      { label: { en: "Breakfast buyers after 6 PM", bn: "সন্ধ্যা ৬টার পর নাস্তার জন্য কেনে" }, points: -5 },
      { label: { en: "Keeps until tomorrow", bn: "কাল পর্যন্ত ভালো থাকে" }, points: -10 },
    ],
    scenarios: [
      { start: 18, discount: 0, leftoverRisk: 44, expectedLeftover: 3, revenue: 1960 },
      { start: 18, discount: 10, leftoverRisk: 4, expectedLeftover: 0, revenue: 2030 },
      { start: 18, discount: 20, leftoverRisk: 4, expectedLeftover: 0, revenue: 1900 },
      { start: 18, discount: 30, leftoverRisk: 4, expectedLeftover: 0, revenue: 1760 },
      { start: 18, discount: 40, leftoverRisk: 4, expectedLeftover: 0, revenue: 1620 },
      { start: 18, discount: 50, leftoverRisk: 4, expectedLeftover: 0, revenue: 1480 },
      { start: 19, discount: 0, leftoverRisk: 44, expectedLeftover: 3, revenue: 1960 },
      { start: 19, discount: 10, leftoverRisk: 6, expectedLeftover: 1, revenue: 2020 },
      { start: 19, discount: 20, leftoverRisk: 4, expectedLeftover: 0, revenue: 1950 },
      { start: 19, discount: 30, leftoverRisk: 4, expectedLeftover: 0, revenue: 1840 },
      { start: 19, discount: 40, leftoverRisk: 4, expectedLeftover: 0, revenue: 1730 },
      { start: 19, discount: 50, leftoverRisk: 4, expectedLeftover: 0, revenue: 1620 },
      { start: 20, discount: 0, leftoverRisk: 44, expectedLeftover: 3, revenue: 1960 },
      { start: 20, discount: 10, leftoverRisk: 12, expectedLeftover: 1, revenue: 2010 },
      { start: 20, discount: 20, leftoverRisk: 4, expectedLeftover: 0, revenue: 2000 },
      { start: 20, discount: 30, leftoverRisk: 4, expectedLeftover: 0, revenue: 1920 },
      { start: 20, discount: 40, leftoverRisk: 4, expectedLeftover: 0, revenue: 1830 },
      { start: 20, discount: 50, leftoverRisk: 4, expectedLeftover: 0, revenue: 1750 },
    ],
  },
};

/** Look up one row of an item's pre-computed what-if table. */
export function scenarioFor(id: string, start: number, discount: number): Scenario | undefined {
  return details[id]?.scenarios.find((s) => s.start === start && s.discount === discount);
}

/* ------------------------------------------------------------------ */
/* Rescue: what is still left at 8 PM.                                  */
/* ------------------------------------------------------------------ */

export type RescueRow = { id: string; left: number; dealPrice: number };

export const rescue: RescueRow[] = [
  { id: "roshogolla", left: 18, dealPrice: 12 },
  { id: "kalojam", left: 11, dealPrice: 15 },
  { id: "bread", left: 7, dealPrice: 45 },
  { id: "black-forest", left: 3, dealPrice: 50 },
  { id: "cream-roll", left: 3, dealPrice: 18 },
  { id: "veg-roll", left: 3, dealPrice: 18 },
  { id: "chicken-patty", left: 2, dealPrice: 25 },
];

export const foodPartner = {
  name: { en: "Mirpur Community Kitchen (sample partner)", bn: "মিরপুর কমিউনিটি কিচেন (নমুনা পার্টনার)" },
  pickup: 21.5,
  contact: { en: "Volunteer: Rakib · pickup by rickshaw van", bn: "স্বেচ্ছাসেবক: রাকিব · ভ্যানে সংগ্রহ" },
};

/* ------------------------------------------------------------------ */
/* Impact: one sample week.                                             */
/* ------------------------------------------------------------------ */

export const week = {
  days: [
    { en: "Sat", bn: "শনি" },
    { en: "Sun", bn: "রবি" },
    { en: "Mon", bn: "সোম" },
    { en: "Tue", bn: "মঙ্গল" },
    { en: "Wed", bn: "বুধ" },
    { en: "Thu", bn: "বৃহঃ" },
    { en: "Fri", bn: "শুক্র" },
  ] as Text[],
  /** Food left unsold (kg) in a usual week before SheshBela. */
  wasteBefore: [8.1, 7.4, 7.0, 7.8, 8.6, 7.9, 6.6],
  /** Food left unsold (kg) in the sample week with SheshBela. */
  wasteWith: [5.7, 5.2, 5.0, 5.4, 6.0, 5.5, 4.6],
  /** Taka recovered per day (sold instead of thrown away, plus less over-production). */
  recovered: [520, 430, 460, 480, 610, 510, 350],
};

/** Totals of the sample week (the overview page shows these). */
export const weekTotals = (() => {
  const add = (a: number[]) => a.reduce((s, v) => s + v, 0);
  const before = add(week.wasteBefore);
  const saved = before - add(week.wasteWith);
  return {
    savedKg: Math.round(saved * 10) / 10,
    cutPct: Math.round((saved / before) * 100),
    recovered: add(week.recovered),
  };
})();

export const moduleBreakdown: { key: "plan" | "price" | "rescue"; label: Text; kg: number }[] = [
  { key: "plan", label: { en: "Plan: less over-production", bn: "পরিকল্পনা: কম অতিরিক্ত উৎপাদন" }, kg: 9.4 },
  { key: "price", label: { en: "Price: sold with a discount", bn: "দাম: ছাড়ে বিক্রি" }, kg: 4.2 },
  { key: "rescue", label: { en: "Rescue: deal post & donation", bn: "শেষ বেলা: ডিল পোস্ট ও দান" }, kg: 2.4 },
];

export const accuracy = {
  wape: 18, // % weighted absolute error of the forecast
  baselineWape: 31, // "same as last week"
  accepted: 23,
  suggested: 31,
};

export const proFee = 1200; // Tk per outlet per month

/* ------------------------------------------------------------------ */
/* Chain manager view: the same (fictional) brand with 4 outlets.       */
/* ------------------------------------------------------------------ */

export const chainFee = 900; // Tk per outlet per month (Chain tier)

export const outlets: {
  id: string;
  name: Text;
  wasteBefore: number; // kg per week, usual
  wasteWith: number; // kg per week, with SheshBela
  recovered: number; // Tk this week
  atRisk: number; // red items right now (3 PM)
  accepted: number; // % of suggestions accepted
  isThisShop?: boolean;
}[] = [
  { id: "mirpur", name: { en: "Mirpur 10", bn: "মিরপুর ১০" }, wasteBefore: 53.4, wasteWith: 37.4, recovered: 3360, atRisk: 3, accepted: 74, isThisShop: true },
  { id: "dhanmondi", name: { en: "Dhanmondi 27", bn: "ধানমন্ডি ২৭" }, wasteBefore: 61.2, wasteWith: 41.0, recovered: 4280, atRisk: 2, accepted: 81 },
  { id: "uttara", name: { en: "Uttara Sector 7", bn: "উত্তরা সেক্টর ৭" }, wasteBefore: 47.8, wasteWith: 39.2, recovered: 1940, atRisk: 4, accepted: 46 },
  { id: "banani", name: { en: "Banani 11", bn: "বনানী ১১" }, wasteBefore: 39.5, wasteWith: 28.1, recovered: 2490, atRisk: 1, accepted: 77 },
];

/** Tomorrow's central production plan for the busiest items, all outlets together. */
export const centralPlan: { id: string; usual: number; plan: number }[] = [
  { id: "chicken-patty", usual: 210, plan: 172 },
  { id: "butter-bun", usual: 320, plan: 346 },
  { id: "black-forest", usual: 120, plan: 94 },
  { id: "roshogolla", usual: 800, plan: 690 },
];

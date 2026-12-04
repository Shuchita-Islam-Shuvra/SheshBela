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
  suggestion?: Text; // recommended action, when there is one
  running?: Text; // an action that is already live
};

export type Snapshot = { hour: number; rows: RiskRow[] };

const off = (pctOff: number, from: string, fromBn: string): Text => ({
  en: `${pctOff}% off from ${from}`,
  bn: `${fromBn} থেকে ${digits(String(pctOff), "bn")}% ছাড়`,
});

export const snapshots: Snapshot[] = [
  {
    hour: 15,
    rows: [
      { id: "chicken-sandwich", left: 14, leftoverRisk: 72, status: "red", suggestion: off(25, "5:30 PM", "বিকাল ৫:৩০") },
      { id: "black-forest", left: 15, leftoverRisk: 68, status: "red", suggestion: off(20, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "cream-roll", left: 26, leftoverRisk: 61, status: "red", suggestion: off(15, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "veg-roll", left: 19, leftoverRisk: 52, status: "yellow", suggestion: off(10, "7 PM", "সন্ধ্যা ৭টা") },
      { id: "bread", left: 31, leftoverRisk: 44, status: "yellow", suggestion: off(10, "7 PM", "সন্ধ্যা ৭টা") },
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
      { id: "chicken-sandwich", left: 9, leftoverRisk: 64, status: "red", suggestion: off(25, "5:30 PM", "বিকাল ৫:৩০") },
      { id: "black-forest", left: 11, leftoverRisk: 61, status: "red", suggestion: off(20, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "cream-roll", left: 17, leftoverRisk: 58, status: "yellow", suggestion: off(15, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "bread", left: 20, leftoverRisk: 47, status: "yellow", suggestion: off(10, "7 PM", "সন্ধ্যা ৭টা") },
      { id: "veg-roll", left: 10, leftoverRisk: 39, status: "yellow", suggestion: off(10, "7 PM", "সন্ধ্যা ৭টা") },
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
      { id: "roshogolla", left: 31, leftoverRisk: 46, status: "yellow", suggestion: { en: "Send to Rescue at 8 PM", bn: "রাত ৮টায় শেষ বেলায় পাঠান" } },
      { id: "bread", left: 11, leftoverRisk: 41, status: "yellow", running: off(10, "7 PM", "সন্ধ্যা ৭টা") },
      { id: "kalojam", left: 19, leftoverRisk: 38, status: "yellow" },
      { id: "veg-roll", left: 4, leftoverRisk: 30, status: "yellow", running: off(10, "7 PM", "সন্ধ্যা ৭টা") },
      { id: "black-forest", left: 4, leftoverRisk: 24, status: "green", running: off(20, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "cream-roll", left: 5, leftoverRisk: 22, status: "green", running: off(15, "6 PM", "সন্ধ্যা ৬টা") },
      { id: "chicken-sandwich", left: 2, leftoverRisk: 18, status: "green", running: off(25, "5:30 PM", "বিকাল ৫:৩০") },
      { id: "mishti-doi", left: 9, leftoverRisk: 12, status: "green" },
      { id: "chicken-patty", left: 3, leftoverRisk: 8, status: "green" },
      { id: "butter-bun", left: 0, leftoverRisk: 0, status: "soldout" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Item detail: black forest pastry at 3 PM.                           */
/* ------------------------------------------------------------------ */

/** Hourly sales, shop open 8 AM – 10 PM (14 hourly slots starting at 8). */
export const hourly = {
  startHour: 8,
  now: 15, // 3 PM: slots before this are actual sales
  normalThursday: [1, 1, 2, 2, 3, 3, 3, 2, 2, 3, 4, 3, 2, 1],
  today: [0, 1, 1, 1, 2, 2, 2], // 8 AM – 3 PM, 40% below normal
  forecastP10: [0, 1, 1, 2, 1, 1, 0], // 3 PM – 10 PM, no discount
  forecastP50: [1, 2, 2, 3, 2, 1, 1],
  forecastP90: [2, 3, 3, 4, 3, 2, 2],
};

export type Scenario = {
  start: number; // hour the discount starts
  discount: number; // % off
  leftoverRisk: number; // %
  expectedLeftover: number; // units
  revenue: number; // Tk from 3 PM to closing
};

/**
 * Pre-computed what-if table for the slider (hand-written sample numbers).
 * Without a discount the pastry is expected to leave 3 pieces (68% risk)
 * and bring Tk 1,080 from now to closing.
 */
export const scenarios: Scenario[] = [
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
];

export const recommended = { start: 18, discount: 20 };
export const priceFloor = 45; // Tk; never below cost + a small margin

/** "Why" factors: how much each one moves the leftover risk (percentage points). */
export const factors: { label: Text; points: number }[] = [
  {
    label: { en: "Sales 40% below a normal Thursday", bn: "সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি" },
    points: 22,
  },
  { label: { en: "Expires tonight", bn: "আজ রাতেই মেয়াদ শেষ" }, points: 14 },
  { label: { en: "Rain expected 4–8 PM", bn: "বিকাল ৪টা–রাত ৮টা বৃষ্টির সম্ভাবনা" }, points: 9 },
  { label: { en: "Evening is usually this item's best time", bn: "সন্ধ্যায় সাধারণত এটি বেশি বিক্রি হয়" }, points: -6 },
  { label: { en: "No discount on this item in the last 3 days", bn: "গত ৩ দিনে এই আইটেমে ছাড় দেওয়া হয়নি" }, points: -3 },
];

export const explanation: Text = {
  en: "Sales are 40% below a normal Thursday and this pastry expires tonight. 20% off from 6 PM is likely to sell it all and still earn more than no discount.",
  bn: "আজ সাধারণ বৃহস্পতিবারের চেয়ে ৪০% কম বিক্রি হয়েছে, আর এই পেস্ট্রির মেয়াদ আজ রাতেই শেষ। সন্ধ্যা ৬টা থেকে ২০% ছাড় দিলে সবগুলো বিক্রি হয়ে যাওয়ার সম্ভাবনা বেশি, আর ছাড় না দেওয়ার চেয়েও বেশি টাকা আসবে।",
};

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
  /** Food left unsold (kg) in a usual week before TazaAI. */
  wasteBefore: [8.1, 7.4, 7.0, 7.8, 8.6, 7.9, 6.6],
  /** Food left unsold (kg) in the sample week with TazaAI. */
  wasteWith: [5.7, 5.2, 5.0, 5.4, 6.0, 5.5, 4.6],
  /** Taka recovered per day (sold instead of thrown away, plus less over-production). */
  recovered: [520, 430, 460, 480, 610, 510, 350],
};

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

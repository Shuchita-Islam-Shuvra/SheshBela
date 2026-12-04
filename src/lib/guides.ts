import type { Text } from "./i18n";

/** The guided demo: one step per screen, in the order of a shop's day. */
export type StepKey = "setup" | "plan" | "sales" | "risk" | "item" | "rescue" | "impact";

export const steps: { key: StepKey; href: string }[] = [
  { key: "setup", href: "/demo/setup/" },
  { key: "plan", href: "/demo/" },
  { key: "sales", href: "/demo/sales/" },
  { key: "risk", href: "/demo/risk/" },
  { key: "item", href: "/demo/item/black-forest/" },
  { key: "rescue", href: "/demo/rescue/" },
  { key: "impact", href: "/demo/impact/" },
];

export type Guide = { step: Text; title: Text; body: Text; ai: Text; next?: Text };

export const guides: Record<StepKey | "chain", Guide> = {
  setup: {
    step: { en: "First day · 2 minutes", bn: "প্রথম দিন · ২ মিনিট" },
    title: { en: "Set up the shop", bn: "দোকান সেটআপ" },
    body: {
      en: "The owner picks the shop type, confirms items with price, cost and shelf life, and chooses how sales will be recorded. No POS is needed.",
      bn: "মালিক দোকানের ধরন বাছেন, আইটেমের দাম, খরচ ও মেয়াদ নিশ্চিত করেন, আর বিক্রি কীভাবে লিখবেন তা ঠিক করেন। POS লাগবে না।",
    },
    ai: {
      en: "Cost and margin feed the newsvendor quantity; shelf life sets the survival model's deadline. Until the shop has its own history, the models start from patterns learned on FreshRetailNet-50K.",
      bn: "খরচ ও লাভ থেকে নিউজভেন্ডর পরিমাণ হিসাব হয়; মেয়াদ থেকে সারভাইভাল মডেলের সময়সীমা। দোকানের নিজের ইতিহাস না হওয়া পর্যন্ত মডেল FreshRetailNet-50K থেকে শেখা প্যাটার্ন দিয়ে শুরু করে।",
    },
    next: { en: "Next morning: today's plan", bn: "পরদিন সকাল: আজকের পরিকল্পনা" },
  },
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
    next: { en: "During the day: record sales", bn: "সারাদিন: বিক্রি লিখুন" },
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
    next: { en: "3 PM: leftover risk", bn: "বিকাল ৩টা: বেঁচে যাওয়ার ঝুঁকি" },
  },
  risk: {
    step: { en: "Afternoon · from 3 PM", bn: "বিকাল · ৩টা থেকে" },
    title: { en: "Leftover risk list", bn: "বেঁচে যাওয়ার ঝুঁকির তালিকা" },
    body: {
      en: "Every item turns green, yellow or red by its chance of being left over at closing. Accept a suggestion right here, tap any item for details, or switch to 5 PM and 7 PM to watch the list change.",
      bn: "বন্ধের সময় বেঁচে যাওয়ার সম্ভাবনা অনুযায়ী প্রতিটি আইটেম সবুজ, হলুদ বা লাল হয়। এখানেই পরামর্শ গ্রহণ করুন, যেকোনো আইটেমে চাপুন, অথবা ৫টা ও ৭টা বদলে দেখুন তালিকা কীভাবে বদলায়।",
    },
    ai: {
      en: "Planned model: M2 sell-out survival model (discrete-time hazard, LightGBM; Weibull AFT as an interpretable comparison).",
      bn: "পরিকল্পিত মডেল: M2 সেল-আউট সারভাইভাল মডেল (ডিসক্রিট-টাইম হ্যাজার্ড, LightGBM; তুলনার জন্য Weibull AFT)।",
    },
    next: { en: "Look closer at a red item", bn: "একটি লাল আইটেম কাছ থেকে দেখুন" },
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
    next: { en: "8 PM: rescue what's left", bn: "রাত ৮টা: বাকিটা বাঁচান" },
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
    next: { en: "See today's impact", bn: "আজকের ফলাফল দেখুন" },
  },
  impact: {
    step: { en: "End of day & weekly", bn: "দিনশেষে ও সাপ্তাহিক" },
    title: { en: "Impact dashboard (SDG 12.3)", bn: "ফলাফল ড্যাশবোর্ড (SDG 12.3)" },
    body: {
      en: "Today's decisions add up here, next to the weekly kilograms of food saved and taka recovered: the SDG 12.3 metric, per outlet.",
      bn: "আজকের সিদ্ধান্তগুলো এখানে যোগ হয়, পাশে সাপ্তাহিক কত কেজি খাবার বাঁচল আর কত টাকা ফিরল: প্রতি দোকানে SDG 12.3-এর মাপকাঠি।",
    },
    ai: {
      en: "Planned evaluation: WAPE and pinball loss (forecast), C-index and Brier score (survival), and a waste/revenue backtest against 'no discount' and 'flat 50% off' baselines.",
      bn: "পরিকল্পিত মূল্যায়ন: WAPE ও পিনবল লস (পূর্বাভাস), C-index ও Brier স্কোর (সারভাইভাল), এবং 'ছাড় নেই' ও 'সরাসরি ৫০% ছাড়' এর বিপরীতে অপচয়/আয় ব্যাকটেস্ট।",
    },
  },
  chain: {
    step: { en: "Bonus · chain manager", bn: "বোনাস · চেইন ম্যানেজার" },
    title: { en: "Chain dashboard", bn: "চেইন ড্যাশবোর্ড" },
    body: {
      en: "The paying customer: a bakery chain manager sees every outlet's waste, money recovered and items at risk, plus one central production plan for tomorrow.",
      bn: "পেইং গ্রাহক: বেকারি চেইনের ম্যানেজার প্রতিটি শাখার অপচয়, ফেরত আসা টাকা ও ঝুঁকিতে থাকা আইটেম দেখেন, সাথে আগামীকালের কেন্দ্রীয় উৎপাদন পরিকল্পনা।",
    },
    ai: {
      en: "Planned: the same models per outlet; pooled training across outlets helps new outlets start with good forecasts.",
      bn: "পরিকল্পিত: প্রতিটি শাখায় একই মডেল; সব শাখার ডেটা একসাথে শেখালে নতুন শাখাও শুরু থেকেই ভালো পূর্বাভাস পায়।",
    },
  },
};

export function stepFromPath(path: string): StepKey | "chain" {
  if (path.startsWith("/demo/item")) return "item";
  const seg = path.replace(/^\/demo\/?/, "").split("/")[0];
  if (seg === "chain") return "chain";
  if (seg === "setup" || seg === "sales" || seg === "risk" || seg === "rescue" || seg === "impact") return seg;
  return "plan";
}

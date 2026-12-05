# SheshBela: Plan the bake. Price the leftovers. Rescue the rest.

SheshBela is a phone-first, Bangla-first AI assistant for Bangladeshi bakeries, sweet shops and supermarket fresh sections. It helps them cut perishable food waste and recover lost revenue every day.

| | |
|---|---|
| Competition | Aethermind 2026 National Innovation Challenge (BUCC, BRAC University) |
| Category | 2.3 Daily Goods (FMCG) and Retail |
| Primary SDG target | **12.3**: halve per capita food waste at retail and consumer levels (indicator 12.3.1(b), Food Waste Index) |
| Secondary SDG target | 8.3: growth of micro, small and medium enterprises |
| Live mockup | https://sheshbela.vercel.app |

> **Round 1 status.** This repository holds only a **static frontend mockup and documentation**, as rulebook sections 3.2 and 5.3 require. It has **no backend, database, API or AI/ML code**. Every number on screen is hand-written sample data in [`src/lib/data.ts`](src/lib/data.ts). The models described below will be written and committed during the 11–20 December 2026 build window.

---

## The problem

Every evening, bakeries and sweet shops in Bangladesh throw away bread, cakes, pastries, mishti, dairy and cut fruit that will not last another day. There are four reasons:

1. **Over-production by habit.** Shops make the same quantity every day. Nobody accounts for Friday, rain, Eid, Puja, Pohela Boishakh or the Ramadan iftar shift.
2. **Late, blunt discounts.** "Half price after 9" gives away margin on items that would have sold anyway, and it comes too late for the rest.
3. **Hidden stockouts.** When an item sells out at 5 PM, the sales book shows what was sold, not what customers wanted. Plans based on those numbers under-make fast items and over-make slow ones.
4. **No visibility.** Owners only find out which batches are at risk at closing time.

## The solution: one daily loop

| Time | Module | What the owner sees | AI underneath (build phase) |
|---|---|---|---|
| Morning | **Plan** | "Make 42 chicken patties today, not 55." | Quantile demand forecast with stockout (censored-demand) correction, then a newsvendor quantity |
| Afternoon | **Price** | "Black forest pastry: 68% risk of being left over. Give 20% off from 6 PM." | Survival model for time-to-sell-out, a learned discount response, and a revenue/waste optimiser |
| Evening | **Rescue** | "7 items still at risk: post a Shesh Bela Deal, or hand over to a food partner." | Residual-risk ranking; a Bangla deal post and a donation list generated from templates |

Every suggestion comes with a short reason in Bangla. The owner can accept or ignore it. The dashboard counts kilograms of food saved and taka recovered, which is the SDG 12.3 metric.

## What is in this mockup

A guided demo of one day at a (fictional) Dhaka bakery, in 7 steps. Each screen ends with a **Next step** button, and the choices made on one screen carry into the next.

| # | Route | Screen | Module |
|---|---|---|---|
| | `/` | Overview for judges: problem, solution loop, architecture, market, business model, SDG, roadmap | All |
| 1 | `/demo/setup/` | Shop setup: shop type, items with price / cost / shelf life, how sales are recorded, language | Onboarding |
| 2 | `/demo/` | **Today's plan (7 AM)**: quantity per item vs usual, likely-demand range, one-line reason, accept / ignore | Plan |
| 3 | `/demo/sales/` | Quick sales entry (+1 / +5 / +10) and closing leftover count, for shops without a POS | Data |
| 4 | `/demo/risk/` | **Risk list (3 PM)**: green / yellow / red by leftover risk; accept discount suggestions in place; 3 PM, 5 PM, 7 PM views | Price |
| 5 | `/demo/item/<id>/` | **Item detail**: recommendation with a Bangla reason, what-if discount slider and start time, price-floor guardrail, risk factors, hourly sales vs forecast. Every item has a page | Price |
| 6 | `/demo/rescue/` | **Shesh Bela rescue (8 PM)**: deal / donate / keep per item, Bangla deal post to copy, food-partner pickup | Rescue |
| 7 | `/demo/impact/` | **Impact**: today's decisions added up (kg and Tk), plus the weekly SDG 12.3 dashboard | Impact |
| ★ | `/demo/chain/` | Chain manager view: 4 outlets, waste cut per outlet, manager insight, tomorrow's central production plan | Chain tier |

- **Bangla and English.** Use the toggle in the header, or open a link ending in `?lang=bn` (for example `/demo/setup/?lang=bn`).
- **Same dashboard on laptop and phone.** The demo opens with a sidebar listing every screen. Collapse it to icons with the « button and open it again with ». On a phone the sidebar starts as an icon rail and opens over the page. On wide screens a panel on the right explains each screen and the AI behind it; on smaller screens the same text sits under "What is this screen?".
- **Frontend only.** The what-if slider looks up a pre-written sample table. Accepting, tapping and routing change in-memory state in the browser tab only. Nothing is saved or sent anywhere, and a reload resets the demo.
- "Mitali Bakery & Sweets", its outlets, "Mirpur Community Kitchen" and all numbers are fictional sample data.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

The build uses Next.js static export (`output: "export"` in [`next.config.ts`](next.config.ts)), so the result is plain HTML, CSS and JS with no server.

## Deploy (Vercel)

1. Push this repository to GitHub and make sure it is **public**.
2. Sign in at [vercel.com](https://vercel.com) with GitHub.
3. **Add New → Project**, pick this repository, and keep the defaults (Framework: Next.js, no environment variables).
4. Click **Deploy** and wait about a minute.
5. Open the `*.vercel.app` link in a private browser window to confirm it is public.

Every later push to `main` redeploys automatically. Any static host also works: upload the `out/` folder after `npm run build`.

## Project structure

```
src/
  app/
    page.tsx                  overview / landing page
    demo/                     the phone app mockup
      setup/                  1 shop setup
      page.tsx                2 today's plan
      sales/                  3 quick sales entry
      risk/                   4 risk list
      item/[id]/              5 item detail and what-if (one static page per item)
      rescue/                 6 Shesh Bela rescue
      impact/                 7 impact dashboard
      chain/                  ★ chain manager view
  components/                 demo shell, shared demo state, charts, landing page, UI pieces
  lib/
    data.ts                   ALL hard-coded sample data
    guides.ts                 the guided steps and their explanations
    i18n.ts                   Bangla/English text, Bangla digits, Tk and time formatting
    lang.tsx                  language toggle (browser localStorage only)
docs/
  architecture.md             planned system, data, models, evaluation
  build-plan.md               10-day build plan, roles, commit rules
```

## Planned architecture (build phase, 11–20 Dec 2026, not in this repo yet)

Full design: [docs/architecture.md](docs/architecture.md). Day-by-day plan: [docs/build-plan.md](docs/build-plan.md).

```
Shop sales (POS CSV / tap entry)  ┐
FreshRetailNet-50K (real data)    ├─► M1 demand forecast ─┐
BD calendar + Open-Meteo weather  ┘   M2 sell-out risk  ──┼─► Optimiser ─► Bangla explainer ─► Owner (accept / ignore)
                                      M3 discount response┘                                        │
                                ▲                                                                  │
                                └──────────────────────── feedback ◄───────────────────────────────┘
```

| Part | Method |
|---|---|
| M1 Demand forecast | LightGBM quantile regression (P10/P50/P90) on hourly sales; sales in stockout hours replaced by estimated true demand |
| M2 Sell-out risk | Discrete-time hazard model (LightGBM), with a Weibull AFT model (lifelines) as an interpretable comparison |
| M3 Discount response | Learned from real discount data; monotonic constraint (more discount never predicts fewer sales) |
| Optimiser | Newsvendor quantity; search over discount level and start hour for revenue minus a waste penalty, with a price floor and a cap on discount frequency |
| Explainer | SHAP contributions turned into Bangla sentences by templates. An LLM may only polish wording; it never makes the decision |
| Evaluation | WAPE and pinball loss; C-index and Brier score; backtest against "no discount" and "flat 50% off"; ablation of censored-demand correction; pilot-shop results |
| Stack | Python, pandas, LightGBM, lifelines, scikit-learn, SHAP · FastAPI, PostgreSQL/SQLite, APScheduler · Next.js PWA, Tailwind · Vercel, Render/Railway |

## Business model

| Tier | Who | Price (draft) |
|---|---|---|
| Free | Single small bakery or sweet shop, up to 15 items | Tk 0 |
| Pro | Single outlet, unlimited items, Rescue module, weekly report | Tk 1,200 per outlet per month |
| Chain | Multi-outlet dashboard, central production planning, POS integration | Tk 900 per outlet per month |
| Impact report | Verified waste-reduction figures for chains with sustainability goals | Add-on, per report |

Illustrative unit economics: a bakery outlet that makes Tk 20,000 of perishables a day and leaves 8% unsold loses about Tk 48,000 a month. Cutting that by 30% keeps about Tk 14,400 a month, 12 times the Pro fee.

## Rulebook compliance (Round 1)

| Rule | How this repo follows it |
|---|---|
| 3.2 / 5.3: before 11 Dec 12:00 PM, only a static frontend mockup and docs | Static export only. No API routes, server actions, database, model code or notebooks |
| 5.3: repository created on or after 25 Nov 2026 | First commit 29 Nov 2026 |
| 3.2: deployed, publicly accessible mockup | Deploy to Vercel (see above) |
| 7.1: open-source licence | [MIT](LICENSE) |
| 7.2: list AI tools, outside APIs and open-source tools | See below |

## Data, AI tools and third-party tools (rulebook 7.2)

**Data shown in this mockup:** hand-written sample numbers only, in `src/lib/data.ts`. No dataset is used yet.

**Data planned for the build phase:**
- [FreshRetailNet-50K](https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K) (Dingdong, CC BY 4.0): real hourly perishable sales with stockout, discount, holiday and weather fields.
- [Open-Meteo](https://open-meteo.com/) free weather API.
- A Bangladesh festival and weekend calendar (made by the team).
- Pilot logs from 1–2 partner bakeries (collected with the owners' consent).

**AI tools used to build this repository:**
- **Claude Code (Anthropic)** helped write the frontend code and this README. The team reviewed the output.
- No AI-generated images or video are used. The app icon is a hand-written SVG.

**Open-source tools and services:** Next.js, React, Tailwind CSS, TypeScript, ESLint, Google Fonts (Inter, Bricolage Grotesque, Noto Sans Bengali, served through `next/font`).

## Team

Team SARS: 4 undergraduate members. Roles: ML lead, risk and pricing lead, full-stack developer, product/data/pitch lead.

## License

[MIT](LICENSE)

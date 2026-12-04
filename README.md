# TazaAI: Plan the bake. Price the leftovers. Rescue the rest.

TazaAI is a phone-first, Bangla-first AI assistant for Bangladeshi bakeries, sweet shops and supermarket fresh sections. It helps them cut perishable food waste and recover lost revenue every day.

| | |
|---|---|
| Competition | Aethermind 2026 National Innovation Challenge (BUCC, BRAC University) |
| Category | 2.3 Daily Goods (FMCG) and Retail |
| Primary SDG target | **12.3**: halve per capita food waste at retail and consumer levels (indicator 12.3.1(b), Food Waste Index) |
| Secondary SDG target | 8.3: growth of micro, small and medium enterprises |
| Live mockup | _add the Vercel link here_ |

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

| Route | Screen | Rulebook / plan reference |
|---|---|---|
| `/` | Overview for judges: problem, solution loop, architecture, market, business model, SDG, roadmap | Round 1 rubric 3.4 |
| `/demo/` | **Screen 1: Today's plan**. Quantity per item vs usual, likely-demand range, one-line reason, accept/ignore | Plan module |
| `/demo/risk/` | **Screen 2: Risk list**. Green / yellow / red by leftover risk, with 3 PM, 5 PM and 7 PM snapshots | Price module |
| `/demo/item/black-forest/` | **Screen 3: Item detail**. Recommendation, Bangla explanation, what-if discount slider and start time, hourly sales chart with forecast band, risk factors | Price module |
| `/demo/sales/` | Quick sales entry (+1 / +5 / +10) and closing leftover count, for shops without a POS | Data entry |
| `/demo/rescue/` | **Screen 4a: Rescue**. Deal / donate / keep per item, Bangla "Shesh Bela Deal" post preview, partner pickup list | Rescue module |
| `/demo/impact/` | **Screen 4b: Impact dashboard**. kg saved, taka recovered, daily waste chart, savings by module, forecast accuracy, SDG 12.3 | Impact / SDG |

- **Bangla and English.** Use the toggle in the header. A link ending in `?lang=bn` (for example `/demo/?lang=bn`) opens in Bangla.
- **Phone-first.** On a desktop the app is shown inside a phone frame, with a side panel explaining each screen.
- **Interactions are frontend-only.** The what-if slider looks up a pre-computed sample table. Accept/ignore, tap entry and deal routing only change on-screen state. Nothing is saved or sent anywhere.
- "Mitali Bakery & Sweets", "Mirpur Community Kitchen" and all of their numbers are fictional.

## Run it locally

Requires Node.js 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

The build uses Next.js static export (`output: "export"` in [`next.config.ts`](next.config.ts)), so the result is plain HTML, CSS and JS with no server.

## Deploy (Vercel)

1. Push this repository to GitHub (it must be public).
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository and keep the defaults (framework: Next.js).
3. Deploy, then open the link in a private browser window to check it is public.

Any static host also works: upload the `out/` folder after `npm run build`.

## Project structure

```
src/
  app/
    page.tsx                  overview / landing page
    demo/                     the phone app mockup
      page.tsx                Screen 1: today's plan
      risk/page.tsx           Screen 2: risk list
      item/[id]/              Screen 3: item detail and what-if
      sales/page.tsx          quick sales entry
      rescue/page.tsx         Screen 4a: Shesh Bela rescue
      impact/page.tsx         Screen 4b: impact dashboard
  components/                 shared UI, charts, demo shell, landing
  lib/
    data.ts                   all hard-coded sample data
    i18n.ts                   Bangla/English text, Bangla digits, Tk and time formatting
    lang.tsx                  language toggle (browser localStorage only)
```

## Planned architecture (build phase, 11–20 Dec 2026, not in this repo yet)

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

**Open-source tools and services:** Next.js, React, Tailwind CSS, TypeScript, ESLint, Google Fonts (Inter, Noto Sans Bengali, served through `next/font`).

## Team

4 undergraduate members (at least one STEM). Roles: ML lead, risk and pricing lead, full-stack developer, product/data/pitch lead. _Add names and GitHub handles here._

## License

[MIT](LICENSE)

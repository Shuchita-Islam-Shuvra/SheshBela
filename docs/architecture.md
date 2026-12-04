# SheshBela system architecture (planned)

> Status: **design document**. Nothing on this page is implemented in the repository yet. Under the Aethermind 2026 rulebook (sections 3.2 and 5.3), backend, database, API and AI code may only be written from **11 December 2026, 12:00 PM**. Until then the repository holds only the static frontend mockup and documentation.

## Overview

```
                 ┌──────────────────────────── feedback (accepted / ignored, actual sales) ◄──────────────────┐
                 ▼                                                                                            │
Shop sales (POS CSV / tap entry)  ┐                                                                          │
FreshRetailNet-50K (real data)    ├─► Feature pipeline ─► M1 demand forecast ─┐                              │
BD calendar + Open-Meteo weather  ┘                       M2 sell-out risk  ──┼─► Optimiser ─► Bangla explainer ─► Owner app (PWA)
                                                          M3 discount response┘
```

One daily cycle per shop:

| Time | Job | Output on the phone |
|---|---|---|
| 6 AM | Forecast today's demand per item (M1) and compute production quantities | Plan screen |
| Hourly, 3 PM onward | Update each batch's sell-out risk (M2) from sales so far; search for discount and start time (M3 + optimiser) | Risk list, item detail |
| 8 PM | Rank remaining risk; build a deal post or donation list | Rescue screen |
| Closing | Log leftovers, accepted and ignored suggestions | Impact screen; training data for tomorrow |

## Data

| Layer | Source | Use |
|---|---|---|
| Pre-training | [FreshRetailNet-50K](https://huggingface.co/datasets/Dingdong-Inc/FreshRetailNet-50K) (CC BY 4.0): 50,000 store-product series, 90 days, hourly sales, hourly stockout flags, discount, holiday, weather | Train and evaluate all three models on real perishable behaviour |
| Bangladesh adaptation | Weekend (Friday), Eid, Puja, Pohela Boishakh, Ramadan iftar window; weather from Open-Meteo; a simulator calibrated from owner interviews | Re-weight seasonal effects for Bangladesh |
| Local pilot | 1–2 partner bakeries logging hourly sales and closing leftovers, 5–20 December | Fine-tune; report "works on a real Dhaka shop" results separately |

The README states which results come from which data.

## Models

| Model | Method | Output |
|---|---|---|
| **M1 Demand forecast** | LightGBM quantile regression (P10, P50, P90) on hourly sales. Features: lags, rolling means, hour, weekday, holiday, discount, weather. **Censored-demand correction**: in hours when an item was out of stock, observed sales are replaced by the model's estimate of true demand, learned from in-stock hours | Expected demand per item per hour, with uncertainty |
| **M2 Sell-out risk** | Each item-day is a batch. Event = first stockout hour (sold out); censored = still in stock at closing. Discrete-time hazard model (LightGBM), with a Weibull AFT model (lifelines) as an interpretable comparison | Probability the batch sells out before closing or expiry |
| **M3 Discount response** | Learned from the real discount column. Discount enters with a monotonic constraint (more discount never predicts fewer sales); a log-log elasticity per category is the baseline | Sales uplift for 10% to 50% off |
| **Optimiser** | Plan: newsvendor quantity from P50/P90 and the item's cost and margin. Price: search over discount level × start hour to maximise expected revenue minus a waste penalty, with a **price floor** and a **cap on discount days per week** | Production quantity, discount and timing |
| **Explainer** | SHAP feature contributions → Bangla sentences through templates. An LLM may only polish wording; it never makes the decision | The "why" line on every suggestion |

## Evaluation

- Forecast: WAPE and pinball (quantile) loss against a "same as last week" baseline.
- Survival model: concordance index (C-index) and Brier score; LightGBM hazard vs Weibull AFT.
- Business backtest on held-out days: waste and revenue for (a) no discount, (b) flat "50% off in the last hours", (c) SheshBela.
- Ablation: forecast with and without censored-demand correction.
- Pilot: the same metrics on the partner shop's data, reported honestly even if small.

## Technology

| Layer | Tools |
|---|---|
| Modelling | Python, pandas, LightGBM, lifelines, scikit-learn, SHAP, Hugging Face `datasets` |
| Backend | FastAPI; PostgreSQL (Supabase) or SQLite for the demo; APScheduler for the daily jobs |
| Frontend | Next.js PWA (this repository's mockup is its starting point), Tailwind CSS; Bangla and English |
| Deployment | Vercel (frontend); Render or Railway (API and models) |

## Guardrails

- Every suggestion is optional: the owner accepts or ignores it.
- A deal price never goes below the item's price floor (cost plus a small margin).
- Each item gets at most 3 discount days a week, so customers do not learn to wait.
- Demo Day has an offline replay mode and a recorded backup video.

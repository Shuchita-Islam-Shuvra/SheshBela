# 10-day build plan (11–20 December 2026)

## Rules we follow (Aethermind 2026 rulebook)

- **No backend, database, API or AI code before 11 Dec, 12:00 PM** (3.2, 5.3). Until then: static mockup and docs only.
- **Commits on at least 8 of the 10 build days**, and every member who writes code pushes from **their own GitHub account** (5.2).
- **No bulk uploads** of code written elsewhere (5.3). Commit small pieces every day.
- **Code freeze: 21 Dec, 2:00 PM.** 10:00 AM–12:30 PM that day is for setup, final integration and UI polish only (5.2, 6.1).
- Keep the MIT licence, and list AI tools, outside APIs and datasets in the README (7.1, 7.2).

## Roles

| Member | Role | Owns |
|---|---|---|
| 1 | ML lead | Data pipeline from FreshRetailNet, M1 forecast, censored-demand correction, evaluation report |
| 2 | Risk and pricing lead | M2 survival model, M3 discount response, optimiser, backtest |
| 3 | Full-stack developer | FastAPI, database, scheduler, Next.js PWA (from this mockup), deployment |
| 4 | Product, data and pitch lead | Pilot data, BD calendar, simulator settings, Bangla explanation templates and tests, README, deck, demo script |

## Day by day

| Day | Date | Goals |
|---|---|---|
| 1 | 11 Dec (from 12 PM) | Repo structure, API skeleton, database schema, data loader; mockup screens connected to the API |
| 2 | 12 Dec | Feature pipeline; M1 baseline; item and sales endpoints; sales entry screen saves data |
| 3 | 13 Dec | Censored-demand correction; M2 batch construction; Plan screen with real outputs |
| 4 | 14 Dec | M2 hazard model and Weibull comparison; M3 discount response |
| 5 | 15 Dec | Optimiser (Plan and Price); risk list with real outputs; first pilot data imported |
| 6 | 16 Dec | Backtest against baselines; SHAP and Bangla explanation templates; item detail and what-if slider on real models |
| 7 | 17 Dec | BD calendar and Open-Meteo weather; Rescue module and deal post generator |
| 8 | 18 Dec | Fine-tune on pilot data; impact dashboard; replay mode (play a recorded day) |
| 9 | 19 Dec | End-to-end testing on a phone; bug fixes; evaluation report and README |
| 10 | 20 Dec | Freeze features; rehearse the demo; record a backup video; final README and licence check |
| Demo | 21 Dec | 10:00–12:30 setup and polish only; 2:00 PM code freeze |

**Priority if time runs short:** Plan and Price first, Rescue last; 10–30 items, one shop type.

## Demo Day (8-minute live demo in the 20-minute slot)

| Minute | Show |
|---|---|
| 0–1 | The problem in one photo and one number from the pilot bakery |
| 1–3 | Replay of a real pilot day at 10× speed: morning plan, sales arriving, risk list changing colour |
| 3–5 | Open a red item; read the Bangla reason; drag the discount slider and watch risk and revenue change |
| 5–6 | Rescue: generate the Bangla deal post; show the donation list |
| 6–8 | Results: backtest chart (waste and revenue vs two baselines), C-index, pilot numbers, kg saved |

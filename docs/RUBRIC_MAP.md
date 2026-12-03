# How AgroLeaf AI covers the Round 1 judging criteria

AETHERMIND 2026 Round 1 is scored out of 100: problem and solution fit 30, market research and target audience 25, business model and scalability 20, technical feasibility and mockup 15, UN SDG alignment 10. This page maps each criterion to what judges can see in the prototype, the deck and this repository.

Everything in the prototype is a static frontend with sample data. There is no backend, database or AI code before 11 Dec 2026, 12:00 PM (rulebook 3.2, 5.3).

## 1. Problem and solution fit (30)

| What judges look for | Where to see it |
|---|---|
| A real, specific problem with numbers | `#/about` facts (40+ Mt rice, ≤80% blast loss, 1 officer per ~1,300 households, 40,832 t pesticide in 2024); `docs/SOURCES.md` |
| The farmer's journey today vs with the product | `#/home` "Today vs with AgroLeaf" (about 7 days to advice → target ≤ 2 days) |
| A solution that fits the user (Bangla, low literacy, cheap phones) | Bangla/English switch, Bangla voice ("Listen"), photo guide, large buttons, mobile bottom bar |
| Honest answers, not guesses | 5 result types in `#/scan` → `#/result`: confident, top-2, not sure, not rice, blurry |
| Actionable advice | Severity gauge, growth-stage-aware advice, 7-day plan, printable report `#/report` |
| Safety | No pesticide names or doses anywhere; consent before sending a case |
| Learning from users | "Did this match?" feedback on every answer; officer replies become labels |

## 2. Market research and target audience (25)

| What judges look for | Where to see it |
|---|---|
| Segments sized from public data | README section 3; deck slide 4 |
| TAM / SAM / SOM | `#/business` market size: about BDT 3 crore / 90 lakh / 30 lakh |
| Personas | `#/business` "Who we serve": farmer, field officer, NGO manager |
| Competitors and the gap | `#/business` feature comparison with Plantix, BRRI Rice Solution, IRRI Rice Doctor and 16123 |
| Validation plan | 10-20 farmer usability tests and 2-3 expert reviews before Demo Day |

## 3. Business model and scalability (20)

| What judges look for | Where to see it |
|---|---|
| Who pays and how much | `#/business` pricing: free for farmers; upazila licence BDT 60,000 / year; Pro BDT 299 / month; data partner BDT 25,000 / month |
| Costs and break-even | Unit economics: about BDT 0 server cost per scan; year-2 cost base about BDT 30 lakh; break-even at 25 upazilas + 5 data partners |
| 3-year plan | `#/business` projection: revenue BDT 12.8 → 37.2 → 87.5 lakh; 10,000 → 120,000 farmers |
| Pilot budget | BDT 80,000, item by item |
| Risks | Five risks with mitigations |
| Scale | UDC "scan days", NGO programmes, more crops on the same trust stack |

## 4. Technical feasibility and mockup (15)

| What judges look for | Where to see it |
|---|---|
| A working, clickable mockup | Live site; 12 routes; the whole flow from scan to officer reply to farmer history works in the browser |
| A credible architecture | `#/about` pipeline and `docs/ARCHITECTURE.md`: on-device ONNX model, calibration and conformal prediction, FastAPI + PostgreSQL only for consented cases |
| A realistic build plan | `docs/BUILD_PLAN.md` and `#/about`: 10 days, 11-20 Dec |
| Honesty about what is not built | Every sample result is labelled; planned features are marked "planned" |
| Installable on a phone | Web app manifest (add to home screen) |

## 5. UN SDG alignment (10)

| What judges look for | Where to see it |
|---|---|
| A named target | SDG 2.3 (smallholder productivity and income) and 2.4 (sustainable production, indicator 2.4.1) |
| Measurable indicators with baseline and target | `#/impact`: symptom-to-advice about 7 days → ≤ 2 days; 1,000 farmers; ≥ 85% expert agreement; ≥ 90% "not sure" cases answered in 48 h; ≥ 20% avoided sprays |
| How impact is measured | `#/impact` "How we measure" column, plus live counters that update as the demo is used |

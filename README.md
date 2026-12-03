# AgroLeaf AI

**The rice doctor that knows when it is not sure.**
Bangla-first rice leaf screening that rejects bad photos, gives a calibrated answer, and hands uncertain cases to a real expert.

AETHERMIND 2026 National Innovation Challenge (BRAC University Computer Club) · Category: **Agriculture (Agro / Agritech)** · UN SDG **Target 2.3** (primary) and **2.4**

| Round 1 link | |
|---|---|
| Live prototype | https://agroleaf-aethermind.vercel.app |
| Pitch deck (PDF) | _add the Google Drive link here_ |
| Video pitch | _add the YouTube link here_ |

> **Round 1 status.** This repository holds only the static frontend prototype and documentation, as required by rulebook sections 3.2 and 5.3. Every result, case, forecast and number in the prototype is scripted sample data. The AI model, backend and database are built from **11 December 2026, 12:00 PM** onwards.

---

## 1. Problem

Rice covers about three quarters of Bangladesh's cropped land and the country produces over 40 million tonnes a year (BBS). When leaf disease strikes, timing decides the harvest: in the 2023 Boro blast outbreak, BRRI found **up to 80% yield loss in affected fields** (TBS News).

A farmer who sees spots needs an answer within days. In practice:

- There are about **16.8 million farm households** (Agriculture Census 2019) and about **13,000 field officers (SAAOs)**, one per block. That is roughly **one officer per 1,300 households** (our arithmetic).
- The Krishi Call Centre 16123 took **92,094 calls in a year** (BSS, July 2025 to June 2026), well under one call per 100 farm households, and the agent on the phone cannot see the leaf.
- The nearest advice is often the input dealer, who also sells the chemical. Bangladesh used **40,832 t of pesticide in 2024**, up from 38,648 t in 2023 (BCPA data, The Daily Star).
- Photo diagnosis already exists: Plantix (10M+ installs) and BRRI's own **Rice Solution** app (2023) diagnose from a photo. But a standard image classifier must pick one of the diseases it knows, so without a rejection step it labels even a blurry or non-rice photo as some disease. In public descriptions of these apps we found no promise to say "not sure" and hand the case to an officer. One confident wrong answer is enough to lose a farmer's trust.
- The AETHERMIND rulebook (section 2.1) names this exact problem: farmers "cannot easily reach farming experts to check sick crops", which "leads to using too many chemicals".

**Root cause:** farmers cannot get a fast diagnosis they can trust, and no tool admits when it does not know.

## 2. Solution

AgroLeaf AI is a Bangla-first web app (PWA) for low-end phones.

1. **Capture guide** in Bangla: one leaf, daylight, steady hand.
2. **Input checks** for file type, light, blur, and a rice / not-rice gate. Bad input is rejected *before* any diagnosis.
3. **On-device model** that screens 6 rice leaf conditions (blast, brown spot, leaf smut, sheath blight, tungro, healthy) in the browser. It needs no server and works on weak networks.
4. **Trust layer:** calibrated confidence plus conformal prediction decide one of **three honest answers**:
   - **Confident:** the condition, how much of the leaf is affected (severity), growth-stage-aware advice, a 7-day action plan, a "why" heatmap, Bangla voice and a printable report.
   - **Top-2:** both conditions, **two symptom questions** that separate them, and a retake tip.
   - **I am not sure:** a ready-to-read case summary for **Krishi Call Centre 16123**, or the case goes to an agriculture officer with consent.
5. **Officer console:** officers answer escalated cases in Bangla. The farmer sees the reply in the app, and every confirmed answer becomes reviewed training data.
6. **Weather risk:** a forecast-based blast risk alert per division.
7. **District trend dashboard and outbreak alerts:** anonymised disease counts for DAE, BRRI, NGOs and insurers; a district is flagged when weekly cases double.
8. **Farmer feedback:** "did this match?" on every answer; "no" answers go to officer review and become labels.
9. **Disease library and common questions** in Bangla, readable without a scan (offline storage planned).

The app **never names pesticides or doses**. It gives next actions and sends farmers to neutral experts.

## 3. Target users and market

| Segment | Role | Evidence |
|---|---|---|
| Smallholder rice farmers and their families | Users (free) | 16.8 M farm households; 69% of rural households own a smartphone (BBS ICT survey, Jul-Sep 2025) |
| DAE field officers, NGO field staff | Users and payers (licence) | About 13,000 SAAOs; NGOs such as BRAC already run farmer advisory |
| Union Digital Centre entrepreneurs | Assisted channel for farmers without a smartphone | 8,000+ UDCs (a2i); 9,500+ digital centres (UNDP) |
| Agri-insurers, NGOs, researchers | Payers (trend data) | Need early, district-level outbreak signals |

| Existing alternative | Gap AgroLeaf AI fills |
|---|---|
| Plantix (global AI crop doctor, supports Bengali) | Links users to pesticide sellers; no public evidence of "not sure" or officer hand-off |
| BRRI "Rice Solution" app (2023, photo-based AI diagnosis) | The closest local alternative. No public evidence of input rejection, "not sure" answers or a consented officer hand-off; we would integrate with BRRI rather than compete |
| IRRI Rice Doctor | Question-based diagnostic key, not photo-based |
| Krishi Call Centre 16123 | Cannot see the leaf; we send a case summary |
| Local input dealer | Conflict of interest; we route to neutral officers |

**Market size (estimates):** TAM about BDT 3 crore / year (495 upazilas × BDT 60,000 licence) · SAM about BDT 90 lakh (~150 rice-heavy upazilas with DAE / NGO projects) · SOM year 2 about BDT 30 lakh (25 upazilas + 5 data partners).

Sources and exact figures: [`docs/SOURCES.md`](docs/SOURCES.md).

## 4. Business model

The app is **free for farmers and paid for by institutions**. Full Lean Canvas: [`docs/BUSINESS_MODEL.md`](docs/BUSINESS_MODEL.md).

| Stream | Price (hypothesis, to test in the pilot) |
|---|---|
| Extension licence (DAE projects, NGOs): officer console, SMS replies, upazila dashboard | BDT 60,000 / upazila / year |
| Pro tier for cooperatives and agronomists (field-row scan, batch history, export) | BDT 299 / month |
| Trend data partner (insurers, research) | BDT 25,000 / month |
| Grants and CSR | Fund the first 90-day pilot (about BDT 80,000 estimated) |

Inference runs on the phone, so the **server cost per scan is close to zero**. Costs grow with officers and partners, not with scans. Year-2 cost base is about BDT 30 lakh, so break-even is about 25 upazila licences plus 5 data partners.

## 5. UN SDG alignment

| SDG target | How AgroLeaf AI contributes | What we will measure |
|---|---|---|
| **2.3** Double the productivity and incomes of small-scale food producers (indicators 2.3.1, 2.3.2) | Earlier, correct diagnosis protects smallholder yield | Pilot (1,000 farmers): advice within ≤ 2 days of the first scan (baseline has no published figure; measured in pilot week 1); ≥ 85% expert agreement on confident answers |
| **2.4** Sustainable, resilient food production (indicator 2.4.1, pesticide-management sub-indicator) | No blanket pesticide advice; uncertain cases go to experts | ≥ 90% of "not sure" cases answered by an expert within 48 h; ≥ 20% of farmers report an avoided spray |

## 6. Architecture (planned for the 11-20 Dec build)

```mermaid
flowchart LR
  U[Phone camera] --> V[Input checks: file, light, blur]
  V -- fail --> G[Bangla retake tip]
  V -- pass --> M[On-device model: ONNX Runtime Web]
  M --> N{Rice leaf?}
  N -- no --> R0[Rejected: not a rice leaf]
  N -- yes --> C[Calibration + conformal set]
  C --> D{3-state decision}
  D -- confident --> R1[Condition, 7-day plan, voice]
  D -- top-2 --> R2[Two options + symptom questions]
  D -- not sure --> R3[16123 or officer]
  R3 -. consent .-> API[FastAPI]
  API --> DB[(PostgreSQL)]
  DB --> O[Officer console]
  DB --> T[District trend dashboard]
```

Details: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Day-by-day build plan: [`docs/BUILD_PLAN.md`](docs/BUILD_PLAN.md).

## 7. Round 1 prototype

The prototype is frontend only (React, TypeScript, Vite, Tailwind CSS), with a Bangla / English switch on every screen. It works like the real app, but results are scripted.

| Screen | Route | What to try |
|---|---|---|
| Home | `#/home` | Outbreak alert (sample), today vs with AgroLeaf, crop picker, the three answer types, judges' 60-second tour |
| Scan | `#/scan` | Camera or gallery upload, or 8 sample photos; quality meters; step-by-step check animation |
| Result | `#/result` | Confident / top-2 / not sure / not rice / blurry; severity gauge, growth-stage advice, heatmap, voice, share, 7-day plan, symptom questions, farmer feedback, consent and send to officer |
| Report | `#/report` | One-page screening report to print or save as PDF for an officer or UDC |
| History | `#/history` | Past scans, officer replies, 7-day comparison, delete all |
| Weather risk | `#/weather` | Blast risk by division (simulated forecast) |
| Disease library | `#/library` | 6 conditions, look-alike tips, symptom search, common farmer questions |
| Officer console | `#/officer` | Reply to a case; the reply appears on the farmer's Home and History |
| Trends | `#/trends` | District dashboard (simulated data) |
| Business | `#/business` | Lean Canvas, pricing, unit economics, market size, personas, feature comparison, 3-year projection, pilot budget, risks |
| SDG impact | `#/impact` | Theory of change, baseline → target indicators, live impact counters from the demo |
| How it works | `#/about` | Problem numbers, architecture, technology, 10-day plan |

**For an uploaded photo**, the prototype asks which answer type to show, because there is no model yet. Uploaded photos stay in the browser and are never sent anywhere.

Run it locally (Node 20.19+ or 22):

```bash
cd web
npm install
npm run dev
```

Production build: `npm run build` (output in `web/dist`). Vercel: Root Directory `web`.

How each judging criterion is covered: [`docs/RUBRIC_MAP.md`](docs/RUBRIC_MAP.md).

## 8. Rules compliance

See [`docs/COMPLIANCE.md`](docs/COMPLIANCE.md). In short: the repository was created on 3 December 2026, contains no backend, database or AI code before 11 December 12:00 PM, and uses the MIT licence.

## 9. Team

| Member | GitHub | Role |
|---|---|---|
| Jahid Hasan | [@jahidhasan75](https://github.com/jahidhasan75) | _role_ |
| Md. Masum Akondha | [@masumcit44](https://github.com/masumcit44) | AI / ML |
| _add member_ | | |

## 10. AI tools, APIs, data and open-source used

Rulebook section 7.2 requires this list. We keep it up to date.

| Item | Used for |
|---|---|
| Claude Code (Anthropic) | Help with writing frontend code and documentation |
| React, Vite, TypeScript, Tailwind CSS, lucide-react | Frontend (MIT / ISC licences) |
| Google Fonts: Hind Siliguri, Inter, Fraunces | Typefaces (OFL) |
| Web Speech API (browser built-in) | "Listen" button reads the result aloud |
| Sample photos: RiceLeafDiseaseBD v3 (CC BY 4.0), BanglaRiceLeaf (CC0), Wikimedia Commons (CC BY-SA 4.0) | Demo inputs only; credits in [`web/public/samples/CREDITS.md`](web/public/samples/CREDITS.md) |

No image or video in this repository is AI-generated. The training data, model and any outside APIs will be added here when the build starts.

## Licence

[MIT](LICENSE)

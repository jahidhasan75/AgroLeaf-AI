# AgroLeaf AI

**The rice doctor that knows when it is not sure.**
Bangla-first rice leaf screening that rejects bad photos, gives a calibrated answer, and hands uncertain cases to a real expert.

AETHERMIND 2026 National Innovation Challenge (BRAC University Computer Club) · Category: **Agriculture (Agro / Agritech)** · UN SDG **Target 2.3** (primary) and **2.4**

| Round 1 link | |
|---|---|
| Live prototype | https://agroleaf-aethermind.vercel.app |
| Pitch deck (PDF) | _add the Google Drive link here_ |
| Video pitch | _add the YouTube link here_ |

> **Round 1 status.** This repository holds only the static frontend prototype and documentation, as required by rulebook sections 3.2 and 5.3. Every result, case and number in the prototype is sample data. The AI model, backend and database are built from **11 December 2026, 12:00 PM** onwards.

---

## 1. Problem

Rice is grown on most of Bangladesh's cropland and produced about 41 million tonnes in FY2023-24 (BBS, reported by The Daily Star). Leaf diseases such as blast and bacterial leaf blight usually cost a small share of national output, but BRRI reports losses of **up to 80% in fields hit by local blast outbreaks** (TBS News).

A farmer who sees spots needs an answer within days. In practice:

- There is roughly **one field officer for over 1,000 farm households**. This is our estimate from DAE staff counts and the BBS agricultural census.
- The Krishi Call Centre (16123) took about **92,000 calls in a year** (BSS, July 2025 to June 2026), but the agent on the phone cannot see the leaf.
- The nearest advice is often the input dealer, who also sells the chemical.
- Existing photo apps always return an answer, even for a banana leaf or a blurry photo. One confident wrong answer is enough to lose a farmer's trust.

**Root cause:** farmers cannot get a fast diagnosis they can trust, and no tool admits when it does not know.

## 2. Solution

AgroLeaf AI is a Bangla-first web app (PWA) for low-end phones.

1. **Capture guide:** tells the farmer, in Bangla, how to take a usable photo.
2. **Input checks:** file type, light, blur, and a rice / not-rice gate. Bad input is rejected *before* any diagnosis.
3. **On-device model:** classifies 6 rice leaf conditions in the browser. It needs no server and works on weak networks.
4. **Trust layer:** calibrated confidence and conformal prediction decide one of **three honest answers**:
   - **Confident:** the condition, simple next steps and Bangla voice.
   - **Top-2:** two possible conditions and a tip to retake the photo.
   - **I am not sure:** call Krishi Call Centre **16123**, or send the case to an agriculture officer with consent.
5. **Officer console:** officers answer escalated cases. Each confirmed answer becomes reviewed training data.
6. **District trend dashboard:** anonymised, district-level disease counts for DAE, BRRI, NGOs and insurers.

The app **never names pesticides or doses**. It gives next actions and sends farmers to neutral experts.

## 3. Target users and market

| Segment | Role | Evidence / size |
|---|---|---|
| Smallholder rice farmers | Users (free) | 16.5-16.9 million farm households (BBS Agriculture Census 2019; sources differ) |
| DAE field officers, NGO field staff | Users and payers (licence) | Over 14,000 field-level officers, one per block (published DAE staff figures) |
| Union Digital Centre entrepreneurs | Assisted channel for farmers without smartphones | Over 8,000 centres (a2i) |
| Agri-insurers, NGOs, researchers | Payers (trend data) | Need early outbreak signals by district |

Existing alternatives are Plantix (global, not Bangla-first for rice, always answers), IRRI Rice Doctor (manual key, no photo AI), 16123 (cannot see the leaf) and input dealers (conflict of interest).

## 4. Business model

The app is **free for farmers and paid for by institutions**. Full Lean Canvas: [`docs/BUSINESS_MODEL.md`](docs/BUSINESS_MODEL.md).

| Stream | Price (hypothesis, to test in the pilot) |
|---|---|
| Extension licence (DAE projects, NGOs): officer console, SMS replies, upazila dashboard | BDT 60,000 / upazila / year |
| Pro tier for cooperatives and agronomists | BDT 299 / month |
| Trend data partner (insurers, research) | BDT 25,000 / month |
| Grants and CSR | Fund the first 90-day pilot (about BDT 80,000 estimated) |

Inference runs on the phone, so the **server cost per scan is close to zero**. Costs grow with officers and partners, not with scans.

## 5. UN SDG alignment

| SDG target | How AgroLeaf AI contributes | What we will measure |
|---|---|---|
| **2.3** Double the productivity and incomes of small-scale food producers (indicators 2.3.1, 2.3.2) | Earlier, correct diagnosis protects smallholder yield | Farmers reached; days from first symptom to diagnosis; expert-confirmed early detections |
| **2.4** Sustainable, resilient food production (indicator 2.4.1) | No blanket pesticide advice; uncertain cases go to experts | Share of uncertain cases routed to experts; self-reported avoided sprays; district alerts sent |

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
  D -- confident --> R1[Condition, next steps, voice]
  D -- top-2 --> R2[Two options + retake]
  D -- not sure --> R3[16123 or officer]
  R3 -. consent .-> API[FastAPI]
  API --> DB[(PostgreSQL)]
  DB --> O[Officer console]
  DB --> T[District trend dashboard]
```

Details: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md). Day-by-day build plan: [`docs/BUILD_PLAN.md`](docs/BUILD_PLAN.md).

## 7. Round 1 prototype

The prototype is frontend only and uses React, TypeScript, Vite and Tailwind CSS.

| Screen | Route | What it shows |
|---|---|---|
| Overview | `#/home` | Problem, solution, users |
| Farmer app | `#/app` | Core user flow in Bangla / English: capture guide, checks, all 5 outcomes |
| Officer console | `#/officer` | Escalated cases and Bangla replies |
| Disease trends | `#/trends` | District dashboard (simulated data) |
| Business model | `#/business` | Lean Canvas, pricing, unit economics, alternatives, SDG |
| How it works | `#/about` | Architecture and 10-day build plan |

Run it locally (Node 20.19+ or 22):

```bash
cd web
npm install
npm run dev
```

Production build: `npm run build` (output goes to `web/dist`). To deploy on Vercel, set the Root Directory to `web`.

## 8. Rules compliance

See [`docs/COMPLIANCE.md`](docs/COMPLIANCE.md). In short: the repository was created on 3 December 2026, contains no backend, database or AI code before 11 December 12:00 PM, and uses the MIT licence.

## 9. Team

| Member | GitHub | Role |
|---|---|---|
| Jahid Hasan | [@jahidhasan75](https://github.com/jahidhasan75) | _role_ |
| Md. Masum Akondha | [@masumcit44](https://github.com/masumcit44) | AI / ML |
| _add member_ | | |

## 10. AI tools, APIs and open-source used

Rulebook section 7.2 requires this list. We keep it up to date.

| Tool | Used for |
|---|---|
| Claude Code (Anthropic) | Help with writing frontend code and documentation |
| React, Vite, TypeScript, Tailwind CSS, lucide-react | Frontend (MIT / ISC licences) |
| Google Fonts: Hind Siliguri, Inter | Bangla and Latin typefaces (OFL) |

The leaf images in the prototype are simple hand-coded SVG drawings, not photos and not AI-generated. The planned dataset, pretrained weights (if any) and APIs will be added here when the build starts.

## Licence

[MIT](LICENSE)

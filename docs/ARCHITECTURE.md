# Architecture

Status: **planned**. Nothing below is implemented before 11 December 2026, 12:00 PM (rulebook 5.3). This file is the single source for the architecture; the README, slides and the "How it works" page all use the same diagram.

## Principles

1. **Diagnosis runs on the phone.** No server is needed to screen a leaf, so the app works on weak rural networks and costs almost nothing per scan.
2. **Reject before you predict.** Bad input never reaches the classifier.
3. **Abstain honestly.** The model gives one of three answers, and "I am not sure" is a designed outcome, not a failure.
4. **Humans close the loop.** Uncertain cases go to officers. Their answers become reviewed training data.
5. **Privacy by default.** No names, phone numbers or GPS points. Upazila is the smallest location unit. Cases are shared only with per-case consent.

## Components

| # | Component | Technology | Notes |
|---|---|---|---|
| 1 | Farmer PWA | React, TypeScript, Vite, Tailwind CSS, service worker | Bangla first, large touch targets, voice playback |
| 2 | Input checks | Canvas / ImageBitmap in the browser | File type by magic bytes, size, brightness, blur (Laplacian variance), screen-photo warning |
| 3 | Rice-leaf model | PyTorch CNN, trained during the build window, exported to ONNX | 6 conditions plus a rice / not-rice gate |
| 4 | In-browser inference | ONNX Runtime Web (WASM, WebGPU when available) | Model cached for offline use |
| 5 | Trust layer | Temperature scaling, split conformal prediction | Prediction-set size decides confident / top-2 / not sure |
| 6 | API | FastAPI (Python) | Consented cases, officer replies, aggregated counts |
| 7 | Database | PostgreSQL | Cases, replies, district-week counts (k-anonymity threshold of 10) |
| 8 | Officer console | Same React app, officer role | Review queue, label, Bangla reply |
| 9 | Trend dashboard | Same React app, partner role | District-week counts and alert rule |

## Data flow

```mermaid
flowchart LR
  U[Phone camera] --> V[Input checks]
  V -- fail --> G[Bangla retake tip]
  V -- pass --> M[ONNX model in browser]
  M --> N{Rice leaf?}
  N -- no --> R0[Rejected]
  N -- yes --> C[Calibrated probabilities + conformal set]
  C --> D{Set size}
  D -- 1 --> R1[Confident: condition, next steps, voice]
  D -- 2 --> R2[Top-2 + retake]
  D -- 3 or more --> R3[I am not sure: 16123 / officer]
  R3 -. consent .-> API[FastAPI]
  API --> DB[(PostgreSQL)]
  DB --> O[Officer console]
  DB --> T[Trend dashboard]
  O -- reviewed label --> DS[(Reviewed dataset for retraining)]
```

## Evidence we will publish

- Macro-F1 and per-class recall on a frozen test split and on an external, unseen-source set
- Expected calibration error before and after temperature scaling, and a risk-coverage curve
- Non-rice rejection rate on a held-out set of other leaves and objects
- Model size, load time and inference time on a low-end Android phone
- Failure cases, including bad ones

## Known risks

| Risk | Mitigation |
|---|---|
| Accuracy drops on new districts, phones or light | External test set, abstention, expert review, publish both numbers |
| Farmers read a result as a treatment order | No pesticide names or doses; "talk to an officer" action; comprehension test |
| Low smartphone access in villages | Assisted scanning at UDCs and by NGO field staff |

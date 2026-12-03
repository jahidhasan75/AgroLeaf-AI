# 10-day build plan (11-20 December 2026)

Rulebook 5.2: commits on at least 8 of the 10 days, and every member who writes code pushes from their own GitHub account. We commit small pieces every day, never one bulk upload.

| Day | Date | Work | Done when |
|---|---|---|---|
| 1 | 11 Dec (from 12:00 PM) | Repo structure for `ml/` and `api/`; data download script; frozen train / validation / external test splits | Split manifest committed |
| 2 | 12 Dec | Training script; first baseline run on Kaggle GPU | Baseline metrics logged |
| 3 | 13 Dec | Improved model plus rice / not-rice gate; experiment log | Best run chosen on validation only |
| 4 | 14 Dec | Temperature scaling, conformal thresholds, ONNX export, browser inference | Same output in Python and browser |
| 5 | 15 Dec | Input checks and 3-state decision wired into the farmer app | All 5 outcomes work with real photos |
| 6 | 16 Dec | FastAPI + PostgreSQL: cases, consent, officer replies | Officer can answer a real case |
| 7 | 17 Dec | Trend dashboard from real counts, k-anonymity threshold, alert rule | Dashboard reads the database |
| 8 | 18 Dec | Bangla voice, offline mode, low-end phone benchmark | Works in airplane mode after first load |
| 9 | 19 Dec | Tests, evidence report (metrics, calibration, failures) | CI green, report in `docs/` |
| 10 | 20 Dec (until 11:59 PM) | Field test with farmers / officer, fixes, demo rehearsal | Demo script timed at 8 minutes |
| Demo Day | 21 Dec | 10:00 AM-12:30 PM polish only; code freeze at 2:00 PM | |

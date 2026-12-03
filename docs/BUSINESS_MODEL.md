# Business model and Lean Canvas

All prices and numbers are **hypotheses** to be tested in the pilot. No revenue is claimed.

## Lean Canvas

| Block | Content |
|---|---|
| Problem | Late or wrong diagnosis of rice leaf disease; about 1 field officer per 1,300 farm households; dealer advice pushes unneeded chemicals; no app we reviewed publicly says "not sure" and hands the case to an officer |
| Customer segments | Users: smallholder rice farmers (free). Payers: DAE and NGO extension programmes, cooperatives, agri-insurers. Early adopters: young farmers, UDC entrepreneurs, NGO field staff |
| Unique value proposition | Bangla rice leaf screening that rejects bad photos, gives a calibrated answer and hands uncertain cases to a human expert |
| Solution | Input checks; on-device model with 3 honest answers; officer console and 16123 hand-off; anonymised trend dashboard |
| Channels | DAE upazila officers (pilot); NGO field staff; Union Digital Centre "scan days"; Facebook farmer groups and YouTube demos |
| Revenue streams | Extension licence per upazila / programme; Pro tier; trend data subscription; grants and CSR for the pilot |
| Cost structure | Model training (free GPU tiers), static hosting, small API and database, Bangla voice recording, field validation, team after year 1 |
| Key metrics | Scans per active farmer per season; share of uncertain cases resolved by an expert; expert agreement on confident answers; paying upazilas and partners |
| Unfair advantage | Reviewed Bangla case data grows with every officer answer; abstention design that officers can trust |

## Pricing

| Plan | Price | Who pays | Includes |
|---|---|---|---|
| Farmer | Free | Nobody | Screening, Bangla voice, next steps, 16123 / officer hand-off |
| Pro | BDT 299 / month | Cooperatives, agronomists, advisers | Batch scans, case history, export |
| Extension licence | BDT 60,000 / upazila / year | DAE projects, NGOs, development programmes | Officer console, SMS replies, training, upazila dashboard |
| Data partner | BDT 25,000 / month | Agri-insurers, researchers | Anonymised district trends, outbreak alerts, quarterly report |

## Unit economics (estimates)

| Item | Estimate |
|---|---|
| Server cost per scan | about BDT 0 (inference on the phone) |
| Hosting, API and database per 1,000 active farmers | about BDT 600 / month |
| Active farmers covered by one upazila licence | about 2,000 |
| Licence revenue per farmer reached | about BDT 30 / year |
| Year-2 cost base | about BDT 30 lakh / year (4-person team, hosting, SMS, field visits) |
| Break-even | about 25 upazila licences (BDT 15 lakh) plus 5 data partners (BDT 15 lakh) = BDT 30 lakh / year |

## Market size (estimates)

| | Size | Basis |
|---|---|---|
| TAM | about BDT 3 crore / year | All 495 upazilas × BDT 60,000 licence |
| SAM | about BDT 90 lakh / year | ~150 rice-heavy upazilas with DAE / NGO projects |
| SOM (year 2) | about BDT 30 lakh / year | 25 upazilas + 5 data partners |

TAM and SAM count licence revenue only; Pro and data subscriptions come on top. All figures will be replaced with pilot data.

## Go-to-market

| When | Step | Exit check |
|---|---|---|
| 0-3 months | Grant-funded pilot in 2 upazilas with DAE officers; 10-20 farmer usability tests; 2-3 expert reviews | 2 support letters; expert agreement measured |
| 3-12 months | First paid NGO / project licences; UDC scan days; agreed 16123 referral protocol | 3 paying programmes |
| Year 2 | 25+ upazilas; data partners; more crops on the same trust stack | Break-even |

## 90-day pilot budget (estimate)

About BDT 80,000 (range 60,000-120,000): partner letters and ethics (5,000), validation study (25,000), field-ready build and voice (10,000), live pilot with officers and UDCs (30,000), evaluation and report (10,000).

# Rules compliance (AETHERMIND 2026 rulebook)

| Rule | Section | How we comply |
|---|---|---|
| Public repo created on or after 25 Nov 2026 | 3.2, 5.3 | Repository created on 3 Dec 2026 |
| Before 11 Dec 12:00 PM only a static frontend mockup and docs | 3.2, 5.3 | `web/` is a static React prototype with scripted sample data. No backend, database, API integration or AI / ML code is in the repo |
| No old projects or bulk upload of pre-written code | 5.3 | All code is written fresh in this repo. Lessons and ideas from our earlier hackathon entry are reused, not code. Earlier "AgroLeaf AI" entries share only the name and idea; no code was copied |
| Commits on at least 8 of 10 build days, each coder from their own account | 5.2 | Daily plan in `BUILD_PLAN.md`; every member commits from their own GitHub account |
| Open-source licence | 7.1 | MIT (`LICENSE`) |
| List AI tools, outside APIs and open-source tools in README | 7.2 | README section 10 |
| Label fully AI-generated images or video | 7.2 | No AI-generated images are used. Any AI-made media in the video or deck will carry a visible label |
| Not a basic AI wrapper | 7.2 | Own model, own input checks, own calibration and abstention logic, own officer workflow |
| Named SDG target with measurable indicators | 2.0 | Targets 2.3 and 2.4 with indicators in README section 5 |

## Browser features used by the static prototype

The prototype stays inside the "static frontend mockup or frontend-only UI prototype" allowed by rulebook 3.2 and 5.3:

- **No server, database, outside API or AI model.** Every result comes from a fixed sample table in `web/src/lib/store.ts`.
- **Browser storage (`localStorage`)** keeps the demo's scans, cases, replies, feedback and language choice on the visitor's own device. It is not a database schema and nothing leaves the browser.
- **Browser speech (`speechSynthesis`) and share (`navigator.share`)** are built into the browser. They are not outside APIs and send no data to us.
- **Uploaded photos** stay in memory as a browser blob URL and are never sent anywhere or stored.

If the organisers read any of these as not allowed, they can be removed without changing the flow.

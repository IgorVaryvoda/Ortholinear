# 90-Day 10x Traffic & iOS Install Plan

Created: December 14, 2026 (synthesized from codebase audit + Neon `xhigh` consultation).

## Guiding Principle: 80/20 Focus
Do not run six full growth campaigns simultaneously. Ship a **Week 1 cross-portfolio hygiene sweep** across all six indie apps/sites to stop immediate conversion leaks, then dedicate **80% of Days 8–60** to the two properties sitting on top of glaring artificial bottlenecks:
1. **Ortholinear (`id6808996711`)** — primary **iOS install & $9.99 Pro** engine (45% effort).
2. **Earth Roulette (`id6449232498`, `earthroulette.com`)** — primary **web SEO & iOS spillover** engine (35% effort).

Feature freeze on net-new Ortholinear keyboard features for 60 days (allow only `requestReview`, setup UX polish, Layout Workshop deep links, and bug fixes) until installs 5x.

---

## Portfolio Triage

| Priority | Product | App Store ID | Primary 90-Day Lever | Effort |
| :--- | :--- | :--- | :--- | :--- |
| **#1A** | **Ortholinear** | `6808996711` | `en-US`/`en-GB`/`en-CA`/`en-AU`/`es-MX` ASO overhaul, reordered search-triad screenshots + iPad uploads, 3 organic keyword-mapped CPPs, privacy-safe `requestReview`, `varyvoda.com/ortholinear/` + `.ortholayout` gallery, 5 community drops | **45%** |
| **#1B** | **Earth Roulette** | `6449232498` | Prune ~42k thin AI place pages + tech SEO fixes + fast `/random-*-generator` landing pages (lifting `/countries` from 0.3% CTR), Smart App Banner + post-spin iOS CTA, 10 ASC locales | **35%** |
| **#2** | **Press for iPhone** (+ `imageguide.dev`) | `6814991311` | Bridge `imageguide.dev` iOS/HEIC/compression guides → Press, fill blank `fr-CA` + add `en-GB`/`en-CA`/`en-AU`, 2 organic CPPs (Compressor vs. Cleaner) | **8%** |
| **#3** | **Stitch Puzzle** (+ `stitch-charts`) | `6819591230` | Smart App Banner + inline CTA on `/stitch-puzzle/` and `/stitch-charts/`, `requestReview`, 10 ASC locales, 15–20 Pinterest pins linking to printable DMC charts | **6%** |
| **#4** | **BudJet** (`budjet.app`) | *(verify in ASC)* | Fix P0 blog canonical bug + unsupported homepage claims, Smart App Banner, `requestReview` on 3rd receipt scan, `es-MX`/`en-GB`/`pt-BR`/`ja` ASO; wait for GSC before new content | **4%** |
| **#5** | **SlovoCard** (`slovocard.com`) | *(verify in ASC)* | Smart App Banner on `/words`/`/phrases`/`/patterns`/`/collocations`, `requestReview` on 3rd SRS session, `de-DE`/`en-GB`/`hr`/`es-MX` ASO | **2%** |

---

## Ortholinear Experiment & Attribution Tracker

Strict privacy rule: **never** add third-party analytics SDKs or request Full Access (`RequestsOpenAccess = false`). Measure natively via App Store Connect App Analytics + Campaign Links (`?ppid=<CPP>&pt=<PROVIDER_TOKEN>&ct=<BUCKET>&mt=8`).

Keep campaign tokens consolidated into **8–10 clean buckets** (Apple suppresses buckets with <5 downloads):
- `web_banner` — Safari Smart App Banner on `varyvoda.com/ortholinear/`
- `web_cta` — Primary CTA & non-Safari iOS banner on `varyvoda.com/ortholinear/`
- `layouts` — `.ortholayout` gallery pages (`varyvoda.com/ortholinear/layouts/`)
- `hn` — Hacker News technical post (*offline swipe-typing keyboard with `RequestsOpenAccess = false`*)
- `reddit_mech` — `r/olkb`, `r/ErgoMechKeyboards`, `r/colemak`, `r/dvorak`
- `reddit_privacy` — `r/privacy`, `r/PrivacyGuides`, Mastodon `#privacy`
- `press_apple` — AppleVis submission + MacStories / TidBITS / Six Colors tips
- `ua_comm` — DOU.ua + Ukrainian tech Telegram channels
- `xpromo_press` — Cross-promotion from Press for iPhone Settings

### Organic Keyword-Mapped CPPs (Created in App Store Connect — December 14, 2026)
Account-wide Apple Provider Token: `pt=126383357`.
1. **CPP #1 — Ukrainian + English** (`ukrainian`, `ukrainian keyboard`):
   - `https://apps.apple.com/us/app/ortholinear-keyboard/id6808996711?ppid=3081b6d5-cef5-4314-b07c-8d6a2e3101a9&pt=126383357&ct=ua_comm&mt=8`
2. **CPP #2 — Private & Offline** (`private`, `offline`, `no full access`):
   - `https://apps.apple.com/us/app/ortholinear-keyboard/id6808996711?ppid=84b3d396-c2f6-44ea-aecb-f6543f6d0f26&pt=126383357&ct=hn&mt=8`
   - `https://apps.apple.com/us/app/ortholinear-keyboard/id6808996711?ppid=84b3d396-c2f6-44ea-aecb-f6543f6d0f26&pt=126383357&ct=reddit_privacy&mt=8`
3. **CPP #3 — Ergonomic & Alt-Layouts** (`colemak`, `dvorak`, `workman`, `ergonomic`, `custom`, `layout`):
   - `https://apps.apple.com/us/app/ortholinear-keyboard/id6808996711?ppid=7de0451a-6cc2-4371-b875-d9eeab63b4df&pt=126383357&ct=reddit_mech&mt=8`

### 90-Day Milestones
- [ ] **Days 1–7:** Ship Week 1 cross-portfolio hygiene sweep (Smart App Banners + non-Safari iOS fallback, `varyvoda.com/ortholinear/`, `ReviewRequester`, "More apps" in Settings, `imageguide.dev` → Press bridge, Press `fr-CA` + `en-GB`/`en-CA`/`en-AU`).
- [ ] **Days 8–21:** Validate US/GB/CA/UA keyword Search Popularity ($0 in Apple Ads Advanced), ship Ortholinear v0.8.0 (ASO overhaul, reordered `goldie` screenshots + iPad 13", 3 organic CPPs, `SetupView` visual walkthrough, `ReviewRequester`). Execute Earth Roulette Phases 1–3 + 10 ASC locales.
- [ ] **Days 22–45:** Launch `varyvoda.com/ortholinear/layouts/` (12–15 `.ortholayout` pages), run the 5 sequenced community drops, run $50–$100 Apple Ads Exact Match diagnostic on 15 keywords, run Stitch Puzzle localization + Pinterest seed.
- [ ] **Days 46–90:** Review weekly ASC Analytics + GSC trends, ship Ortholinear ASO Iteration #2 from Exact Match + CPP data, launch *Layout Workshop Starter Pack* In-App Event, double down only on channels with proven compounding lift.

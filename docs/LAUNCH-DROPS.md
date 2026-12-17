# Ortholinear v0.8.0 — 5 Sequenced Community Launch Drops

All links below route to the **3 live, Apple-approved Custom Product Pages (CPPs)** with your verified Apple Provider Token (`pt=126383357`) and clean `ct=` campaign buckets (≥5 downloads per bucket so Apple Analytics reports every channel cleanly).

Space drops **3–4 days apart** so you can cleanly isolate lift per channel in App Store Connect Analytics.

---

## Drop #1 (Day 1) — Hacker News & Lobsters
**Target URL (submit the essay, NOT the App Store link):**
`https://www.varyvoda.com/posts/offline-swipe-keyboard-without-full-access/`

**Title options:**
- `Building an offline, glide-typing iOS keyboard with RequestsOpenAccess = false` *(recommended — purely technical, zero fluff)*
- `What iOS takes away when a custom keyboard refuses Full Access`

**First-comment author note (post 2 minutes after submitting):**
> Author here. I built Ortholinear because I wanted larger straight-row keys on a smaller iPhone and proper Ukrainian without turning on Allow Full Access.
>
> The weirdest engineering surprise was how much *local* stuff `RequestsOpenAccess = false` blocks: no haptics, no click sounds, no writing back to the App Group container, and no knowing which app or chat you're typing in. The one-way `geometry.json` + monotonic reset counter + `UITextInputTraits` bucketing ended up being cleaner than I expected, and keeping StoreKit completely out of the keyboard extension kept the extension binary tiny.
>
> The core is MIT on GitHub (https://github.com/IgorVaryvoda/Ortholinear) and the `.ortholayout` gallery has 12 JSON layouts (including Colemak-DH, Dvorak, Workman, and Programmer Symbols): https://www.varyvoda.com/ortholinear/layouts/
>
> Happy to answer questions about UIInputViewController quirks, the 50 MB jetsam limit, or the DTW glide decoder.

*(Campaign attribution: essay footer links to CPP #2 Private & Offline with `pt=126383357&ct=hn&mt=8`.)*

---

## Drop #2 (Day 4) — Ergo / Alt-Layout Reddit (`r/olkb`, `r/ErgoMechKeyboards`, `r/colemak`, `r/dvorak`)
**Format:** Native 12-second screen recording (typing Colemak-DH on iPhone in straight ortholinear rows + Tokyo Night / Catppuccin Mocha sculpted keycaps + symbol flicks). Post the video natively to Reddit, then put details + links in the post body / first comment.

**Title (`r/olkb` / `r/ErgoMechKeyboards`):**
`I got tired of staggered QWERTY on my iPhone, so I built a straight-grid ortholinear iOS keyboard with Colemak-DH, Dvorak, Workman & shareable JSON keymaps (MIT core, no Full Access)`

**Body / First comment:**
> After years on ortholinear boards, going back to Apple's staggered keyboard on iOS felt awful. So I built **Ortholinear** for iPhone & iPad:
>
> - Straight equal-width rows, adjustable key height (36–88 pt), letter size, and gaps
> - Built-in **Colemak, Colemak-DH, Dvorak, Workman**, QWERTY, plus 15 languages
> - **Free Layout Workshop**: rearrange any key/long-press and import/export plain `.ortholayout` JSON files — glide typing and tap-only suggestions automatically adapt to your custom key positions
> - **Strict privacy:** `RequestsOpenAccess = false` (no network, no analytics, MIT core on GitHub)
> - Optional $9.99 one-time Pro (no subscription) adds 4-way flicks on every key, Catppuccin/Tokyo Night/Nord keycap sets, nav layer (word/line movement, `()` with cursor inside), and text expansions
>
> I put 12 starter `.ortholayout` files online (Colemak-DH, Dvorak, Workman, Programmer Symbols, One-Handed, Big Keys):
> https://www.varyvoda.com/ortholinear/layouts/colemak-dh-iphone/
>
> App Store (free): https://apps.apple.com/us/app/ortholinear-big-keys-keyboard/id6808996711?ppid=7de0451a-6cc2-4371-b875-d9eeab63b4df&pt=126383357&ct=reddit_mech&mt=8
> GitHub (MIT): https://github.com/IgorVaryvoda/Ortholinear
>
> If you build a better mobile keymap (especially a split/thumb-weighted or coding layout), PRs to `docs/layouts/` are very welcome.

---

## Drop #3 (Day 7) — Privacy Communities (`r/privacy`, `r/PrivacyGuides`, Mastodon `#privacy`)
**Title (`r/privacy`):**
`Why almost every third-party iOS keyboard asks for Full Access — and an MIT open-source one that works 100% offline without it`

**Body:**
> Most iOS keyboards (Gboard, SwiftKey, Typewise, Grammarly) request **Allow Full Access**, which grants network access to the keyboard process.
>
> I built **Ortholinear** with `RequestsOpenAccess = false` enforced by iOS itself:
> - Zero network requests from the keyboard extension (verifiable in iOS Settings and the MIT source)
> - No analytics SDKs, no accounts, no keystroke logging
> - Offline tap-only word suggestions & glide typing (nothing is ever auto-corrected unless you tap it)
> - Big equal-width keys in straight rows, 15 languages, Colemak/Dvorak/Workman, and a free Layout Workshop
> - Free core; optional one-time Pro unlock (no subscription) handled strictly in the containing app — StoreKit isn't even linked in the keyboard extension
>
> Technical write-up on how the offline sandbox works: https://www.varyvoda.com/posts/offline-swipe-keyboard-without-full-access/
> Source (MIT): https://github.com/IgorVaryvoda/Ortholinear
> App Store: https://apps.apple.com/us/app/ortholinear-big-keys-keyboard/id6808996711?ppid=84b3d396-c2f6-44ea-aecb-f6543f6d0f26&pt=126383357&ct=reddit_privacy&mt=8

---

## Drop #4 (Day 10) — Accessibility Directory (AppleVis) & Apple Indie Press

### A. AppleVis iOS App Directory Submission (`applevis.com/apps/ios`)
- **App Name:** Ortholinear: Big Keys Keyboard
- **App Store URL:** `https://apps.apple.com/us/app/ortholinear-big-keys-keyboard/id6808996711?pt=126383357&ct=press_apple&mt=8`
- **Price:** Free (Optional $9.99 one-time Pro unlock; all sizing, High Contrast theme, languages, and Layout Workshop are free)
- **Accessibility summary:**
  > Ortholinear is a native iPhone and iPad keyboard designed for larger touch targets and clear legibility. Keys sit in straight rows with adjustable height (36–88 pt), letter size (18–36 pt), spacing, a High Contrast theme, and an option to extend touch targets into the gaps between keys. Every key includes VoiceOver labels, shift state announcements, and alternative-character actions. It requires no Full Access (`RequestsOpenAccess = false`), runs 100% offline, and never auto-corrects words unless tapped. Downloadable 8-column and 9-column Big Keys `.ortholayout` files are free at https://www.varyvoda.com/ortholinear/layouts/big-keys-seniors/.

### B. 4-Sentence Email Pitch (MacStories / TidBITS / Six Colors / Daring Fireball)
**Subject:** Ortholinear: an iOS keyboard with 88 pt straight-row keys, no Full Access, and no subscription

> Hi [Name],
>
> I built **Ortholinear**, an open-source (MIT) iPhone and iPad keyboard for anyone frustrated by cramped keys on iOS: straight rows, equal-width touch targets up to 88 pt tall, 15 languages, Colemak/Dvorak/Workman, and a free Layout Workshop with shareable `.ortholayout` JSON files.
>
> Unlike almost every third-party iOS keyboard, it sets `RequestsOpenAccess = false` — offline glide typing, tap-only suggestions (zero forced autocorrect), and settings all work with zero network access and zero analytics. Everything essential is free, with an optional $9.99 one-time Pro unlock (flicks on any key, keycap colorways, navigation layer, text expansions) — never a subscription.
>
> Landing page & 12 free layouts: https://www.varyvoda.com/ortholinear/
> App Store: https://apps.apple.com/us/app/ortholinear-big-keys-keyboard/id6808996711?pt=126383357&ct=press_apple&mt=8
>
> Best,
> Igor Varyvoda

---

## Drop #5 (Day 14) — Ukrainian Tech & Diaspora (DOU.ua / Telegram)
**Title:** `Зробив відкриту українську клавіатуру для iPhone з великими рівними клавішами, без Full Access і без підписки`

**Post body:**
> Мене роками дратувала стандартна клавіатура iOS: на iPhone 15 Pro літери тісні, розмір змінити не можна, а українська має 12 вузьких клавіш у верхньому ряду.
>
> Тому я зробив **Ortholinear** (Swift 6, MIT open source, безкоштовна основа) — ортолінійну клавіатуру для iPhone та iPad:
>
> - **Рівні ряди й великі клавіші:** висота до 88 pt, розмір літер до 36 pt, плюс пресет «Українська широка» (11 клавіш у верхньому ряду — `ї` на довгому натисканні `і`, `ґ` на `г`, правильний апостроф `ʼ`).
> - **Автовиправлення помилкової розкладки:** набрали `ghbdsn` на англійській — клавіатура одним тапом пропонує `привіт ⇄` і перемикає мову.
> - **Свайп-набір (glide typing) та офлайн-підказки** українською й англійською, які ніколи не замінюють слова без вашого тапу.
> - **Без «Повного доступу» (`RequestsOpenAccess = false`):** розширення фізично не має доступу до мережі, нуль аналітики й трекінгу.
> - **Безкоштовний Layout Workshop:** можна переставити будь-які літери й поділитися розкладкою у `.ortholayout`. Опціональний Pro — разовий платіж $9.99 без підписки (фліки на всіх клавішах, теми кейкапів, навігація, текстові сніпети).
>
> App Store: https://apps.apple.com/us/app/ortholinear-big-keys-keyboard/id6808996711?ppid=3081b6d5-cef5-4314-b07c-8d6a2e3101a9&pt=126383357&ct=ua_comm&mt=8
> Широка українська розкладка (`.ortholayout`): https://www.varyvoda.com/ortholinear/layouts/ukrainian-wide/
> Код на GitHub (MIT): https://github.com/IgorVaryvoda/Ortholinear
>
> Буду радий фідбеку, особливо щодо українського словника та жестів!

# Portfolio Handoff & AI Ground Rules

> **Purpose:** Single source of truth for any AI working on this codebase. Read this file before making edits, and **append a dated entry under `## Handoff Log` after every change** so the next AI can pick up immediately with full context.

---

## 1. Workspace & Repository Paths

- **Root Workspace:** `/Users/ahaduddin/Documents/Ahad/Pine/Portfolio`
- **GitHub Remote:** `https://github.com/creart-commits/ahaduddin.com.git`
- **Branch / Deployment Map:**
  - `main` → Source repo + **Cloudflare Pages** (`https://ahaduddin.com/`) — root of `Portfolio V2` is served.
  - `gh-pages` → **GitHub Pages** (`https://ahaduddin.com/`) — contains the contents of `Portfolio V2/` at branch root (must preserve `CNAME` if present; exclude `rep/exp1/index.backup-*.html`).
  - `pattern-v1` → **Cloudflare Pages** (`https://pattern.ahaduddin.com/`) — contains the contents of `Pattern-Website/` at branch root (`index.html` + `artwork/`).

---

## 2. Key File Map

### Main Portfolio (`Portfolio V2/`)
- [Portfolio V2/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/index.html) — Live homepage (includes the `2 years at Pattern.` opening intro that morphs into the `Explore Two Years at Pattern here` pill next to `Explore Work`, and skips intro via `document.referrer` when returning from Pattern).
- [Portfolio V2/css/style.css](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/css/style.css) — Global stylesheet (Grandis font, glassmorphic navbar, hero/work/case-study layouts).
- [Portfolio V2/js/main.js](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/js/main.js) — Lenis + GSAP animations, hero variable-weight wave (`window.__triggerHeroWave` / `window.__exp1DeferFirstWave`), brand marquee, lightbox, and global `Escape`-to-go-back handler (`?v=70`).
- [Portfolio V2/js/pw.js](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/js/pw.js) & [Portfolio V2/js/pw-data.js](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/js/pw-data.js) — Work page project overlay/circle-wipe viewer + project dataset (`PW_DATA`).
- [Portfolio V2/work/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/work/index.html) — Work index with tabs (`All`, `Amazon & E-Com`, `AI & Automations`, `Branding & Web Design`, `Pre AI`, `AI Generation`).
- `Portfolio V2/work/<slug>/index.html` — Individual case study pages (e.g., `amazon-variation-builder/`, `aplus-compliance-checker/`, `alpino/`, etc.).
- [Portfolio V2/about/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/about/index.html), [Portfolio V2/contact/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/contact/index.html), [Portfolio V2/404.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/404.html).
- [Portfolio V2/rep/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/rep/index.html) — Password-gated (`123`) archives & experiments (`rep/v2/` = Pattern V1 archive, `rep/exp1/` = Experiment 1 staging).
- `Portfolio V2/assets/` — Images, logos (`assets/logos/`), case study screenshots (`assets/work/<slug>/`), and fonts.

### Pattern Microsite (`Pattern-Website/`)
- [Pattern-Website/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Pattern-Website/index.html) — `https://pattern.ahaduddin.com/`. Includes `#backToMain` (`Esc to Main Site`, `13px Arial` in `#009BFF`, collapsing smoothly to a `40×40` round `×` on scroll), `Scroll to explore ↓`, `history.scrollRestoration = 'manual'`, `.browsing` navbar layout (`#identity` hidden, `#review` on right), and clean `document.referrer` + `sessionStorage` return sync.
- `Pattern-Website/artwork/` — Artwork assets (`000.jpg`–`112.jpg`).

---

## 3. Ground Rules for Any AI Working Here

1. **Always maintain this `HANDOFF.md`:**
   - Before ending your session, append a short entry under `## Handoff Log` listing: **Date/Time**, **What changed (files & behavior)**, **Localhost/Live verification status**, **Commit SHAs pushed (`main`, `gh-pages`, `pattern-v1`)**, and **Any open TODOs**.
2. **Test on localhost before pushing live:**
   - `Portfolio V2` server: `python3 -m http.server 8088 --directory "Portfolio V2"` → `http://localhost:8088/`
   - `Pattern-Website` server: `python3 -m http.server 8089 --directory "Pattern-Website"` → `http://localhost:8089/`
3. **Keep URLs clean (no query strings):**
   - Never add `?skipIntro=1` or `?return=...` to visible URLs. Cross-site return between `ahaduddin.com` and `pattern.ahaduddin.com` relies on `referrerpolicy="unsafe-url"` + `document.referrer` + `sessionStorage`.
4. **Do not alter the Pattern `#trim` SVG stroke:**
   - Keep `<svg id="trim" aria-hidden="true"><rect x="1" y="1" width="99.85%" height="99.8%" rx="22" pathLength="1000"/></svg>` without a `viewBox` so `stroke-width: 2` stays a crisp `2px` hairline.
5. **Preserve typography, performance, and copy quality:**
   - Use the **Grandis** font across `Portfolio V2` (except the main hero display headline).
   - Keep `Portfolio V2/index.html` lightweight (`~36 KB` — do not inline `Pattern-Website`'s PDF or `PW_DATA`).
   - Write direct, human copy — **no AI-slop filler words** (e.g., avoid "zero fluff", "delve", "seamless synergy", etc.).
6. **Keep `main`, `gh-pages`, and `pattern-v1` in sync when deploying:**
   - `main` deploys to Cloudflare (`ahaduddin.com`); `gh-pages` deploys to GitHub Pages (`ahaduddin.com`); `pattern-v1` deploys to `pattern.ahaduddin.com`.
   - If editing `Portfolio V2/js/main.js` or `Portfolio V2/css/style.css`, bump the `?v=...` query param in the HTML files so browsers don't serve stale cache.

---

## 4. Handoff Log

### 2026-12-19 — Current State (Clean & Live)
- **Commits:**
  - `main`: `52cac72` (also includes `d072650` promoting `exp1` to `Portfolio V2/index.html`, `57ce9d8` clean referrer URLs & `2.15s` intro hold, `980d0ca` `2px` `#trim` fix)
  - `gh-pages`: `bc08599` (synced with `Portfolio V2/`)
  - `pattern-v1`: `2c8bb2e` (synced with `Pattern-Website/`)
- **Recent work completed:**
  - Promoted `exp1` (`36 KB`, `2.15s` Pattern intro → fluid `580ms` pill morph → `Explore Two Years at Pattern here` next to `Explore Work` → triggers first hero wiggle on dock) to `Portfolio V2/index.html`.
  - Wired clean-URL round-trip (`ahaduddin.com` ↔ `pattern.ahaduddin.com`) via `referrerpolicy="unsafe-url"` + `document.referrer` + `sessionStorage`.
  - Added global `Esc` back navigation in `Portfolio V2/js/main.js?v=70` across all 33 HTML files.
  - Updated `Pattern-Website/index.html` with `Esc to Main Site` (`13px Arial`, `#009BFF`) collapsing to `40×40` `×` on scroll, `Scroll to explore ↓`, `scrollTo(0, 0)` on load, and `.browsing` navbar layout.
  - Added **Amazon Variation Builder** (`work/amazon-variation-builder/`, `assets/work/amazon-variation-builder/`, `work/index.html` TAB 02, `js/pw-data.js`).
- **Open TODOs:** None.

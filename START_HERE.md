# START HERE — Master AI Context, Architecture & Deployment Guide

> **For every new chat / AI tool:** Read this file completely before touching any code.  
> **MANDATORY RULE 1 (Identify Your Chat/Block):** Every chat **must** identify itself by its block name (e.g., `NAV`, `HERO`, `THEME`, `WORK`, `LIGHTBOX`, `EXPERTISE`, `FOOTER`, `PATTERN`, `MASTER`) on every log entry in **Section 7** of `START_HERE.md` and in `HANDOFF.md` (format: `### YYYY-MM-DD — [CHAT_NAME] Title`).  
> **MANDATORY RULE 2 (Log After Every Deployment):** After **every deployment**, update **Section 1 (Latest Deployment Status)** and append a row to **Section 7 (Deployment Log)** in this master `START_HERE.md` (and log in `HANDOFF.md`), then commit `START_HERE.md` + `HANDOFF.md` to `main`.  
> **Goal:** Every single-block chat should understand the **entire project** — not just which file to edit, but **why** the portfolio, microsite, hosting, REP staging, cursors, overlays, and assets are architected the way they are.

---

## 1. Latest Deployment Status (Keep Updated Every Session)

- **Last Updated:** 2027-01-01
- **Live Branch Heads (`https://github.com/creart-commits/ahaduddin.com.git`):**
  - `main`: `25ae91d` (plus this doc sync) — Cloudflare Pages (`https://ahaduddin.com/`, serves `Portfolio V2/`)
  - `gh-pages`: `9c14b3a` — GitHub Pages (`https://creart-commits.github.io/ahaduddin.com/`, mirrors `Portfolio V2/` at root + self-contained `/pattern/`)
  - `pattern-v1`: `b40701f` — Cloudflare Pages (`https://pattern.ahaduddin.com/`, serves `Pattern-Website/` at root)
- **Current Asset Cache Versions (53 HTML files = 52 non-REP pages + `rep/expertise/index.html`):**
  - `style.css?v=153`
  - `main.js?v=88`
  - `pw.js?v=37`
  - `pw-data.js?v=19`
  - `expertise.css?v=4` & `expertise.js?v=2` (used only in `rep/expertise/index.html`)
- **Active Feature State:**
  - **Homepage (`Portfolio V2/index.html`):** `2.15s` Pattern intro → `580ms` morph into `#exp1HeroPill` (`Explore Two Years at Pattern here`) next to `Explore Work` → triggers first hero wiggle (`window.__triggerHeroWave`) → 30-brand logo marquee → **3×3** Recent Amazon Projects grid (9 cards) → looping client testimonials → Selected Work rows → 4-item `.v2-acc-sec` accordion → Footer.
  - **Oval Expertise Block:** Hidden from main homepage; lives at `Portfolio V2/rep/expertise/index.html` (**REP → Currently working on → Expertise Block**).
  - **Day/Night Theme Toggle:** Layered SVG Sun (core + 8 staggered rays) & Moon (crescent + 2 twinkling stars) in `.v2-pill-theme`, triggering a feathered 760ms `document.startViewTransition` (`[data-theme="light"]` warm curd-white canvas + charcoal/orange-gradient accents).
  - **Mobile (`<= 780px`):** `.v2-head` navbar is fixed at the **top** (`top:max(12px,env(safe-area-inset-top))`), `.v2-drawer` opens below it (`top:calc(70px + env(safe-area-inset-top))`), `.v2-lb-bar` stacks caption above centered single-line pills. On mobile (`<= 800px` / `<= 820px`), project details in `.pw-ov__info` and `.v2-case-sticky` collapse by default behind an inline `"See all project details"` toggle with a fluid `0fr → 1fr` CSS Grid transition.
  - **Untouched / Ignored Local Items:**
    - `Portfolio V3/` is untracked experimental work — **ignore it completely**.
    - Uncommitted `Pattern-Website/index.html`, `Pattern-Website/artwork/cursor.svg`, and `Portfolio V2/assets/cursor.svg` may exist in the working tree from an earlier local experiment — **do not stage or push them** unless explicitly asked.

---

## 2. Why the Project Is Set Up the Way It Is (Full Context)

### A. Two-Site Concept (`Portfolio V2/` + `Pattern-Website/`)
- **`Portfolio V2/`** is Ahad Uddin's main portfolio (`ahaduddin.com`, Senior Designer & Art Director, Lamka / Pune — covering Brand Identity, Web Design, AI & Figma Production Tools, and 70+ Amazon/e-commerce brands).
- **`Pattern-Website/`** is a dedicated 2-Year Review microsite (`pattern.ahaduddin.com`) showcasing Ahad's work at Pattern with a dot-matrix canvas, a `2px` `#trim` border hairline, and 26 Pattern deliverables.
- **How they connect seamlessly:**
  - When a user lands on the main homepage (`Portfolio V2/index.html`), it plays a `2.15s` `"2 years at Pattern."` intro (`#pattern-root`), then morphs that surface into the `#exp1HeroPill` (`Explore Two Years at Pattern here`) right beside `Explore Work`, and triggers the first hero text wiggle.
  - **Why `Portfolio V2/index.html` must stay ~36 KB:** Earlier attempts stacked the entire `Pattern-Website/` DOM/PDF into `index.html`, which made loading slow. Now `Portfolio V2/index.html` only holds the lightweight `#pattern-root` shell; clicking `#exp1HeroPill` expands a matching transition surface and navigates cleanly to `Pattern-Website/`.
  - **Clean-URL Round-Trip (no `?skipIntro=1` in live links):** When the user closes Pattern (`Esc` key or clicking `Esc to Main Site` / `×`), `Pattern-Website` navigates back to the main portfolio. The main portfolio detects `document.referrer` (from `pattern.ahaduddin.com`, `/ahaduddin.com/pattern/`, or `localhost:8089`) using `referrerpolicy="unsafe-url"` + `sessionStorage` and **skips the intro** automatically, landing straight on the hero with the pill docked.

### B. Why Hosting Has Three Branches (`main`, `gh-pages`, `pattern-v1`)
1. **Cloudflare Pages — Production (`ahaduddin.com` & `pattern.ahaduddin.com`):**
   - `main` branch → Cloudflare Pages serves `Portfolio V2/` at `https://ahaduddin.com/`.
   - `pattern-v1` branch → Cloudflare Pages serves `Pattern-Website/` at `https://pattern.ahaduddin.com/`.
   - On Cloudflare, `Portfolio V2/index.html` links `#exp1HeroPill` to `https://pattern.ahaduddin.com/`, and `Pattern-Website/index.html` links back to `https://ahaduddin.com/`.
2. **GitHub Pages — Self-Contained Mirror (`https://creart-commits.github.io/ahaduddin.com/`):**
   - `gh-pages` branch mirrors `Portfolio V2/` at its **branch root** (not inside a `Portfolio V2/` subfolder) and lives under the `/ahaduddin.com/` subpath.
   - Because GitHub Pages doesn't serve a separate `pattern.ahaduddin.com` subdomain, `gh-pages` keeps a **self-contained copy of `Pattern-Website/` inside `/pattern/`** (`pattern/index.html` + `pattern/artwork/`).
   - On `gh-pages`:
     - Root `index.html` detects `github.io/ahaduddin.com` and routes `#exp1HeroPill` to `/ahaduddin.com/pattern/`.
     - `pattern/index.html` routes `Esc` / `Esc to Main Site` / `×` back to **`/ahaduddin.com/`** (keeping the user on GitHub Pages, **never** jumping out to Cloudflare's `https://ahaduddin.com/`).
   - **Critical rule:** Whenever syncing `Portfolio V2/` to `gh-pages`, you **must** exclude `pattern/` and `CNAME` from `rsync --delete` and patch `gh-pages`'s `index.html` Pattern link (see Section 6).

### C. Why `REP` (`Portfolio V2/rep/`) Exists
- `Portfolio V2/rep/index.html` is Ahad's password-gated staging/archive area (a client-side convenience gate — **note:** never commit/expose the password in `HANDOFF.md` or automated connector tools).
- Sub-routes inside `rep/`:
  - `rep/v2/` — **Pattern V1** archive.
  - `rep/exp1/` — **Experiment 1** (the original staging build of the Pattern-intro-to-pill homepage before promotion to root; keep `rep/exp1/index.html` in sync with `Portfolio V2/index.html` changes).
  - `rep/exp2/` — **Experiment 2 · Scroll Rail** (scroll-rail prototype).
  - `rep/expertise/` — **Expertise Block** (the 5-node scroll-driven oval Expertise section, parked here out of the live homepage until Ahad wants it promoted).

### D. Why Pointers, Overlays, Grids & Assets Are Built This Way
- **Glass Cursor (`assets/glass-pointer.svg`):** Desktop uses an inverting glass pointer (`main.js`), a 4-point idle star after inactivity, and a playful `"I am here"` pill after 4 rapid direction reversals.
- **Work Overlay Viewer (`pw.js` + `pw-data.js`) vs. Standalone Pages:**
  - Every project has a static SEO/direct URL at `Portfolio V2/work/<slug>/index.html`, **and** when clicked from `Portfolio V2/work/index.html`, `pw.js` intercepts `a.v2-proj[href*="../work/"]` to open a fast circular-wipe overlay (`?open=<slug>`) with a sticky left metadata sidebar (`Format`, `Platform`, `Role`, `Tools`, `About`) and right-hand visuals.
  - **Exception:** `All AI Images` (`ai-all-images/`) is intentionally bypassed in `pw.js` so clicking it opens `/work/ai-all-images/` directly as a standalone full-width 42-image gallery with **no sidebar**.
- **Deliverable Layout Conventions:**
  - **A+ & Storefronts** (`Wilton A+`, `Superfeet Storefront`, `Solsprings`, `ThriveOn`, etc.) render as one tall seamless stitched image (`Wilton-Aplus-Full.webp` `1900×4700`, `Superfeet-Storefront-Full.webp` `1900×7504`) with `0px` gaps.
  - **Image Stacks (`IS Panels`)** render the overview image on top, followed by single panels in a **2×2 grid** (`is-2col` in `pw.js`, `.v2-mod-grid--2col` on standalone pages).
  - **Brand Stories (`Brand Story Cards`)** render Overview + Background at top, followed by cards in a **3×3 grid** (`bs-3col` in `pw.js`, `.v2-mod-grid--3col` on standalone pages).
- **Raw Assets vs. Web Assets (`PortfolioData/` vs. `Portfolio V2/assets/`):**
  - `/Users/ahaduddin/Documents/Ahad/PortfolioData/` holds original lossless Figma/AI exports (never committed).
  - `Portfolio V2/assets/` holds web-optimized WebP/JPEG derivatives (e.g., 800px-wide WebP card thumbnails, `1900px` case-study sheets, transparent SVG/PNG brand logos).

---

## 3. Workspace, Servers & Design System

- **Root Workspace:** `/Users/ahaduddin/Documents/Ahad/Pine/Portfolio`
- **Local Preview Servers:**
  - `Portfolio V2`: `python3 -m http.server 8088 --directory "Portfolio V2"` → `http://localhost:8088/` (`?skipIntro=1` skips homepage intro)
  - `Pattern-Website`: `python3 -m http.server 8089 --directory "Pattern-Website"` → `http://localhost:8089/`
- **Typography & Theme Tokens (`Portfolio V2/css/style.css`):**
  - UI/body font: **Grandis**; navbar signature `.v2-pill-name`: **Smooch**; display/accents: **Inter** / **Caveat**.
  - Dark theme (`html[data-theme="dark"]`): dark canvas, `#f4ff54` lime `--primary`.
  - Light theme (`html[data-theme="light"]`): warm curd-white canvas, charcoal & orange-gradient accents (`--accent-gradient: linear-gradient(135deg,#e88340 0%,#f1a248 100%)`, `--accent-text` dark orange for small labels/slashes).
  - Early `<script>` in every HTML `<head>` reads `?theme=` or `localStorage.getItem('v2-theme')` before paint to prevent theme flash.

---

## 4. Block-by-Block Technical Map (Architecture Only — Current State Lives in Section 1)

| Block / Feature | Files & Selectors | Permanent Invariants & Gotchas |
|---|---|---|
| **Navbar & Mobile Drawer** | `Portfolio V2/css/style.css` (`.v2-head`, `.v2-pill-nav`, `.v2-drawer`, mobile media query), `Portfolio V2/js/main.js`, HTML `<header>` + `.v2-drawer` across all pages | Keep `.v2-head`, `.v2-drawer`, `.v2-foot`, and `expertise.css` mobile offsets consistent whenever mobile nav placement changes. |
| **Day/Night Theme Toggle** | `Portfolio V2/js/main.js` (`.v2-pill-theme`, `.v2-theme-ico` SVG), `Portfolio V2/css/style.css` (`.v2-sun`, `.v2-moon`, `v2-theme-page-reveal`) | 8-ray Sun + Moon with 2 stars; feathered 760ms `document.startViewTransition` from click coordinates; respects `prefers-reduced-motion`. |
| **Pattern Intro & Hero Pill** | `Portfolio V2/index.html` (`#pattern-root`, `#trim`, `#exp1HeroPill`, `patternBase`), `Portfolio V2/rep/exp1/index.html` | Keep `#trim` without `viewBox` (`2px` hairline). Keep `index.html` ~36 KB. Preserve `patternBase` branching for `localhost` / `gh-pages` / `ahaduddin.com`. |
| **Brand Logo Slider** | `Portfolio V2/index.html` (`.v2-brands-track`), `Portfolio V2/assets/logos/*.svg|png`, `Portfolio V2/css/style.css` (`.v2-brand-logo`) | 30 logos + 12 `aria-hidden="true"` duplicates. CSS applies `brightness(0) invert(1)` / `brightness(0)` — all logos **must** have transparent backgrounds (no white/colored boxes). |
| **Recent Amazon 3×3 Grid** | `Portfolio V2/index.html` (`.v2-proj-grid`), `Portfolio V2/rep/exp1/index.html`, `Portfolio V2/css/style.css` (`.v2-proj-grid`, `.v2-proj`) | 9 cards (`ThriveOn`, `Goodyear`, `EltaMD`, `The North Face`, `Great Lakes Wellness`, `ROH by NAK Hair`, `Superfeet`, `GAT Sport`, `Ethora`). `.v2-proj` **must** keep `contain-intrinsic-size: auto 360px` (never fixed `420px` width). |
| **Client Testimonials** | `Portfolio V2/index.html` (inline `<style>` + `<script>` for `.client-feedback`), `Portfolio V2/css/style.css` (`.client-feedback*`) | Cards cloned in JS for seamless loop; light mode uses white cards + charcoal borders with edge mask disabled. |
| **Expertise (Live vs. REP)** | Live: `Portfolio V2/index.html` (`.v2-acc-sec`). REP: `Portfolio V2/rep/expertise/index.html`, `css/expertise.css`, `js/expertise.js` | Oval Expertise lives in `rep/expertise/` until user asks to promote it. |
| **Work Page, Overlays & `All AI Images`** | `Portfolio V2/work/index.html`, `js/pw.js`, `js/pw-data.js`, `work/ai-all-images/index.html`, `work/<slug>/index.html` | `tab-all` (45 cards) excludes AI tabs; `tab-05` has only `All AI Images`. Pure brand names on cards/headers; project type in `.v2-eyebrow`. Mobile collapses details behind inline `"See all project details"` (`0fr → 1fr`). |
| **Lightbox (`.v2-lb`)** | `Portfolio V2/css/style.css` (`.v2-lb*`), `Portfolio V2/js/main.js` (`collectLb()`, capture `Escape`), `Portfolio V2/js/pw.js` (`data-zoomable`) | `z-index: 5000`. Capture-phase `Escape` closes `.v2-lb` before `.pw-ov` or global back. Mobile stacks caption above centered single-line pill buttons. |
| **Footer & Legal/Contact** | `Portfolio V2/css/style.css` (`.v2-foot*`), `<footer>` in HTML pages, `Portfolio V2/contact/index.html`, `Portfolio V2/about/index.html` | Footer links animate centered `//` slashes on hover (except large email). Contact tested down to `320×568`. |

---

## 5. Mandatory Rules Before Finishing Any Edit

1. **Syntax check:** Run `node --check` on any edited `.js` file.
2. **Cache-bust:** If `Portfolio V2/css/style.css`, `main.js`, `pw.js`, `pw-data.js`, `expertise.css`, or `expertise.js` changed, bump `?v=NNN` across all 51 HTML files (`Portfolio V2/` non-REP + `rep/expertise/index.html`).
3. **Verify on localhost (`http://localhost:8088/`):**
   - Test desktop (`1440×900`) and mobile (`390×844` / `320×568`) in **both** Dark and Light themes.
   - Verify `document.documentElement.scrollWidth <= window.innerWidth`, `0` failed network requests, and `0` broken visible images.
4. **Copy quality:** Direct, human copy — zero AI-slop words ("delve", "elevate", "seamless synergy", etc.).
5. **Update master docs after every deployment (MANDATORY):** Always update **Section 1 (Latest Deployment Status)** and append a dated entry to **Section 7 (Deployment Log)** in `START_HERE.md`, plus append to `## 4. Handoff Log` in `HANDOFF.md`, and commit those doc updates to `main` right after pushing.
6. **Only push when asked** (or when the user says push/publish/deploy live).

---

## 6. Exact Deployment Commands (`main` + `gh-pages`)

Never overwrite `gh-pages`'s `CNAME` or `/pattern/` directory, and always patch `gh-pages` root `index.html` to route Pattern to `/ahaduddin.com/pattern/`.

```bash
# 1. Stage only intended Portfolio V2/ + HANDOFF.md + START_HERE.md files, commit, and push main
git push origin main

# 2. Sync Portfolio V2/ to gh-pages safely
rm -rf /tmp/gh-pages-sync
git worktree add /tmp/gh-pages-sync origin/gh-pages
rsync -av --delete --exclude='.git' --exclude='CNAME' --exclude='pattern/' --exclude='rep/exp1/index.backup-*.html' "Portfolio V2/" /tmp/gh-pages-sync/
python3 -c '
p = "/tmp/gh-pages-sync/index.html"
s = open(p).read()
s = s.replace("href=\"https://pattern.ahaduddin.com/\"", "href=\"/ahaduddin.com/pattern/\"")
s = s.replace(
    "const patternBase = isLocal ? \"http://localhost:8089/\" : \"https://pattern.ahaduddin.com/\";",
    "const isGitHubPages = /(?:^|\\.)github\\.io$/i.test(location.hostname) && location.pathname.indexOf(\"/ahaduddin.com\") === 0;\n    const patternBase = isLocal ? \"http://localhost:8089/\" : (isGitHubPages ? \"/ahaduddin.com/pattern/\" : \"https://pattern.ahaduddin.com/\");"
)
open(p, "w").write(s)
'
(cd /tmp/gh-pages-sync && git add -A && git commit -m "Sync Portfolio V2 to gh-pages preserving /pattern/" && git push origin HEAD:gh-pages)
git worktree remove /tmp/gh-pages-sync --force

# 3. MANDATORY after every deployment: update START_HERE.md (Section 1 + Section 7 Deployment Log) & HANDOFF.md, then push to main
git add START_HERE.md HANDOFF.md && git commit -m "Log deployment in START_HERE.md and HANDOFF.md" && git push origin main
```

---

## 7. Deployment Log (Append After Every Deployment)

| Date | Chat / Block | Summary | `main` SHA | `gh-pages` SHA | `pattern-v1` SHA | Verified |
|---|---|---|---|---|---|---|
| 2026-12-22 | `MASTER` | Created & expanded `START_HERE.md` master context | `4f9f5f0` | `bf79c42` | `b40701f` | Repo & remote verified |
| 2026-12-22 | `THEME` | Animated Sun & Moon SVG day/night toggle (`style.css?v=131`, `main.js?v=83`) | `bceff6e` | `bf79c42` | `b40701f` | Localhost `1440×900` & `390×844` |
| 2026-12-22 | `EXPERTISE` | Moved Expertise oval to `rep/expertise/`, restored Home accordion, published light theme, testimonials & mobile bottom nav | `2967078` | `6890882` | `b40701f` | Localhost `8088` + links + Pattern routing |
| 2026-12-22 | `NAV` | Moved mobile (`<= 780px`) navbar back to top (`style.css?v=132`, `expertise.css?v=4`) | `f82bf82` | `93141c0` | `b40701f` | Localhost `1440×900` & `390×844` (Dark & Light) |
| 2026-12-22 | `WORK` | Added fluid `0fr → 1fr` mobile `"See all project details"` dropdown to `.pw-ov__info` & `.v2-case-sticky` (`style.css?v=133`, `main.js?v=84`, `pw.js?v=37`) | `73a4e28` | `660456e` | `b40701f` | Localhost `390×844` & `1440×900` (`/work/` & `/work/r1/`) |
| 2026-12-29 | `MASTER` | Reduced button press scale (`0.975`), unified section headers (`Selected work.`, `Kind words from clients`, `.v2-sec-t`, `.v2-about-h`), and added left-to-right reveal to `All AI Images` (`style.css?v=134`, `main.js?v=85`) | `e820f71` | `f38bf39` | `b40701f` | Localhost `1440×900` (`/` & `/work/ai-all-images/`) |
| 2026-12-29 | `MASTER` | Reworked `.v2-lb` lightbox: opens at 100% fit, smooth GPU `translate3d + scale` cursor-anchored wheel zoom (`1×`–`4×`), click-and-drag pan, `Close (Esc)` & `Escape` (`style.css?v=135`, `main.js?v=87`) | `4943e8c` | `4cd92ef` | `b40701f` | Localhost `1440×900` (`/work/ai-all-images/` & `/work/`) |
| 2026-12-30 | `NAV` | Smooth scroll-merging `.v2-pill-nav` via `--nav-p` (`0 → 1` over `0–160px`, transparent at top → frosted glass + `0.97` scale on scroll, `style.css?v=136`, `main.js?v=88`) | `3631655` | `20a8813` | `b40701f` | Localhost `1440×900` & `390×844` (Dark & Light) |
| 2027-01-01 | `WORK` | Removed `.v2-proj-d` subtext from all 191 project cards across 45 active HTML files (`index.html`, `rep/exp1/index.html`, `work/index.html`, and 42 case-study pages) | `3a1ea07` | `17667e5` | `b40701f` | Localhost `1440×900` (`/` & `/work/`) |
| 2027-01-01 | `HERO` | Added `.mod-btn` ("Explore Work") arrow exit-and-return hover micro-animation (`@keyframes modBtnArrowLoop`, `style.css?v=137`) | `6ff6f3c` | `4803bcc` | `b40701f` | Localhost `1440×900` (`/`) |
| 2027-01-01 | `WORK` | Added **Artic** homepage section (stroke-by-stroke `Artic.` + 5 animated feature SVGs, `See project` pill), `/work/artic/` (pill-to-card morph + native Shadow DOM site without `#access`), and `/work/artic/architecture/` (4 redesigned Brand Guide SVGs + alternating full-width screenshots, `style.css?v=152`) | `6bf90c8` | `4857671` | `b40701f` | Localhost `1440×900` (Dark/Light), `390×844` & `320×568` |
| 2027-01-01 | `WORK` | Centered mobile `My Latest Project → Artic` title, added dot clearance in `.v2-artic-white`, and moved full-width `See project` pill to card bottom (`style.css?v=153`) | `25ae91d` | `9c14b3a` | `b40701f` | Localhost `390×844` & `1440×900` |

# START HERE — Master AI Context & Deployment Guide

> **For every new chat:** Read this file completely before touching any code.  
> **Workflow:** You are working on **one specific block/feature** requested by the user. Understand the full system below so you never break another block, verify on `localhost`, update **Section 1** here + append to `HANDOFF.md`, and deploy safely using **Section 7**.

---

## 1. Latest Deployment Status (Keep Updated Every Session)

- **Last Updated:** 2026-12-22
- **Live Branch Heads (`https://github.com/creart-commits/ahaduddin.com.git`):**
  - `main`: `bceff6e` (plus `START_HERE.md` commit) — Cloudflare Pages (`https://ahaduddin.com/`, serves `Portfolio V2/`)
  - `gh-pages`: `bf79c42` — GitHub Pages (`https://creart-commits.github.io/ahaduddin.com/`, mirrors `Portfolio V2/` at root + self-contained `/pattern/`)
  - `pattern-v1`: `b40701f` — Cloudflare Pages (`https://pattern.ahaduddin.com/`, serves `Pattern-Website/` at root)
- **Current Asset Cache Versions (51 HTML files = 50 non-REP pages + `rep/expertise/index.html`):**
  - `style.css?v=131`
  - `main.js?v=83`
  - `pw.js?v=36`
  - `pw-data.js?v=19`
  - `expertise.css?v=3` & `expertise.js?v=2` (used only in `rep/expertise/index.html`)
- **Active Feature State:**
  - **Homepage (`Portfolio V2/index.html`):** `2.15s` Pattern intro → `580ms` morph into `#exp1HeroPill` (`Explore Two Years at Pattern here`) next to `Explore Work` → triggers first hero wiggle (`window.__triggerHeroWave`) → 30-brand logo marquee → **3×3** Recent Amazon Projects grid (9 cards) → looping client testimonials → Selected Work rows → 4-item `.v2-acc-sec` accordion → Footer.
  - **Oval Expertise Block:** Hidden from main homepage; lives at `Portfolio V2/rep/expertise/index.html` (**REP → Currently working on → Expertise Block**).
  - **Day/Night Theme Toggle:** Layered SVG Sun (core + 8 staggered rays) & Moon (crescent + 2 twinkling stars) in `.v2-pill-theme`, triggering a feathered 760ms `document.startViewTransition` (`[data-theme="light"]` warm curd-white canvas + charcoal/orange-gradient accents).
  - **Mobile (`<= 780px`):** `.v2-head` navbar is fixed at the **bottom** (`top:auto; bottom:max(12px, env(safe-area-inset-bottom))`), `.v2-head.is-hidden{transform:none}`, `.v2-drawer` and `.v2-foot` have `100px` bottom padding, `.v2-lb-bar` stacks caption above centered single-line pills, and `pointer:coarse` slides `.v2-head` down on `input`/`textarea` focus.
  - **Untouched / Ignored Local Items:**
    - `Portfolio V3/` is untracked experimental work — **ignore it completely**.
    - Uncommitted `Pattern-Website/index.html`, `Pattern-Website/artwork/cursor.svg`, and `Portfolio V2/assets/cursor.svg` may exist in the working tree from an earlier local experiment — **do not stage or push them** unless explicitly asked.

---

## 2. Workspace, Servers & Design System

- **Root Workspace:** `/Users/ahaduddin/Documents/Ahad/Pine/Portfolio`
- **Source Originals:** `/Users/ahaduddin/Documents/Ahad/PortfolioData/` (outside git; WebP/lossless exports live here before web optimization into `Portfolio V2/assets/`).
- **Local Preview Servers:**
  - `Portfolio V2`: `python3 -m http.server 8088 --directory "Portfolio V2"` → `http://localhost:8088/` (`?skipIntro=1` skips the homepage Pattern intro)
  - `Pattern-Website`: `python3 -m http.server 8089 --directory "Pattern-Website"` → `http://localhost:8089/`
- **Typography & Tokens (`Portfolio V2/css/style.css`):**
  - Body/UI font: **Grandis** (loaded in `style.css`), hero/script display accents use **Inter** / **Smooch** (`.v2-pill-name`) / **Caveat**.
  - Dark theme defaults (`html[data-theme="dark"]`): dark canvas, `#f4ff54` lime primary (`--primary`), `#ffffff` / muted grays.
  - Light theme (`html[data-theme="light"]`): warm curd-white canvas, charcoal/orange-gradient accents (`--accent-gradient: linear-gradient(135deg,#e88340 0%,#f1a248 100%)`, `--accent-text` dark orange for legible small labels/slashes).
  - Early inline `<script>` in every HTML `<head>` reads `?theme=` or `localStorage.getItem('v2-theme')` and sets `data-theme` before paint so there is zero flash.
- **Global Behaviors (`Portfolio V2/js/main.js`):**
  - Lenis smooth scroll + GSAP ScrollTrigger.
  - Homepage intro locks scroll (`wheel`, `touchmove`, nav keys) until hero reveal (8s fallback); `?skipIntro=1` stays unlocked.
  - Glass inverting cursor (`assets/glass-pointer.svg`), 4-point idle star, and `"I am here"` pill on rapid reversals.
  - Global `Escape` key handler navigates back (`history.back()` / `../`) on subpages — **after** checking if `.v2-lb` lightbox or `.pw-ov` overlay is open.

---

## 3. Block-by-Block Technical Map

### A. Navbar & Mobile Drawer
- **HTML (shared across every page):** `<header class="v2-head" data-head>` containing `.v2-pill-nav` (`.v2-pill-left`, `.v2-pill-name`, `.v2-pill-right`, `.v2-pill-mob` with `.v2-pill-burger`) + `<div class="v2-drawer" data-drawer hidden>`.
- **CSS (`Portfolio V2/css/style.css`):**
  - Desktop pill glassmorphic styles (`~lines 40–130`).
  - Mobile bottom-bar rules (`~lines 858–905`): `@media (max-width:780px)` moves `.v2-head` to `bottom: max(12px, env(safe-area-inset-bottom))`, prevents `.v2-head.is-hidden` from translating away, pads `.v2-drawer` and `.v2-foot` (`100px`), and `@media (max-width:780px) and (pointer:coarse)` hides `.v2-head` on input/textarea focus.
  - **Note:** If moving the mobile navbar back to the **top**, also remove or update the bottom `100px` `.v2-foot` padding, `.v2-drawer` bottom padding, `.v2-head.is-hidden{transform:none}` (if scroll-hide is desired), and the `pointer:coarse` focus-hide rule.
- **JS (`Portfolio V2/js/main.js`):** Burger toggle, drawer open/close, scroll-direction `.is-hidden` class on `.v2-head`.

### B. Day/Night Theme Toggle & View Transition
- **JS (`Portfolio V2/js/main.js`, `~lines 80–150`):** Dynamically injects `.v2-pill-theme` button into `.v2-pill-right` (desktop) and `.v2-pill-mob` (mobile) with `<svg class="v2-theme-ico">` (`.v2-sun` + `.v2-moon`), saves `localStorage['v2-theme']`, and triggers `document.startViewTransition` originating from click coordinates (`--theme-x`, `--theme-y`, `--theme-radius`).
- **CSS (`Portfolio V2/css/style.css`, `~lines 790–860`):** `.v2-sun` (8 staggered `stroke-dashoffset` rays + core pop), `.v2-moon` (crescent rise + 2 staggered stars), `.v2-pill-theme:hover` micro-rotations, and `v2-theme-page-reveal` keyframes (`760ms`).

### C. Homepage Pattern Intro, Hero Pill & Cross-Site Round-Trip
- **Files:** `Portfolio V2/index.html` (`#pattern-root`, `#trim`, `#exp1HeroPill`, `patternBase` script), `Portfolio V2/rep/exp1/index.html` (kept in sync with homepage).
- **Rules:**
  - `#trim` SVG **must** keep `<rect x="1" y="1" width="99.85%" height="99.8%" rx="22" pathLength="1000"/>` with **no `viewBox`** so `stroke-width: 2` stays a crisp `2px` hairline.
  - `Portfolio V2/index.html` must stay lightweight (`~36 KB`); never inline `Pattern-Website`'s PDF or `PW_DATA`.
  - **Cross-site routing:**
    - On `main` (Cloudflare `ahaduddin.com`): `#exp1HeroPill` links to `https://pattern.ahaduddin.com/` (or `http://localhost:8089/` on localhost).
    - On `gh-pages` (GitHub Pages): `#exp1HeroPill` **must** link to `/ahaduddin.com/pattern/` (handled by Section 7 deploy script).
    - Never use visible `?skipIntro=1` or `?return=...` in links; return detection uses `referrerpolicy="unsafe-url"` + `document.referrer` + `sessionStorage`.

### D. Brand Logo Slider
- **Files:** `Portfolio V2/index.html` (`.v2-brands-strip` / `.v2-brands-track`), `Portfolio V2/assets/logos/*.svg|png`, `Portfolio V2/css/style.css` (`~lines 734–780`).
- **Rules:** 30 brand logos + 12 `aria-hidden="true"` marquee duplicates. `.v2-brand-logo` applies `filter: brightness(0) invert(1)` (dark) and `brightness(0)` (light). Every SVG/PNG logo **must** have a transparent background (no opaque background `<rect>` or pill fill).

### E. Homepage Recent Amazon Projects (3×3 Grid) & Testimonials
- **3×3 Grid (`Portfolio V2/index.html`, `.v2-proj-grid`):** Currently 9 cards in exact order:
  1. `ThriveOn` (`work/?open=thriveon-storefront`) · 2. `Goodyear` (`work/?open=goodyear`) · 3. `EltaMD` (`work/?open=eltamd`)
  4. `The North Face` (`work/?open=the-north-face`) · 5. `Great Lakes Wellness` (`work/?open=great-lakes-wellness`, uses `GLW-IS-08.webp` panel 09) · 6. `ROH by NAK Hair` (`work/?open=roh-nak-hair`)
  7. `Superfeet` (`work/?open=superfeet`, uses `Superfeet-Storefront-Thumbnail.webp`) · 8. `GAT Sport` (`work/?open=gat-sport`) · 9. `Ethora` (`work/?open=ethora`)
- **Card CSS (`Portfolio V2/css/style.css`):** `.v2-proj-grid` switches 3-col → 2-col at `max-width: 860px` and 1-col at `max-width: 640px`. `.v2-proj` uses `min-width: 0; max-width: 100%; contain-intrinsic-size: auto 360px` (never fixed `420px` width).
- **Testimonials (`.client-feedback`):** Inline `<style>` + `<script>` in `Portfolio V2/index.html`; cards duplicated in JS for seamless horizontal loop; light mode uses white cards + charcoal border (no edge mask).

### F. Expertise Section (Live Accordion vs. REP Oval)
- **Live Homepage:** `.v2-acc-sec` 4-item accordion in `Portfolio V2/index.html`.
- **REP Experiment:** `Portfolio V2/rep/expertise/index.html` (`css/expertise.css?v=3`, `js/expertise.js?v=2`), linked from `Portfolio V2/rep/index.html` under **Currently working on → Expertise Block**.

### G. Work Page, Project Overlays, `All AI Images` & Lightbox
- **Tabs (`Portfolio V2/work/index.html`):**
  - `tab-all` (**All**, 45 cards): Includes all `Amazon & E-Com`, `Branding & Web Design`, and `Pre AI` projects, **excluding** `AI & Automations` (`tab-02`) and `AI Generation` (`tab-05`). Priority order at top: `ThriveOn` → `Solsprings` → `Goodyear` → `EltaMD` → `Great Lakes Wellness` → `ROH by NAK Hair` → `The North Face` → `Foxtale` → `GAT Sport` → `Aravi Organics` → `addMatrix` → `Eat Anytime` → `Zyliss` → `PetSafe` → rest.
  - `tab-05` (**AI Generation**): Contains **only 1 card**: `All AI Images` (`../work/ai-all-images/`).
- **Naming rule:** Card titles, `<title>`, `<h1>`, and `#ldrWord` show **pure brand names** (no `Storefront`, `A+`, `Brand Story`, `Image Stack`, `AI` suffixes). Exact project type appears inside `.v2-eyebrow` (`Amazon Storefront`, `Amazon A+ Content`, `Amazon Brand Story`, `Amazon Image Stack`).
- **Overlay Viewer (`Portfolio V2/js/pw.js` & `pw-data.js`):**
  - Intercepts `a.v2-proj[href*="../work/"]` **except** `ai-all-images` (which navigates directly to `/work/ai-all-images/` with no sidebar, centered header, and 42-image responsive grid).
  - Supports `layout` modes: `is-2col` (`IS Panels`, 2×2), `bs-3col` (`Brand Story Cards`, 3×3), `seamless` (0px vertical stack), `masonry`.
  - `Wilton A+` (`Wilton-Aplus-Full.webp`, `1900×4700`) and `Superfeet Storefront` (`Superfeet-Storefront-Full.webp`, `1900×7504`) are stitched single tall WebPs.
- **Lightbox (`.v2-lb`):**
  - `pw.js` sets `data-zoomable` on all overlay images so clicking any image anywhere opens `.v2-lb` (`z-index: 5000`, `clamp(28px, 4.5vw, 56px)` padding on desktop; stacked header + centered pills on `<= 780px`).
  - `main.js` handles `Escape` in capture phase (`{ capture: true }`) so `Esc` closes only `.v2-lb` first before `.pw-ov` or global `Esc`-back.

### H. Pattern Microsite (`Pattern-Website/`)
- **Files:** `Pattern-Website/index.html`, `Pattern-Website/artwork/`.
- **Features:** `#backToMain` (`Esc to Main Site`, `13px Arial`, `#009BFF`, collapses to `40×40` `×` on scroll), `.browsing` navbar (`#identity` hidden, `#review` on right), `Scroll to explore ↓`, `history.scrollRestoration = 'manual'`, 26 portfolio cards with 2-col/3-col deliverable grids.
- **Routing difference:** `pattern-v1` branch returns to `https://ahaduddin.com/`; `gh-pages` branch's `/pattern/index.html` returns to `/ahaduddin.com/`.

---

## 4. Mandatory Rules Before Finishing Any Edit

1. **Syntax check:** Run `node --check` on any edited `.js` file.
2. **Cache-bust:** If `Portfolio V2/css/style.css` or `Portfolio V2/js/main.js` (or `pw.js`, `pw-data.js`, `expertise.css`, `expertise.js`) changed, bump `?v=NNN` across all 51 HTML files (`Portfolio V2/` non-REP + `rep/expertise/index.html`).
3. **Verify on localhost (`http://localhost:8088/`):**
   - Test desktop (`1440×900`) and mobile (`390×844` / `320×568`) in **both** Dark and Light themes.
   - Verify `document.documentElement.scrollWidth <= window.innerWidth`, `0` failed network requests, and `0` broken visible images.
4. **Copy quality:** Direct, human copy — zero AI-slop words ("delve", "elevate", "seamless synergy", etc.).
5. **Update docs:** Update **Section 1** of `START_HERE.md` and append a dated entry under `## 4. Handoff Log` in `HANDOFF.md`.
6. **Only push when asked** (or when the user says push/publish/deploy live).

---

## 5. Exact Deployment Commands (`main` + `gh-pages`)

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
```

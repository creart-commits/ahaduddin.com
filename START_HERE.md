# START HERE — Master AI Context & Deployment Guide

> **For every new chat:** Read this file completely before touching any code.  
> **Scope rule:** Only edit the specific block/feature the user asks for in this chat, verify on `localhost`, update **Latest Deployment Status** below + append a short entry to `HANDOFF.md`, and deploy safely using the exact branch rules in Section 5.

---

## 1. Latest Deployment Status (Keep Updated Every Session)

- **Last Updated:** 2026-12-22
- **Live Branch Heads (`https://github.com/creart-commits/ahaduddin.com.git`):**
  - `main`: `bceff6e` — Cloudflare Pages (`https://ahaduddin.com/`, serves `Portfolio V2/`)
  - `gh-pages`: `bf79c42` — GitHub Pages (`https://creart-commits.github.io/ahaduddin.com/`, mirrors `Portfolio V2/` at root + self-contained `/pattern/`)
  - `pattern-v1`: `b40701f` — Cloudflare Pages (`https://pattern.ahaduddin.com/`, serves `Pattern-Website/` at root)
- **Current Asset Cache Versions (all 51 non-REP HTML files + `rep/expertise/index.html`):**
  - `style.css?v=131`
  - `main.js?v=83`
  - `pw.js?v=36`
  - `pw-data.js?v=19`
  - `expertise.css?v=3` & `expertise.js?v=2` (used in `rep/expertise/index.html`)
- **Current Live State:**
  - Main homepage (`Portfolio V2/index.html`): Pattern intro (`2.15s` hold → pill morph next to `Explore Work`), 30-brand logo slider, **3×3** Recent Amazon Projects grid (`ThriveOn`, `Goodyear`, `EltaMD`, `The North Face`, `Great Lakes Wellness`, `ROH by NAK Hair`, `Superfeet`, `GAT Sport`, `Ethora`), looping client testimonials, Selected Work rows, and the 4-item `.v2-acc-sec` accordion.
  - Oval Expertise section is hidden from the main homepage and lives at `Portfolio V2/rep/expertise/index.html` (**REP → Currently working on → Expertise Block**).
  - Light/Dark theme toggle uses a layered SVG Sun (8 staggered rays) & Moon (crescent + 2 stars) with a feathered 760ms View Transition (`[data-theme="light"]` curd-white canvas + charcoal/orange-gradient accents).
  - Mobile (`<= 780px`): `.v2-head` navbar is currently fixed at the **bottom** (`top:auto; bottom:max(12px, env(safe-area-inset-bottom))`), drawer & footer have `100px` bottom clearance, and `pointer:coarse` hides `.v2-head` on input/textarea focus.
  - Local `Portfolio V3/` is untracked experimental work — **ignore it completely**.
  - Local uncommitted `Pattern-Website/index.html` and `cursor.svg` files may exist in working tree — do **not** commit or push them unless the user explicitly asks to update Pattern.

---

## 2. Workspace & Repository Architecture

- **Root:** `/Users/ahaduddin/Documents/Ahad/Pine/Portfolio`
- **`Portfolio V2/`** — Main portfolio site (`ahaduddin.com`).
- **`Pattern-Website/`** — Pattern 2-Year Review microsite (`pattern.ahaduddin.com`).
- **`PortfolioData/`** — Source assets/originals (`/Users/ahaduddin/Documents/Ahad/PortfolioData/`, outside git repo).
- **Local Preview Servers:**
  - `Portfolio V2`: `python3 -m http.server 8088 --directory "Portfolio V2"` → `http://localhost:8088/` (skip intro with `http://localhost:8088/?skipIntro=1`)
  - `Pattern-Website`: `python3 -m http.server 8089 --directory "Pattern-Website"` → `http://localhost:8089/`

---

## 3. Block-by-Block File Map (For Single-Block Chats)

| Block / Feature | Files to Inspect & Edit | Notes |
|---|---|---|
| **Navbar (Desktop & Mobile) + Drawer** | `Portfolio V2/css/style.css` (`.v2-head`, `.v2-pill-nav`, `.v2-drawer`, `@media (max-width:780px)`), `Portfolio V2/js/main.js` (burger/drawer + scroll hide) | Mobile bottom-bar overrides are at the bottom of `style.css` (around lines 858–905). Shared across all HTML pages. |
| **Day/Night Theme Toggle & View Transition** | `Portfolio V2/js/main.js` (`.v2-pill-theme`, `.v2-theme-ico` SVG), `Portfolio V2/css/style.css` (`.v2-sun`, `.v2-moon`, `[data-theme="light"]`, `v2-theme-page-reveal`) | Early inline `<script>` in every HTML `<head>` reads `localStorage.getItem('v2-theme')` to prevent flash. |
| **Homepage Pattern Intro & Hero Pill** | `Portfolio V2/index.html` (`#exp1HeroPill`, `#pattern-root`, `patternBase`) | Must keep `https://pattern.ahaduddin.com/` on `main`, `http://localhost:8089/` locally, and `/ahaduddin.com/pattern/` on `gh-pages`. |
| **Brand Logo Slider** | `Portfolio V2/index.html` (`.v2-brands-track`), `Portfolio V2/assets/logos/*.svg|png`, `Portfolio V2/css/style.css` (`.v2-brand-logo`) | `.v2-brand-logo` uses `filter: brightness(0) invert(1)` (dark) / `brightness(0)` (light) — all logos **must** have transparent backgrounds. |
| **Recent Amazon Projects (3×3)** | `Portfolio V2/index.html` (`.v2-proj-grid`), `Portfolio V2/rep/exp1/index.html`, `Portfolio V2/css/style.css` (`.v2-proj-grid`, `.v2-proj`) | `.v2-proj` uses `contain-intrinsic-size: auto 360px` (do not set fixed width like `420px` or mobile cards clip). |
| **Client Testimonials** | `Portfolio V2/index.html` (inline `<style>` + `<script>` for `.client-feedback`), `Portfolio V2/css/style.css` (`.client-feedback*`) | Seamless duplicated marquee; light mode uses white cards with charcoal border. |
| **Expertise Accordion (Live) / Oval (REP)** | Live: `Portfolio V2/index.html` (`.v2-acc-sec`). REP: `Portfolio V2/rep/expertise/index.html`, `Portfolio V2/css/expertise.css`, `Portfolio V2/js/expertise.js` | Keep oval Expertise inside `rep/expertise/` unless user asks to promote it to Home. |
| **Work Grid, Tabs & Overlay Viewer** | `Portfolio V2/work/index.html`, `Portfolio V2/js/pw.js`, `Portfolio V2/js/pw-data.js`, `Portfolio V2/work/<slug>/index.html` | `tab-all` excludes AI & Automations (`tab-02`) and AI Generation (`tab-05`). `tab-05` has only `All AI Images` (`ai-all-images/`, bypassed by `pw.js`). |
| **Lightbox (`.v2-lb`)** | `Portfolio V2/css/style.css` (`.v2-lb*`), `Portfolio V2/js/main.js` (capture-phase `Escape` + `collectLb()`), `Portfolio V2/js/pw.js` (`data-zoomable`) | `z-index: 5000`. On mobile (`<= 780px`), `.v2-lb-bar` stacks caption above centered single-line pill buttons. |
| **Footer** | `Portfolio V2/css/style.css` (`.v2-foot*`), HTML `<footer>` across pages | Mobile bottom bar requires `padding-bottom: calc(100px + env(safe-area-inset-bottom))` when navbar is at bottom; reset if navbar moves back to top. |
| **REP (Archives & Experiments)** | `Portfolio V2/rep/index.html`, `rep/v2/`, `rep/exp1/`, `rep/exp2/`, `rep/expertise/` | Password-gated convenience UI. Keep `rep/exp1/index.html` in sync with homepage changes where applicable. |

---

## 4. Mandatory Rules & Conventions

1. **Always bump `?v=` on shared CSS/JS edits:**
   - If you edit `Portfolio V2/css/style.css` or `Portfolio V2/js/main.js`, bump `style.css?v=NNN` / `main.js?v=NNN` across all HTML files in `Portfolio V2/` (excluding `rep/v2/`, `rep/exp1/index.backup-*.html`).
   - Run `node --check "Portfolio V2/js/main.js"` (or any edited JS) before testing.
2. **Test on localhost before pushing live:**
   - Check desktop (`1440×900`) and mobile (`390×844`) at `http://localhost:8088/?skipIntro=1` (0 failed network requests, `scrollWidth <= innerWidth`, both Dark & Light modes).
3. **Never add `?skipIntro=1` or `?return=...` to live links.** Cross-site return uses `referrerpolicy="unsafe-url"` + `document.referrer` + `sessionStorage`.
4. **Do not alter Pattern's `#trim` SVG stroke** (`<svg id="trim">` must have no `viewBox` so `stroke-width: 2` stays `2px`).
5. **Copy style:** Direct, human copy — no AI-slop words ("delve", "seamless synergy", "elevate", etc.).
6. **Do not push to GitHub unless asked** (or when the user says push/publish live, push to **both** `main` and `gh-pages`).

---

## 5. Exact Deployment Commands (`main` + `gh-pages`)

When deploying `Portfolio V2/` live:
- **`main`** (Cloudflare `ahaduddin.com`) keeps `https://pattern.ahaduddin.com/`.
- **`gh-pages`** (GitHub Pages) **MUST** preserve `/pattern/` (`--exclude='pattern/'`) and patch root `index.html` so Pattern routes to `/ahaduddin.com/pattern/` (and `/pattern/index.html` returns to `/ahaduddin.com/`).

```bash
# 1. Commit and push main (only stage intended Portfolio V2/ + HANDOFF.md + START_HERE.md files)
git push origin main

# 2. Sync Portfolio V2/ to gh-pages safely (preserving CNAME and /pattern/)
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

---

## 6. Before Ending Every Chat

1. Update **Section 1 (Latest Deployment Status)** in this `START_HERE.md` with new commit SHAs and cache versions.
2. Append a short dated entry under `## 4. Handoff Log` in `HANDOFF.md`.
3. Only commit & push if the user asked to push live (otherwise keep local and tell the user the localhost preview URL).

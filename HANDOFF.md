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
- [Portfolio V2/rep/index.html](file:///Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio%20V2/rep/index.html) — Password-gated archives & experiments (`rep/v2/` = Pattern V1 archive, `rep/exp1/` = Experiment 1 staging).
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

### 2027-01-01 — [WORK] Mobile Artic Card Alignment & Bottom Full-Width CTA
- Centered `My Latest Project → Artic` on mobile (`<= 680px`), added `44px` bottom padding on `.v2-artic-loop-slide` so text clears `.v2-artic-loop-dots`, and moved `.v2-artic-actions .mod-btn` ("See project") to the bottom of `.v2-artic-card` at `100%` width (`style.css?v=153` across 53 HTML files).
- Verified on `http://localhost:8088/` at `390×844` and `1440×900` (`0` failed requests, `0` horizontal overflow).
- Pushed live to `main` (`25ae91d`) and `gh-pages` (`9c14b3a`, preserving `/pattern/`). `pattern-v1` unchanged (`b40701f`).
- Open TODOs: None. Ignore `Portfolio V3/`.

### 2027-01-01 — [WORK] Artic Cloud Design Studio Showcase, Case Study & Architecture Page
- **Homepage (`Portfolio V2/index.html`, `Portfolio V2/rep/exp1/index.html`):** Added `.v2-artic` above Recent Amazon Projects with `My Latest Project → Artic` (`Caveat`), single `See project` pill, and a looping white `.v2-artic-white` stage featuring stroke-by-stroke `Artic.` (`pathLength="100"`) and 5 enlarged, stroke-animated feature illustrations from Artic's features page.
- **Case Study (`Portfolio V2/work/artic/index.html`):** Added Caveat `Artic.` preloader, single-element pill-to-card morph (`What’s Artic? >` → 2-column card with `"An Online Editor Built for Ecommerce"`, `Open Artic`, and `Read Architecture →`), and native Shadow DOM embed of Artic's launch site (`site.css`, `site.js`, `assets/work/artic/site/`, with `#access` removed).
- **Architecture Page (`Portfolio V2/work/artic/architecture/index.html`):** Created dedicated page with `← Back to Project` and `Open Artic App`, alternating `//` text blocks and full-width (`v2-gshot--wide`) visuals (4 SVGs redesigned per `BRAND_GUIDE.md` + 4 WebP screenshots). Added Artic first in `work/index.html` `#tab-02`. Bumped `style.css?v=152` across 53 HTML files.
- **Verification:** `node --check` passed (`site.js`, `main.js`); verified on `http://localhost:8088/` (`/`, `/work/artic/`, `/work/artic/architecture/`) at `1440×900` (Dark & Light), `390×844`, and `320×568` (`0` failed requests, `0` broken images, `0` horizontal overflow).
- **Pushed live:** `main` (`6bf90c8`), `gh-pages` (`4857671`, preserving `/pattern/`). `pattern-v1` unchanged (`b40701f`).
- **Open TODOs:** None. Ignore `Portfolio V3/`.

### 2027-01-01 — [HERO] Explore Work Arrow Exit-and-Return Hover Micro-Animation
- Added `@keyframes modBtnArrowLoop` (`0.48s var(--ease)`) in `Portfolio V2/css/style.css` (`?v=137`) on `.mod-btn:hover .mod-btn-ico svg` and `.mod-btn:focus-visible .mod-btn-ico svg` (with `prefers-reduced-motion: reduce` fallback), and bumped `style.css?v=137` across 51 HTML files.
- Verified on `http://localhost:8088/` at `1440×900` (`style.css?v=137` HTTP `200`, `0` failed requests, live diagonal hover motion confirmed on `.mod-btn-ico svg`).
- Pushed live to `main` (`6ff6f3c`) and `gh-pages` (`4803bcc`, preserving `/pattern/`). `pattern-v1` unchanged (`b40701f`).
- Open TODOs: None. Ignore `Portfolio V3/`.

### 2027-01-01 — [WORK] Remove Project Card Subtext
- Removed all 191 `<p class="v2-proj-d">` subtext elements from project cards across 45 active HTML files in `Portfolio V2/` (`index.html`, `rep/exp1/index.html`, `work/index.html`, and 42 `work/<slug>/index.html` pages) so cards display only their `// Title` (`.v2-proj-t`).
- Verified on `http://localhost:8088/` and `http://localhost:8088/work/` at `1440×900` (`0` `.v2-proj-d` elements, `0` horizontal overflow, `0` failed requests).
- Pushed live to `main` (`3a1ea07`) and `gh-pages` (`17667e5`, preserving `/pattern/`). `pattern-v1` unchanged (`b40701f`).
- Open TODOs: None. Ignore `Portfolio V3/`.

### 2026-12-29 — [MASTER] Smooth Cursor-Anchored Lightbox Zoom & Pan
- Reworked `.v2-lb` in `Portfolio V2/css/style.css` (`?v=135`) and `Portfolio V2/js/main.js` (`?v=87`) to open at 100% fit (`scale = 1`), zoom smoothly via `requestAnimationFrame` lerp (`1×`–`4×`) anchored to the cursor `(e.clientX, e.clientY)` without layout-size jumps, and support click-and-drag panning (`grab` / `grabbing`) plus `Close (Esc)` / `Escape` / backdrop click.
- Verified on `http://localhost:8088/work/ai-all-images/` and pushed live to `main` (`4943e8c`) and `gh-pages` (`4cd92ef`, preserving `/pattern/`).

### 2026-12-29 — [MASTER] Subtle Button Press, Consistent Section Headers & All AI Images Reveal
- Reduced active button/link press scale from `0.92` to `0.975` (`0.95` on expertise discs) in `Portfolio V2/css/style.css` (`?v=134`).
- Unified `.v2-about-h`, `.v2-sec-t`, `.v2-pwork-t` ("Selected work."), and `.client-feedback h2` ("Kind words from clients") to `clamp(1.9rem, 3.6vw, 3.05rem)`, `font-weight: 500`, `line-height: 1.08`, `letter-spacing: -.03em` (hero header block untouched).
- Added left-to-right `clip-path` reveal (`has-card-reveal` + `revealVisibleMasonry()` in `Portfolio V2/js/main.js?v=85` and `Portfolio V2/work/ai-all-images/index.html`) to all 42 `All AI Images` items.
- Verified on `http://localhost:8088/` (`/` and `/work/ai-all-images/`, 42/42 images revealed, 0 failed requests) and pushed live to `main` (`e820f71`) and `gh-pages` (`f38bf39`, preserving `/pattern/`).

### 2026-12-22 — Animated Sun & Moon Theme Toggle Micro-Animations
- Replaced the plain-text `☼`/`☾` toggle in `Portfolio V2/js/main.js` (`?v=83`) with a layered inline `<svg class="v2-theme-ico">` containing `.v2-sun` (core circle + 8 radial rays) and `.v2-moon` (crescent + 2 twinkling stars).
- Added springy CSS micro-animations in `Portfolio V2/css/style.css` (`?v=131`): staggered ray draw-out (`stroke-dashoffset` + rotation) and core pop for the Sun; rising crescent swing + staggered star pop-in for the Moon; subtle hover rotation on `.v2-pill-theme:hover`; `prefers-reduced-motion: reduce` support.
- Bumped `style.css?v=131` and `main.js?v=83` across 51 HTML files (`Portfolio V2/` non-REP pages + `rep/expertise/index.html`).
- Verified on `http://localhost:8088/?skipIntro=1` on both desktop (`1440×900`) and mobile (`390×844` bottom navbar) toggling dark ↔ light ↔ dark.
- Published to `main` (Cloudflare) and `gh-pages` (GitHub Pages, preserving `/pattern/`).
- Open TODOs: None. Ignore `Portfolio V3/`.

### 2026-12-22 — Moved Expertise Block to REP & Published Light/Mobile/Testimonial Release
- Restored the 4-item `.v2-acc-sec` accordion on `Portfolio V2/index.html` and moved the oval Expertise section to `Portfolio V2/rep/expertise/index.html` (`REP → Currently working on → Expertise Block` in `Portfolio V2/rep/index.html`).
- Published the light-mode palette, feathered View Transition theme toggle, updated client testimonials, mobile bottom navbar (`<= 780px`), keyboard-overlap hide rule (`pointer:coarse`), and mobile audit fixes (`style.css?v=130`, `main.js?v=82`) to both `main` (Cloudflare) and `gh-pages` (GitHub Pages).
- Preserved branch-specific Pattern routing: `main` (`Portfolio V2/index.html`) + `pattern-v1` (`Pattern-Website/index.html`) stay on `https://pattern.ahaduddin.com/` ↔ `https://ahaduddin.com/`; `gh-pages` preserves its self-contained `/pattern/` directory (`pattern/index.html` returning to `/ahaduddin.com/`) and `/ahaduddin.com/pattern/` link.
- Verified on `http://localhost:8088/`: `.v2-acc-sec` visible on `/`, all 35 internal links on `/` HTTP 200, and `/rep/expertise/` interactive (`01 / 05` → `02 / 05`).
- Open TODOs: None. Ignore `Portfolio V3/`.

### 2026-12-22 — Mobile bottom navigation & sitewide mobile audit (local only)
- Bottom mobile navigation (`@media (max-width:780px)` in `Portfolio V2/css/style.css`) positions `.v2-head` at `bottom: max(12px, env(safe-area-inset-bottom))`, keeps it visible on scroll, adds `100px` bottom clearance to `.v2-drawer` and `.v2-foot`, and slides `.v2-head` down on `pointer:coarse` when an `input`/`textarea` is focused.
- Fixed three mobile layout defects found during the `390×844` / `320×568` audit:
  - Changed `.v2-proj` `contain-intrinsic-size` from `420px 360px` to `auto 360px` (with `min-width: 0; max-width: 100%`) so project cards no longer overflow/clip `50px` off the right edge on Home (`354px`), Work (`350px`), and pre-scroll case-study pages.
  - Raised `.v2-expertise-scroll` (`bottom: calc(74px + env(safe-area-inset-bottom))` in `Portfolio V2/css/expertise.css`) on mobile so `"Scroll to explore ↓"` clears `.v2-head` during pinned scroll.
  - Stacked `.v2-lb-bar` on mobile (`<= 780px`) with a single-line truncated caption above centered single-line pill buttons.
- Bumped shared cache versions to `style.css?v=130` (50 non-REP pages) and `expertise.css?v=3` (`Portfolio V2/index.html`).
- Verified on `http://localhost:8088/` at `390×844` and `320×568`: Home (`/?skipIntro=1`), bottom nav & drawer, Expertise oval, Testimonials, Work (`/work/`, `?open=zyliss-image-stack`, `?open=solsprings-aplus`, `.v2-lb`), About, Contact (`320×568`), `404.html`, `work/ai-all-images/`, and 16 representative case-study pages (all `scrollWidth <= innerWidth`, `0` broken visible images). Note: `?skipIntro=1` only suppresses the intro on `/` (subpages still run their reveal).
- Preview: `http://localhost:8088/`. Local only — no GitHub push or deployment. Ignore `Portfolio V3/`.

### 2026-12-22 — Local mobile and light testimonial refinement
- Theme reveal adjusted to 760ms; touch press feedback reduced to a natural scale. Light testimonials use white cards, charcoal borders and dark text; masking removed on light mode and mobile, mobile cards expand to fit content, and carousel motion pauses briefly after touch. CSS v127.
- Verified light testimonials at 390×844 in the in-app browser: white card, dark text, border, no mask, no page overflow; exercised theme toggle at mobile and desktop viewport sizes. Physical touch and complete sitewide mobile audit remain untested.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Smoother local theme reveal and press feedback
- Widened the soft edge and adjusted timing on the full-page theme reveal; increased control press feedback. CSS v126 / JS v82.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Full-page theme reveal (local only)
- Replaced the navbar-only toggle effect with one soft-edged View Transition originating at the pointer, expanding through the nav and viewport; keyboard starts at toggle center, reduced-motion and unsupported browsers switch instantly. CSS v125 / JS v81.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Toggle reveal refinement (local only)
- Reveal starts at the pointer click (or toggle center for keyboard), uses a feathered 85px edge, and runs in 380ms. Shared JS cache v80.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Local theme toggle reveal
- Navbar theme changes reveal from the clicked toggle; reduced-motion users get an instant switch. Saved theme is applied in the early page script to prevent flashes. Updated shared assets to CSS v123 / JS v78.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Testimonial names and warm light canvas (local only)
- Set testimonial names to white on their dark cards; adjusted light theme backgrounds to warm curd white. Stylesheet cache v122.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Charcoal light-mode accent (local only)
- Replaced the light-mode orange gradient with charcoal accent surfaces and readable white text; small accent text and slashes use charcoal. Dark mode remains lime. Stylesheet cache v121.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Light accent gradient (local only)
- Sampled the two supplied reference colors (#e88340 and #f1a248) into a gradient on light-mode accent surfaces, with dark text for legibility; retained the deeper orange for small accent text and slashes. Dark mode unchanged. Stylesheet cache bumped to v120.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Light-mode orange accent (local only)
- Changed light theme accent and controls to deep orange with white button text, and made project-title slashes use the contrasting orange text color. Dark theme lime remains unchanged. Bumped stylesheet cache to v119.
- Preview: http://localhost:4182/ . No GitHub push or deployment.

### 2026-12-22 — Local theme and interaction pass
- Added icon entrance motion on theme changes and subtle active feedback on controls, with reduced-motion support. Increased contrast for small expertise labels in light mode. Bumped shared stylesheet and script cache versions on 50 non-REP pages so theme controls and preference persist across navigation.
- Checked Home expertise scroll and toggle at 1440×900 and 520×844, About, Contact, Work, and one case-study route in the in-app browser. Visual review of every case-study page and every section is not yet complete; physical touch and full contrast audit remain outstanding. JS syntax and git diff checks passed.
- Local preview: http://localhost:4182/ . No push or deployment; ask the user before any GitHub push.

### 2026-12-22 — My Expertise oval section (local only)
- User constraints: edit only this expertise section/block, preserve all existing site branding and surrounding sections, provide a localhost link after every edit, and NEVER push to GitHub without asking the user first.
- Replaced only the homepage expertise accordion with five SVG icon controls on a scroll-driven oval, centered expertise copy and existing work-category links. Added scoped `css/expertise.css` and `js/expertise.js`; reused Grandis, theme variables, GSAP/ScrollTrigger and existing Lenis. Click and keyboard selection supported; reduced-motion disables pinning and path animation.
- Preview: http://localhost:4182/ (above footer). Actual source: `/Users/ahaduddin/Documents/Ahad/Pine/Portfolio/Portfolio V2`; this chat's `/Users/ahaduddin/Documents/ChatGPT/Portfolio 2` contains a rejected standalone draft and is not the site source.
- Verification: existing main.js and new expertise.js syntax checks passed; homepage comparison confirms no changes outside the block and its two asset references. Browser screenshots inspected at 1440x900 and 520x844 in dark/light themes; no horizontal overflow observed, existing navigation retained, scroll movement and click selection checked. Headless Chrome unavailable; used in-app browser instead.
- Legacy `_tools/build.py` passed in an isolated local `_scratch/expertise-build-qol1d13b` copy because it generates stale full-site pages and would overwrite current hand-authored homepage work. New block is authored in live index.html, not the legacy generator.
- Pushed commits: none. No deployment. Open TODO: user visual review; physical touch and reduced-motion device testing not performed.

### 2026-12-22 — AI block placement and footer hover
- Moved the “Tools built around how your team actually works” card from Home, About and Experiment 1 to the start of the Work page’s AI & Automations tab, aligned with the project grid.
- Footer links reveal centered slashes from left to right and move slightly on hover; the large email link remains unslashed. Stylesheet cache version updated to 116 across active pages.
- Reviewed by user on `http://localhost:4182/`; main and gh-pages deployment requested. Pattern site unchanged. Check branch history and live propagation for final deployment state.

### 2026-12-22 — Inverting main-site cursor
- Replaced the main-site glass pointer and idle star with solid white shapes using `mix-blend-mode:difference` to invert against page content. The wiggle label and existing cursor interactions remain.
- Updated the homepage stylesheet query to `v=112` in main and gh-pages. Local preview: `http://localhost:4182/`; visual browser testing was unavailable. Other pages may have independent stylesheet version references and may need a hard refresh.
- Main and gh-pages deployments requested; Pattern site unchanged. See Git history for commit IDs and verify live propagation after deployment.

### 2026-12-22 — Main-site client cards and cursor
- Refined homepage client testimonial cards to landscape proportions, smaller text, circular photo frames, and a two-sided hover outline. Added translucent glass cursor styling and a thinner pointer rim.
- Local preview: `http://localhost:4182/`. Changes are in `Portfolio V2/index.html`, `css/style.css`, and `assets/glass-pointer.svg`, mirrored to gh-pages. Browser visual verification remains outstanding; users may need a hard refresh due to cached assets.
- Main and gh-pages deployments requested; Pattern site remains unchanged. See branch history for commit IDs.

### 2026-12-21 — Client feedback carousel
- Corrected Rishit's quote to “his UX design finesse” and changed the main homepage testimonials into a looping, draggable carousel using the site's accent; hover pauses it and reduced motion disables autoplay.
- Four Framer-hosted image URLs returned HTTP 200; carousel JavaScript syntax checked. Visual browser and Cloudflare custom-domain verification unavailable in this environment. Local preview: `http://localhost:4182/`.
- Main and gh-pages deployments requested; see Git history for commit IDs.

### 2026-12-21 — Main-site client testimonials
- Added four client testimonials and linked Framer-hosted photographs to the main homepage, in both `Portfolio V2/index.html` and GitHub Pages `index.html`. Pattern peer testimonials remain separate.
- Source: `https://ahaduddin.framer.website/`. Original quotes preserved, including Rishit's inconsistent pronoun; user should review attribution, photos and wording.
- Local preview: `http://localhost:4182/`; visual browser testing unavailable. Main and gh-pages deployments requested; check branch history for commit IDs and live propagation.

### 2026-12-21 — Pattern testimonial refinements
- Added Swastika and Hemananda Behera, softened carousel edges, added subtle revolving perspective and lighter testimonial text. Carousel pauses on hover and can be dragged; blue hover stroke draws from opposite sides.
- Local preview: `http://localhost:4183/#testimonials`; carousel script syntax checked. Browser-based visual verification was unavailable.
- Deploy updates to `main`, `gh-pages`, and `pattern-v1`; retain GitHub-specific close/Escape navigation. See branch history for commit IDs.

### 2026-12-21 — Pattern testimonials and neural styling
- Added a compact, horizontally moving testimonial carousel before Selected Work, with a two-sided blue hover outline; hovering pauses movement and mouse dragging is supported. Adjusted the large-number dots and neural pulses to resemble the supplied reference, retaining the sticky scroll interaction.
- Local preview: `http://localhost:4183/`; carousel JavaScript syntax checked. Browser-based motion and hover verification remains outstanding.
- Deployment copies: `main` Pattern-Website, `pattern-v1`, and GitHub Pages `pattern/`; GitHub's Pattern return routing must stay on GitHub. See Git history for deployment commits.

### 2026-12-21 — GitHub Pattern return routing
- Changed GitHub Pages `pattern/index.html` so its close link and Escape return to `/ahaduddin.com/`, ignoring personal-domain referrers, stored return URLs, and external browser history.
- Verified locally at `http://localhost:4181/ahaduddin.com/pattern/`: close and Escape returned to the local GitHub-style homepage. GitHub Pages commit `6ebf8b1` pushed; live deployment propagation still needs verification.
- The main repository's `Pattern-Website/index.html` has a pre-existing uncommitted sync with the separate Pattern deployment; preserve it. No Cloudflare or Pattern branch deployment was made.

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

### 2026-12-19 — Handoff reviewed
- **Changed:** Appended this session entry to `HANDOFF.md`; no website behavior changed.
- **Verification:** Read the handoff and checked Git status; localhost and live testing were not applicable.
- **Pushed commits:** None (`main`, `gh-pages`, and `pattern-v1` were not pushed).
- **Open TODOs:** Await the requested portfolio task. `Portfolio V3/` was already untracked when this session began.

### 2026-12-19 — Local preview attempt
- **Changed:** Updated `HANDOFF.md` only; no website behavior changed.
- **Verification:** Starting the `Portfolio V2` server on port 8088 failed with `PermissionError: Operation not permitted`; localhost preview was not verified.
- **Pushed commits:** None (`main`, `gh-pages`, and `pattern-v1`).
- **Open TODOs:** Start the local server outside the restricted execution environment to preview the portfolio. Ignore `Portfolio V3/` per user instruction.

### 2026-12-20 — Pattern button hover
- **Changed:** `Portfolio V2/index.html` removes the blue hover shadow from the “Explore Two Years at Pattern here” button while retaining its hover movement.
- **Verification:** Reloaded `http://localhost:8088/` and hovered the button; computed `box-shadow` was `none`. Live verification not applicable.
- **Pushed commits:** None (`main`, `gh-pages`, and `pattern-v1`).
- **Open TODOs:** None for this change; ignore `Portfolio V3/` per user instruction.

### 2026-12-20 — Live deployment requested
- **Changed:** Updated `HANDOFF.md`; the previously tested Pattern button hover change remains in `Portfolio V2/index.html`.
- **Verification:** Local hover was verified in the preceding entry. `git status` shows the two intended modified files; `git remote -v` returned no configured remote in this environment. Live deployment was not verified.
- **Pushed commits:** None (`main`, `gh-pages`, and `pattern-v1`); Git metadata is read-only and no GitHub connector or approval link is available in this session.
- **Open TODOs:** Deploy the tested change to all three branches from an environment with Git write access and the documented GitHub remote. Ignore `Portfolio V3/`.

### 2026-12-20 — GitHub access check
- **Changed:** Updated `HANDOFF.md` only; the tested hover change remains local.
- **Verification:** GitHub connector read the `main`, `gh-pages`, and `pattern-v1` homepage files; a requested `main` update returned HTTP 403, resource not accessible by integration. No live changes were made.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User must grant the GitHub app repository write access, then deploy and verify all branches. Ignore `Portfolio V3/`.

### 2026-12-20 — Pattern hover change deployed
- **Changed:** `Portfolio V2/index.html` and the `gh-pages` root `index.html` remove the Pattern button's hover glow while keeping its hover movement; `HANDOFF.md` records this work.
- **Verification:** Localhost and `https://ahaduddin.com/` both returned `box-shadow: none` while the button was hovered. The `pattern-v1` homepage matches `Pattern-Website/index.html` by Git blob SHA; the Pattern site was not changed or retested.
- **Pushed commits:** `main` website change `36bf859b4c75dc36b63dd1e47b101d6c8d7cb791`; `gh-pages` `25f7eb2692893c8e054d71baa793e8cf41c7b1d0`; `pattern-v1` unchanged at `2c8bb2e33f642582a382fc12f06363fd1d1c9050` (no new push). The handoff log is recorded in a subsequent main commit.
- **Open TODOs:** Local Git metadata is read-only and the local `main` checkout has not been advanced to the GitHub connector commits; reconcile it before future Git operations. Ignore `Portfolio V3/`.


### 2026-12-20 — Vital Nutrients A+ & All AI Images (WebP)
- **Changed:**
  - Converted `Vital Nutrients A+.png` (8.05 MB) → `Portfolio V2/assets/amazon/vital-nutrients/vital-nutrients-aplus.webp` (503 KB) and added `Portfolio V2/work/vital-nutrients/index.html` under **Amazon & E-Com** (`tab-01` in `Portfolio V2/work/index.html`) + `Portfolio V2/js/pw-data.js`.
  - Converted 18 high-res PNGs from `PortfolioData/AI Generation Images/` (115.1 MB) → WebP (`Portfolio V2/assets/work/ai-all/01.webp`–`18.webp`, 1.62 MB total).
  - Created `Portfolio V2/work/ai-all-images/index.html` combining all 39 AI-generated images (18 new + 12 Just Ingredients + 9 Lodge) in a responsive masonry grid with lightbox zoom, added **All Images** at the top of **AI Generation** (`tab-05` in `Portfolio V2/work/index.html`), and added `ai-all-images` to `Portfolio V2/js/pw-data.js`.
- **Verification:** Verified on `http://localhost:8088/work/#tab-05`, `http://localhost:8088/work/ai-all-images/` (39/39 images, 0 failed requests), and `http://localhost:8088/work/vital-nutrients/` (0 failed requests, WebP A+ rendered).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Added 14 New Projects (Folders 19–32, Optimized WebP)
- **Changed:**
  - Converted 277.1 MB of lossless WebPs from `PortfolioData/19–32` → **17.74 MB** web-optimized lossy WebP (`quality=85`, max width `1900px`) under `Portfolio V2/assets/amazon/` and `Portfolio V2/assets/work/animals-ai/` (deduplicated identical `Animals-AI-04.webp`).
  - Added **Animals AI** (`Portfolio V2/work/animals-ai/`) under **AI Generation** (`tab-05`) and added its 3 visuals to **All Images** (`Portfolio V2/work/ai-all-images/`, now **42 images** total).
  - Added 12 new **Amazon & E-Com** (`tab-01`) project pages: `zyliss-image-stack`, `wilton-image-stack`, `wilton-aplus`, `wilton-brand-story`, `wahl-aplus`, `petsafe-brand-story`, `superfeet-image-stack`, `solsprings-aplus`, `gardena-aplus`, `great-lakes-wellness`, `natures-best`, and `thriveon-storefront`.
  - Updated `Portfolio V2/work/superfeet/index.html` with the full 2-part stacked Storefront (`Part-1` + `Part-2`).
  - Updated `Portfolio V2/work/index.html` and `Portfolio V2/js/pw-data.js`.
- **Verification:** Verified on localhost (`http://localhost:8088/`) across `/work/#tab-05`, `/work/animals-ai/`, `/work/zyliss-image-stack/`, `/work/superfeet/`, and `/work/thriveon-storefront/` with `0` failed requests.
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Layout Grids, Seamless Wilton A+, ThriveOn Storefront & Work Order
- **Changed:**
  - `Portfolio V2/css/style.css` (`?v=94`): Added `.v2-mod-grid--2col` (2×2 grid for Image Stacks), `.v2-mod-grid--3col` (3×3 grid for Brand Stories), and `.v2-seamless-stack` (0px-gap seamless module stack).
  - Updated all Image Stack pages (`zyliss-image-stack`, `wilton-image-stack`, `superfeet-image-stack`, `great-lakes-wellness`, `natures-best`) to use the 2×2 grid after the single main hero/overview (removed duplicate `GLW-IS-01` from the grid).
  - Updated `wilton-aplus` to render all 4 modules seamlessly with `0px` separation.
  - Updated Brand Story pages (`wilton-brand-story`, `petsafe-brand-story`) to render Overview + Background at top followed by a 3×3 grid for single cards.
  - Converted updated ThriveOn storefront image to lossless WebP in `PortfolioData/32-ThriveOn-Storefront/ThriveOn-Storefront-Desktop.webp` and web-optimized WebP in `Portfolio V2/assets/amazon/thriveon-storefront/ThriveOn-Storefront-Desktop.webp`.
  - Reordered `Portfolio V2/work/index.html` (`tab-01`) to start with: `ThriveOn Storefront` → `Solsprings A+` → `PetSafe Brand Story` → `Zyliss Image Stack`, followed by the rest.
- **Verification:** Verified all 6 checks on `http://localhost:8088/` (`work/#tab-01` order, `zyliss-image-stack` 2-col, `wilton-aplus` 0px seamless stack, `wilton-brand-story` 3-col, `great-lakes-wellness` 1 hero + 7 cards, `thriveon-storefront` 0 failed requests).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Left Project Data Split Layout, Edge-to-Edge 2×2/3×3 Cards, IS Panels & All Tab Order
- **Changed:**
  - `Portfolio V2/css/style.css` (`?v=95`): Removed `.55fr` second column and `16px` padding from `.v2-mod-card` inside `.v2-mod-grid--2col` and `.v2-mod-grid--3col` so images fit edge-to-edge with zero empty right strip.
  - Updated all 14 project pages (`zyliss-image-stack`, `wilton-image-stack`, `superfeet-image-stack`, `great-lakes-wellness`, `natures-best`, `wilton-aplus`, `wahl-aplus`, `wilton-brand-story`, `petsafe-brand-story`, `solsprings-aplus`, `gardena-aplus`, `vital-nutrients`, `thriveon-storefront`, `superfeet`) to use `.v2-case-story` with `.v2-case-sticky` project metadata on the left and visuals/grids on the right.
  - Renamed Image Stack grid headings to **IS Panels** (and Brand Story grid headings to **Brand Story Cards**).
  - Updated `Portfolio V2/work/index.html` (`tab-all` **All** tab as well as `tab-01` **Amazon & E-Com**) to lead with `ThriveOn Storefront` → `Solsprings A+` → `PetSafe Brand Story` → `Zyliss Image Stack`.
- **Verification:** Verified on `http://localhost:8088/` (`work/` All tab order, `zyliss-image-stack` left metadata + `IS Panels` + edge-to-edge 2×2 cards, `wilton-brand-story` left metadata + edge-to-edge 3×3 cards).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Overlay Grids (`pw.js`) for Left Bar + 2×2 / 3×3 / Seamless / Masonry
- **Changed:**
  - `Portfolio V2/js/pw.js` (`?v=35`) & `Portfolio V2/css/style.css` (`?v=96`): Updated `fill(s)` to render `is-2col` (`IS Panels` + `.pw-grid-2`), `bs-3col` (`Brand Story Cards` + `.pw-grid-3`), `seamless` (`.pw-seamless` 0px stack), and `masonry` (`.pw-masonry`) inside the right-hand overlay stack alongside the `.pw-ov__info` left sidebar.
  - `Portfolio V2/js/pw-data.js` (`?v=15`): Added `layout` tags to all 14 new projects, `superfeet` (2-part storefront), `ai-all-images` (42 visuals), and `animals-ai`; deduplicated `01` on `great-lakes-wellness`, `superfeet-image-stack`, `natures-best`, and `wilton-aplus`.
  - Updated cache-bust query params in `Portfolio V2/work/index.html`.
- **Verification:** Verified on `http://localhost:8088/work/` clicking `Zyliss Image Stack` (`?open=zyliss-image-stack`: left bar + `IS Panels` + 2-col 8 items) and `?open=wilton-brand-story` (left bar + 3-col 12 items).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Clean Brand Names, All Tab Sequence, Homepage Amazon Grid, Standalone All AI Images & Padded Lightbox
- **Changed:**
  - `Portfolio V2/js/pw-data.js` (`?v=16`) & standalone `Portfolio V2/work/*/index.html`: Stripped project-type suffixes (`Storefront`, `A+`, `Brand Story`, `Image Stack`, `AI`) from card/page titles and `#ldrWord` preloaders so titles show pure brand names, while displaying exact project types (`Amazon Storefront`, `Amazon A+ Content`, `Amazon Brand Story`, `Amazon Image Stack`) inside `.v2-eyebrow`.
  - `Portfolio V2/work/index.html`: Rebuilt `tab-all` (`All`) to include all `Amazon & E-Com`, `Branding & Web Design`, and `Pre AI` projects (45 total, excluding `AI & Automations` and `AI Generation`), led strictly by `ThriveOn` → `Solsprings` → `Goodyear` → `EltaMD` → `ROH by NAK Hair` → `The North Face` → `Foxtale` → `GAT Sport` → `Aravi Organics` → `addMatrix` → `Eat Anytime` → `Zyliss` → `PetSafe`. Reduced `tab-05` (`AI Generation`) to only `All AI Images`.
  - `Portfolio V2/js/pw.js` (`?v=36`), `Portfolio V2/work/ai-all-images/index.html`: Bypassed `pw.js` overlay for `ai-all-images` so clicking `All AI Images` opens `/work/ai-all-images/` directly with no sidebar, centered headline & subtext, and a 42-image responsive multi-column grid.
  - `Portfolio V2/index.html` & `Portfolio V2/rep/exp1/index.html`: Updated `"Some of my recent Amazon Projects"` to 7 cards in sequence: `ThriveOn` → `Goodyear` → `EltaMD` → `The North Face` → `ROH by NAK Hair` → `Superfeet` → `GAT Sport`.
  - `Portfolio V2/css/style.css` (`?v=97`) & `Portfolio V2/js/main.js` (`?v=71`): Updated `.v2-lb` lightbox (`z-index: 5000`, `clamp(28px, 4.5vw, 56px)` padding on all sides, capture-phase `Escape` handler so `Esc` closes only the lightbox before `pw.js` overlay/global back) and added `data-zoomable` to all `pw.js` overlay images.
- **Verification:** Verified on `http://localhost:8088/` across `/`, `/work/` (`All` tab, `Solsprings` overlay + lightbox + double-`Esc`, `AI Generation` tab), and `/work/ai-all-images/` (centered header, no sidebar, 42 images, padded lightbox + `Esc`).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Stitched Wilton A+ into Single Tall Image
- **Changed:**
  - Stitched `Wilton-Aplus-Module-01.webp` through `04.webp` (`1900×1175` each) into `Portfolio V2/assets/amazon/wilton-aplus/Wilton-Aplus-Full.webp` (`1900×4700`).
  - Updated `wilton-aplus` in `Portfolio V2/js/pw-data.js` (`?v=17` in `Portfolio V2/work/index.html`) and `Portfolio V2/work/wilton-aplus/index.html` to render the single stitched `Wilton-Aplus-Full.webp`.
- **Verification:** Verified on `http://localhost:8088/work/?open=wilton-aplus` and `http://localhost:8088/work/wilton-aplus/` (`1900×4700`).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Great Lakes Wellness Panel 09 Thumbnail & Top-5 Placement
- **Changed:**
  - Updated `great-lakes-wellness` card thumbnail to `assets/amazon/great-lakes-wellness/GLW-IS-08.webp` (panel `09`, centered) and placed `Great Lakes Wellness` at **#5** in `Portfolio V2/work/index.html` (`tab-all` and `tab-01`), `Portfolio V2/index.html`, and `Portfolio V2/rep/exp1/index.html`.
- **Verification:** Verified on `http://localhost:8088/` across `/`, `/work/` (`All`), and `/work/#tab-01` (`Amazon & E-Com`).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Stitched Superfeet Storefront & Updated Thumbnail
- **Changed:**
  - Stitched `Superfeet-Storefront-Part-1.webp` and `Part-2.webp` (`1900×3752` each) into `Portfolio V2/assets/amazon/superfeet-storefront/Superfeet-Storefront-Full.webp` (`1900×7504`).
  - Saved the user-provided Run Pacer Elite thumbnail as `Portfolio V2/assets/amazon/superfeet-storefront/Superfeet-Storefront-Thumbnail.webp` and updated `Superfeet` card thumbnails in `Portfolio V2/index.html`, `Portfolio V2/rep/exp1/index.html`, and `Portfolio V2/work/index.html` (`?v=18` on `pw-data.js`).
  - Updated `superfeet` in `Portfolio V2/js/pw-data.js` and `Portfolio V2/work/superfeet/index.html` to render the single stitched `Superfeet-Storefront-Full.webp`.
- **Verification:** Verified on `http://localhost:8088/?skipIntro=1`, `http://localhost:8088/work/?open=superfeet`, and `http://localhost:8088/work/superfeet/` (`1900×7504`).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Brand Logo Slider Update & 3×3 Homepage Recent Projects Block
- **Changed:**
  - Added 11 new monochrome SVG brand logos in `Portfolio V2/assets/logos/` (`thriveon.svg`, `solsprings.svg`, `great-lakes-wellness.svg`, `petsafe.svg`, `zyliss.svg`, `wilton.svg`, `wahl.svg`, `gardena.svg`, `natures-best.svg`, `vital-nutrients.svg`, `ethora.svg`) and added them to `.v2-brands-track` on `Portfolio V2/index.html` and `Portfolio V2/rep/exp1/index.html`.
  - Added `Ethora` (`work/?open=ethora`) as the 9th card in `"Some of my recent Amazon Projects"` alongside `Great Lakes Wellness` (#5) to form a 3×3 grid.
  - Lowered `.v2-proj-grid` 2-column breakpoint in `Portfolio V2/css/style.css` (`?v=98`) from `1040px` to `860px` so the 3×3 grid holds on standard laptop/split viewports.
- **Verification:** Verified on `http://localhost:8088/?skipIntro=1` (all 30 brand logos HTTP 200; 9 homepage cards in 3×3 layout).
- **Open TODOs:** None. Ignore `Portfolio V3/`.


### 2026-12-20 — Real Brand SVG/PNG Logos in Homepage Slider
- **Changed:**
  - Replaced plain-text SVGs with real official vector SVGs / transparent RGBA PNGs for: `thriveon.png` (`trythriveon.com`), `great-lakes-wellness.svg` (`greatlakeswellness.com`), `petsafe.svg` (`petsafe.com`, opaque yellow pill stripped), `zyliss.png` (`us.zyliss.com`, red pill stripped to transparent RGBA), `wilton.svg`, `wahl.svg`, `gardena.svg` (opaque white backgrounds & fixed square dimensions stripped), `natures-best.svg` (`naturesbest.co.uk`), and `vital-nutrients.svg` (`vitalnutrients.co`). Kept clean monochrome SVG wordmarks for `solsprings.svg` and `ethora.svg` (no standalone public SVG/PNG available).
  - Updated `Portfolio V2/index.html` and `Portfolio V2/rep/exp1/index.html` to reference `thriveon.png` and `zyliss.png`.
- **Verification:** Verified on `http://localhost:8088/?skipIntro=1` (all 11 logos HTTP 200, transparent backgrounds, crisp white rendering on dark background with zero solid boxes).
- **Open TODOs:** None. Ignore `Portfolio V3/`.

### 2026-12-20 — Logo slider handover check
- **Changed:** `HANDOFF.md` only; no site files or behavior changed in this session.
- **Verification:** Local `http://localhost:8088/` and live `https://ahaduddin.com/` loaded the logo slider without broken image elements. Checked GitHub branch heads and the project artwork. The Solsprings and Ethora SVGs are still generic text placeholders; the project artwork spells the former brand `Solspring` (singular). Ethora's official site was unavailable during the check.
- **Pushed commits:** None in this session. Existing branch heads: `main` `c59885aeda3d59faa268c0707c0796f0ed12d22e`, `gh-pages` `d4d6cd4b5963329b423df363102088b753154bea`, `pattern-v1` `2c8bb2e33f642582a382fc12f06363fd1d1c9050`.
- **Open TODOs:** Replace the two generic text placeholders with verified genuine logos, test on localhost, and deploy the changes. Ignore `Portfolio V3/`.

### 2026-12-20 — Supplied Solspring logo
- **Changed:** Added user-supplied `Portfolio V2/assets/logos/solspring-official.svg` and updated references in `Portfolio V2/index.html` and `Portfolio V2/rep/exp1/index.html`; homepage alt text now reads Solspring.
- **Verification:** On localhost:8088 both logo instances loaded (232 × 52 source SVG). The live homepage still served the old logo when checked immediately after pushing, so deployment propagation remains to be verified. Project thumbnail frames use a responsive 16:11 aspect ratio and `object-fit: cover`.
- **Pushed commits:** `main` site commits `079ef9421153d12d287a0f9a8a254c2309bdc7d2`, `bc0693321bc68a0c19afa974b2a5b00a42a5c69d`, `f3098bc23bd18802f35e6b459e22533c2acad232`; `gh-pages` site commits `29ee3a5b983e371d9eadd451082a29b1a5ddd4ae`, `c59fa17bb15eded9d705be966d1891b7e86ad91d`, `05e3c50d1e80fafef238ebbff9b0afcf8384b28e`; `pattern-v1` unchanged at `2c8bb2e33f642582a382fc12f06363fd1d1c9050`. Handoff recorded in a subsequent main commit.
- **Open TODOs:** Verify the updated logo on the live homepage after deployment; Ethora still needs an authentic logo. Local Git metadata is read-only, so the local checkout must be reconciled with connector commits before future Git operations. Ignore `Portfolio V3/`.

### 2026-12-20 — Seamless brand slider
- **Changed:** `Portfolio V2/index.html` and `Portfolio V2/rep/exp1/index.html` now repeat all 30 logos, add the missing final gap, and adjust the animation duration to 45 seconds to maintain a similar scroll speed.
- **Verification:** Localhost:8088 showed 60 loaded logos with matching halves; measured repeat offset exactly matched half the track width (5876.453px at a 1280px viewport). Live verification not applicable; no deployment requested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Deploy if requested. Ethora still needs its authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — AI Generation tab repair
- **Changed:** `Portfolio V2/work/index.html`: removed an incomplete duplicate of Pre AI cards left outside the tab panels, which appeared on all tabs and disrupted the AI Generation layout.
- **Verification:** On localhost:8088, AI Generation shows its All AI Images card without stray Pre AI content; switching to Pre AI shows its own cards, and opening All AI Images reaches the 42-image gallery. The seamless logo slider change from the previous entry remains local.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`). Live verification not applicable.
- **Open TODOs:** Deploy both local fixes when requested; Ethora still needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Slider and AI tab fixes pushed
- **Changed:** Deployed complete looping logo track and removal of stray Pre AI markup in `Portfolio V2/index.html`, `Portfolio V2/rep/exp1/index.html`, and `Portfolio V2/work/index.html`, with matching `gh-pages` files.
- **Verification:** Both fixes were tested on localhost in preceding entries. Live homepage serves 60 logos in identical halves; repeat offset matches half the track width, and the Solspring SVG is present. The live AI tab still served the older markup during the immediate post-push check; verify again after deployment propagation.
- **Pushed commits:** `main`: `871e41f4c25690d1414a6a8733aceae944820edc`, `fc8e30f76a5d000b90c70ff34f960f6d9155c8c2`, `e10c3abf252ab77ce86ef232d3f599647443f667`; `gh-pages`: `00ba2dc2eb3aef67e19345232b704034856de23c`, `ea831b4e8f16e11d25e90f1967eae64925305bf5`, `8d70cbb5a3a1406543c14a0e293653345e23f53f`; `pattern-v1` unchanged at `2c8bb2e33f642582a382fc12f06363fd1d1c9050`. Handoff recorded in a subsequent main commit.
- **Open TODOs:** Confirm the AI tab live after propagation; Ethora needs its authentic logo. Local Git checkout has not been advanced to connector commits because Git metadata is read-only. Ignore `Portfolio V3/`.

### 2026-12-20 — Live AI tab confirmed
- **Changed:** `HANDOFF.md` only; no further website changes.
- **Verification:** Rechecked `https://ahaduddin.com/work/#tab-05` after propagation: the All AI Images card is visible and zero stray Pre AI cards are visible. The live slider was verified in the preceding entry.
- **Pushed commits:** No additional site commits; see prior entry for `main` and `gh-pages`. `pattern-v1` remains `2c8bb2e33f642582a382fc12f06363fd1d1c9050`. Handoff recorded in a subsequent main commit.
- **Open TODOs:** Ethora needs its authentic logo; reconcile local Git checkout before future Git operations. Ignore `Portfolio V3/`.

### 2026-12-20 — Accent slashes on project cards
- **Changed:** `Portfolio V2/css/style.css` adds an accent-colored `// ` before `.v2-proj-t` project card headings; updated stylesheet cache versions to `v=99` across HTML files that reference it. Project descriptions remain unchanged.
- **Verification:** On localhost:8088/work/, the ThriveOn card rendered the `// ` prefix in `#f4ff54` and retained its description; the shared rule covers project card headings across the site. Live verification not applicable.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Deploy when requested; Ethora still needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Refined project card slashes
- **Changed:** `Portfolio V2/css/style.css` reduces the accent slashes to 72% of the project title size, aligns them to the text baseline and adds spacing before the name; HTML stylesheet cache references were bumped to `v=100`.
- **Verification:** On localhost:8088/work/ the browser reports a 14.4px slash against a 20px title, baseline alignment, a 6.48px gap, and the accent color. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Deploy card styling when requested; Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Larger, centered card slashes
- **Changed:** `Portfolio V2/css/style.css` increases project title slashes to 85% and vertically centers them; bumped stylesheet references to `v=101` across HTML files.
- **Verification:** Reloaded localhost:8088/work/; computed slash size is 17px alongside the 20px title, with `vertical-align: middle` and accent color. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Deploy card styling when requested; Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Optical alignment of project slashes
- **Changed:** `Portfolio V2/css/style.css` shifts project-title slashes upward by 0.16em to align them visually with the name; stylesheet references bumped to `v=102`.
- **Verification:** Reloaded localhost:8088/work/ and confirmed the 17px slashes receive an upward 2.72px transform. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review optical alignment locally; deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Project title reveal animation
- **Changed:** `Portfolio V2/js/main.js` progressively reveals project-card titles as they enter the viewport; `Portfolio V2/css/style.css` animates each accent slash in sequence followed by a clipped name reveal, preserving descriptions and an accessible static fallback for reduced motion. HTML asset references bumped to `style.css?v=103` and `main.js?v=72`.
- **Verification:** `node --check` passed. On localhost:8088/work/, observed slashes transition sequentially and the title reveal fully on scroll, checked tab switching, and confirmed subtext remains. Homepage initialized all nine title animations. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Review animation locally and deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Thumbnail and title reveal timing
- **Changed:** `Portfolio V2/js/main.js` waits for the page preloader to finish before observing cards, then reveals cards as they enter view. `Portfolio V2/css/style.css` adds a left-to-right thumbnail reveal and begins the sequential slashes and title midway through it. Updated cache references to `style.css?v=104` and `main.js?v=73`.
- **Verification:** `node --check` passed. On localhost:8088/work/, confirmed the first card remains unrevealed while `ldr-on` is active and starts after it clears; switching to AI & Automations triggered the thumbnail reveal and title sequence. Reduced-motion fallback retained. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review on localhost; deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Faster card reveal easing
- **Changed:** `Portfolio V2/css/style.css` shortens thumbnail and title animations and uses a quicker ease-out curve; slash timing remains staggered and follows the thumbnail. Bumped stylesheet references to `v=105`.
- **Verification:** Reloaded localhost:8088/work/ and confirmed the browser uses a 0.62s thumbnail reveal with cubic-bezier(0.16,1,0.3,1), followed by a 0.48s name reveal. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review on localhost; deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Downward slash entrance
- **Changed:** `Portfolio V2/css/style.css` makes each project-title slash enter from above; stylesheet references bumped to `v=106`.
- **Verification:** Reloaded localhost:8088/work/ and confirmed the initial slash transform is 6px upward before the staggered transition. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review locally and deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Top-down slash mask
- **Changed:** `Portfolio V2/css/style.css` replaces the slashes' downward movement with a top-to-bottom clipping reveal, retaining their stagger and title animation; bumped stylesheet references to `v=107`.
- **Verification:** On localhost:8088/work/ confirmed the slashes begin fully clipped from the bottom and transition using `clip-path`. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Review locally and deploy when requested; Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Updated project thumbnails
- **Changed:** Added 19 original 3200×2200 lossless WebPs to `Portfolio V2/assets/thumbnails/` and updated matching project cards on the homepage, Work tabs, staging homepage, and related-project sections in eight case-study pages. User selected `Nature-s-Best-THB.webp` for Nature's Best; the alternate `Natures-Best-IS-THB.webp` was not used because there is one matching project card.
- **Verification:** Localhost:8088/work/ rendered the first six new thumbnails; all 66 thumbnail references resolve to local files, with 19 updated cards in the All tab. Original WebPs total about 90 MB; individual files are approximately 1.5–7.5 MB, which may slow image loading. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review locally; consider web optimization if desired, then deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Adjusted animated slash alignment
- **Changed:** `Portfolio V2/css/style.css` removes the previous upward offset from both static and animated slashes, bringing them down relative to the project names; stylesheet references bumped to `v=108`.
- **Verification:** Reloaded localhost:8088/work/ and visually inspected project cards after their reveal. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review alignment and thumbnails locally before deployment. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Site thumbnail performance and refreshed exports
- **Changed:** Generated 1600×1100 JPEG website copies from the supplied 3200×2200 lossless WebPs, updated 19 thumbnail references across the site, and removed the temporary lossless site copies; originals remain in `/Users/ahaduddin/Documents/Ahad/PortfolioData/Thumbnails/`. Reprocessed the seven updated GAT, Superfeet (2), MegaFood, Wilton (2), and Gardena exports under new `-v2.jpg` filenames. `Portfolio V2/css/style.css` removes permanent `will-change` from every project image; bumped CSS references to `v=109`.
- **Verification:** All 66 thumbnail references resolve. On localhost:8088/work/ the first six optimized images loaded at 1600px; a project overlay opened successfully. Re-exported GAT thumbnail loaded and the other refreshed assets are referenced with lazy loading. Thumbnail set reduced from approximately 90 MB to 6.9 MB. JPEG is lossy and resized, so original lossless quality remains in PortfolioData rather than in the web copies. No formal frame-rate benchmark or live test was performed.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to review performance and refreshed thumbnails locally, then deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Loading and animation review
- **Changed:** `HANDOFF.md` only; no site behavior changed.
- **Verification:** Reviewed the preloader timing, lazy image loading, Lenis settings, and project-card animation timing. The preloader ends on its animation or a 2.2-second fallback rather than waiting for image decoding; card reveals deliberately start afterward. No frame-rate, network, or device benchmark was performed.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** Diagnose measured performance and adjust preload/animation timing if requested. Existing local thumbnail and animation changes remain unpushed; Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Work page loading and motion optimization
- **Changed:** `Portfolio V2/work/index.html`, `Portfolio V2/js/main.js`, and `Portfolio V2/css/style.css`: the Work preloader now prioritizes and decodes the selected tab's first three thumbnails before exiting, with a bounded wait; card reveals start after it clears. Shortened card/title timing and increased Lenis interpolation to make scrolling respond sooner. Asset references bumped to `style.css?v=110` and `main.js?v=74` across HTML files.
- **Verification:** `node --check` passed. On localhost:8088/work/, first three images were eager/high priority and loaded while the preloader waited; loader cleared and cards revealed afterward. Direct `#tab-05` selected and prioritized the AI thumbnail. No throttled-network or frame-rate benchmark performed. Live not tested.
- **Pushed commits:** None (`main`, `gh-pages`, `pattern-v1`).
- **Open TODOs:** User to assess responsiveness locally and deploy when requested. Ethora needs an authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Pattern project gallery update
- **Changed:** `Pattern-Website/index.html` and `artwork/portfolio/`, `artwork/thumbnails/` add the confirmed Pattern projects, updated thumbnails and artwork, matching project counts, and two-/three-column project layouts. Existing Superfeet, GAT and MegaFood artwork were refreshed. Main portfolio thumbnail and motion updates from previous entries remain included for deployment. Pattern report metrics and the `#trim` SVG were preserved.
- **Verification:** Localhost:8089 served the gallery with 26 cards and correct category counts; ThriveOn opened and Zyliss displayed its two-column image stack with loaded artwork. Inline scripts compiled and referenced project files exist. Localhost:8088 was tested in the preceding entries.
- **Pushed commits:** Deployment pending; prior heads main `60f76f4d166a9acfac5640730595d04b38797acb`, gh-pages `8d70cbb5a3a1406543c14a0e293653345e23f53f`, pattern-v1 `2c8bb2e33f642582a382fc12f06363fd1d1c9050`.
- **Open TODOs:** Publish and verify all three branches; reconcile stale local Git metadata; Ethora still needs its authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Pattern gallery and portfolio deployment
- **Changed:** Published the Pattern gallery updates and pending Portfolio V2 thumbnails, animation, and loading changes documented above. `Portfolio V2/rep/index.html` was excluded from both branch updates after automatic review rejected its upload because it contains a hard-coded archive password; its cache-version-only local modification remains unpushed.
- **Verification:** Local checks are documented in the preceding entry. All three GitHub branch updates succeeded; live propagation remains to be checked.
- **Pushed commits:** `main` `d8f69d91043d3664fe6ad1ba9ce0b486f5d3d3ce`; `gh-pages` `2326cc366a2afe3294ee3651738ccf90e0ed463c`; `pattern-v1` `462bf7268b2d7b94b6850329dfa57afac043ce80`. This log will be recorded in a subsequent main commit.
- **Open TODOs:** Verify live propagation; archive page cache reference remains unsynced due to the rejected upload; reconcile stale local Git metadata. Ethora still needs its authentic logo. Ignore `Portfolio V3/`.

### 2026-12-20 — Deployment follow-up
- **Changed:** `HANDOFF.md` only since the site commits above.
- **Verification:** Immediately after the pushes, the live Pattern site still served the previous 13-card gallery, so Cloudflare propagation was not yet confirmed. Localhost:8089 served 26 cards.
- **Pushed commits:** Site commits are listed in the previous entry. Uploading this updated handoff was rejected by automatic review because the document contains an archive password, so this final log is local only.
- **Open TODOs:** Recheck live deployment propagation; resolve the blocked handoff and archive-page updates without exposing a password; local Git metadata remains stale. Ignore `Portfolio V3/`.

### 2026-12-20 — Asset loading cleanup
- **Changed:** `Pattern-Website/index.html` moves 21 inline WebP images and the methodology PDF to `Pattern-Website/artwork/embedded/` without re-encoding, adds lazy loading to below-fold preview thumbnails, and removes a duplicate animation condition. `Portfolio V2/index.html` and `Portfolio V2/rep/exp1/index.html` defer logo loading. Removed the archive password value from this handoff; the user chose to keep the existing client-side archive gate as a convenience, not security.
- **Verification:** Pattern HTML reduced from 626,411 to 145,139 bytes; localhost:8089 displayed 26 gallery cards without completed broken images and served the PDF (HTTP 200). All five inline scripts parsed; `#trim` markup remained unchanged. On localhost:8088 all 60 logo elements were marked for lazy loading. No throttled-network or frame-rate benchmark was performed.
- **Pushed commits:** Pending. Previous site heads were `main` d8f69d91043d3664fe6ad1ba9ce0b486f5d3d3ce, `gh-pages` 2326cc366a2afe3294ee3651738ccf90e0ed463c, `pattern-v1` 462bf7268b2d7b94b6850329dfa57afac043ce80.
- **Open TODOs:** Publish and verify the changes; the archive page itself remains excluded from deployment because its client-side password triggered automatic review. Local Git metadata is stale. Ignore `Portfolio V3/`.

### 2026-12-20 — Asset optimization deployment
- **Changed:** Published the asset loading cleanup recorded above; removed the archive password value from this document while retaining the existing convenience gate per user instruction.
- **Verification:** Localhost:8088 and :8089 checks passed as described above. The live Pattern site now shows 26 gallery cards, confirming the previous gallery deployment; immediately after this push it still served the older embedded PDF, so the latest asset optimization had not yet propagated. No benchmark was performed.
- **Pushed commits:** `main` 7913f92c1dd72424a20926837f22e51b25f1f625; `gh-pages` e3529e6f13e9caf5cf5a80168918fdc48d35b012; `pattern-v1` fb2335dc0de04933f60363ab1f5ef302f6a52fe7.
- **Open TODOs:** Recheck live asset propagation; the archive gate is client-side and is not security. Automatic review previously rejected uploading its changed page because of its hard-coded password; the gate page was not altered or redeployed. Local Git checkout remains stale; ignore `Portfolio V3/`.

### 2026-12-20 — Pattern thumbnails, project layouts and pill transition
- **Changed:** Supplied NAK Hair and Wahl thumbnails are in `Portfolio V2/assets/thumbnails/` and `Pattern-Website/artwork/thumbnails/`, with card references updated on both sites; Pattern's NAK category preview is updated too. `Pattern-Website/index.html` puts GAT and Lodge image-stack panels in two columns and MegaFood brand-story cards in three columns, in addition to existing grids. `Portfolio V2/index.html` and `rep/exp1/index.html` expand a matching Pattern surface from the pill before navigation, with reduced-motion and modified-click fallbacks. Intro text reveal masks in both sites allow descenders to show.
- **Verification:** User explicitly requested direct publishing without localhost preview. Inline scripts parsed with Node; all Pattern image-stack and brand-story projects have grid layouts; thumbnail files exist; the Pattern `#trim` SVG remains unchanged. Live checks pending; no performance benchmark performed.
- **Pushed commits:** Pending; previous heads main a88f03dba1162d8cfe22c47910c908a97cda6067, gh-pages e3529e6f13e9caf5cf5a80168918fdc48d35b012, pattern-v1 fb2335dc0de04933f60363ab1f5ef302f6a52fe7.
- **Open TODOs:** Publish and verify all three branches, including actual transition and intro reveal on desktop/mobile. Archive gate remains a client-side convenience; local Git metadata is stale. Ignore `Portfolio V3/`.

### 2026-12-20 — Thumbnail and transition deployment
- **Changed:** Published the NAK Hair and Wahl thumbnails, Pattern project grids, expanded pill transition and intro clipping correction described in the preceding entry.
- **Verification:** Node parsed all modified inline scripts and the Pattern hairline SVG is unchanged. Localhost testing was skipped at the user's explicit request. Immediately after pushing, the live Pattern site still served the previous thumbnail URLs, so propagation and visual verification of the new release are outstanding.
- **Pushed commits:** `main` fcb387b0f259039f956b7e01f3e7bf25b6f0cfc9; `gh-pages` 2893a0309e78b18efae28621b579ba400414de89; `pattern-v1` 08f04b883431ca4bc7646e04e64e2f8630bbc845.
- **Open TODOs:** Check live propagation, test transition and grids, including on mobile; archive gate is convenience-only; local Git checkout is stale. Ignore `Portfolio V3/`.

- 2026-12-20 — North Face thumbnail refresh: replaced the work-grid North Face thumbnail reference with an optimized WebP (1200×825) and added `Portfolio V2/assets/thumbnails/the-north-face.webp`. Synced main portfolio deployment to `gh-pages`. Pattern standalone index currently contains no North Face project/reference, so no Pattern gallery file was changed. Verification: repository refs and WebP file presence checked after push. Commits: main `8c6a44bad3107754a36baaa0ce2c377d7d335198`; gh-pages `0a7dac432a89cc4272eb7f0c4318cacdef81acca`.

- 2026-12-20 — Work ordering refresh: on the main portfolio All and Amazon & E-Com tabs, moved the requested priority run immediately after ROH by NAK Hair: Zyliss → PetSafe → NAK Hair → MegaFood → Keeps → Wilton. Mirrored the priority on Pattern while preserving its deliverable-type grouping: A+ starts ROH → NAK Hair → Keeps → Wilton; Image Stacks starts Zyliss → Wilton; Brand Story starts PetSafe → MegaFood → Wilton. Synced deployments to gh-pages and pattern-v1 and verified final card order from deployed branch files.

- 2026-12-20 — North Face thumbnail cache refresh: changed both Work-page North Face card references from `the-north-face.webp` to the clean cache-breaking filename `the-north-face-v2.webp` (no query strings) and added the same WebP asset under that filename. Synced main and gh-pages. Verification: both deployed branch files contain 2 references to the v2 WebP and the asset exists on each branch. Commits: main `876cf4bb9c745889f42868b826c124dc51d6cea6`; gh-pages `7544aeedbed06a9304a49f422eda722540b17abf`.

- 2026-12-20 — Corrected North Face thumbnail using the user-supplied mountain/cloud artwork with centered white The North Face logo. Replaced the actual `the-north-face-v2.webp` binary on main and gh-pages (previous attempt only renamed the old asset). Verification: replacement blob SHA `11dd01844553455ab8b6cbfe85aaf9af2dc631cb` is deployed on both branches. Commits: main `91ebd105d62d3f6e13c96dbea51727da98bd204b`; gh-pages `ff19b7e07c8e9022e5feab1b0c91bb73cc21f9a8`.

- 2026-12-20 — Performance pass for main portfolio + Pattern. Audit found Portfolio raster payload ~112.6 MB total with ~90.7 MB JPG/PNG, Pattern ~44.6 MB with ~25.4 MB JPG/PNG; much of this is deep case-study artwork, so initial-load optimization was prioritized without destructive quality loss. Work page: first 6 visible images now eager/high-priority, remaining images lazy/low-priority; replaced the 2.10 MB Alpino full-storefront image used as a card thumbnail with the existing ~0.37 MB preview; trimmed unused Big Shoulders Display + Montserrat Google font requests. Homepage: trimmed same unused font families, prioritized hero portrait, kept brand logos lazy/low-priority. Shared CSS: added content-visibility/contain-intrinsic-size for offscreen project cards. Main pages now preconnect to Google Fonts. Pattern: lazy gallery/card images marked low fetch priority. Synced to gh-pages and pattern-v1. Key commits: main work `658ceef24efbd51045dd142e26e9e8193274581a`, main home `705633934288ad2a12921d38b7cd882a185bebcd`, main CSS `2d95631b805958093ea4b16e5acadd75907bd199`; gh-pages work `07041b695cf2dc2a1756abd39b00e6522966d026`, home `2691af8d77325e22c1edaa42cee9e3a4ace892be`, CSS `82d341a4347416a9147d2f4b4376b88a200916ec`; Pattern main `67c745755cc7e4e5c169965e6af7e6502ef52a78`, pattern-v1 `43559beb1db2bccdcf21093a7251a075bbaa2599`.
- 2026-12-20 — Local checkout synchronization: preserved all pre-existing uncommitted local work in `stash@{0}` (`preserve local work before GitHub sync`) and fast-forwarded the original checkout to `main` commit `e78f031`, matching `origin/main`. Working tree is clean after synchronization.
- 2026-12-20 — Preloader and thumbnail performance pass: Pattern now fixes the document while the opening preloader is active, preventing wheel, touch, and scrollbar movement behind the intro. Pattern and Portfolio V2 card thumbnails were resized to 800px-wide WebP derivatives and references updated. Pattern thumbnail payload dropped from ~8.2 MB to ~0.9 MB, Portfolio V2 card thumbnail payload to ~0.95 MB. Full case-study artwork remains lazy-loaded. Verified all updated thumbnail references resolve to local files.
- 2026-12-20 — Deployment complete for preloader and thumbnail performance: `main` commit `0dfb689`, `gh-pages` commit `c5bf24c`, and `pattern-v1` commit `04ac924`. Pattern locks the document during its opening intro. Both portfolio surfaces use smaller WebP card derivatives while full project artwork remains lazy-loaded. All three branch worktrees are clean after their respective pushes.
- 2026-12-20 — GitHub Pages made self-contained: added the full Pattern site under `/pattern/`, changed the GitHub Pages Explore Pattern link to `/ahaduddin.com/pattern/`, and made Pattern’s back and Escape actions return to `/ahaduddin.com/`. Custom-domain links remain unchanged. GitHub Pages commit `f3e9a42` and Pattern branch commit `04ac924` are the deployment targets.
- 2026-12-20 — Corrected the GitHub Pages embedded Pattern intro: added `html.pattern-loading` document locking, released it on both transition completion paths, and changed the fallback Explore Pattern href to the internal `/ahaduddin.com/pattern/` route. Final GitHub Pages commit `d720649`; custom-domain routing remains unchanged.

### 2026-12-21 — Portfolio intro and glass cursor
- Pushed main `245e37e` and gh-pages `24dc28c`. Both homepages lock scrolling before the intro, intercept wheel, touchmove and navigation keys, and release at the hero reveal with an eight-second fallback. Skip-intro stays unlocked.
- Portfolio CSS v111 and JS v75 use assets/glass-pointer.svg, a four-point idle star and a temporary “I am here” pill after four quick reversals. Keep GitHub Pages’ internal Pattern route. Both Pattern sites remain unchanged.
- Tested localhost ports 8093 and 8091 before pushing. Both local and public homepages stayed at scrollY 0 under wheel and End input, then scrolled normally after reveal. Both live SVGs matched local. Wiggle triggered on both live sites. Idle star verified locally, live idle recheck inconclusive. Physical touch untested.
- Local main retains experimental pencil SVGs and a Pattern index edit outside this deployment. GitHub Pages worktree clean.

### 2026-12-21 — Experiment 2 kept dormant
- The REP Experiment 2 scroll-rail prototype remains local under `Portfolio V2/rep/exp2/` and is not linked from the active REP page or deployed.
- Production remains on the approved main/gh-pages/pattern-v1 releases; no experimental North Face carousel changes are included.
- Experiment 2 was subsequently published only inside REP → Currently Working On on main, commit `a64bb4b`; it is not linked from the main portfolio or Pattern navigation.
- GitHub Pages was synced afterward so REP Experiment 2 is also available at `/rep/exp2/`; gh-pages commit `674af93`.
- 2026-12-21 — Synced authored case-study metadata from `PortfolioData/Case-Studies/` into the main portfolio, GitHub Pages, and Pattern. Left project panels now expose category, platform, role, tools, overview, problem, strategy, work performed, and outcome. Main commit `e1ad94a`; gh-pages commit `6fdabc9`; Pattern commit `b6ee4d2` pushed to `pattern-v1`.
- 2026-12-21 — Editorial cleanup across all three sites: removed Outcome, Timeline, and Assets from project panels; retained only Format, Platform, Role, and Tools; removed internal batch references and sanitized copy for standalone context. Main `853e8f5`; gh-pages `67d295a`; Pattern `bd211ba`.
- Cache-busted `pw-data.js` to v19 after deployment so browsers load the cleaned case-study copy: main `8cd451d`, gh-pages `2a8e5dd`.
- Added a cleaner About-page Tech Toolbox covering Adobe Creative Cloud, Figma/Framer, ChatGPT/Claude/Grok, image-generation workflows, Amazon Seller Central, HTML/CSS/JavaScript, Git, and backend coordination. Rewrote the Lodge narrative to be self-contained. Main `71cd6c4`; gh-pages `0a848ff`.
- Added public Simple Icons CDN marks for Adobe, Figma, OpenAI, and Amazon, plus Pattern/addMatrix employer marks and aligned experience rows. Main `9a72716`; gh-pages `86ab572`.
- Rebuilt the About-page Tech Toolbox into reference-style stacked cards and moved tool icons to local SVG assets for reliable rendering. Main `b3584f2`; gh-pages `d48cd5f`. Local preview: `http://localhost:4173/about/`.
- Reworked Tech Toolbox into a two-column icon grid with Adobe Creative Cloud, Figma/Framer, ChatGPT, Claude, Grok, Amazon Seller Central, Notion, and web/backend handoff. Experience rows now use clean logo/tenure columns. Main `324115f`; gh-pages `51cda5d`. Local preview: `http://localhost:4173/about/`.
- Corrected the brand marks: local OpenAI, Claude, X for Grok, Amazon, and Pattern SVGs are now used in the toolbox/experience sections. Main `08a0592`; gh-pages `260bb6c`.
- Fixed broken toolbox rendering: removed invalid Amazon asset, styled Amazon Seller Central as a stable wordmark tile, applied Claude brand color, constrained the grid to prevent horizontal overflow, and synced both sites. Main `11a3025`; gh-pages `1bb9ce6`. Local preview: `http://localhost:4173/about/`.
- Published the grouped addMatrix career tree with total tenure labels and centered role slashes. Main `2c61022`; gh-pages `5ffb2f6`. Pattern had no corresponding About-page change.
- Corrected live social/link previews to use the homepage hero portrait instead of the Goodyear project image. Main `38f011c`; gh-pages `37b673a`.
- Removed the About-page “Brands Worked With” section. Main `4c935e6`; gh-pages `c2fb1cf`.
- 2026-12-22 — Moved mobile navbar (`.v2-head`) back to the top (`top:max(12px,env(safe-area-inset-top))`), positioned `.v2-drawer` below it (`top:calc(70px + env(safe-area-inset-top))`), removed bottom-bar footer padding and coarse-pointer focus-hide, and bumped `style.css?v=132` across all 51 HTML files + `expertise.css?v=4` in `rep/expertise/index.html`.

### 2026-12-22 — [WORK] Mobile collapsible project details dropdown
- Added an inline `"See all project details"` dropdown toggle inside `.pw-ov__info` ([pw.js](Portfolio%20V2/js/pw.js)) and `.v2-case-sticky` ([main.js](Portfolio%20V2/js/main.js)) so project details are collapsed by default on mobile (`<= 800px` / `<= 820px`) and expand/collapse with a fluid `grid-template-rows: 0fr → 1fr` + opacity transition ([style.css](Portfolio%20V2/css/style.css)).
- Bumped `style.css?v=133`, `main.js?v=84`, and `pw.js?v=37`; verified on localhost (`390×844` & `1440×900`) and pushed to `main` (`73a4e28`) and `gh-pages` (`660456e`).

### 2026-12-30 — [NAV] Smooth scroll-merging navbar
- Added continuous `--nav-p` (`0 → 1` over `0–160px` scroll) to `.v2-pill-nav` in [style.css](Portfolio%20V2/css/style.css) and [main.js](Portfolio%20V2/js/main.js) so the outer navbar shell starts transparent at the top of the page and smoothly morphs into the frosted-glass pill (`scale(0.97)`, `translate3d(0, 4px, 0)`, `border-radius: 100px`) on scroll across both Dark and Light themes.
- Bumped `style.css?v=136` and `main.js?v=88` across all 51 HTML files; verified on localhost (`1440×900` & `390×844`) and pushed to `main` (`3631655`) and `gh-pages` (`20a8813`).

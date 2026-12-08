"""2-up HD visual-first case-study renderer for Branding & Web Design (khodoi, antawh, moocnu)."""
import html
import json
import os

E = html.escape
HERE = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(HERE, 'web_brand_cases.json'), 'r', encoding='utf-8') as _f:
    WB_META = json.load(_f)


WB_CONTENT = {
    'khodoi': {
        'accent': '#B48E57',
        'logo_bg': '#F3ECE2',
        'logos': [
            ('logos/khodoi-horizontal-espresso.svg', 'Horizontal bilingual lockup'),
            ('logos/khodoi-mark-espresso.svg', 'Nuqta H monogram'),
        ],
        'why_logo': 'Both Latin and Arabic scripts share one mark: the nuqta, the rhombus dot a pen makes. In Latin it becomes the flat crossbar of the H; in Arabic it sits above the kha, joining two scripts with one geometry (Inter Display 441 & Readex Pro 307).',
        'hd_pairs': [
            ('Identity & Construction', 'Nuqta H & Five-Lockup System',
             'brand-guide/p-10.jpg', 'Nuqta concept joining Latin H and Arabic kha',
             'brand-guide/p-11.jpg', 'Construction grid and proportions',
             'Stem 0.132 of cap height and crossbar 1.7x the stem across five lockups: primary wordmark, stacked bilingual, horizontal bilingual, Arabic logotype, and H mark.'),
            ('Typography System', 'Latin & Arabic Hierarchy',
             'brand-guide/p-20.jpg', 'Inter & IBM Plex Sans Arabic rules',
             'brand-guide/p-21.jpg', 'Bilingual type scale',
             'Inter and Inter Display carry Latin copy while IBM Plex Sans Arabic and Readex Pro handle Arabic (set 10–15% larger, right-aligned with 1.6–1.8 line-height).'),
            ('Colour & Patterns', 'Espresso, Gold & H-Mark Tiles',
             'brand-guide/p-17.jpg', 'Espresso, Cream & Gold palette',
             'brand-guide/p-24.jpg', 'Six-tile H-mark pattern system',
             'Malaysian and Indonesian modest wear for India — positioned as quiet, everyday luxury on warm Espresso, Cream, and Gold tones with seamless H-mark patterns.'),
        ],
    },
    'antawh': {
        'accent': '#F02A1E',
        'logo_bg': '#FCF2E3',
        'logos': [
            ('logos/antawh-wordmark-sticker.png', 'Locked wordmark v22-wm-d'),
            ('logos/antawh-icon-sticker.png', 'Locked die-cut sticker icon v21b'),
        ],
        'why_logo': 'In Vaiphei, antawh means "with food". The hand-brushed red lowercase a is die-cut like a jar lid sticker tilted -6 degrees, with a chilli counter and whole-chilli base (v21b & v22-wm-d locked after 22 rounds).',
        'hd_pairs': [
            ('Logo Evolution', 'Icon v21b & Wordmark v22-wm-d',
             'logo-evolution/antawh-v04-01-logo-system.png', 'v04 brush "a" with original chilli counter',
             'logo-evolution/antawh-v21-01-v20-v21a-v21b.png', 'v21b locked sticker icon',
             'Refined over 22 rounds from early brush tests to curving the bottom of the "a" around the chilli swash so it holds shape on kraft, cream, or red.'),
            ('Typography & Colour', 'Knewave, Outfit & Chilli Palette',
             'brand-guide/p-32.jpg', 'Knewave & Outfit typography',
             'brand-guide/p-26.jpg', 'Primary Chilli Red & Cream palette',
             'Knewave brings warm hand-brushed energy to headlines while Outfit keeps jar specs, ordering steps, and 250 g pricing (INR 350) clean and legible.'),
            ('Patterns & Packaging', 'Original Graphics & 250 g Jars',
             'brand-guide/p-37.jpg', 'Original abstract patterns',
             'brand-guide/p-46.jpg', '250 g jar label system',
             'Built for small-batch Manipur pickles (Chicken, Buff, King Chilli) with original abstract patterns and zero borrowed traditional textiles.'),
        ],
    },
    'moocnu': {
        'accent': '#E3C4A7',
        'logo_bg': '#5C1A24',
        'logos': [
            ('logos/moocnu-wordmark-ivory-on-oxblood-2048.png', 'Spaced capitals wordmark (Manrope 423)'),
            ('logos/moocnu-seal-ivory-on-oxblood-2048.png', 'Monogram seal for small surfaces'),
        ],
        'why_logo': 'Set live on Manrope\'s weight axis at 423 (chosen from 300/356/399/423) with 420/1000 em tracking so it holds up in tiny foil stamps. The M monogram is cut from the wordmark itself for seals and favicons.',
        'hd_pairs': [
            ('Typography System', 'Manrope & Cormorant Garamond Italic',
             'brand-guide/p-19.jpg', 'Manrope primary typeface',
             'brand-guide/p-20.jpg', 'Cormorant Garamond Italic accent',
             'Manrope serves as the architectural workhorse for UI and product cards, paired with Cormorant Garamond Italic reserved as a quiet editorial accent (one line in five).'),
            ('Palette & Pattern', 'Oxblood Fig #5C1A24 & Dots/Stars',
             'brand-guide/p-16.jpg', 'Eight-tone Oxblood & Pith palette',
             'brand-guide/p-24.jpg', 'Dots and stars 320 px seamless tile',
             'Eight tones anchored by Oxblood Fig (70%) at 11.1:1 contrast, paired with the Dots and stars tile balanced 50/50 with plain space.'),
            ('Logo Craft', 'Option J Monogram & Foil Scale',
             'logo-evolution/approved-option-J-board.png', 'Approved Option J board',
             'logo-evolution/ahad-final-J-single-stroke.png', 'Single-stroke M cut from wordmark',
             'Designed for everyday INR 100–900 fashion jewellery so the wordmark, seal, and M monogram stay razor-sharp across ring boxes, tags, and Instagram.'),
        ],
    },
}


def build_web_brand_case(r, p, other_cards, E_fn, arrow_svg):
    slug = p['slug']
    cfg = WB_CONTENT[slug]
    meta = WB_META[slug]
    accent = cfg['accent']

    logos_html = ''.join(
        f'<img src="{r}assets/web-brand/{slug}/{lp}" alt="{E(lcap)}" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · {E(lcap)}">'
        for lp, lcap in cfg['logos']
    )

    logo_hero = (
        f'<div class="v2-hd-section" style="max-width:1020px">'
        f'<div class="v2-moocnu-hero-logo" style="background:{cfg["logo_bg"]};margin-bottom:0" data-load>{logos_html}</div>'
        f'<div class="v2-fw-caption">'
        f'<span class="v2-stage-k mono">Brand Identity</span>'
        f'<h2>Why the logo looks like this</h2>'
        f'<p>{E(cfg["why_logo"])}</p>'
        f'</div>'
        f'</div>'
    )

    pairs_html = ''.join(
        f'<div class="v2-hd-section">'
        f'<div class="v2-hd-pair">'
        f'<figure><img src="{r}assets/web-brand/{slug}/{img_l}" alt="{E(slug)} {E(cap_l)}" loading="lazy" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · {E(cap_l)}"></figure>'
        f'<figure><img src="{r}assets/web-brand/{slug}/{img_r}" alt="{E(slug)} {E(cap_r)}" loading="lazy" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · {E(cap_r)}"></figure>'
        f'</div>'
        f'<div class="v2-fw-caption">'
        f'<span class="v2-stage-k mono">{E(kicker)}</span>'
        f'<h2>{E(heading)}</h2>'
        f'<p>{E(copy)}</p>'
        f'</div>'
        f'</div>'
        for kicker, heading, img_l, cap_l, img_r, cap_r, copy in cfg['hd_pairs']
    )

    sections = meta.get('brand_guide_sections', [])
    bb_tabs = '<button class="v2-bb-tab" type="button" data-bb-tab data-bb-from="0" data-bb-to="999" aria-pressed="true">All Pages</button>'
    bb_tabs += ''.join(
        f'<button class="v2-bb-tab" type="button" data-bb-tab data-bb-from="{s["from"]}" data-bb-to="{s["to"]}" aria-pressed="false">'
        f'{E(s["name"])} ({s["from"]}–{s["to"]})</button>'
        for s in sections
    )
    bb_pages = meta['files'].get('brand-guide', [])
    bb_cards = ''.join(
        f'<figure class="v2-bb-page" data-bb-page="{idx + 1}">'
        f'<img src="{r}assets/web-brand/{slug}/brand-guide/{fn}" alt="{E(slug)} brand book page {idx + 1}" '
        f'loading="lazy" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · Brand Book Page {idx + 1} / {len(bb_pages)}">'
        f'<figcaption>Page {idx + 1:02d} / {len(bb_pages)}</figcaption>'
        f'</figure>'
        for idx, fn in enumerate(bb_pages)
    )
    brandbook_block = (
        f'<section class="v2-brandbook" data-bb-group>'
        f'<span class="v2-stage-k mono">Brand Guidelines · {len(bb_pages)} Pages</span>'
        f'<h2 style="font-size:clamp(1.4rem,2.4vw,2rem);font-weight:600;letter-spacing:-.025em;margin-top:4px">Brand book</h2>'
        f'<div class="v2-bb-tabs">{bb_tabs}</div>'
        f'<div class="v2-bb-grid">{bb_cards}</div>'
        f'</section>'
    )

    return f'''    <div class="v2-case-accent" data-brand="{E(slug)}" style="--brand-accent:{accent}">
    <section class="v2-phero">
      <div class="wrap">
        <nav class="v2-breadcrumb" aria-label="Breadcrumb"><a href="{r}work/#tab-03">Branding &amp; Web Design</a> <span>/</span> <span>{E(p["group"])}</span></nav>
        <h1 class="v2-h1" data-load style="text-transform:none">{E(slug)}</h1>
        <p class="v2-sec-s" data-load>{E(p["tagline"])}</p>
        <div class="v2-case-meta" data-load>
          <span class="v2-chip">Role: Brand identity and web design</span>
          <span class="v2-chip">Year: 2026</span>
        </div>
        <p class="v2-snap-note" style="margin-top:14px">Disclaimer: This project is not up-to-date.</p>
      </div>
    </section>

    <section style="padding-bottom:clamp(40px,6vw,72px)">
      <div class="wrap">
        {logo_hero}
        {pairs_html}
        {brandbook_block}
      </div>
    </section>

    <section class="v2-featured" style="border-top:1px solid var(--border)">
      <div class="wrap">
        <div class="v2-sec-head">
          <h2 class="v2-sec-t">More Branding &amp; Web Design</h2>
        </div>
        <div class="v2-proj-grid">{other_cards}</div>
      </div>
    </section>
    </div>'''

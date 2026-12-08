"""Visual-first full-width case-study renderer for Branding & Web Design (khodoi, antawh, moocnu)."""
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
        'protect_site': False,
        'site_note': 'Placeholder photography, layout only',
        'confirm_chips': ['Client: to confirm', 'Dates: to confirm', 'Trademark search: to confirm'],
        'why_logo': 'Both Latin and Arabic scripts share one mark: the nuqta, the rhombus dot a pen makes. In Latin it becomes the flat crossbar of the H; in Arabic it sits above the kha, joining two scripts with one geometry (Inter Display 441 & Readex Pro 307).',
        'full_blocks': [
            ('Typography System', 'Latin & Arabic Hierarchy', 'brand-guide/p-20.jpg',
             'Inter and Inter Display carry Latin copy while IBM Plex Sans Arabic and Readex Pro handle Arabic (set 10–15% larger, right-aligned with 1.6–1.8 line-height).'),
            ('Identity Construction', 'Nuqta H & Five-Lockup System', 'brand-guide/p-11.jpg',
             'Stem 0.132 of cap height and crossbar 1.7x the stem across five lockups: primary wordmark, stacked bilingual, horizontal bilingual, Arabic logotype, and H mark.'),
            ('Colour & Patterns', 'Espresso #1C110E & Gold #B48E57', 'brand-guide/p-17.jpg',
             'Malaysian and Indonesian modest wear for India — positioned as quiet, everyday luxury on warm Espresso, Cream, and Gold tones with H-mark seamless patterns.'),
        ],
    },
    'antawh': {
        'accent': '#F02A1E',
        'logo_bg': '#FCF2E3',
        'logos': [
            ('logos/antawh-wordmark-sticker.png', 'Locked wordmark v22-wm-d'),
            ('logos/antawh-icon-sticker.png', 'Locked die-cut sticker icon v21b'),
        ],
        'protect_site': False,
        'site_note': 'Photo credits: Wikimedia Commons placeholders (CC BY-SA); real jar photography pending [to confirm].',
        'confirm_chips': ['Client: to confirm', 'Launch date & FSSAI: to confirm', 'Real jar photos: to confirm'],
        'why_logo': 'In Vaiphei, antawh means "with food". The hand-brushed red lowercase a is die-cut like a jar lid sticker tilted -6 degrees, with a chilli counter and whole-chilli base (v21b & v22-wm-d locked after 22 rounds).',
        'full_blocks': [
            ('Typography System', 'Knewave Headlines & Outfit Body', 'brand-guide/p-32.jpg',
             'Knewave brings warm hand-brushed energy to headlines while Outfit keeps jar specs, ordering steps, and 250 g pricing (INR 350) clean and legible.'),
            ('Logo Evolution', 'Icon v21b & Wordmark v22-wm-d', 'logo-evolution/antawh-v21-01-v20-v21a-v21b.png',
             'Refined over 22 rounds from early brush tests to curving the bottom of the "a" around the chilli swash so it holds shape on kraft, cream, or red.'),
            ('Colour & Patterns', 'Chilli Red #F02A1E & Cream #FCF2E3', 'brand-guide/p-26.jpg',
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
        'protect_site': True,
        'site_note': 'Placeholder photography, layout only',
        'confirm_chips': ['Client: to confirm', 'Instagram handle lbh_accessories: to confirm', 'Real product photos: to confirm'],
        'why_logo': 'Set live on Manrope\'s weight axis at 423 (chosen from 300/356/399/423) with 420/1000 em tracking so it holds up in tiny foil stamps. The M monogram is cut from the wordmark itself for seals and favicons.',
        'full_blocks': [
            ('Typography System', 'Manrope Primary Typeface', 'brand-guide/p-19.jpg',
             'Manrope serves as the architectural workhorse for UI, navigation, product cards, and specifications — keeping INR 100–900 everyday jewellery crisp and quiet.'),
            ('Editorial Accent', 'Cormorant Garamond Italic', 'brand-guide/p-20.jpg',
             'Cormorant Garamond Italic is reserved as a quiet editorial accent (one line in five, never for body, prices, or labels) at 11.1:1 Ivory-on-Oxblood contrast.'),
            ('Palette & Pattern', 'Oxblood Fig #5C1A24 & Pith #E3C4A7', 'brand-guide/p-16.jpg',
             'Eight tones anchored by Oxblood Fig (70%) and paired with the 320 px Dots and stars seamless tile, always balanced 50/50 with plain space.'),
        ],
    },
}


def build_web_brand_case(r, p, other_cards, E_fn, arrow_svg):
    slug = p['slug']
    cfg = WB_CONTENT[slug]
    meta = WB_META[slug]
    accent = cfg['accent']
    prot = cfg['protect_site']
    prot_cls = ' v2-protected-snap' if prot else ''
    prot_attrs = ' oncontextmenu="return false;" draggable="false"' if prot else ''

    chips_html = ''.join(f'<span class="v2-confirm-tag">{E(c)}</span>' for c in cfg['confirm_chips'])

    logos_html = ''.join(
        f'<img src="{r}assets/web-brand/{slug}/{lp}" alt="{E(lcap)}" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · {E(lcap)}">'
        for lp, lcap in cfg['logos']
    )

    logo_hero = (
        f'<div class="v2-fw-section">'
        f'<div class="v2-moocnu-hero-logo" style="background:{cfg["logo_bg"]};margin-bottom:0" data-load>{logos_html}</div>'
        f'<div class="v2-fw-caption">'
        f'<span class="v2-stage-k mono">Brand Identity</span>'
        f'<h2>Why the logo looks like this</h2>'
        f'<p>{E(cfg["why_logo"])}</p>'
        f'</div>'
        f'</div>'
    )

    full_blocks_html = ''.join(
        f'<div class="v2-fw-section">'
        f'<div class="v2-fw-media">'
        f'<img src="{r}assets/web-brand/{slug}/{img_path}" alt="{E(slug)} {E(heading)}" loading="lazy" decoding="async" data-zoomable data-zoom-cap="{E(slug)} · {E(heading)}">'
        f'</div>'
        f'<div class="v2-fw-caption">'
        f'<span class="v2-stage-k mono">{E(kicker)}</span>'
        f'<h2>{E(heading)}</h2>'
        f'<p>{E(copy)}</p>'
        f'</div>'
        f'</div>'
        for kicker, heading, img_path, copy in cfg['full_blocks']
    )

    scroll_box = (
        f'<div class="v2-moocnu-scroll-wrap">'
        f'<div class="v2-slice-head"><h2 style="font-size:15px;font-weight:600">Live Site Preview</h2><span>Scroll inside the frame to explore &middot; Scroll outside to continue</span></div>'
        f'<div class="v2-moocnu-scroll" data-lenis-prevent>'
        f'<img class="{prot_cls}" src="{r}assets/web-brand/{slug}/website/home-desktop-full.jpg" alt="{E(slug)} full homepage preview" decoding="async"{prot_attrs}>'
        f'</div>'
        f'<p class="v2-snap-note">{E(cfg["site_note"])}</p>'
        f'</div>'
    )

    # Interactive Brand book (chapter tabs + all p-NN.jpg)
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

    return f'''    <div class="v2-case-accent" style="--brand-accent:{accent}">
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
        {full_blocks_html}
        {scroll_box}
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

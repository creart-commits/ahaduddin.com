"""Static generator for Portfolio V2 (modeled 1:1 on az-warsaw.webflow.io)."""
import html
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import data  # noqa: E402
import web_brand_builder  # noqa: E402

E = html.escape
VER = '47'
HERO_MODE = 'creart'  # Set to 'echo' to recall the dormant 4-layer echo hero

with open(os.path.join(HERE, 'amazon_cases.json'), 'r', encoding='utf-8') as _f:
    AMAZON_CASES = json.load(_f)
AMAZON_BY_SLUG = {c['project']: c for c in AMAZON_CASES}


def clean_copy(text):
    if not text:
        return ''
    t = re.sub(r'\s*Source:\s*Asana[^.]*\.?', '', text)
    t = re.sub(r'\s{2,}', ' ', t).strip()
    return t


def short_sentence(text, max_len=115):
    t = clean_copy(text)
    if not t:
        return ''
    first = t.split('. ')[0].strip()
    if len(first) <= max_len:
        return first.rstrip('.') + '.'
    return first[:max_len].rsplit(' ', 1)[0].rstrip('.,;:') + '.'


AMAZON_CARD_THUMBS = {
    'nak-hair': ('amazon/nak-hair/NAK-Hair_Desktop_Full_2x.jpg', True),
    'roh-nak-hair': ('amazon/roh-nak-hair/ROH_Desktop_Full_2x.jpg', True),
    'superfeet': ('amazon/superfeet/Superfeet_Home_Full_2x.jpg', True),
    'fill-rite': ('amazon/fill-rite/Fill-Rite_Home_Desktop_Full_2x.jpg', True),
    'megafood': ('amazon/megafood/MegaFood_V2_Page2_Modules-Overview_2x.jpg', True),
    'eltamd': ('amazon/eltamd/EltaMD_Walmart-APlus_Desktop-Mockup_2x.jpg', True),
    'gat-sport': ('amazon/gat-sport/GAT_ImageStack_Overview_White.jpg', True),
    'keeps': ('amazon/keeps/Keeps_Premium-APlus_Desktop-Mockup_2x.jpg', True),
    'goodyear': ('amazon/goodyear/Goodyear_Premium-APlus_Desktop-Mockup_2x.jpg', True),
    'alpino': ('amazon/alpino/Alpino_Store_Desktop_Full_2x.jpg', True),
    'foxtale': ('amazon/foxtale/Foxtale_Store_Desktop_Full_2x.jpg', True),
}

AMAZON_FULL_VIEW = {
    'nak-hair': 'amazon/nak-hair/NAK-Hair_Desktop_Full_2x.jpg',
    'roh-nak-hair': 'amazon/roh-nak-hair/ROH_Desktop_Full_2x.jpg',
    'superfeet': 'amazon/superfeet/Superfeet_Home_Full_2x.jpg',
    'fill-rite': 'amazon/fill-rite/Fill-Rite_Home_Desktop_Full_2x.jpg',
    'megafood': 'amazon/megafood/MegaFood_V2_Page2_Modules-Overview_2x.jpg',
    'eltamd': 'amazon/eltamd/EltaMD_Walmart-APlus_Desktop-Mockup_2x.jpg',
    'gat-sport': 'amazon/gat-sport/GAT_ImageStack_Overview_White.jpg',
    'keeps': 'amazon/keeps/Keeps_Premium-APlus_Desktop-Mockup_2x.jpg',
    'goodyear': 'amazon/goodyear/Goodyear_Premium-APlus_Desktop-Mockup_2x.jpg',
    'alpino': 'amazon/alpino/Alpino_Store_Desktop_Full_2x.jpg',
    'foxtale': 'amazon/foxtale/Foxtale_Store_Desktop_Full_2x.jpg',
}

BRAND_SVG = (
    '<span class="v2-brand-mark" aria-hidden="true">'
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'
    '<path d="M3 13L8 3l5 10M5.2 9.5h5.6"/></svg></span>'
)

ICO_LAYERS = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>'
)
ICO_CPU = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>'
    '<path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>'
)
ICO_CODE = (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
)

ARROW_SVG = (
    '<span class="mod-btn-ico" aria-hidden="true">'
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" '
    'stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 11.5L11.5 4.5M6 4.5h5.5V10"/></svg>'
    '</span>'
)

CUTOUT_SVG = (
    '<svg class="v2-cutout-bg" viewBox="0 0 420 420" aria-hidden="true" focusable="false">'
    '<polygon points="150,24 275,46 346,138 320,255 376,342 292,396 118,396 68,290 124,202 84,108" fill="#bd00ff"/>'
    '<polygon points="164,38 264,58 328,144 304,252 356,332 282,384 128,384 84,288 136,204 102,116" fill="none" stroke="#f4ff54" stroke-width="6" stroke-linejoin="round"/>'
    '<path d="M54 114 L18 82 M46 154 L8 150 M62 192 L24 214" stroke="#f4ff54" stroke-width="2.5" stroke-linecap="round"/>'
    '<path d="M352 104 L388 76 M366 144 L404 140" stroke="#f4ff54" stroke-width="2.5" stroke-linecap="round"/>'
    '</svg>'
)


def by_slug(slug):
    for p in data.P:
        if p['slug'] == slug:
            return p
    raise KeyError(slug)


def write_page(rel_path, content):
    out = os.path.join(ROOT, rel_path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, 'w', encoding='utf-8') as f:
        f.write(content)


def echo_line(text):
    t = E(text)
    return (
        f'<span class="v2-echo-line">'
        f'<span class="v2-echo-main">{t}</span>'
        f'<span class="v2-echo-out _1" aria-hidden="true">{t}</span>'
        f'<span class="v2-echo-out _2" aria-hidden="true">{t}</span>'
        f'<span class="v2-echo-out _3" aria-hidden="true">{t}</span>'
        f'<span class="v2-echo-out _4" aria-hidden="true">{t}</span>'
        f'</span>'
    )


def vw_line(text):
    chars = []
    for ch in text:
        if ch == ' ':
            chars.append('<span class="v2-vw-space" aria-hidden="true">&nbsp;</span>')
        else:
            chars.append(f'<span class="v2-vw-ch" aria-hidden="true">{E(ch)}</span>')
    return f'<span class="v2-vw-line">{"".join(chars)}</span>'


def proj_card(p, r, include_cat=False):
    cat_attr = f' data-cat="{E(p["cat"])}"' if include_cat else ''
    return (
        f'<a class="v2-proj" href="{r}work/{p["slug"]}/"{cat_attr}>'
        f'<div class="v2-proj-img">'
        f'<img src="{r}assets/{p["cover"]}" alt="{E(p["title"])}" loading="lazy" decoding="async">'
        f'<span class="v2-proj-over" aria-hidden="true">View Case Study &#8599;</span>'
        f'</div>'
        f'<div class="v2-proj-meta">'
        f'<h3 class="v2-proj-t">{E(p["title"])}</h3>'
        f'<p class="v2-proj-d">{E(p["tagline"])}</p>'
        f'</div></a>'
    )


def cta06(r):
    return f'''<section class="v2-cta06">
  <div class="wrap">
    <div class="v2-cta06-card">
      <div class="v2-cta06-copy">
        <h2 class="v2-sec-t">Take Action Today!</h2>
        <p class="v2-sec-s">Available for Art Direction, brand systems, and concept-led digital creative.</p>
        <div class="v2-cta06-btns">
          <a class="mod-btn" href="{r}contact/">Get in Touch {ARROW_SVG}</a>
        </div>
      </div>
      <div class="v2-cta06-visual" aria-hidden="true">
        <div class="v2-cta06-main"><img src="{r}assets/shots/r1-dashboard.jpg" alt="" loading="lazy" decoding="async"></div>
        <div class="v2-cta06-float"><img src="{r}assets/shots/localizer-plugin.jpg" alt="" loading="lazy" decoding="async"></div>
      </div>
    </div>
  </div>
</section>'''


def shell(r, title, desc, nav_key, body):
    def nav_link(href, label, key):
        cur = ' aria-current="page"' if nav_key == key else ''
        return f'<a href="{r}{href}"{cur}>{label}</a>'

    return f'''<!doctype html>
<html lang="en" class="no-js" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>{E(title)}</title>
  <meta name="description" content="{E(desc)}">
  <meta name="color-scheme" content="dark light">
  <script>(function(h){{h.classList.replace('no-js','js');try{{var q=new URLSearchParams(location.search).get('theme');var t=(q==='light'||q==='dark')?q:localStorage.getItem('v2-theme');if(t==='light'||t==='dark')h.dataset.theme=t;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){{h.classList.add('ldr-on');setTimeout(function(){{h.classList.remove('ldr-on')}},4500)}}}}catch(e){{}}}})(document.documentElement);</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@200..900&family=Caveat:wght@500;600&family=Host+Grotesk:wght@300..800&display=swap">
  <link rel="icon" href="{r}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{r}css/style.css?v={VER}">
</head>
<body>
  <div class="ldr" id="pl" aria-hidden="true">
    <div class="ldr-in">
      <svg class="ldr-mark" viewBox="520 -515.4 785 526.4" width="140" height="94">
        <defs>
          <path id="ldrMark" d="M557.3 -151.9C558.9 -145.8 560.2 -139.6 562 -133.6C567.9 -113.3 577.2 -94 589.5 -76.9C599.7 -62.6 612 -49.9 626 -39.2C649.9 -20.8 678.4 -8.9 708.1 -3.5C788.4 11 870.3 -20.4 932.3 -70.6C938.1 -58.4 944.3 -46.9 953.6 -36.8C979.8 -8.3 1019.1 3.2 1056.9 -0.8C1067.7 -1.9 1078.2 -4.6 1088.6 -7.3C1095.9 -9.3 1103.2 -11.2 1110.5 -13.2C1128.3 -17.9 1142 -21.8 1150.5 -40.1C1153.8 -47.1 1155.1 -54.8 1154.5 -62.5C1153.9 -68.9 1152 -75.1 1148.8 -80.7C1140.4 -95.4 1123.7 -104 1106.9 -102.6C1100.8 -102.1 1094.8 -100.1 1089 -98.5C1078.1 -95.6 1067.2 -92.5 1056.3 -89.8C1040.2 -85.9 1018.1 -87.2 1013.2 -106.4C1009.9 -119.2 1015.1 -132.6 1018.4 -144.8C1023.8 -165.3 1029.3 -185.7 1034.8 -206.2C1057.7 -291.6 1091.8 -411.6 999.5 -469.8C985.3 -478.8 969.6 -485.1 953.5 -489.5C920.9 -498.4 886.2 -500.7 852.6 -499.9C833.1 -499.5 813.7 -496.7 794.8 -491.8C739.1 -477.6 688.2 -446.4 647.7 -405.9C631.1 -389.2 616 -370.9 601.2 -352.7C575.7 -321.5 551.8 -289 527.6 -256.9C487.4 -203.5 444.8 -147.2 383.9 -116.3C371.9 -110.2 359.3 -105.2 346.3 -101.2C322.9 -94 298.6 -90.3 274.1 -88.8C260.4 -87.9 246.3 -87.2 232.6 -88.9C200.6 -92.7 172.6 -110.6 158.4 -139.9C154.1 -149 151.1 -158.7 149.3 -168.5C146.6 -183.5 146.6 -198.8 148.6 -213.9C157.9 -286.9 210.8 -355 274.9 -389.2C305.3 -405.5 340.9 -415.7 375.6 -410.8C398.8 -407.6 420.8 -396.9 435.8 -378.6C444.9 -367.5 449.2 -353.5 461.7 -345.4C481.9 -332.4 509.6 -338.4 522.5 -358.6C538.1 -382.8 524.8 -405.9 510.3 -425.9C479.5 -468.5 430.9 -494 378.9 -499C209.4 -515.4 42.9 -335.7 60.5 -168.7C63.2 -143 70.4 -117.7 82.6 -94.9C109.9 -43.9 160.4 -10.3 217.3 -2.1C235.9 0.5 254.6 0.3 273.3 -0.6C337.9 -3.7 401.3 -20.6 455.7 -56.4C494.8 -82.2 527.6 -116 557.3 -151.9ZM958.5 -261.4C937.1 -181.7 865.1 -110.5 784.3 -92.2C767.5 -88.4 750.1 -87 732.9 -88.8C721.4 -90 710 -92.7 699.4 -97.4C639.4 -123.5 632.4 -192.2 650.2 -248C674.5 -323.7 744.1 -390.5 822.1 -407.9C838.5 -411.5 854.8 -412.3 871.5 -411.8C898.3 -411.1 953.2 -409 966.8 -379.6C980.9 -349.1 966.6 -291.8 958.5 -261.4Z"/>
          <mask id="ldrM0" maskUnits="userSpaceOnUse" x="0" y="-560" width="1340" height="620"><path class="ldr-pen" d="M486.1 -368.7C481.5 -377.7 473.5 -408.2 458.4 -422.9C443.3 -437.6 420.6 -451.6 395.4 -456.9C370.2 -462.1 338.7 -463.2 307.2 -454.4C275.7 -445.6 235.8 -427.1 206.4 -404.0C177.0 -380.9 147.6 -349.4 130.8 -315.8C114.0 -282.2 103.5 -239.2 105.6 -202.4C107.7 -165.7 120.3 -122.6 143.4 -95.3C166.5 -68.0 206.4 -47.0 244.2 -38.6C282.0 -30.2 332.4 -32.3 370.2 -44.9C408.0 -57.5 439.5 -83.8 471.0 -114.2C502.5 -144.7 529.8 -189.8 559.2 -227.6C588.6 -265.4 615.9 -307.4 647.4 -341.0C678.9 -374.6 708.3 -408.2 748.2 -429.2C788.1 -450.2 846.9 -465.9 886.8 -467.0C926.7 -468.1 964.5 -454.4 987.6 -435.5C1010.7 -416.6 1021.2 -388.2 1025.4 -353.6C1029.6 -319.0 1031.7 -270.6 1012.8 -227.6C993.9 -184.5 945.6 -125.8 912.0 -95.3C878.4 -64.8 846.9 -52.2 811.2 -44.9C775.5 -37.5 730.3 -37.6 697.8 -51.2C665.2 -64.9 631.6 -99.5 615.9 -126.8C600.1 -154.1 605.4 -200.3 603.3 -215.0L1019.1 -278.0C1017.6 -257.0 1013.0 -186.7 1010.3 -152.0C1007.6 -117.3 1000.2 -90.7 1002.7 -70.1C1005.2 -49.5 1013.2 -34.8 1025.4 -28.5C1037.6 -22.2 1059.8 -26.0 1075.8 -32.3C1091.8 -38.6 1113.6 -60.6 1121.2 -66.3"/></mask>
          <mask id="ldrM1" maskUnits="userSpaceOnUse" x="0" y="-560" width="1340" height="620"><path class="ldr-pass p1" d="M486.1 -368.7C481.5 -377.7 473.5 -408.2 458.4 -422.9C443.3 -437.6 420.6 -451.6 395.4 -456.9C370.2 -462.1 338.7 -463.2 307.2 -454.4C275.7 -445.6 235.8 -427.1 206.4 -404.0C177.0 -380.9 147.6 -349.4 130.8 -315.8C114.0 -282.2 103.5 -239.2 105.6 -202.4C107.7 -165.7 120.3 -122.6 143.4 -95.3C166.5 -68.0 206.4 -47.0 244.2 -38.6C282.0 -30.2 332.4 -32.3 370.2 -44.9C408.0 -57.5 439.5 -83.8 471.0 -114.2C502.5 -144.7 529.8 -189.8 559.2 -227.6C588.6 -265.4 615.9 -307.4 647.4 -341.0C678.9 -374.6 708.3 -408.2 748.2 -429.2C788.1 -450.2 846.9 -465.9 886.8 -467.0C926.7 -468.1 964.5 -454.4 987.6 -435.5C1010.7 -416.6 1021.2 -388.2 1025.4 -353.6C1029.6 -319.0 1031.7 -270.6 1012.8 -227.6C993.9 -184.5 945.6 -125.8 912.0 -95.3C878.4 -64.8 846.9 -52.2 811.2 -44.9C775.5 -37.5 730.3 -37.6 697.8 -51.2C665.2 -64.9 631.6 -99.5 615.9 -126.8C600.1 -154.1 605.4 -200.3 603.3 -215.0L1019.1 -278.0C1017.6 -257.0 1013.0 -186.7 1010.3 -152.0C1007.6 -117.3 1000.2 -90.7 1002.7 -70.1C1005.2 -49.5 1013.2 -34.8 1025.4 -28.5C1037.6 -22.2 1059.8 -26.0 1075.8 -32.3C1091.8 -38.6 1113.6 -60.6 1121.2 -66.3"/></mask>
          <mask id="ldrM2" maskUnits="userSpaceOnUse" x="0" y="-560" width="1340" height="620"><path class="ldr-pass p2" d="M486.1 -368.7C481.5 -377.7 473.5 -408.2 458.4 -422.9C443.3 -437.6 420.6 -451.6 395.4 -456.9C370.2 -462.1 338.7 -463.2 307.2 -454.4C275.7 -445.6 235.8 -427.1 206.4 -404.0C177.0 -380.9 147.6 -349.4 130.8 -315.8C114.0 -282.2 103.5 -239.2 105.6 -202.4C107.7 -165.7 120.3 -122.6 143.4 -95.3C166.5 -68.0 206.4 -47.0 244.2 -38.6C282.0 -30.2 332.4 -32.3 370.2 -44.9C408.0 -57.5 439.5 -83.8 471.0 -114.2C502.5 -144.7 529.8 -189.8 559.2 -227.6C588.6 -265.4 615.9 -307.4 647.4 -341.0C678.9 -374.6 708.3 -408.2 748.2 -429.2C788.1 -450.2 846.9 -465.9 886.8 -467.0C926.7 -468.1 964.5 -454.4 987.6 -435.5C1010.7 -416.6 1021.2 -388.2 1025.4 -353.6C1029.6 -319.0 1031.7 -270.6 1012.8 -227.6C993.9 -184.5 945.6 -125.8 912.0 -95.3C878.4 -64.8 846.9 -52.2 811.2 -44.9C775.5 -37.5 730.3 -37.6 697.8 -51.2C665.2 -64.9 631.6 -99.5 615.9 -126.8C600.1 -154.1 605.4 -200.3 603.3 -215.0L1019.1 -278.0C1017.6 -257.0 1013.0 -186.7 1010.3 -152.0C1007.6 -117.3 1000.2 -90.7 1002.7 -70.1C1005.2 -49.5 1013.2 -34.8 1025.4 -28.5C1037.6 -22.2 1059.8 -26.0 1075.8 -32.3C1091.8 -38.6 1113.6 -60.6 1121.2 -66.3"/></mask>
          <mask id="ldrM3" maskUnits="userSpaceOnUse" x="0" y="-560" width="1340" height="620"><path class="ldr-pass p3" d="M486.1 -368.7C481.5 -377.7 473.5 -408.2 458.4 -422.9C443.3 -437.6 420.6 -451.6 395.4 -456.9C370.2 -462.1 338.7 -463.2 307.2 -454.4C275.7 -445.6 235.8 -427.1 206.4 -404.0C177.0 -380.9 147.6 -349.4 130.8 -315.8C114.0 -282.2 103.5 -239.2 105.6 -202.4C107.7 -165.7 120.3 -122.6 143.4 -95.3C166.5 -68.0 206.4 -47.0 244.2 -38.6C282.0 -30.2 332.4 -32.3 370.2 -44.9C408.0 -57.5 439.5 -83.8 471.0 -114.2C502.5 -144.7 529.8 -189.8 559.2 -227.6C588.6 -265.4 615.9 -307.4 647.4 -341.0C678.9 -374.6 708.3 -408.2 748.2 -429.2C788.1 -450.2 846.9 -465.9 886.8 -467.0C926.7 -468.1 964.5 -454.4 987.6 -435.5C1010.7 -416.6 1021.2 -388.2 1025.4 -353.6C1029.6 -319.0 1031.7 -270.6 1012.8 -227.6C993.9 -184.5 945.6 -125.8 912.0 -95.3C878.4 -64.8 846.9 -52.2 811.2 -44.9C775.5 -37.5 730.3 -37.6 697.8 -51.2C665.2 -64.9 631.6 -99.5 615.9 -126.8C600.1 -154.1 605.4 -200.3 603.3 -215.0L1019.1 -278.0C1017.6 -257.0 1013.0 -186.7 1010.3 -152.0C1007.6 -117.3 1000.2 -90.7 1002.7 -70.1C1005.2 -49.5 1013.2 -34.8 1025.4 -28.5C1037.6 -22.2 1059.8 -26.0 1075.8 -32.3C1091.8 -38.6 1113.6 -60.6 1121.2 -66.3"/></mask>
        </defs>
        <use href="#ldrMark" fill="#F5F4F2" mask="url(#ldrM0)"/>
        <use href="#ldrMark" fill="#f4ff54" mask="url(#ldrM1)"/>
        <use href="#ldrMark" fill="#3D63FF" mask="url(#ldrM2)"/>
        <use href="#ldrMark" fill="#f4ff54" mask="url(#ldrM3)"/>
        <circle class="ldr-dot" cx="1241.90" cy="-54.55" r="54.55"/>
      </svg>
      <p class="ldr-t"><span>Hello, I&rsquo;m ahad<b>.</b></span></p>
    </div>
  </div>
  <div class="v2-grain" aria-hidden="true"></div>
  <header class="v2-head" data-head>
    <div class="v2-pill-nav">
      <div class="v2-pill-group v2-pill-left">
        {nav_link('contact/', 'Contact', 'contact')}
      </div>
      <a class="v2-pill-name" href="{r}">ahad uddin</a>
      <nav class="v2-pill-group v2-pill-right" aria-label="Primary">
        {nav_link('work/', 'Work', 'work')}
        {nav_link('about/', 'About', 'about')}
        {nav_link('contact/', 'Contact', 'contact')}
        <button class="v2-pill-theme" type="button" data-theme-toggle aria-pressed="false" aria-label="Toggle color theme">
          <svg data-theme-sun viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg data-theme-moon viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" hidden><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
      </nav>
      <button class="v2-burger v2-pill-burger" type="button" data-burger aria-label="Toggle menu" aria-expanded="false">
        <span class="v2-burger-box" aria-hidden="true">
          <span class="v2-mline _t"></span>
          <span class="v2-mline _m"></span>
          <span class="v2-mline _b"></span>
        </span>
      </button>
    </div>
  </header>

  <div class="v2-drawer" data-drawer hidden>
    <a href="{r}about/">Me</a>
    <a href="{r}work/">Work</a>
    <a href="{r}contact/">Contact</a>
    <button class="v2-drawer-game" type="button" data-game-soon>
      <span>Play a game</span>
      <span class="v2-game-badge" data-game-msg hidden>Coming soon</span>
    </button>
  </div>

  <main>
{body}
  </main>

  <footer class="v2-foot">
    <div class="wrap">
      <div class="v2-foot-top">
        <div class="v2-email-holder" data-underline-link>
          <a class="v2-email-link" href="mailto:ahaduddin2015@gmail.com">ahaduddin2015@gmail.com</a>
          <div class="v2-underline" aria-hidden="true"></div>
        </div>
      </div>
      <div class="v2-foot-grid">
        <div class="v2-foot-col">
          <h4>Ahad Uddin</h4>
          <p style="color:var(--muted);font-size:14px;max-width:34ch;">Senior Designer &amp; Art Director from Lamka, Manipur, based in Pune. Brand systems, Amazon creative, and concept-led design.</p>
        </div>
        <div class="v2-foot-col">
          <h4>Pages</h4>
          <ul>
            <li><a href="{r}">Home</a></li>
            <li><a href="{r}work/">Work</a></li>
            <li><a href="{r}about/">About</a></li>
            <li><a href="{r}contact/">Contact</a></li>
          </ul>
        </div>
        <div class="v2-foot-col">
          <h4>Selected</h4>
          <ul>
            <li><a href="{r}work/#tab-01">Amazon &amp; E-Com</a></li>
            <li><a href="{r}work/#tab-02">AI &amp; Automations</a></li>
            <li><a href="{r}work/#tab-03">Branding &amp; Web Design</a></li>
            <li><a href="{r}work/#tab-04">Pre AI</a></li>
          </ul>
        </div>
        <div class="v2-foot-col">
          <h4>Contact &amp; CV</h4>
          <ul>
            <li><a href="mailto:ahaduddin2015@gmail.com">ahaduddin2015@gmail.com</a></li>
            <li><a href="tel:+917005178196">+91 7005178196</a></li>
            <li><a href="{r}Ahad_Uddin_Art_Director_CV.pdf" download>Download CV (PDF) &darr;</a></li>
          </ul>
        </div>
      </div>
      <div class="v2-foot-bot">
        <span>&copy; 2026 Ahad Uddin &middot; Senior Designer &amp; Art Director</span>
        <span class="mono">Lamka / Pune &middot; Portfolio V2</span>
      </div>
    </div>
  </footer>

  <div class="v2-lb" data-lightbox hidden role="dialog" aria-modal="true" aria-label="Full resolution image viewer">
    <div class="v2-lb-bar">
      <span class="v2-lb-cap" data-lb-cap></span>
      <div class="v2-lb-btns">
        <button class="v2-lb-btn" type="button" data-lb-prev aria-label="Previous image">&larr; Prev</button>
        <button class="v2-lb-btn" type="button" data-lb-next aria-label="Next image">Next &rarr;</button>
        <button class="v2-lb-btn" type="button" data-lb-zoom>Zoom</button>
        <button class="v2-lb-btn" type="button" data-lb-close>Close (Esc)</button>
      </div>
    </div>
    <div class="v2-lb-stage" data-lb-stage>
      <img data-lb-img src="" alt="">
    </div>
  </div>

  <canvas class="v2-cursor-canvas" aria-hidden="true" data-cursor-canvas></canvas>
  <div class="v2-cursor" aria-hidden="true" data-cursor-el><div class="v2-cursor-dot" data-cursor-dot></div></div>
  <script src="{r}js/vendor/gsap.min.js"></script>
  <script src="{r}js/vendor/ScrollTrigger.min.js"></script>
  <script src="{r}js/vendor/lenis.min.js"></script>
  <script src="{r}js/main.js?v={VER}"></script>
</body>
</html>
'''


def uniform_card(r, title, tag, desc='', img_src='', href='', slot_id='', crop_top=False):
    if img_src:
        zoom_attrs = '' if href else f' data-zoomable data-zoom-cap="{E(title)} · {E(tag)}"'
        over_txt = 'View Case Study &#8599;' if href else 'View &#8599;'
        media = (
            f'<img src="{r}{img_src}" alt="{E(title)}" loading="lazy" decoding="async"{zoom_attrs}>'
            f'<span class="v2-proj-over" aria-hidden="true">{over_txt}</span>'
        )
    else:
        media = f'<div class="v2-slot" style="aspect-ratio:16/11;min-height:0;border:0;border-radius:0" data-slot="{E(slot_id)}"><span class="v2-slot-label">{E(slot_id)}</span></div>'

    desc_html = f'<p class="v2-proj-d">{E(desc)}</p>' if desc else ''
    cls = 'v2-proj v2-proj--top' if crop_top else 'v2-proj'
    tag_open = f'<a class="{cls}" href="{href}">' if href else f'<div class="{cls}">'
    tag_close = '</a>' if href else '</div>'
    return (
        f'{tag_open}'
        f'<div class="v2-proj-img">{media}</div>'
        f'<div class="v2-proj-meta">'
        f'<h3 class="v2-proj-t">{E(title)}</h3>'
        f'{desc_html}'
        f'</div>{tag_close}'
    )


def build_work():
    r = '../'

    tab01_items = [
        ('Goodyear', 'Premium A+', 'Five-module automotive Premium A+ build.', 'goodyear'),
        ('EltaMD', 'Walmart A+', 'First India-led Walmart A+.', 'eltamd'),
        ('ROH by NAK Hair', 'Sub-Brand Premium A+', 'Distinct sub-brand A+ inside the parent system.', 'roh-nak-hair'),
        ('Superfeet', 'Storefront Rebrand', 'Run Pacer Elite V2 storefront.', 'superfeet'),
        ('GAT Sport', 'Amazon Image Stack', 'Nine-panel conversion-driven pre-workout stack.', 'gat-sport'),
        ('MegaFood', 'Brand Story (Concept B)', 'First India-led Brand Story.', 'megafood'),
        ('NAK Hair', 'Premium A+', 'Concept to delivery beauty benchmark.', 'nak-hair'),
        ('Alpino', 'Storefront & Premium A+', 'Amazon India storefront and 8-module Premium A+.', 'alpino'),
        ('Keeps', 'Premium A+', 'Physician-backed hair regrowth A+ system.', 'keeps'),
        ('Foxtale', 'Amazon Storefront', 'Amazon India storefront home design.', 'foxtale'),
        ('Fill-Rite', 'Amazon Storefront', 'First India-led Storefront blueprint.', 'fill-rite'),
    ]
    tab01_cards_list = []
    for t, tag, d, slug in tab01_items:
        if slug and slug in AMAZON_CARD_THUMBS:
            thumb, crop_top = AMAZON_CARD_THUMBS[slug]
            tab01_cards_list.append(uniform_card(r, t, tag, d, img_src=f'assets/{thumb}', href=f'{r}work/{slug}/', crop_top=crop_top))
        else:
            tab01_cards_list.append(uniform_card(r, t, tag, d, slot_id='Coming Soon'))
    tab01_cards = ''.join(tab01_cards_list)
    ecom_existing = ''.join(proj_card(p, r) for p in data.P if p['cat'] == 'ecom' and p['slug'] not in AMAZON_BY_SLUG)
    tab01_all_cards = tab01_cards + ecom_existing

    tab02_items = [
        ('Lodge', 'AI Image Showcase', 'Generative AI production checked against the real product.', '', 'uploads/lodge-ai.jpg'),
        ('Wilton', 'AI Image Stacks', 'AI-assisted image stacks with product-accurate labels.', '', 'uploads/wilton-ai.jpg'),
        ('Copy Design', 'Figma Plugin', 'Layer naming automation and copy sheet export.', '', 'uploads/copy-design.jpg'),
        ('Copy & Localize', 'Figma Plugin', 'Multi-language extraction and EU localization.', 'assets/shots/localizer-plugin.jpg', ''),
        ('SFP Panel Rebuilder', 'Figma Plugin', 'Compliant Supplement Facts Panels in seconds.', '', 'uploads/sfp-rebuilder.jpg'),
        ('Amazon Design 101', 'Training Curriculum', '4-session onboarding that scaled India team 5 → 50.', '', 'uploads/amazon-design-101.jpg'),
    ]
    tab02_cards = ''.join(uniform_card(r, t, tag, d, img_src=img, slot_id=fn) for t, tag, d, img, fn in tab02_items)

    web_projects = [p for p in data.P if p['cat'] == 'web'][:4]
    web_cards = ''.join(proj_card(p, r) for p in web_projects)

    tab04_items = [
        ('Manual E-Commerce & Storefronts', 'Pre-AI · Photoshop & Illustrator', '50+ Amazon Storefronts and catalog layouts at addMatrix.', 'preai-ecom-01.jpg', 'ecom'),
        ('Manual Photo Compositing', 'Pre-AI · Retouching & Lighting', 'Product compositing and shadow work before AI tools.', 'preai-ecom-02.jpg', 'ecom'),
        ('Product Explainer Video', 'Pre-AI · Video Direction', 'Directed Amazon explainer videos from storyboard to edit.', 'preai-video-01.jpg', 'video'),
        ('A+ Product Video', 'Pre-AI · Motion & Edit', 'Product video modules for Seller Central listings.', 'preai-video-02.jpg', 'video'),
        ('Print & Packaging', 'Pre-AI · Brand & Print', 'Packaging and print systems from concept to press.', 'preai-brand-01.jpg', 'brand'),
        ('Visual Identity', 'Pre-AI · Brand Guidelines', 'Brand systems and identity marks for global clients.', 'preai-brand-02.jpg', 'brand'),
    ]
    tab04_cards = ''.join(
        f'<div data-fitem="{E(cat)}" style="display:contents">{uniform_card(r, t, tag, d, slot_id="uploads/" + fn)}</div>'.replace(' style="display:contents"', '')
        for t, tag, d, fn, cat in tab04_items
    )

    roster = [
        ('NAK Hair', 'Premium A+', 'aplus'),
        ('ROH by NAK Hair', 'Sub-Brand A+', 'aplus'),
        ('Superfeet', 'Storefront', 'sf'),
        ('Fill-Rite', 'Storefront', 'sf'),
        ('MegaFood', 'Brand Story', 'bs'),
        ('EltaMD', 'Walmart A+', 'aplus'),
        ('FINIS', 'Image Stacks', 'stacks'),
        ('PetSafe', 'Image Stacks', 'stacks'),
        ('Lodge', 'AI Showcase', 'stacks'),
        ('Wilton', 'AI Stacks', 'stacks'),
        ('Dr. Mercola', 'Storefront & A+', 'sf aplus'),
        ('Purpose Built Brands', 'Storefront & A+', 'sf aplus'),
        ('Zyliss', 'A+ & Brand Story', 'aplus bs'),
        ('Gardena', 'EU Storefront', 'sf stacks'),
        ('GAT Sport', 'Stacks & A+', 'aplus stacks'),
        ('Goodyear', 'Image Stacks', 'stacks'),
    ]
    roster_html = ''.join(
        f'<div class="v2-roster-item" data-fitem="{E(tags)}"><strong>{E(brand)}</strong><span>{E(scope)}</span></div>'
        for brand, scope, tags in roster
    )

    body = f'''    <section class="v2-phero">
      <div class="wrap">
        <h1 class="v2-h1" data-load>Some of my recent<br>Amazon Projects</h1>
      </div>
    </section>

    <div class="v2-tabs-wrap">
      <div class="wrap">
        <div class="v2-tabs" role="tablist" aria-label="Portfolio sections">
          <button class="v2-tab-btn" type="button" role="tab" data-tab-btn="tab-01" aria-selected="true">Amazon &amp; E-Com</button>
          <button class="v2-tab-btn" type="button" role="tab" data-tab-btn="tab-02" aria-selected="false">AI &amp; Automations</button>
          <button class="v2-tab-btn" type="button" role="tab" data-tab-btn="tab-03" aria-selected="false">Branding &amp; Web Design</button>
          <button class="v2-tab-btn" type="button" role="tab" data-tab-btn="tab-04" aria-selected="false">Pre AI</button>
        </div>
      </div>
    </div>

    <section class="v2-featured" style="padding-top:0">
      <div class="wrap">
        <!-- TAB 01 -->
        <div class="v2-tab-panel" data-tab-panel="tab-01">
          <div class="v2-proj-grid">{tab01_all_cards}</div>
        </div>

        <!-- TAB 02 -->
        <div class="v2-tab-panel" data-tab-panel="tab-02" hidden>
          <div class="v2-proj-grid">{tab02_cards}</div>
        </div>

        <!-- TAB 03 -->
        <div class="v2-tab-panel" data-tab-panel="tab-03" hidden>
          <div class="v2-proj-grid">{web_cards}</div>
        </div>

        <!-- TAB 04 -->
        <div class="v2-tab-panel" data-tab-panel="tab-04" hidden data-filter-group>
          <div class="v2-filters" style="justify-content:flex-start;margin-bottom:0">
            <button class="v2-filter-btn" type="button" data-fbtn="all" aria-pressed="true">All Pre-AI</button>
            <button class="v2-filter-btn" type="button" data-fbtn="ecom" aria-pressed="false">E-Commerce &amp; Compositing</button>
            <button class="v2-filter-btn" type="button" data-fbtn="video" aria-pressed="false">Explainer &amp; A+ Video</button>
            <button class="v2-filter-btn" type="button" data-fbtn="brand" aria-pressed="false">Print &amp; Packaging</button>
          </div>
          <div class="v2-proj-grid">{tab04_cards}</div>
        </div>
      </div>
    </section>

    {cta06(r)}'''
    write_page('work/index.html', shell(r, 'Work · Ahad Uddin · Art Director Portfolio', 'Pattern India (70+ brands), AI & Figma tooling, Branding & Web Design, and Pre-AI craft (2018–2024).', 'work', body))


def build_home():
    r = ''
    featured = [by_slug(s) for s in ('content-localizer', 'r1', 'aplus-compliance-checker', 'khodoi', 'antawh', 'moocnu')]
    cards = ''.join(proj_card(p, r) for p in featured)
    if HERO_MODE == 'creart':
        hero_h1 = (
            f'<h1 class="v2-vw-title" data-vw-hero aria-label="Setting creative standards once, scaling across brands.">'
            f'{vw_line("SETTING CREATIVE")}'
            f'{vw_line("STANDARDS ONCE,")}'
            f'{vw_line("SCALING ACROSS BRANDS.")}'
            f'</h1>'
        )
    else:
        hero_h1 = (
            f'<h1 class="v2-hero-title" aria-label="Concept to scale">'
            f'{echo_line("CONCEPT")}'
            f'{echo_line("TO SCALE")}'
            f'</h1>'
        )
    body = f'''    <section class="v2-hero">
      <div class="wrap v2-hero-in">
        {hero_h1}
        <p class="v2-hero-sub">Ahad Uddin &mdash; Senior Designer &amp; Art Director. Brand systems, Amazon creative, and concept-led visual direction.</p>
        <div class="v2-hero-actions">
          <a class="mod-btn" href="{r}work/#tab-01">Explore Work {ARROW_SVG}</a>
          <a class="mod-btn-sec" href="{r}Ahad_Uddin_Art_Director_CV.pdf" download>Download CV (PDF)</a>
        </div>
        <a class="v2-ad-note" href="{r}work/#tab-01">
          <span>short on time?<br>just checking if you should hire me?<br><span class="v2-ad-note-link">click here</span></span>
          <svg class="v2-ad-arrow" viewBox="0 0 60 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 6C24 6 38 14 48 28"/>
            <path d="M38 27l10 2-1-10"/>
          </svg>
        </a>
        <div class="v2-portrait-wrap">
          {CUTOUT_SVG}
          <div class="v2-portrait">
            <img src="{r}assets/images/ahad.jpg" alt="Ahad Uddin, Senior Designer" width="800" height="800" decoding="async">
          </div>
        </div>
      </div>
    </section>

    <section class="v2-about">
      <div class="wrap v2-about-grid">
        <h2 class="v2-about-h">Concept first,<br>built to scale</h2>
        <div class="v2-about-copy">
          <p>I&rsquo;m a Senior Designer &amp; Art Director from Lamka, Manipur, with 8+ years shaping Amazon storefronts, Premium A+, and independent brand worlds.</p>
          <p>Every project begins with a clear visual concept, disciplined typography, and modular systems that hold together across dozens of SKUs and markets.</p>
        </div>
      </div>
    </section>

    <section class="v2-featured">
      <div class="wrap">
        <div class="v2-sec-head">
          <h2 class="v2-sec-t">Some of my recent<br>Amazon Projects</h2>
          <p class="v2-sec-s">Brand systems, storefronts, and creative tools.</p>
        </div>
        <div class="v2-proj-grid">{cards}</div>
      </div>
    </section>

    <section class="v2-bento-sec">
      <div class="wrap">
        <div class="v2-sec-head">
          <h2 class="v2-sec-t">Creative Direction &amp; Craft</h2>
        </div>
        <div class="v2-bento-frame">
          <div class="v2-bento">
            <div class="v2-bcard v2-bcard--text">
              <span class="v2-bico v2-bico--pink">{ICO_LAYERS}</span>
              <h3>AI &amp; Figma Tooling</h3>
              <p>TypeScript plugins and translation pipelines that collapse days of manual artboard rebuilding into one pass.</p>
            </div>
            <a class="v2-bcard v2-bcard--media" href="{r}work/content-localizer/">
              <img src="{r}assets/shots/localizer-plugin.jpg" alt="Content Localizer Figma Plugin" loading="lazy" decoding="async">
            </a>
            <div class="v2-bcard v2-bcard--text">
              <span class="v2-bico v2-bico--lime">{ICO_CPU}</span>
              <h3>Human-in-the-Loop AI</h3>
              <p>Copilots like R1 that audit campaign drift daily and wait for explicit operator approval before execution.</p>
            </div>
            <a class="v2-bcard v2-bcard--media" href="{r}work/khodoi/">
              <img src="{r}assets/shots/khodoi-cover.jpg" alt="Khodoi Brand Identity" loading="lazy" decoding="async">
            </a>
            <div class="v2-bcard v2-bcard--text">
              <span class="v2-bico v2-bico--violet">{ICO_CODE}</span>
              <h3>Production Interfaces</h3>
              <p>Accessible React, Next.js, and GSAP front-ends engineered with 1:1 design-to-DOM parity.</p>
            </div>
            <a class="v2-bcard v2-bcard--media" href="{r}work/antawh/">
              <img src="{r}assets/shots/antawh-home.jpg" alt="Antawh Storefront" loading="lazy" decoding="async">
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="v2-vib-sec">
      <div class="wrap">
        <div class="v2-vib-grid">
          <a class="v2-vib v2-vib--tall" href="{r}work/content-localizer/">
            <div class="v2-vib-copy">
              <h3>Built Inside Figma</h3>
              <p>Custom TypeScript plugins, variable systems, and live canvas tools—including Content Localizer and A+ Compliance Checker.</p>
            </div>
            <svg class="v2-vib-art--figma" viewBox="0 0 280 220" fill="none" stroke="#0f0f0f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M55 28h46a26 26 0 0 1 0 52H55V28Z"/>
              <path d="M55 80h46a26 26 0 0 1 0 52H55V80Z"/>
              <path d="M55 132h46a26 26 0 0 1 0 52H55a26 26 0 0 1 0-52Z"/>
              <path d="M101 28h46a26 26 0 0 1 0 52h-46V28Z"/>
              <circle cx="127" cy="106" r="26"/>
              <rect x="148" y="101" width="10" height="10" fill="#f4bd3b"/>
              <path d="M158 106L236 146M212 118l46 26-28 46-46-26 28-46Z"/>
              <circle cx="204" cy="146" r="9"/>
            </svg>
          </a>
          <a class="v2-vib v2-vib--blue" href="{r}work/r1/">
            <div class="v2-vib-copy">
              <h3>Human-in-the-Loop AI</h3>
              <p>R1 audits daily campaign drift across accounts and waits for explicit operator sign-off before execution.</p>
            </div>
            <svg class="v2-vib-art--geo" viewBox="0 0 220 200" fill="none" stroke="rgba(255,255,255,.72)" stroke-width="2" aria-hidden="true">
              <circle cx="64" cy="64" r="46"/>
              <line x1="156" y1="12" x2="48" y2="194"/>
              <circle cx="164" cy="54" r="38"/>
              <circle cx="164" cy="140" r="46"/>
              <line x1="164" y1="10" x2="164" y2="194"/>
            </svg>
          </a>
          <a class="v2-vib v2-vib--violet" href="{r}work/">
            <div class="v2-vib-copy">
              <h3>20+ Shipped Systems</h3>
              <p>Six years across khodoi, antawh, moocnu, internal tools, and high-converting storefronts.</p>
            </div>
            <div class="v2-vib-art--shot" aria-hidden="true">
              <img src="{r}assets/shots/localizer-plugin.jpg" alt="" loading="lazy" decoding="async">
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="v2-acc-sec">
      <div class="wrap">
        <div class="v2-acc-list">
          <details class="v2-acc" open>
            <summary><span>AI &amp; Enterprise Tooling</span><i aria-hidden="true"></i></summary>
            <div class="v2-acc-body">
              <p>Custom Figma plugins, browser-side compliance rule engines, and Claude-assisted copilots built to eliminate repetitive team bottlenecks.</p>
              <a href="{r}work/">Filter Product &amp; Tools &rarr;</a>
            </div>
          </details>
          <details class="v2-acc">
            <summary><span>Brand Systems &amp; Web</span><i aria-hidden="true"></i></summary>
            <div class="v2-acc-body">
              <p>Independent brand worlds (khodoi, antawh, moocnu) and six client web launches engineered for speed and clarity.</p>
              <a href="{r}work/">Explore Web Launches &rarr;</a>
            </div>
          </details>
          <details class="v2-acc">
            <summary><span>Design Systems &amp; UI/UX</span><i aria-hidden="true"></i></summary>
            <div class="v2-acc-body">
              <p>Tokenized Figma component libraries, responsive grids, and interactive prototypes built for zero handoff debt.</p>
              <a href="{r}about/">See Career &amp; Stack &rarr;</a>
            </div>
          </details>
          <details class="v2-acc">
            <summary><span>Amazon A+ &amp; Storefronts</span><i aria-hidden="true"></i></summary>
            <div class="v2-acc-body">
              <p>High-velocity marketplace storytelling and brand stores for Alpino, Foxtale, Lumos Learning, and DryGoods.</p>
              <a href="{r}work/">Explore eCommerce &rarr;</a>
            </div>
          </details>
        </div>
      </div>
    </section>

    <section class="v2-rib-sec">
      <div class="wrap">
        <div class="v2-rib-card">
          <div class="v2-rib-copy">
            <h2>Custom AI tooling built around your team&rsquo;s real bottlenecks</h2>
            <p>Have a repetitive Figma, localization, QA, or operations workflow slowing everyone down? Let&rsquo;s scope a focused tool and ship it fast &mdash; <a href="{r}contact/">hello@ahaduddin.com</a></p>
          </div>
          <div class="v2-rib-art" aria-hidden="true">
            <svg class="v2-rib-svg" viewBox="0 0 340 240" fill="none">
              <defs>
                <linearGradient id="v2rib" x1="20" y1="40" x2="320" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#ffb800"/>
                  <stop offset="48%" stop-color="#ff2e00"/>
                  <stop offset="100%" stop-color="#ff007a"/>
                </linearGradient>
              </defs>
              <path d="M56 36C28 118 32 178 72 184C112 190 144 96 176 74C208 52 146 186 196 196C246 206 306 116 286 78C268 44 218 112 246 138C270 160 302 146 312 128" stroke="url(#v2rib)" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M56 36C28 118 32 178 72 184C112 190 144 96 176 74C208 52 146 186 196 196C246 206 306 116 286 78" stroke="rgba(255,255,255,.28)" stroke-width="6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    {cta06(r)}'''
    write_page('index.html', shell(r, 'Ahad Uddin · Design Engineer · Portfolio V2', 'Ahad Uddin — Design Engineer building AI workflows, Figma plugins, and enterprise tools.', 'home', body))


def build_cases():
    r = '../../'
    web_all = [x for x in data.P if x['cat'] == 'web']
    for idx, p in enumerate(data.P):
        if p['slug'] in web_brand_builder.WB_CONTENT:
            w_others = [x for x in web_all if x['slug'] != p['slug']][:2]
            w_other_cards = ''.join(proj_card(o, r) for o in w_others)
            body = web_brand_builder.build_web_brand_case(r, p, w_other_cards, E, ARROW_SVG)
            write_page(f'work/{p["slug"]}/index.html', shell(r, f'{p["title"]} · Branding & Web Design · Ahad Uddin', p['tagline'], 'work', body))
            continue

        stats_html = ''
        if p.get('stats'):
            items = ''.join(
                f'<div><div class="v2-stat-n">{E(n)}{E(u)}</div><div class="v2-stat-l">{E(l)}</div></div>'
                for n, u, l in p['stats']
            )
            stats_html = f'<div class="v2-case-stats" data-load>{items}</div>'

        stages_html = ''
        for k, (st_t, st_d) in (p.get('stages') or {}).items():
            stages_html += (
                f'<article class="v2-stage">'
                f'<span class="v2-stage-k mono">{E(k)}</span>'
                f'<h3>{E(st_t)}</h3>'
                f'<p>{E(st_d)}</p>'
                f'</article>'
            )
        if not stages_html:
            stages_html = (
                f'<article class="v2-stage">'
                f'<span class="v2-stage-k mono">overview</span>'
                f'<h3>{E(p["title"])}</h3>'
                f'<p>{E(p["tagline"])}</p>'
                f'</article>'
            )

        gallery_html = ''
        for src, cap, lay in (p.get('gallery') or []):
            cls = 'v2-gshot v2-gshot--wide' if lay == 'wide' else 'v2-gshot'
            gallery_html += (
                f'<figure class="{cls}">'
                f'<img src="{r}assets/{src}" alt="{E(cap)}" loading="lazy" decoding="async">'
                f'<figcaption>{E(cap)}</figcaption>'
                f'</figure>'
            )

        others = [data.P[(idx + 1) % len(data.P)], data.P[(idx + 2) % len(data.P)]]
        other_cards = ''.join(proj_card(o, r) for o in others)
        gear = ', '.join(p.get('gear', []))
        is_web = p['cat'] == 'web'
        crumb_html = f'<nav class="v2-breadcrumb" aria-label="Breadcrumb"><a href="{r}work/#tab-03">Branding &amp; Web Design</a> <span>/</span> <span>{E(p.get("group", ""))}</span></nav>' if is_web else ''
        in_prog_chip = '<span class="v2-confirm-tag">case study in progress</span>' if p['slug'] == 'themescart' else ''
        back_href = f'{r}work/#tab-03' if is_web else f'{r}work/'
        back_lbl = 'All Branding &amp; Web Design work' if is_web else 'All Projects'
        page_title = f'{p["title"]} · Branding & Web Design · Ahad Uddin' if is_web else f'{p["title"]} · Ahad Uddin · Portfolio V2'
        h1_style = ' style="text-transform:none"' if p["slug"] == "themescart" else ''

        body = f'''    <section class="v2-phero">
      <div class="wrap">
        {crumb_html}
        <h1 class="v2-h1" data-load{h1_style}>{E(p["title"])}</h1>
        <p class="v2-sec-s" data-load>{E(p["tagline"])}</p>
        <div class="v2-case-meta" data-load>
          <span class="v2-chip">Role: {E(p["role"])}</span>
          <span class="v2-chip">Status: {E(p.get("status") or p.get("time") or "Shipped")}</span>
          <span class="v2-chip">Stack: {E(gear)}</span>
          {in_prog_chip}
        </div>
        {stats_html}
      </div>
    </section>

    <section style="padding-bottom:clamp(40px,6vw,72px)">
      <div class="wrap">
        <div class="v2-case-hero-img v2-case-hero-img--full" data-load>
          <img src="{r}assets/{p["cover"]}" alt="{E(p["title"])}" decoding="async">
        </div>
        <div class="v2-case-story">
          <aside class="v2-case-sticky">
            <h2 style="font-size:22px;font-weight:500;letter-spacing:-.02em">{E(p["title"])}</h2>
            <p style="font-size:14px;color:var(--muted)">{E(p["tagline"])}</p>
            <div style="border-top:1px solid var(--border);padding-top:12px;font-size:13px;color:var(--muted)">
              <div><strong style="color:var(--text)">Category:</strong> {E(data.CATS[p["cat"]]["title"])}</div>
              <div><strong style="color:var(--text)">Role:</strong> {E(p["role"])}</div>
              <div><strong style="color:var(--text)">Tools:</strong> {E(gear)}</div>
            </div>
            <a class="mod-btn mod-btn--sm" href="{back_href}" style="margin-top:6px;align-self:flex-start">{back_lbl} {ARROW_SVG}</a>
          </aside>
          <div class="v2-case-stages">{stages_html}</div>
        </div>
        <div class="v2-case-gallery">{gallery_html}</div>
      </div>
    </section>

    <section class="v2-featured" style="border-top:1px solid var(--border)">
      <div class="wrap">
        <div class="v2-sec-head">
          <h2 class="v2-sec-t">{"More Branding &amp; Web Design" if is_web else "Other Projects"}</h2>
        </div>
        <div class="v2-proj-grid">{other_cards}</div>
      </div>
    </section>'''
        write_page(f'work/{p["slug"]}/index.html', shell(r, page_title, p['tagline'], 'work', body))

    # Structured Amazon & Walmart Case Studies (from PortfolioData)
    full_keywords = ('full page', 'a+ only', 'full section', 'desktop mockup', 'modules overview', 'mobile full', 'overview on white', 'all treatments overview', 'wireframe overview', 'premium a+ full')
    for idx, cs in enumerate(AMAZON_CASES):
        slug = cs['project']
        subtext = short_sentence(cs.get('intro', ''), max_len=115)
        full_view_img = AMAZON_FULL_VIEW.get(slug) or cs.get('web_hero') or cs.get('web_cover')
        extra_full = []
        if slug == 'alpino':
            extra_full = [m['web_file'] for m in cs.get('modules', []) if 'premium a+ full' in m.get('name', '').lower() and m.get('web_file')]

        module_views = [
            mod for mod in cs.get('modules', [])
            if mod.get('web_file') and not any(k in mod.get('name', '').lower() for k in full_keywords)
        ]

        mod_html = ''
        if module_views:
            mcards = ''.join(
                f'<article class="v2-mod-card">'
                f'<div class="v2-mod-media">'
                f'<img src="{r}assets/{m["web_file"]}" alt="{E(cs["title"])} — {E(m["name"])}" loading="lazy" decoding="async" data-zoomable data-zoom-cap="{E(cs["title"])} · {E(m["name"])}">'
                f'</div>'
                f'<div class="v2-mod-copy">'
                f'<span class="v2-mod-k">Module {i + 1:02d}</span>'
                f'<h3>{E(m["name"])}</h3>'
                f'<p>{E(short_sentence(m.get("purpose", ""), max_len=95))}</p>'
                f'</div>'
                f'</article>'
                for i, m in enumerate(module_views)
            )
            mod_grid_cls = 'v2-mod-grid v2-mod-grid--flush' if slug == 'alpino' else 'v2-mod-grid'
            mod_html = (
                f'<div class="v2-case-sec-head">'
                f'<h2>Modules</h2>'
                f'<span>{len(module_views)} modules &middot; Click any visual to expand</span>'
                f'</div>'
                f'<div class="{mod_grid_cls}">{mcards}</div>'
            )

        o1 = AMAZON_CASES[(idx + 1) % len(AMAZON_CASES)]
        o2 = AMAZON_CASES[(idx + 2) % len(AMAZON_CASES)]
        other_cards = ''.join(
            uniform_card(
                r,
                o['title'],
                o['type'],
                short_sentence(o.get('intro', ''), max_len=85),
                img_src=f'assets/{AMAZON_CARD_THUMBS[o["project"]][0]}',
                href=f'{r}work/{o["project"]}/',
                crop_top=AMAZON_CARD_THUMBS[o['project']][1],
            )
            for o in (o1, o2)
        )

        body = f'''    <section class="v2-phero">
      <div class="wrap">
        <h1 class="v2-h1" data-load>{E(cs["title"])}</h1>
        <p class="v2-sec-s" data-load>{E(subtext)}</p>
      </div>
    </section>

    <section style="padding-bottom:clamp(48px,6vw,84px)">
      <div class="v2-full-wrap">
        <div class="v2-full-shot" data-load>
          <img src="{r}assets/{full_view_img}" alt="{E(cs["title"])} full page view" decoding="async" data-zoomable data-zoom-cap="{E(cs["title"])} · Full View">
        </div>
        {''.join(f'<div class="v2-full-shot" data-load><img src="{r}assets/{ef}" alt="{E(cs["title"])} Premium A+ full view" decoding="async" data-zoomable data-zoom-cap="{E(cs["title"])} · Premium A+"></div>' for ef in extra_full)}
        {mod_html}
      </div>
    </section>

    <section class="v2-featured" style="border-top:1px solid var(--border)">
      <div class="wrap">
        <div class="v2-sec-head">
          <h2 class="v2-sec-t">More Amazon Projects</h2>
        </div>
        <div class="v2-proj-grid">{other_cards}</div>
      </div>
    </section>'''
        write_page(f'work/{slug}/index.html', shell(r, f'{cs["title"]} · Ahad Uddin · Portfolio V2', subtext, 'work', body))


def build_about():
    r = '../'
    pillar_defs = [
        ('v2-pillar--gold', '01', 'Concept before layout', 'Every brand starts with a strong visual point of view before touching grids or modules.'),
        ('v2-pillar--blue', '02', 'Systems that hold', 'Modular Figma architecture so teams can scale across dozens of SKUs without drift.'),
        ('v2-pillar--violet', '03', 'Typography & hierarchy', 'Restraint, sharp type scale, and whitespace so brand photography breathes.'),
        ('v2-pillar--lime', '04', 'AI as a craft tool', 'Generative workflows paired with strict visual checks against the real product.'),
    ]
    pillars = ''.join(
        f'<div class="v2-pillar {cls}"><span class="v2-pillar-n mono">{num}</span><h3>{E(t)}</h3><p>{E(d)}</p></div>'
        for cls, num, t, d in pillar_defs
    )
    cv_career = [
        ('Dec 2024 – Present', 'Senior Designer, Amazon Global — Pattern, India', 'Brand systems, art direction & AI creative'),
        ('Sept 2023 – Dec 2024', 'Creative Lead & UI/UX Lead — addMatrix, India', 'Led team of 20 across UI/UX, graphic design & video'),
        ('Sept 2021 – Sept 2023', 'Graphic Design Team Lead (TL) — addMatrix, India', 'Led team of 15 · 50+ Storefronts & A+'),
        ('Nov 2019 – Sept 2021', 'Senior Graphic Designer — addMatrix, India', 'International brand & eCommerce creative'),
        ('July 2018 – Nov 2019', 'Graphic Designer — addMatrix, India', 'Print, digital & Seller Central Storefronts'),
    ]
    career = ''.join(
        f'<div class="v2-career-row"><span class="v2-career-yr mono">{E(yr)}</span><span class="v2-career-role">{E(role)}</span><span class="mono" style="font-size:12px;color:var(--faint)">{E(note)}</span></div>'
        for yr, role, note in cv_career
    )
    clients = ''.join(
        f'<span class="v2-client-chip">{E(c)}</span>'
        for c in ('NAK Hair', 'Superfeet', 'Fill-Rite', 'MegaFood', 'EltaMD', 'FINIS', 'Lodge', 'Wilton', 'khodoi', 'antawh')
    )
    body = f'''    <section class="v2-abhero">
      <div class="wrap">
        <div class="v2-who-top">
          <div class="v2-who-meta">
            <h1 class="v2-who-h1" data-load>WHO I AM</h1>
            <p data-load style="font-size:15px;color:var(--muted);max-width:42ch">Senior Designer &amp; Art Director from Lamka, Manipur, based in Pune.</p>
            <div class="v2-who-cols" data-load>
              <div>
                <h4>My Profile</h4>
                <p>8+ years in Amazon creative, brand worlds, and visual direction.</p>
              </div>
              <div>
                <h4>Concept &amp; Craft</h4>
                <p>Turning brand ideas into cohesive systems that scale cleanly.</p>
              </div>
            </div>
          </div>
          <div class="v2-who-photo-box" data-load>
            <div class="v2-who-photo">
              <img src="{r}assets/images/ahad.jpg" alt="Ahad Uddin, Senior Designer" width="800" height="800" decoding="async">
              <svg class="v2-who-overlay" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
                <polygon points="74,24 102,42 128,16 122,52 152,64 114,76 118,108 92,84 62,98 78,66 48,50 82,46" fill="#f4ff54"/>
                <polygon points="104,54 148,46 178,72 162,114 114,116 92,88" fill="#e86bff" opacity=".92"/>
                <polygon points="84,126 116,136 92,196 106,214 68,268 58,256 76,204 62,188" fill="#52ff59" opacity=".9"/>
              </svg>
            </div>
            <div class="v2-who-links">
              <a href="{r}work/">View Projects</a>
              <a href="{r}contact/">Contact Me</a>
            </div>
          </div>
        </div>
        <div class="v2-who-lead">
          <p>I&rsquo;m a Senior Designer &amp; Art Director who shapes brand systems, Amazon Storefronts, and Premium A+ with a concept-first lens.</p>
          <p>Across eight years of hands-on eCommerce creative, independent brand worlds, and AI-assisted production, every piece is built for clarity and restraint.</p>
        </div>
      </div>
    </section>

    <section class="v2-featured" style="padding-top:16px">
      <div class="wrap">
        <div class="v2-sec-head" style="align-items:flex-start;text-align:left">
          <h2 class="v2-sec-t">How I Build</h2>
        </div>
        <div class="v2-pillars">{pillars}</div>
      </div>
    </section>

    <section class="v2-featured" style="padding-top:16px">
      <div class="wrap">
        <div class="v2-sec-head" style="align-items:flex-start;text-align:left">
          <h2 class="v2-sec-t">Experience</h2>
        </div>
        <div class="v2-career-list">{career}</div>
      </div>
    </section>

    <section class="v2-featured" style="padding-top:16px">
      <div class="wrap">
        <div class="v2-sec-head" style="align-items:flex-start;text-align:left">
          <h2 class="v2-sec-t">Brands Worked With</h2>
        </div>
        <div class="v2-clients" style="justify-content:flex-start;max-width:100%">{clients}</div>
      </div>
    </section>

    <section class="v2-rib-sec">
      <div class="wrap">
        <div class="v2-rib-card">
          <div class="v2-rib-copy">
            <h2>Custom AI tooling built around your team&rsquo;s real bottlenecks</h2>
            <p>Have a repetitive Figma, localization, QA, or operations workflow slowing everyone down? Let&rsquo;s scope a focused tool and ship it fast &mdash; <a href="{r}contact/">hello@ahaduddin.com</a></p>
          </div>
          <div class="v2-rib-art" aria-hidden="true">
            <svg class="v2-rib-svg" viewBox="0 0 340 240" fill="none">
              <defs>
                <linearGradient id="v2rib" x1="20" y1="40" x2="320" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#ffb800"/>
                  <stop offset="48%" stop-color="#ff2e00"/>
                  <stop offset="100%" stop-color="#ff007a"/>
                </linearGradient>
              </defs>
              <path d="M56 36C28 118 32 178 72 184C112 190 144 96 176 74C208 52 146 186 196 196C246 206 306 116 286 78C268 44 218 112 246 138C270 160 302 146 312 128" stroke="url(#v2rib)" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M56 36C28 118 32 178 72 184C112 190 144 96 176 74C208 52 146 186 196 196C246 206 306 116 286 78" stroke="rgba(255,255,255,.28)" stroke-width="6" stroke-linecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    {cta06(r)}'''
    write_page('about/index.html', shell(r, 'About · Ahad Uddin · Portfolio V2', 'About Ahad Uddin — Design Engineer from Lamka, Manipur, based in Pune.', 'about', body))


def build_contact():
    r = '../'
    body = f'''    <section class="v2-contact-sec">
      <div class="wrap v2-contact-grid">
        <div class="v2-contact-sticky">
          <h1 class="v2-h1" data-load>We Would Love to Hear From You</h1>
          <p class="v2-sec-s" data-load style="text-align:left;margin-top:8px">Available for Art Direction, brand systems, and concept-led creative.</p>
          <div class="v2-email-holder" data-underline-link data-load style="margin-top:14px">
            <a class="v2-email-link" style="font-size:clamp(1.25rem,2.4vw,1.9rem)" href="mailto:ahaduddin2015@gmail.com">ahaduddin2015@gmail.com</a>
            <div class="v2-underline" aria-hidden="true"></div>
          </div>
          <div class="mono" data-load style="font-size:12.5px;color:var(--faint);display:flex;flex-direction:column;gap:4px;margin-top:8px">
            <span>Phone: +91 7005178196</span>
            <span>Lamka, Manipur &middot; Pune, India</span>
          </div>
          <div style="margin-top:8px" data-load>
            <a class="mod-btn-sec" href="{r}Ahad_Uddin_Art_Director_CV.pdf" download>Download CV (PDF)</a>
          </div>
        </div>

        <div class="v2-form-card" data-load>
          <form data-contact-form style="display:flex;flex-direction:column;gap:18px">
            <div class="v2-field">
              <label for="c-name">Name</label>
              <input id="c-name" name="name" type="text" placeholder="Your name" required>
            </div>
            <div class="v2-field">
              <label for="c-email">Email</label>
              <input id="c-email" name="email" type="email" placeholder="you@company.com" required>
            </div>
            <div class="v2-field">
              <label for="c-scope">What are we building?</label>
              <select id="c-scope" name="scope">
                <option value="Design Engineer Role">Design Engineer Role</option>
                <option value="AI & Internal Tooling">AI &amp; Internal Tooling</option>
                <option value="Figma Plugin">Figma Plugin</option>
                <option value="Brand & Web Launch">Brand &amp; Web Launch</option>
              </select>
            </div>
            <div class="v2-field">
              <label for="c-msg">Message</label>
              <textarea id="c-msg" name="message" rows="5" placeholder="Tell me about the bottleneck or project..." required></textarea>
            </div>
            <div>
              <button class="mod-btn" type="submit">Send Message {ARROW_SVG}</button>
            </div>
          </form>
          <div class="v2-form-ok" data-form-ok hidden>
            <h3 style="font-size:22px;font-weight:500">Thanks for reaching out.</h3>
            <p style="font-size:14px;color:var(--muted)">Your note is logged. You can also reach me directly at <a href="mailto:hello@ahaduddin.com" style="color:var(--primary)">hello@ahaduddin.com</a>.</p>
            <div><button class="mod-btn-sec" type="button" data-form-reset>Send Another</button></div>
          </div>
        </div>
      </div>
    </section>'''
    write_page('contact/index.html', shell(r, 'Contact · Ahad Uddin · Portfolio V2', 'Contact Ahad Uddin for Design Engineering and AI tooling builds.', 'contact', body))


def build_404():
    r = ''
    body = f'''    <section class="v2-404">
      <div class="wrap" style="display:flex;flex-direction:column;align-items:center">
        <div class="v2-404-hero" aria-label="404 Not Found">
          <span class="v2-404-num">4</span>
          <svg class="v2-404-badge" viewBox="0 0 220 200" fill="none" aria-hidden="true">
            <polygon points="110,16 122,42 146,24 138,56 82,56 74,24 98,42" fill="#f4ff54"/>
            <polygon points="58,64 14,34 26,70 10,80 34,94 22,110 64,102" fill="#ff6ec7"/>
            <polygon points="162,64 206,34 194,70 210,80 186,94 198,110 156,102" fill="#ff6ec7"/>
            <polygon points="110,184 52,126 56,78 90,64 110,84 130,64 164,78 168,126" fill="#9b72f5"/>
          </svg>
          <span class="v2-404-num">4</span>
        </div>
        <p class="v2-sec-s" style="margin-top:20px">It looks like this route is off the map &mdash; head back to the main portfolio.</p>
        <div class="v2-center-cta" style="margin-top:24px">
          <a class="mod-btn" href="{r}">Back home {ARROW_SVG}</a>
        </div>
        <div class="v2-404-brands" aria-hidden="true">
          <span>Alpino</span><span>Foxtale</span><span>Lumos</span><span>DryGoods</span><span>khodoi</span><span>antawh</span>
        </div>
      </div>
    </section>'''
    write_page('404.html', shell(r, '404 · Ahad Uddin · Portfolio V2', 'Page not found.', '', body))


if __name__ == '__main__':
    build_home()
    build_work()
    build_cases()
    build_about()
    build_contact()
    build_404()
    print(f'built {len(data.P) + 5} pages in Portfolio V2')

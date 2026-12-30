/* Portfolio V2 — Lenis + GSAP + ScrollTrigger (az-warsaw.webflow.io IX2 parity) */
(function () {
  'use strict';
  var doc = document.documentElement;
  var plEl = document.getElementById('pl');
  function plDone() {
    if (!doc.classList.contains('ldr-on')) return;
    doc.classList.remove('ldr-on', 'ldr-circle', 'ldr-waiting', 'ldr-ready');
    window.dispatchEvent(new Event('pl:done'));
  }
  if (plEl && doc.classList.contains('ldr-on')) {
    plEl.addEventListener('animationend', function (e) { if (e.target === plEl) plDone(); });
    if (doc.classList.contains('ldr-waiting')) {
      var panelId = location.hash.slice(1) || 'tab-all';
      var panel = document.querySelector('[data-tab-panel="' + (['tab-all', 'tab-01', 'tab-02', 'tab-03', 'tab-04', 'tab-05'].indexOf(panelId) >= 0 ? panelId : 'tab-all') + '"]');
      var images = panel ? Array.prototype.slice.call(panel.querySelectorAll('.v2-proj-img img'), 0, 3) : [];
      var minimumReady = false, imagesReady = !images.length, released = false;
      function releaseLoader(force) {
        if (released || (!force && (!minimumReady || !imagesReady))) return;
        released = true;
        doc.classList.remove('ldr-waiting');
        doc.classList.add('ldr-ready');
      }
      images.forEach(function (image) { image.loading = 'eager'; image.fetchPriority = 'high'; });
      Promise.all(images.map(function (image) {
        if (image.decode) return image.decode().catch(function () {});
        if (image.complete) return Promise.resolve();
        return new Promise(function (resolve) { image.addEventListener('load', resolve, {once:true}); image.addEventListener('error', resolve, {once:true}); });
      })).then(function () { imagesReady = true; releaseLoader(false); });
      setTimeout(function () { minimumReady = true; releaseLoader(false); }, 1050);
      setTimeout(function () { releaseLoader(true); }, 2000);
      setTimeout(plDone, 2600);
    } else {
      setTimeout(plDone, 2200);
    }
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var wipeEl = null;
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.classList.contains('v2-proj')) return;
      var raw = a.getAttribute('href');
      if (!raw || raw.charAt(0) === '#' || /^(mailto:|tel:|javascript:)/i.test(raw)) return;
      var url;
      try { url = new URL(a.href, location.href); } catch (_) { return; }
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      e.preventDefault();
      var rect = a.getBoundingClientRect();
      var x = e.clientX ? e.clientX : Math.round(rect.left + rect.width / 2);
      var y = e.clientY ? e.clientY : Math.round(rect.top + rect.height / 2);
      var r = Math.ceil(Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))) + 16;
      doc.style.setProperty('--wipe-x', Math.round(x) + 'px');
      doc.style.setProperty('--wipe-y', Math.round(y) + 'px');
      doc.style.setProperty('--wipe-r', r + 'px');
      try { sessionStorage.setItem('v2-nav-origin', JSON.stringify({ x: Math.round(x), y: Math.round(y), r: r })); } catch (_) {}
      if (!wipeEl) {
        wipeEl = document.createElement('div');
        wipeEl.className = 'v2-wipe';
        wipeEl.setAttribute('aria-hidden', 'true');
        document.body.appendChild(wipeEl);
      }
      wipeEl.classList.remove('is-on');
      void wipeEl.offsetWidth;
      wipeEl.classList.add('is-on');
      var done = false;
      function go() { if (done) return; done = true; location.href = url.href; }
      wipeEl.addEventListener('transitionend', go, { once: true });
      setTimeout(go, 470);
    });
    window.addEventListener('pageshow', function (e) {
      if (e.persisted && wipeEl) wipeEl.classList.remove('is-on');
    });
  }
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Theme Toggle (Dark / Light) ---------- */
  var navTheme = document.querySelector('.v2-pill-right');
  if (navTheme && !document.querySelector('[data-theme-toggle]')) {
    var toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'v2-pill-theme'; toggle.setAttribute('data-theme-toggle', '');
    toggle.setAttribute('aria-label', 'Toggle light and dark mode'); toggle.title = 'Toggle light and dark mode';
    toggle.innerHTML =
      '<svg class="v2-theme-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<g class="v2-sun" data-theme-sun>' +
          '<circle class="v2-sun-core" cx="12" cy="12" r="4.2"/>' +
          '<g class="v2-sun-rays">' +
            '<line x1="12" y1="2.2" x2="12" y2="4.6"/>' +
            '<line x1="12" y1="19.4" x2="12" y2="21.8"/>' +
            '<line x1="4.9" y1="4.9" x2="6.6" y2="6.6"/>' +
            '<line x1="17.4" y1="17.4" x2="19.1" y2="19.1"/>' +
            '<line x1="2.2" y1="12" x2="4.6" y2="12"/>' +
            '<line x1="19.4" y1="12" x2="21.8" y2="12"/>' +
            '<line x1="4.9" y1="19.1" x2="6.6" y2="17.4"/>' +
            '<line x1="17.4" y1="6.6" x2="19.1" y2="4.9"/>' +
          '</g>' +
        '</g>' +
        '<g class="v2-moon" data-theme-moon>' +
          '<path class="v2-moon-body" d="M20.2 14.2A8.2 8.2 0 0 1 9.8 3.8a8.4 8.4 0 1 0 10.4 10.4Z"/>' +
          '<path class="v2-moon-star v2-moon-star--1" d="M17.5 3.5v3M16 5h3"/>' +
          '<circle class="v2-moon-star v2-moon-star--2" cx="20.5" cy="8.5" r=".7" fill="currentColor" stroke="none"/>' +
        '</g>' +
      '</svg>';
    navTheme.insertBefore(toggle, navTheme.firstChild);
    var mobile = document.querySelector('.v2-pill-mob');
    if (mobile) { var mobileToggle = toggle.cloneNode(true); mobile.insertBefore(mobileToggle, mobile.firstChild); }
  }
  try { var themeQuery = new URLSearchParams(location.search).get('theme'); var savedTheme = localStorage.getItem('v2-theme'); if (themeQuery === 'light' || themeQuery === 'dark') doc.dataset.theme = themeQuery; else if (savedTheme === 'light' || savedTheme === 'dark') doc.dataset.theme = savedTheme; } catch (_) {}
  var themeBtns = $$('[data-theme-toggle]');
  var themeSuns = $$('[data-theme-sun]');
  var themeMoons = $$('[data-theme-moon]');
  function syncTheme() {
    var light = doc.dataset.theme === 'light';
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', light ? 'true' : 'false'); });
  }
  syncTheme();
  var activeThemeTransition = null;
  themeBtns.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      var next = doc.dataset.theme === 'light' ? 'dark' : 'light';
      var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var box = btn.getBoundingClientRect();
      var pointer = event.detail > 0 && Number.isFinite(event.clientX) && Number.isFinite(event.clientY);
      var x = pointer ? event.clientX : box.left + box.width / 2;
      var y = pointer ? event.clientY : box.top + box.height / 2;
      var radius = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y)) + 240;
      doc.style.setProperty('--theme-x', x + 'px');
      doc.style.setProperty('--theme-y', y + 'px');
      doc.style.setProperty('--theme-radius', radius + 'px');
      function applyTheme() {
        doc.dataset.theme = next;
        try { localStorage.setItem('v2-theme', next); } catch (e) {}
        syncTheme();
      }
      if (activeThemeTransition) activeThemeTransition.skipTransition();
      if (!reduced && document.startViewTransition) {
        doc.classList.add('v2-theme-transition');
        var transition = document.startViewTransition(applyTheme);
        activeThemeTransition = transition;
        transition.finished.catch(function () {}).finally(function () {
          if (activeThemeTransition === transition) { activeThemeTransition = null; doc.classList.remove('v2-theme-transition'); }
        });
      } else applyTheme();
    });
  });

  /* ---------- Lenis + ScrollTrigger ---------- */
  var lenis = null;
  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.17, duration: 1.1, smoothWheel: true });
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var head = $('[data-head]'), pillNav = $('.v2-pill-nav'), lastY = 0;
  function onScroll(y) {
    if (pillNav) {
      var navP = Math.min(1, Math.max(0, y / 160));
      pillNav.style.setProperty('--nav-p', navP.toFixed(4));
    }
    if (!head) return;
    if (y > 420 && y > lastY + 14) head.classList.add('is-hidden');
    else if (y < lastY - 10 || y < 280) head.classList.remove('is-hidden');
    lastY = y;
  }
  onScroll(window.scrollY || 0);
  if (lenis) lenis.on('scroll', function (l) { onScroll(l.scroll); });
  else window.addEventListener('scroll', function () { onScroll(window.scrollY); }, { passive: true });

  /* ---------- Mobile Burger (Modular Navbar -> OPEN/CLOSE) ---------- */
  var burger = $('[data-burger]'), drawer = $('[data-drawer]');
  if (burger && drawer) {
    var open = false;
    var toggleDrawer = function (force) {
      open = typeof force === 'boolean' ? force : !open;
      drawer.hidden = !open;
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (lenis) { if (open) lenis.stop(); else lenis.start(); }
      if (!hasGsap) return;
      var top = $('.v2-mline._t', burger), mid = $('.v2-mline._m', burger), bot = $('.v2-mline._b', burger);
      if (open) {
        gsap.to(top, { y: 7, duration: 0.25, ease: 'power2.out' });
        gsap.to(bot, { y: -7, duration: 0.25, ease: 'power2.out' });
        gsap.to(mid, { opacity: 0, duration: 0.15, delay: 0.15 });
        gsap.to(top, { rotation: -45, duration: 0.3, delay: 0.22, ease: 'power2.out' });
        gsap.to(bot, { rotation: 45, duration: 0.3, delay: 0.22, ease: 'power2.out' });
        gsap.from($$('a', drawer), { y: 20, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power3.out' });
      } else {
        gsap.to([top, bot], { rotation: 0, duration: 0.22, ease: 'power2.out' });
        gsap.to(mid, { opacity: 1, duration: 0.15, delay: 0.18 });
        gsap.to([top, bot], { y: 0, duration: 0.25, delay: 0.18, ease: 'power2.out' });
      }
    };
    burger.addEventListener('click', function () { toggleDrawer(); });
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', function () { toggleDrawer(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 780 && open) toggleDrawer(false); });
  }

  /* ---------- 4-Tab Architecture (Work Page) ---------- */
  var tabBtns = $$('[data-tab-btn]');
  var tabPanels = $$('[data-tab-panel]');
  if (tabBtns.length && tabPanels.length) {
    var activateTab = function (id, pushHash) {
      tabBtns.forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tabBtn === id ? 'true' : 'false'); });
      tabPanels.forEach(function (p) {
        var on = p.dataset.tabPanel === id;
        p.hidden = !on;
        if (on && hasGsap) {
          gsap.fromTo(p, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
        }
      });
      if (pushHash && history.replaceState) history.replaceState(null, '', '#' + id);
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    tabBtns.forEach(function (b) {
      b.addEventListener('click', function () { activateTab(b.dataset.tabBtn, true); });
    });
    var h = location.hash.replace('#', '');
    if (h && $('[data-tab-panel="' + h + '"]')) activateTab(h, false);
  }

  /* ---------- Sub-filters (Brand Roster & Pre-AI) ---------- */
  $$('[data-filter-group]').forEach(function (grp) {
    var btns = $$('[data-fbtn]', grp);
    var items = $$('[data-fitem]', grp);
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.dataset.fbtn;
        btns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = [];
        items.forEach(function (it) {
          var tags = (it.dataset.fitem || '').split(/\s+/);
          var on = val === 'all' || tags.indexOf(val) !== -1;
          it.hidden = !on;
          if (on) shown.push(it);
        });
        if (hasGsap && shown.length) {
          gsap.fromTo(shown, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.03, ease: 'power2.out' });
        }
      });
    });
  });

  /* ---------- ScrollableViewportFrame (Desktop / Mobile Toggle) ---------- */
  $$('[data-svf]').forEach(function (svf) {
    var body = $('[data-svf-body]', svf);
    var modes = $$('[data-svf-mode]', svf);
    modes.forEach(function (m) {
      m.addEventListener('click', function () {
        var isMob = m.dataset.svfMode === 'mobile';
        modes.forEach(function (b) { b.setAttribute('aria-pressed', b === m ? 'true' : 'false'); });
        if (body) body.classList.toggle('is-mobile', isMob);
      });
    });
  });

  /* ---------- ImageStackGallery (Rail Switcher) ---------- */
  $$('[data-stack]').forEach(function (st) {
    var mainImg = $('[data-stack-main] img', st);
    var thumbs = $$('[data-stack-thumb]', st);
    thumbs.forEach(function (th) {
      th.addEventListener('click', function () {
        thumbs.forEach(function (t) { t.setAttribute('aria-pressed', t === th ? 'true' : 'false'); });
        var img = $('img', th);
        if (mainImg && img) {
          mainImg.src = img.src;
          mainImg.alt = img.alt;
        }
      });
    });
  });

  /* ---------- Play a game (Coming Soon) ---------- */
  var gameBtn = $('[data-game-soon]'), gameMsg = $('[data-game-msg]');
  if (gameBtn && gameMsg) {
    gameBtn.addEventListener('click', function () {
      gameMsg.hidden = false;
    });
  }

  /* ---------- Brand Book Chapter Filter ---------- */
  $$('[data-bb-group]').forEach(function (grp) {
    var tabs = $$('[data-bb-tab]', grp);
    var pages = $$('[data-bb-page]', grp);
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var from = parseInt(tab.getAttribute('data-bb-from') || '0', 10);
        var to = parseInt(tab.getAttribute('data-bb-to') || '999', 10);
        tabs.forEach(function (t) { t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'); });
        pages.forEach(function (pg) {
          var n = parseInt(pg.getAttribute('data-bb-page') || '0', 10);
          pg.hidden = !(from === 0 || (n >= from && n <= to));
        });
      });
    });
  });

  /* ---------- FullScreenLightbox (Esc, Arrows, Zoom) ---------- */
  var lb = $('[data-lightbox]'), lbImg = $('[data-lb-img]'), lbCap = $('[data-lb-cap]'), lbStage = $('[data-lb-stage]');
  if (lb && lbImg) {
    var lbItems = [], lbIdx = 0;
    var lbScale = 1, lbTx = 0, lbTy = 0;
    var lbTScale = 1, lbTTx = 0, lbTTy = 0, lbRaf = 0;
    var lbPanning = false, lbMoved = false, lbStartX = 0, lbStartY = 0, lbBaseTx = 0, lbBaseTy = 0;
    var clampPan = function (tx, ty, s) {
      if (s <= 1.005) return [0, 0];
      var r = lbStage.getBoundingClientRect();
      var w = lbImg.offsetWidth * s, h = lbImg.offsetHeight * s;
      var maxX = Math.max(0, (w - r.width) / 2 + 40);
      var maxY = Math.max(0, (h - r.height) / 2 + 40);
      return [Math.max(-maxX, Math.min(maxX, tx)), Math.max(-maxY, Math.min(maxY, ty))];
    };
    var renderLbTransform = function () {
      lbRaf = 0;
      lbScale += (lbTScale - lbScale) * 0.22;
      lbTx += (lbTTx - lbTx) * 0.22;
      lbTy += (lbTTy - lbTy) * 0.22;
      var done = Math.abs(lbTScale - lbScale) < 0.001 && Math.abs(lbTTx - lbTx) < 0.2 && Math.abs(lbTTy - lbTy) < 0.2;
      if (done) { lbScale = lbTScale; lbTx = lbTTx; lbTy = lbTTy; }
      lbStage.classList.toggle('is-zoomed', lbTScale > 1.01);
      lbImg.style.transform = lbScale > 1.002 ? 'translate3d(' + lbTx.toFixed(2) + 'px,' + lbTy.toFixed(2) + 'px,0) scale(' + lbScale.toFixed(4) + ')' : '';
      if (!done) lbRaf = requestAnimationFrame(renderLbTransform);
    };
    var setLbZoom = function (s, cx, cy, immediate) {
      var prev = lbTScale;
      var next = Math.min(4, Math.max(1, s));
      if (next <= 1.01) {
        lbTScale = 1; lbTTx = 0; lbTTy = 0;
      } else {
        if (typeof cx === 'number' && typeof cy === 'number') {
          var r = lbStage.getBoundingClientRect();
          var ox = cx - (r.left + r.width / 2);
          var oy = cy - (r.top + r.height / 2);
          var ratio = next / prev;
          lbTTx = ox - (ox - lbTTx) * ratio;
          lbTTy = oy - (oy - lbTTy) * ratio;
        }
        lbTScale = next;
        var clamped = clampPan(lbTTx, lbTTy, lbTScale);
        lbTTx = clamped[0]; lbTTy = clamped[1];
      }
      if (immediate) {
        if (lbRaf) { cancelAnimationFrame(lbRaf); lbRaf = 0; }
        lbScale = lbTScale; lbTx = lbTTx; lbTy = lbTTy;
        lbStage.classList.toggle('is-zoomed', lbTScale > 1.01);
        lbImg.style.transform = lbScale > 1.002 ? 'translate3d(' + lbTx.toFixed(2) + 'px,' + lbTy.toFixed(2) + 'px,0) scale(' + lbScale.toFixed(4) + ')' : '';
      } else if (!lbRaf) {
        lbRaf = requestAnimationFrame(renderLbTransform);
      }
    };
    var collectLb = function () {
      lbItems = $$('[data-zoomable]').filter(function (el) { return el.offsetParent !== null; });
    };
    var showLb = function (idx) {
      if (!lbItems.length) return;
      lbIdx = (idx + lbItems.length) % lbItems.length;
      var el = lbItems[lbIdx];
      var src = el.getAttribute('data-zoom-src') || el.getAttribute('src') || ($('img', el) && $('img', el).src);
      var cap = el.getAttribute('data-zoom-cap') || el.getAttribute('alt') || '';
      if (!src) return;
      lbImg.src = src;
      lbImg.alt = cap;
      var isProt = el.classList.contains('v2-protected-snap');
      lbImg.classList.toggle('v2-protected-snap', isProt);
      lbImg.oncontextmenu = isProt ? function () { return false; } : null;
      lbImg.draggable = !isProt;
      if (lbCap) lbCap.textContent = cap + ' (' + (lbIdx + 1) + ' / ' + lbItems.length + ')';
      setLbZoom(1, null, null, true);
      lb.hidden = false;
      if (lenis) lenis.stop();
    };
    var closeLb = function () {
      setLbZoom(1, null, null, true);
      lb.hidden = true;
      if (lenis) lenis.start();
    };
    document.addEventListener('click', function (e) {
      var z = e.target.closest('[data-zoomable]');
      if (z) {
        collectLb();
        var i = lbItems.indexOf(z);
        if (i !== -1) showLb(i);
      }
      var exp = e.target.closest('[data-svf-expand]');
      if (exp) {
        var svf = exp.closest('[data-svf]');
        var img = svf && $('img', svf);
        if (img) {
          collectLb();
          var j = lbItems.indexOf(img);
          if (j !== -1) showLb(j);
        }
      }
    });
    $('[data-lb-close]', lb) && $('[data-lb-close]', lb).addEventListener('click', closeLb);
    $('[data-lb-prev]', lb) && $('[data-lb-prev]', lb).addEventListener('click', function () { showLb(lbIdx - 1); });
    $('[data-lb-next]', lb) && $('[data-lb-next]', lb).addEventListener('click', function () { showLb(lbIdx + 1); });
    $('[data-lb-zoom]', lb) && $('[data-lb-zoom]', lb).addEventListener('click', function () { setLbZoom(lbTScale > 1.01 ? 1 : 1.75); });
    lbImg.addEventListener('pointerdown', function (e) {
      if (lbTScale <= 1.01 || e.button !== 0) return;
      lbPanning = true; lbMoved = false;
      lbStartX = e.clientX; lbStartY = e.clientY;
      lbBaseTx = lbTTx; lbBaseTy = lbTTy;
      lbStage.classList.add('is-panning');
      lbImg.setPointerCapture && lbImg.setPointerCapture(e.pointerId);
    });
    lbImg.addEventListener('pointermove', function (e) {
      if (!lbPanning) return;
      var dx = e.clientX - lbStartX, dy = e.clientY - lbStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) lbMoved = true;
      var clamped = clampPan(lbBaseTx + dx, lbBaseTy + dy, lbTScale);
      lbTTx = clamped[0]; lbTTy = clamped[1];
      if (!lbRaf) lbRaf = requestAnimationFrame(renderLbTransform);
    });
    var endPan = function () {
      if (!lbPanning) return;
      lbPanning = false;
      lbStage.classList.remove('is-panning');
    };
    lbImg.addEventListener('pointerup', endPan);
    lbImg.addEventListener('pointercancel', endPan);
    lbImg.addEventListener('click', function (e) {
      if (lbMoved) { lbMoved = false; return; }
      setLbZoom(lbTScale > 1.01 ? 1 : 1.75, e.clientX, e.clientY);
    });
    lbStage.addEventListener('wheel', function (e) {
      if (lb.hidden) return;
      e.preventDefault();
      var mag = Math.min(0.16, Math.max(0.035, Math.abs(e.deltaY) * 0.001));
      var factor = e.deltaY < 0 ? (1 + mag) : (1 - mag);
      setLbZoom(lbTScale * factor, e.clientX, e.clientY);
    }, { passive: false });
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target === lbStage) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeLb(); }
      else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    }, true);
  }

  /* ---------- Work Page Category Filter ---------- */
  var filterBtns = $$('[data-filter]');
  var filterCards = $$('[data-cat]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.dataset.filter;
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        var shown = [];
        filterCards.forEach(function (c) {
          var on = k === 'all' || c.dataset.cat === k;
          c.hidden = !on;
          if (on) shown.push(c);
        });
        if (hasGsap && shown.length) {
          gsap.fromTo(shown, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' });
        }
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  /* ---------- Contact Form ---------- */
  var form = $('[data-contact-form]'), formOk = $('[data-form-ok]');
  if (form && formOk) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.hidden = true;
      formOk.hidden = false;
      if (hasGsap) gsap.from(formOk, { opacity: 0, y: 18, duration: 0.5, ease: 'power2.out' });
    });
    var resetBtn = $('[data-form-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        formOk.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ---------- Live IST Clock ---------- */
  var clockEl = $('[data-ist-clock]');
  if (clockEl) {
    var tick = function () {
      var t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
      clockEl.textContent = 'Lamka / Pune · ' + t + ' IST';
    };
    tick();
    setInterval(tick, 15000);
  }

  if (!hasGsap) return;

  /* ---------- 1. Home Hero Entrance & 4-Layer Follow Scroll ---------- */
  var hero = $('.v2-hero');
  if (hero) {
    var hasEcho = !!$('.v2-echo-main', hero);
    var vwHero = $('[data-vw-hero]', hero);
    var hTl = gsap.timeline({ delay: 0.08, defaults: { ease: 'power3.out' } });
    if (hasEcho) {
      hTl.from($$('.v2-echo-main', hero), { y: 48, opacity: 0, duration: 0.9, stagger: 0.1 })
         .fromTo($$('.v2-echo-out', hero), { y: 0, opacity: 0 }, {
           y: function (i, el) {
             return el.classList.contains('_1') ? 10 : el.classList.contains('_2') ? 20 : el.classList.contains('_3') ? 30 : 40;
           },
           opacity: function (i, el) {
             return el.classList.contains('_3') ? 0.65 : el.classList.contains('_4') ? 0.48 : 1;
           },
           duration: 0.85, stagger: 0.03
         }, '-=0.6');
    } else if (vwHero) {
      hTl.from($$('.v2-vw-line', vwHero), { y: 44, opacity: 0, duration: 0.85, stagger: 0.1 });
    }
    hTl.from('.v2-hero-sub, .v2-hero-actions', { y: 22, opacity: 0, duration: 0.75, stagger: 0.08 }, '-=0.5')
       .fromTo('.v2-ad-note', { y: 14, opacity: 0, rotation: 9 }, { y: 0, opacity: 1, rotation: 4.5, duration: 0.75, ease: 'back.out(1.6)', clearProps: 'transform' }, '-=0.45')
       .from('.v2-portrait-wrap', { scale: 0.82, opacity: 0, duration: 0.95 }, '-=0.55');

    if (vwHero) {
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
      var smooth = function (t) { return t * t * (3 - 2 * t); };
      var REST_W = 900, MIN_W = 240, WAVE_MS = 1700;
      var letters = [], mx = 0, my = 0, inside = false, running = false;
      var waveX = null, waveT0 = 0, lastTouch = 0, heroVisible = true, idleTimer = 0;

      function fitVw() {
        var lines = $$('.v2-vw-line', vwHero);
        var w = vwHero.clientWidth - 36;
        if (!lines.length || w <= 0) return;
        vwHero.classList.add('measuring');
        vwHero.style.fontSize = '100px';
        var max = 0;
        lines.forEach(function (l) { max = Math.max(max, l.getBoundingClientRect().width); });
        vwHero.classList.remove('measuring');
        if (max) vwHero.style.fontSize = Math.min(116, 100 * w / max).toFixed(2) + 'px';
        cacheVw();
      }

      function cacheVw() {
        var wr = vwHero.getBoundingClientRect();
        letters = $$('.v2-vw-ch', vwHero).map(function (c) {
          var r = c.getBoundingClientRect();
          return { el: c, cx: r.left - wr.left + r.width / 2, cy: r.top - wr.top + r.height / 2, v: 0, last: -1 };
        });
      }

      function applyVw(l) {
        var w = REST_W - (REST_W - MIN_W) * l.v;
        l.el.style.fontVariationSettings = l.v < 0.002 ? '' : '"wght" ' + w.toFixed(1);
        l.last = l.v;
      }

      function frameVw() {
        var busy = inside || waveX !== null;
        if (waveX !== null) {
          var we = (performance.now() - waveT0) / WAVE_MS;
          if (we >= 1) waveX = null;
          else {
            var ww = vwHero.clientWidth, fs0 = parseFloat(vwHero.style.fontSize) || 100, pad = fs0 * 1.6;
            waveX = -pad + (ww + pad * 2) * (we < 0.5 ? 2 * we * we : 1 - Math.pow(-2 * we + 2, 2) / 2);
          }
        }
        if (letters.length) {
          var wr = vwHero.getBoundingClientRect(), px = mx - wr.left, py = my - wr.top;
          var fs = parseFloat(vwHero.style.fontSize) || 100, R = fs * 2.6;
          letters.forEach(function (l) {
            var t = 0;
            if (inside) {
              var dx = px - l.cx, dy = (py - l.cy) * 1.25;
              t = smooth(clamp(1 - Math.sqrt(dx * dx + dy * dy) / R, 0, 1));
            }
            if (waveX !== null) {
              var wt = smooth(clamp(1 - Math.abs(waveX - l.cx) / (R * 0.55), 0, 1)) * 0.9;
              if (wt > t) t = wt;
            }
            l.v += (t - l.v) * (inside || waveX !== null ? 0.16 : 0.06);
            if (Math.abs(t - l.v) < 0.001) l.v = t;
            if (l.v > 0.0005 && l.v !== t) busy = true;
            if (Math.abs(l.v - l.last) > 0.003 || (l.v === 0 && l.last !== 0)) applyVw(l);
          });
        }
        if (busy) requestAnimationFrame(frameVw); else running = false;
      }

      function kickVw() { if (!running && !reduceMotion) { running = true; requestAnimationFrame(frameVw); } }

      fitVw();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitVw);
      window.addEventListener('resize', fitVw);

      if (!reduceMotion) {
        hero.addEventListener('pointermove', function (e) {
          if (e.pointerType !== 'mouse' || !fine) return;
          mx = e.clientX; my = e.clientY; inside = true; kickVw();
        });
        hero.addEventListener('pointerleave', function () { inside = false; kickVw(); });
        var tp = function (e) { var t = e.touches && e.touches[0]; if (!t) return; mx = t.clientX; my = t.clientY; inside = true; lastTouch = performance.now(); kickVw(); };
        var tEnd = function () { inside = false; lastTouch = performance.now(); kickVw(); };
        hero.addEventListener('touchstart', tp, { passive: true });
        hero.addEventListener('touchmove', tp, { passive: true });
        hero.addEventListener('touchend', tEnd, { passive: true });
        hero.addEventListener('touchcancel', tEnd, { passive: true });

        function waveVw() {
          if (!letters.length || inside || document.hidden) return;
          waveT0 = performance.now(); waveX = -1e4; kickVw();
        }
        window.__triggerHeroWave = function () { cacheVw(); waveVw(); };
        function scheduleIdle() {
          clearTimeout(idleTimer);
          idleTimer = setTimeout(function () {
            if (heroVisible && !inside && performance.now() - lastTouch > 4000) waveVw();
            scheduleIdle();
          }, 7000 + Math.random() * 3000);
        }
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; }, { threshold: 0.35 }).observe(hero);
        }
        setTimeout(function () {
          cacheVw();
          if (!window.__exp1DeferFirstWave) waveVw();
          scheduleIdle();
        }, 900);
      }
    }

    [
      { cls: '._1', fromY: 10, toY: -14, fromS: 0.96, toS: 0.94 },
      { cls: '._2', fromY: 20, toY: -28, fromS: 0.92, toS: 0.88 },
      { cls: '._3', fromY: 30, toY: -42, fromS: 0.88, toS: 0.82 },
      { cls: '._4', fromY: 40, toY: -56, fromS: 0.84, toS: 0.76 }
    ].forEach(function (l) {
      var els = $$('.v2-echo-out' + l.cls, hero);
      if (!els.length) return;
      gsap.fromTo(els, { y: l.fromY, scale: l.fromS }, {
        y: l.toY, scale: l.toS, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.3 }
      });
    });
    var pBox = $('.v2-portrait', hero);
    if (pBox) {
      gsap.fromTo(pBox, { y: 0 }, { y: -18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.35 } });
    }

    /* Apple-level fluid cursor reaction on Hero Title & 4-Layer Echo Stack */
    var heroTitle = $('.v2-hero-title', hero);
    if (heroTitle && fine) {
      var mains = $$('.v2-echo-main', heroTitle);
      var l1 = $$('.v2-echo-out._1', heroTitle);
      var l2 = $$('.v2-echo-out._2', heroTitle);
      var l3 = $$('.v2-echo-out._3', heroTitle);
      var l4 = $$('.v2-echo-out._4', heroTitle);

      var tRx = gsap.quickTo(heroTitle, 'rotationX', { duration: 0.75, ease: 'power3.out' });
      var tRy = gsap.quickTo(heroTitle, 'rotationY', { duration: 0.75, ease: 'power3.out' });

      var makeLayerQuick = function (els, dur) {
        return els.map(function (el) {
          return {
            x: gsap.quickTo(el, 'x', { duration: dur, ease: 'power3.out' }),
            y: gsap.quickTo(el, 'y', { duration: dur, ease: 'power3.out' })
          };
        });
      };
      var qMain = makeLayerQuick(mains, 0.55);
      var q1 = makeLayerQuick(l1, 0.72);
      var q2 = makeLayerQuick(l2, 0.86);
      var q3 = makeLayerQuick(l3, 1.0);
      var q4 = makeLayerQuick(l4, 1.15);

      var driveLayers = function (arr, xVal, yVal) {
        for (var i = 0; i < arr.length; i++) {
          arr[i].x(xVal);
          if (yVal !== null) arr[i].y(yVal);
        }
      };

      hero.addEventListener('pointermove', function (e) {
        var r = heroTitle.getBoundingClientRect();
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var nx = Math.max(-1.4, Math.min(1.4, (e.clientX - cx) / Math.max(r.width * 0.65, 180)));
        var ny = Math.max(-1.4, Math.min(1.4, (e.clientY - cy) / Math.max(r.height * 0.9, 140)));

        tRx(-ny * 4.5);
        tRy(nx * 5.5);
        driveLayers(qMain, nx * 10, ny * 6);
        driveLayers(q1, nx * 18, null);
        driveLayers(q2, nx * 26, null);
        driveLayers(q3, nx * 35, null);
        driveLayers(q4, nx * 44, null);
      });

      hero.addEventListener('pointerleave', function () {
        tRx(0); tRy(0);
        driveLayers(qMain, 0, 0);
        driveLayers(q1, 0, null);
        driveLayers(q2, 0, null);
        driveLayers(q3, 0, null);
        driveLayers(q4, 0, null);
      });

      $$('.v2-echo-line', heroTitle).forEach(function (line) {
        line.addEventListener('pointerenter', function () {
          gsap.to(line, { scale: 1.022, duration: 0.45, ease: 'power3.out' });
        });
        line.addEventListener('pointerleave', function () {
          gsap.to(line, { scale: 1, duration: 0.55, ease: 'power3.out' });
        });
      });
    }
  }

  /* Magnetic pill buttons */
  if (fine) {
    $$('.mod-btn').forEach(function (btn) {
      var mx = gsap.quickTo(btn, 'x', { duration: 0.45, ease: 'power3.out' });
      var my = gsap.quickTo(btn, 'y', { duration: 0.45, ease: 'power3.out' });
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.22);
        my((e.clientY - r.top - r.height / 2) * 0.28);
      });
      btn.addEventListener('pointerleave', function () { mx(0); my(0); });
    });
  }

  /* Ambient cutout float (Home & About) */
  $$('.v2-cutout-bg').forEach(function (c) {
    gsap.to(c, { y: -8, rotation: 3, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });

  /* ---------- 2 & 3. Reveal Animations Disabled (Immediate Visibility) ---------- */
  var ribSvg = $('.v2-rib-svg');
  if (ribSvg) {
    gsap.to(ribSvg, { y: -10, rotation: 2.5, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
  var badge404 = $('.v2-404-badge');
  if (badge404) {
    gsap.from(badge404, { scale: 0.6, rotation: -12, opacity: 0, duration: 0.9, ease: 'back.out(1.7)' });
    gsap.to(badge404, { y: -8, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.9 });
  }

  /* ---------- 4 & 5. Section Heads & Grid Cards Reveal Disabled ---------- */

  /* ---------- 6. Bento Grid + Parallax Media (a-161 + a-162) ---------- */
  var bCards = $$('.v2-bcard');
  if (bCards.length) {
    gsap.from(bCards, {
      opacity: 0, y: 28, duration: 0.75, stagger: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: '.v2-bento', start: 'top 86%', once: true }
    });
  }
  $$('.v2-bcard--media').forEach(function (wrap) {
    var img = $('img', wrap);
    if (!img) return;
    gsap.fromTo(img, { opacity: 0, scale: 1.1 }, {
      opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out',
      scrollTrigger: { trigger: wrap, start: 'top 90%', once: true }
    });
    gsap.fromTo(img, { yPercent: 0 }, {
      yPercent: -16, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  /* ---------- 7. Modular CTA 06 Parallax Images (a-148) ---------- */
  $$('.v2-cta06').forEach(function (sec) {
    var mImg = $('.v2-cta06-main', sec), fImg = $('.v2-cta06-float', sec);
    if (mImg) gsap.fromTo(mImg, { yPercent: 8 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
    if (fImg) gsap.fromTo(fImg, { yPercent: -16 }, { yPercent: 16, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- 8. Smooth Accordion ---------- */
  $$('.v2-acc').forEach(function (det) {
    var sum = $('summary', det), body = $('.v2-acc-body', det);
    if (!sum || !body) return;
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (det.open) {
        gsap.to(body, {
          height: 0, opacity: 0, paddingBottom: 0, duration: 0.32, ease: 'power2.inOut',
          onComplete: function () { det.open = false; gsap.set(body, { clearProps: 'all' }); }
        });
      } else {
        det.open = true;
        var h = body.scrollHeight;
        gsap.fromTo(body,
          { height: 0, opacity: 0, paddingBottom: 0, overflow: 'hidden' },
          { height: h, opacity: 1, paddingBottom: 20, duration: 0.38, ease: 'power2.out', onComplete: function () { gsap.set(body, { clearProps: 'all' }); } }
        );
      }
    });
  });

  /* ---------- 9. Link Underline Hover In/Out (a / a-2) ---------- */
  $$('[data-underline-link]').forEach(function (holder) {
    var line = $('.v2-underline', holder);
    if (!line) return;
    gsap.set(line, { xPercent: -101 });
    holder.addEventListener('mouseenter', function () {
      gsap.killTweensOf(line);
      gsap.fromTo(line, { xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: 'power3.out' });
    });
    holder.addEventListener('mouseleave', function () {
      gsap.killTweensOf(line);
      gsap.to(line, { xPercent: 101, duration: 0.45, ease: 'power2.in', onComplete: function () { gsap.set(line, { xPercent: -101 }); } });
    });
  });

  // Keep the arrow tip and the idle star on the same click point.
  var cur = document.querySelector('[data-cursor-el]');
  if (cur) {
    document.body.appendChild(cur);
    var idleTimer, foundTimer, lastMove = 0;
    var axes = [{}, {}];
    function trackWiggle(value, axis, now) {
      if (now - lastMove > 250 || !axis.turns) {
        axis.edge = value;
        axis.direction = 0;
        axis.turns = [];
        return false;
      }
      var delta = value - axis.edge;
      if (delta * axis.direction > 0) axis.edge = value;
      else if (Math.abs(delta) >= 12) {
        if (axis.direction) axis.turns.push(now);
        axis.direction = Math.sign(delta);
        axis.edge = value;
        axis.turns = axis.turns.filter(function (time) { return now - time <= 750; });
      }
      return axis.turns.length >= 4;
    }
    function hidePointer() {
      clearTimeout(idleTimer);
      clearTimeout(foundTimer);
      cur.classList.remove('is-found', 'is-idle');
      axes = [{}, {}];
      doc.classList.remove('cursor-on');
    }
    window.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse' || event.target.closest('input,textarea,select,[contenteditable],iframe')) return hidePointer();
      cur.style.transform = 'translate3d(' + event.clientX + 'px,' + event.clientY + 'px,0)';
      doc.classList.add('cursor-on');
      cur.classList.remove('is-idle');
      var now = performance.now();
      if (!cur.classList.contains('is-found') &&
          (trackWiggle(event.clientX, axes[0], now) || trackWiggle(event.clientY, axes[1], now))) {
        cur.classList.add('is-found');
        axes = [{}, {}];
        foundTimer = setTimeout(function () { cur.classList.remove('is-found'); }, 1100);
      }
      lastMove = now;
      cur.classList.toggle('flip-x', event.clientX > innerWidth - 110);
      cur.classList.toggle('flip-y', event.clientY > innerHeight - 36);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { cur.classList.add('is-idle'); },
        cur.classList.contains('is-found') ? 1500 : 900);
    }, { passive: true });
    document.addEventListener('pointerleave', hidePointer);
    window.addEventListener('blur', hidePointer);
    window.addEventListener('pagehide', hidePointer);
  }

  window.addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
})();


(function(){'use strict';
var doc=document.documentElement;
var canvas=document.querySelector('.hs-ring');
var list=document.querySelector('.hs-work__list');
var heroWrap=document.querySelector('.hs-hero-wrap');
var story=document.querySelector('.story-hero');
if(!canvas||!list||!heroWrap)return;

var ITEMS=[
  {title:'Goodyear',sub:'Five-module automotive Premium A+ build.',img:'assets/amazon/goodyear/Goodyear_Premium-APlus_Desktop-Mockup_2x.jpg',href:'work/goodyear/'},
  {title:'EltaMD',sub:'First India-led Walmart A+ system.',img:'assets/amazon/eltamd/EltaMD_Walmart-APlus_Desktop-Mockup_2x.jpg',href:'work/eltamd/'},
  {title:'ROH by NAK Hair',sub:'Sub-brand A+ inside the parent system.',img:'assets/amazon/roh-nak-hair/ROH_Desktop_Module-01_2x.jpg',href:'work/roh-nak-hair/'},
  {title:'Superfeet',sub:'High-velocity performance footwear storefront.',img:'assets/amazon/superfeet/Superfeet_BrandStory_Desktop-Mockup_2x.jpg',href:'work/superfeet/'},
  {title:'GAT Sport',sub:'Nitraflex image stack, built for serious training.',img:'assets/amazon/gat-sport/GAT_ImageStack_Overview_White.jpg',href:'work/gat-sport/'},
  {title:'MegaFood',sub:'Clean supplement storytelling on Amazon.',img:'assets/amazon/megafood/MegaFood_Premium-APlus_Desktop-Mockup_2x.jpg',href:'work/megafood/'},
  {title:'Keeps',sub:'Premium A+ concept across product categories.',img:'assets/amazon/keeps/Keeps_Premium-APlus_Desktop-Mockup_2x.jpg',href:'work/keeps/'}
];
ITEMS.forEach(function(it){var im=new Image();im.onload=function(){it._img=im};im.src=it.img});

var POOL=6,slots=[];
for(var s=0;s<POOL;s++){
  var li=document.createElement('li');li.className='hs-work__item';
  li.innerHTML='<a class="hs-work__link" href="#"><span class="hs-work__t"></span><span class="hs-work__s"></span></a>';
  list.appendChild(li);
  slots.push({el:li,a:li.querySelector('a'),t:li.querySelector('.hs-work__t'),s:li.querySelector('.hs-work__s')});
}

var ctx=canvas.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2),W=0,H=0;
function resize(){var r=heroWrap.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
resize();window.addEventListener('resize',resize);

var phase=1.2,vel=0,dragging=false,lastX=0,lastScrollY=window.scrollY;
canvas.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',function(e){if(!dragging)return;var dx=e.clientX-lastX;lastX=e.clientX;phase-=dx*0.0045});
canvas.addEventListener('pointerup',function(){dragging=false});
canvas.addEventListener('pointercancel',function(){dragging=false});
window.addEventListener('scroll',function(){var sy=window.scrollY,ds=sy-lastScrollY;lastScrollY=sy;if(story&&sy<=story.offsetTop+story.offsetHeight+400)vel+=ds*0.0022},{passive:true});

function drawRoundedImage(img,x,y,w,h,r,alpha){
  ctx.save();ctx.globalAlpha=alpha;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.closePath();ctx.clip();
  if(img){
    var ir=img.width/img.height,cr=w/h,sx=0,sy=0,sw=img.width,sh=img.height;
    if(ir>cr){sw=img.height*cr;sx=(img.width-sw)/2}else{sh=img.width/cr}
    ctx.drawImage(img,sx,sy,sw,sh,x,y,w,h);
  }else{ctx.fillStyle='#1c1c1f';ctx.fillRect(x,y,w,h)}
  ctx.restore();
  ctx.save();ctx.globalAlpha=alpha*0.65;ctx.strokeStyle=doc.dataset.theme==='light'?'rgba(11,11,11,0.14)':'rgba(255,255,255,0.16)';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.stroke();ctx.restore();
}

var lastT=performance.now();
function tick(now){
  var dt=Math.min((now-lastT)/1000,0.05);lastT=now;
  if(!dragging){phase+=dt*0.18+vel;vel*=0.90}
  ctx.clearRect(0,0,W,H);

  var isLight=doc.dataset.theme==='light';
  var R=Math.max(W*1.45,1600);
  var cx=W*0.5;
  var cy=H*0.56-R;
  var maxAng=Math.min(0.42,(W*0.62)/R);

  // Horizontal concave arc (dotted + subtle solid highlight)
  ctx.save();
  ctx.strokeStyle=isLight?'rgba(11,11,11,0.20)':'rgba(255,255,255,0.24)';
  ctx.lineWidth=1.4;
  ctx.setLineDash([2,6]);
  ctx.beginPath();
  ctx.arc(cx,cy,R,Math.PI*0.5-maxAng,Math.PI*0.5+maxAng);
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.strokeStyle=isLight?'rgba(11,11,11,0.65)':'rgba(255,255,255,0.72)';
  ctx.lineWidth=1.8;
  ctx.beginPath();
  ctx.arc(cx,cy,R,Math.PI*0.5-maxAng*0.38,Math.PI*0.5+maxAng*0.38);
  ctx.stroke();
  ctx.restore();

  var baseIdx=Math.floor(phase),frac=phase-baseIdx;
  var cardW=Math.max(170,Math.min(W*0.20,255)),cardH=cardW*0.64;
  var spacingRad=Math.max(0.14,(cardW*1.45)/R);
  var usedSlots=0;

  for(var k=-2;k<=2;k++){
    var offset=k-frac,angle=offset*spacingRad;
    if(Math.abs(angle)>maxAng*1.15)continue;
    var norm=Math.abs(angle)/(maxAng*1.05);
    var scale=1-Math.min(norm,1)*0.14;
    var alpha=Math.max(0,1-Math.pow(norm,2.0));
    var px=cx+Math.sin(angle)*R;
    var py=cy+Math.cos(angle)*R;
    var cw=cardW*scale,ch=cardH*scale,rx=px-cw*0.5,ry=py-ch*0.56;
    var item=ITEMS[((baseIdx+k)%ITEMS.length+ITEMS.length)%ITEMS.length];
    drawRoundedImage(item._img,rx,ry,cw,ch,12*scale,alpha);
    if(usedSlots<slots.length){
      var sl=slots[usedSlots++];sl.t.textContent=item.title;sl.s.textContent=item.sub;sl.a.href=item.href;
      sl.el.style.transform='translate('+rx.toFixed(1)+'px,'+(ry+ch+8).toFixed(1)+'px)';
      sl.el.style.opacity=alpha.toFixed(3);sl.el.style.zIndex=String(Math.round((1-norm)*100));
      sl.el.style.pointerEvents=alpha>0.35?'auto':'none';
    }
  }
  for(var u=usedSlots;u<slots.length;u++){slots[u].el.style.opacity='0';slots[u].el.style.pointerEvents='none'}
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
})();

(function(){
  var strip=document.querySelector('.v2-brands-strip');
  var track=document.querySelector('.v2-brands-track');
  if(!strip||!track||!track.getAnimations)return;
  strip.addEventListener('mouseenter',function(){
    track.getAnimations().forEach(function(a){a.playbackRate=0.32});
  });
  strip.addEventListener('mouseleave',function(){
    track.getAnimations().forEach(function(a){a.playbackRate=1});
  });
})();

/* ---------- Dotted Hills, Pine Trees & Walking Deer Horizon ---------- */
(function(){
  var cv = document.getElementById('v2-horizon-cv');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var box = cv.parentElement;
  var W = 0, H = 0, dpr = 1;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = false;
  var raf = 0;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = box.clientWidth || window.innerWidth;
    H = box.clientHeight || 150;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function hillY(layer, x){
    var nx = x / Math.max(W, 1);
    if (layer === 0) return H * (0.56 - 0.16 * Math.sin(nx * 3.1 - 0.3) - 0.06 * Math.cos(nx * 6.4));
    if (layer === 1) return H * (0.64 - 0.11 * Math.sin(nx * 2.5 + 1.1) - 0.05 * Math.sin(nx * 5.2));
    return H * (0.72 + 0.10 * Math.sin(nx * 3.3 - 0.2) + 0.03 * Math.cos(nx * 7.1));
  }

  function drawPine(x, baseY, s, alpha, isLight){
    ctx.fillStyle = isLight ? 'rgba(20,20,22,' + alpha + ')' : 'rgba(255,255,255,' + alpha + ')';
    var tiers = 3;
    for (var t = 0; t < tiers; t++){
      var ty = baseY - (t * 4.5 + 2) * s;
      var hw = (5.8 - t * 1.4) * s;
      var th = 5.5 * s;
      for (var row = 0; row <= th; row += 1.8){
        var frac = row / th;
        var span = hw * (1 - frac);
        for (var dx = -span; dx <= span; dx += 2){
          ctx.fillRect(Math.round(x + dx), Math.round(ty - row), 1.4, 1.4);
        }
      }
    }
    ctx.fillRect(Math.round(x - 0.7), Math.round(baseY - 2 * s), 1.4, 2.5 * s);
  }

  var trees = [
    { layer: 1, t: 0.05, s: 0.9 },
    { layer: 2, t: 0.11, s: 1.05 },
    { layer: 1, t: 0.18, s: 0.85 },
    { layer: 1, t: 0.26, s: 1.0 },
    { layer: 0, t: 0.35, s: 0.85 },
    { layer: 1, t: 0.44, s: 1.0 },
    { layer: 0, t: 0.53, s: 0.95 },
    { layer: 1, t: 0.63, s: 1.1 },
    { layer: 0, t: 0.72, s: 0.9 },
    { layer: 1, t: 0.80, s: 0.95 },
    { layer: 0, t: 0.89, s: 0.88 },
    { layer: 1, t: 0.95, s: 1.0 }
  ];

  // Pixel-dot deer sprite (13x11 grid) with two-frame leg stride
  var deerFrames = [
    [
      '         ## #',
      '         ### ',
      '         #   ',
      '  #######    ',
      ' #########   ',
      ' #########   ',
      '  ##   ##    ',
      '  #     #    ',
      ' #       #   ',
      ' #        #  '
    ],
    [
      '         ## #',
      '         ### ',
      '         #   ',
      '  #######    ',
      ' #########   ',
      ' #########   ',
      '  ##   ##    ',
      '   #   #     ',
      '   #   #     ',
      '  #     #    '
    ]
  ];

  function drawDeer(x, baseY, slope, frameIdx, isLight){
    var sprite = deerFrames[frameIdx];
    var px = 1.65;
    ctx.save();
    ctx.translate(x, baseY);
    ctx.rotate(Math.atan(slope) * 0.7);
    ctx.fillStyle = isLight ? 'rgba(15,15,17,0.92)' : 'rgba(253,249,249,0.95)';
    var rows = sprite.length;
    var cols = sprite[0].length;
    for (var r = 0; r < rows; r++){
      var line = sprite[r];
      for (var c = 0; c < cols; c++){
        if (line[c] === '#'){
          ctx.fillRect((c - cols * 0.5) * px, (r - rows) * px, px - 0.25, px - 0.25);
        }
      }
    }
    ctx.restore();
  }

  var deerX = 0.78;
  var lastTime = 0;

  function render(now){
    if (!lastTime) lastTime = now;
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (!reduce && active){
      deerX += dt * 0.022;
      if (deerX > 1.06) deerX = -0.06;
    }

    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.clearRect(0, 0, W, H);

    // 3 dotted hills
    var opacities = [0.22, 0.30, 0.42];
    for (var l = 0; l < 3; l++){
      ctx.fillStyle = isLight ? 'rgba(20,20,22,' + opacities[l] + ')' : 'rgba(255,255,255,' + opacities[l] + ')';
      for (var x = 0; x < W; x += 4.5){
        var y = hillY(l, x);
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    // Dotted pine trees
    for (var i = 0; i < trees.length; i++){
      var tr = trees[i];
      var tx = tr.t * W;
      var ty = hillY(tr.layer, tx);
      drawPine(tx, ty, tr.s, tr.layer === 0 ? 0.24 : 0.34, isLight);
    }

    // Dashed horizon baseline
    ctx.fillStyle = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.10)';
    for (var bx = 0; bx < W; bx += 14){
      ctx.fillRect(bx, H - 10, 6, 1);
    }

    // Walking dotted deer on front hill
    var dx = deerX * W;
    var dy = hillY(2, dx);
    var slope = (hillY(2, dx + 4) - hillY(2, dx - 4)) / 8;
    var frameIdx = reduce ? 0 : Math.floor(now / 260) % 2;
    drawDeer(dx, dy, slope, frameIdx, isLight);

    if (active && !reduce){
      raf = requestAnimationFrame(render);
    }
  }

  if ('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      active = entries[0].isIntersecting;
      if (active){
        lastTime = 0;
        if (!raf) raf = requestAnimationFrame(function loop(t){ raf = 0; render(t); });
      } else if (raf){
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: 0.01 });
    io.observe(box);
  } else {
    active = true;
    requestAnimationFrame(render);
  }
})();

/* Global Esc key: go back on all pages */
(function () {
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.defaultPrevented || e.repeat || window.__escBacking) return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;
    var lb = document.querySelector('.v2-lb.is-open, .v2-lb[aria-hidden="false"]');
    if (lb) return; // let lightbox Escape handler close/go back cleanly
    var pwOv = document.querySelector('.pw-ov');
    if (pwOv && !pwOv.hidden) return; // let pw.js close project overlay cleanly
    window.__escBacking = true;
    setTimeout(function () { window.__escBacking = false; }, 600);
    if (window.history.length > 1) {
      window.history.back();
    } else {
      var base = document.querySelector('base');
      window.location.href = (base && base.getAttribute('href')) ? base.getAttribute('href') : '/';
    }
  });
})();

/* Reveal project thumbnails, then titles, as cards enter the viewport. */
(function () {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var titles = document.querySelectorAll('.v2-proj-t');
  if (!titles.length) return;
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-card-visible');
      var title = entry.target.querySelector('.v2-proj-t');
      if (title) title.classList.add('is-title-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  titles.forEach(function (title) {
    var slashes = document.createElement('span');
    var first = document.createElement('span');
    var second = document.createElement('span');
    var name = document.createElement('span');
    slashes.className = 'v2-title-slashes';
    slashes.setAttribute('aria-hidden', 'true');
    first.className = second.className = 'v2-title-slash';
    first.textContent = second.textContent = '/';
    slashes.appendChild(first);
    slashes.appendChild(second);
    name.className = 'v2-title-name';
    while (title.firstChild) name.appendChild(title.firstChild);
    title.appendChild(slashes);
    title.appendChild(name);
    title.classList.add('has-title-reveal');
    var card = title.closest('.v2-proj');
    if (card && (card.querySelector('.v2-proj-img') || card.classList.contains('ai-masonry-item'))) card.classList.add('has-card-reveal');
  });
  document.querySelectorAll('.ai-masonry-item').forEach(function (item) { item.classList.add('has-card-reveal'); });
  var started = false;
  function revealVisibleMasonry() {
    var items = document.querySelectorAll('.ai-masonry-item.has-card-reveal:not(.is-card-visible)');
    var delay = 0;
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.top < window.innerHeight + 80 && r.bottom > -80) {
        el.style.transitionDelay = (delay * 0.045) + 's';
        el.classList.add('is-card-visible');
        delay = Math.min(delay + 1, 8);
      }
    });
  }
  function startReveals() {
    if (started) return;
    started = true;
    document.querySelectorAll('.v2-proj.has-card-reveal').forEach(function (card) { observer.observe(card); });
    if (document.querySelector('.ai-masonry-item.has-card-reveal')) {
      revealVisibleMasonry();
      window.addEventListener('scroll', revealVisibleMasonry, { passive: true });
      window.addEventListener('resize', revealVisibleMasonry, { passive: true });
    }
  }
  if (document.documentElement.classList.contains('ldr-on')) {
    window.addEventListener('pl:done', startReveals, { once: true });
    setTimeout(startReveals, 3000);
  } else {
    startReveals();
  }
})();

/* Mobile collapsible project details on standalone case-study pages */
(function () {
  document.querySelectorAll('.v2-case-sticky').forEach(function (aside) {
    var details = aside.querySelector(':scope > div');
    if (!details || aside.querySelector('.v2-case-details-toggle')) return;
    var wrap = document.createElement('div');
    wrap.className = 'v2-case-details';
    var inner = document.createElement('div');
    inner.className = 'v2-case-details-inner';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'v2-case-details-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span>See all project details</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
    aside.insertBefore(btn, details);
    aside.insertBefore(wrap, details);
    inner.appendChild(details);
    wrap.appendChild(inner);
    btn.addEventListener('click', function () {
      var open = aside.classList.toggle('is-details-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();

/* Portfolio V2 — Lenis + GSAP + ScrollTrigger (az-warsaw.webflow.io IX2 parity) */
(function () {
  'use strict';
  var doc = document.documentElement;
  var plEl = document.getElementById('pl');
  function plDone() {
    if (!doc.classList.contains('ldr-on')) return;
    doc.classList.remove('ldr-on', 'ldr-circle');
    window.dispatchEvent(new Event('pl:done'));
  }
  if (plEl && doc.classList.contains('ldr-on')) {
    plEl.addEventListener('animationend', function (e) { if (e.target === plEl) plDone(); });
    setTimeout(plDone, 3400);
    (function initPreloaderCanvases() {
      var pair = plEl.querySelector('.ldr-pair');
      if (!pair) return;
      var word = (pair.getAttribute('data-ldr-word') || 'a') + '.';
      var cvFade = pair.querySelector('.ldr-cv-fade');
      var cvIso = pair.querySelector('.ldr-cv-iso');
      if (!cvFade || !cvIso) return;

      function start() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var fs = Math.min(Math.max(window.innerWidth * 0.085, 58), 104);
        var fontFade = fs + 'px "Rubik 80s Fade", sans-serif';
        var fontIso = fs + 'px "Rubik Iso", sans-serif';

        function measureBox(font) {
          var c = document.createElement('canvas');
          var x = c.getContext('2d');
          x.font = font;
          var w = Math.ceil(x.measureText(word).width + 44);
          var h = Math.ceil(fs * 1.45);
          return { w: w, h: h };
        }

        function sampleParticles(font, w, h, step) {
          var off = document.createElement('canvas');
          off.width = w; off.height = h;
          var ox = off.getContext('2d');
          ox.font = font;
          ox.textBaseline = 'middle';
          var mainPart = word.slice(0, -1);
          var totalW = ox.measureText(word).width;
          var mainW = ox.measureText(mainPart).width;
          var startX = (w - totalW) / 2;
          var cy = h / 2;
          ox.fillStyle = '#ffffff';
          ox.fillText(mainPart, startX, cy);
          var mainData = ox.getImageData(0, 0, w, h).data;
          ox.clearRect(0, 0, w, h);
          ox.fillStyle = '#ffffff';
          ox.fillText('.', startX + mainW, cy);
          var dotData = ox.getImageData(0, 0, w, h).data;

          var pts = [];
          for (var py = 0; py < h; py += step) {
            for (var px = 0; px < w; px += step) {
              var idx = (py * w + px) * 4 + 3;
              var aMain = mainData[idx];
              var aDot = dotData[idx];
              if (aMain > 40 || aDot > 40) {
                pts.push({
                  x: px, y: py,
                  a: Math.max(aMain, aDot) / 255,
                  isDot: aDot > aMain,
                  delay: Math.random() * 0.85,
                  seed: Math.random() * 6.28
                });
              }
            }
          }
          return pts;
        }

        var boxF = measureBox(fontFade);
        var boxI = measureBox(fontIso);
        cvFade.width = boxF.w * dpr; cvFade.height = boxF.h * dpr;
        cvFade.style.width = boxF.w + 'px'; cvFade.style.height = boxF.h + 'px';
        cvIso.width = boxI.w * dpr; cvIso.height = boxI.h * dpr;
        cvIso.style.width = boxI.w + 'px'; cvIso.style.height = boxI.h + 'px';

        var ctxF = cvFade.getContext('2d');
        var ctxI = cvIso.getContext('2d');
        ctxF.scale(dpr, dpr);
        ctxI.scale(dpr, dpr);

        var fadePts = sampleParticles(fontFade, boxF.w, boxF.h, 4);
        var isoStep = 5;
        var isoBlocks = sampleParticles(fontIso, boxI.w, boxI.h, isoStep);
        var agPalette = ['#3D63FF', '#7C3AED', '#EF4444', '#F97316', '#f4ff54'];
        var rubikColors = ['#3D63FF', '#f4ff54', '#EF4444', '#22C55E', '#F97316', '#F5F4F2'];
        var t0 = performance.now();

        function drawCrisp(ctx, font, w, h) {
          ctx.font = font;
          ctx.textBaseline = 'middle';
          var mainPart = word.slice(0, -1);
          var totalW = ctx.measureText(word).width;
          var mainW = ctx.measureText(mainPart).width;
          var sx = (w - totalW) / 2;
          ctx.fillStyle = '#F5F4F2';
          ctx.fillText(mainPart, sx, h / 2);
          ctx.fillStyle = '#f4ff54';
          ctx.fillText('.', sx + mainW, h / 2);
        }

        function frame(now) {
          if (!doc.classList.contains('ldr-on')) return;
          var t = Math.min((now - t0) / 1000, 2.2);

          // 1. Left: Antigravity-style radial dot-wave on Rubik 80s Fade
          ctxF.clearRect(0, 0, boxF.w, boxF.h);
          if (t >= 1.55) {
            drawCrisp(ctxF, fontFade, boxF.w, boxF.h);
          } else {
            for (var i = 0; i < fadePts.length; i++) {
              var p = fadePts[i];
              var dist = Math.hypot(p.x - boxF.w * 0.15, (p.y - boxF.h * 0.2) * 0.9);
              var dt = t - (dist / (boxF.w * 1.15)) * 0.72;
              if (dt <= 0) continue;
              var settle = Math.min(dt / 0.85, 1);
              var wave = Math.sin(dt * 9.0 - dist * 0.04) * (1 - settle);
              var r = (1.8 + wave * 1.5) * p.a;
              if (r <= 0.15) continue;
              var oy = -26 * Math.pow(1 - settle, 2) + wave * 5.5;
              var ox = Math.cos(dt * 7 + p.seed) * 4 * (1 - settle);
              ctxF.globalAlpha = Math.min(dt * 3, 1);
              if (settle < 0.92) {
                var ci = Math.floor((dist * 0.03 + dt * 5) % agPalette.length);
                ctxF.fillStyle = agPalette[Math.abs(ci)];
              } else {
                ctxF.fillStyle = p.isDot ? '#f4ff54' : '#F5F4F2';
              }
              ctxF.beginPath();
              ctxF.arc(p.x + ox, p.y + oy, r, 0, 6.283);
              ctxF.fill();
            }
            ctxF.globalAlpha = 1;
          }

          // 2. Right: Block-by-block Rubik's-cube color flicker -> crisp reveal on Rubik Iso
          ctxI.clearRect(0, 0, boxI.w, boxI.h);
          if (t >= 1.55) {
            drawCrisp(ctxI, fontIso, boxI.w, boxI.h);
          } else {
            for (var j = 0; j < isoBlocks.length; j++) {
              var b = isoBlocks[j];
              var bt = t - b.delay;
              if (bt <= 0) continue;
              var locked = bt >= 0.68;
              if (locked) {
                ctxI.globalAlpha = b.a;
                ctxI.fillStyle = b.isDot ? '#f4ff54' : '#F5F4F2';
                ctxI.fillRect(b.x, b.y, isoStep - 0.5, isoStep - 0.5);
              } else {
                var stepIdx = Math.floor(bt * 16 + b.seed * 3);
                if (stepIdx % 4 === 0 && bt < 0.3) continue;
                ctxI.globalAlpha = 0.88;
                ctxI.fillStyle = rubikColors[stepIdx % rubikColors.length];
                ctxI.fillRect(b.x + 0.5, b.y + 0.5, isoStep - 1, isoStep - 1);
              }
            }
            ctxI.globalAlpha = 1;
          }

          if (t < 2.05) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      }

      if (document.fonts && document.fonts.ready) {
        Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 250); })]).then(start);
      } else {
        start();
      }
    })();
  }
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var wipeEl = null;
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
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
  var themeBtn = $('[data-theme-toggle]');
  var themeSun = $('[data-theme-sun]');
  var themeMoon = $('[data-theme-moon]');
  function syncTheme() {
    var light = doc.dataset.theme === 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', light ? 'true' : 'false');
      if (themeSun) themeSun.hidden = light;
      if (themeMoon) themeMoon.hidden = !light;
    }
  }
  syncTheme();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = doc.dataset.theme === 'light' ? 'dark' : 'light';
      doc.dataset.theme = next;
      try { localStorage.setItem('v2-theme', next); } catch (e) {}
      syncTheme();
    });
  }

  /* ---------- Lenis + ScrollTrigger ---------- */
  var lenis = null;
  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (hasGsap && typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({ lerp: 0.12, duration: 1.1, smoothWheel: true });
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var head = $('[data-head]'), lastY = 0;
  function onScroll(y) {
    if (!head) return;
    if (y > 420 && y > lastY + 14) head.classList.add('is-hidden');
    else if (y < lastY - 10 || y < 280) head.classList.remove('is-hidden');
    lastY = y;
  }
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
      lbStage.classList.remove('is-zoomed');
      lb.hidden = false;
      if (lenis) lenis.stop();
    };
    var closeLb = function () {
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
    $('[data-lb-zoom]', lb) && $('[data-lb-zoom]', lb).addEventListener('click', function () { lbStage.classList.toggle('is-zoomed'); });
    lbImg.addEventListener('click', function () { lbStage.classList.toggle('is-zoomed'); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      else if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    });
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
        setTimeout(function () { cacheVw(); waveVw(); scheduleIdle(); }, 900);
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

  /* ---------- 2. Inner Page Load Stagger (Work / About / Case / Contact) ---------- */
  var loadEls = $$('[data-load]');
  if (loadEls.length) {
    gsap.from(loadEls, { y: 32, opacity: 0, duration: 0.85, stagger: 0.1, delay: 0.08, ease: 'power3.out' });
  }

  /* ---------- 3. Fade In & Scale On Scroll (a-13: 0.8 -> 1.0) ---------- */
  $$('.v2-about-h, .v2-about-copy, .v2-pillar, .v2-client-chip, .v2-who-lead p').forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, scale: 0.86 }, {
      opacity: 1, scale: 1, duration: 0.95, delay: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* Vibrant Asymmetric Bento + Ribbon Feature Card */
  $$('.v2-vib').forEach(function (card, idx) {
    gsap.fromTo(card, { opacity: 0, y: 32, scale: 0.96 }, {
      opacity: 1, y: 0, scale: 1, duration: 0.85, delay: idx * 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', once: true }
    });
  });
  var ribSvg = $('.v2-rib-svg');
  if (ribSvg) {
    gsap.to(ribSvg, { y: -10, rotation: 2.5, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  }
  var badge404 = $('.v2-404-badge');
  if (badge404) {
    gsap.from(badge404, { scale: 0.6, rotation: -12, opacity: 0, duration: 0.9, ease: 'back.out(1.7)' });
    gsap.to(badge404, { y: -8, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 0.9 });
  }

  /* ---------- 4. Section Heads & Case Stages (a-172) ---------- */
  $$('.v2-sec-head, .v2-stage, .v2-career-row, .v2-gshot').forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, y: 24 }, {
      opacity: 1, y: 0, duration: 0.75, delay: 0.08, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* ---------- 5. Portfolio Grid Cards Stagger ---------- */
  $$('.v2-proj-grid').forEach(function (grid) {
    var cards = $$('.v2-proj', grid);
    if (!cards.length) return;
    gsap.from(cards, {
      opacity: 0, y: 36, scale: 0.95, duration: 0.85, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: grid, start: 'top 86%', once: true }
    });
  });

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

  /* ---------- Smooth Tapered Ink Ribbon Cursor ---------- */
  var cur = $('[data-cursor-el]'), curDot = $('[data-cursor-dot]'), canvas = $('[data-cursor-canvas]');
  if (cur && curDot && canvas && hasGsap && fine) {
    doc.classList.add('cursor-on');
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = window.innerWidth, ch = window.innerHeight;
    function resizeCanvas() {
      cw = window.innerWidth; ch = window.innerHeight;
      canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
      canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    var isLight = function () { return doc.dataset.theme === 'light'; };
    var targetX = -100, targetY = -100, headX = -100, headY = -100;
    var curInit = false, points = [], MAX_LIFE = 310, rafId = null;

    function clearCanvas() {
      if (!ctx) return;
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.restore();
    }

    function renderTrail() {
      var now = performance.now();
      headX += (targetX - headX) * 0.52;
      headY += (targetY - headY) * 0.52;
      gsap.set(curDot, { x: headX, y: headY });

      var last = points[points.length - 1];
      if (!last || Math.hypot(headX - last.x, headY - last.y) > 0.6) {
        points.push({ x: headX, y: headY, t: now });
        if (points.length > 52) points.shift();
      }
      while (points.length && (now - points[0].t > MAX_LIFE)) points.shift();

      clearCanvas();
      var len = points.length;
      if (len >= 3 && ctx) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        var rgb = isLight() ? '15, 15, 15' : '244, 255, 84';
        var bands = 8;
        for (var b = 0; b < bands; b++) {
          var t = b / (bands - 1);
          var startIdx = Math.min(len - 2, Math.floor(t * (len - 2) * 0.88));
          var w = 1.0 + Math.pow(t, 1.3) * 3.8;
          var a = (isLight() ? 0.07 : 0.09) + t * (isLight() ? 0.06 : 0.08);
          ctx.beginPath();
          ctx.moveTo(points[startIdx].x, points[startIdx].y);
          for (var i = startIdx + 1; i < len - 1; i++) {
            var mx = (points[i].x + points[i + 1].x) * 0.5;
            var my = (points[i].y + points[i + 1].y) * 0.5;
            ctx.quadraticCurveTo(points[i].x, points[i].y, mx, my);
          }
          ctx.lineTo(points[len - 1].x, points[len - 1].y);
          ctx.strokeStyle = 'rgba(' + rgb + ', ' + a.toFixed(3) + ')';
          ctx.lineWidth = w;
          ctx.stroke();
        }
      }

      var settled = Math.hypot(targetX - headX, targetY - headY) < 0.25 && points.length <= 1;
      if (!settled) {
        rafId = requestAnimationFrame(renderTrail);
      } else {
        clearCanvas();
        rafId = null;
      }
    }

    function purgeTrail() {
      points = [];
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      clearCanvas();
    }
    window.addEventListener('pointermove', function (e) {
      targetX = e.clientX; targetY = e.clientY;
      if (!curInit) {
        headX = targetX; headY = targetY;
        gsap.set(curDot, { x: headX, y: headY });
        curInit = true;
      }
      cur.classList.remove('is-out'); cur.classList.add('is-active');
      if (!rafId) rafId = requestAnimationFrame(renderTrail);
    }, { passive: true });
    document.addEventListener('pointerdown', function () { cur.classList.add('is-down'); });
    document.addEventListener('pointerup', function () { cur.classList.remove('is-down'); });
    document.addEventListener('pointerover', function (e) {
      cur.classList.toggle('is-hover', !!e.target.closest('a, button, summary, .v2-vib, .v2-proj'));
    });
    document.addEventListener('pointerleave', function () { cur.classList.add('is-out'); purgeTrail(); });
    window.addEventListener('blur', purgeTrail);
  }

  window.addEventListener('load', function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
})();

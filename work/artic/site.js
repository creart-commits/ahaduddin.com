// Artic Website — Self-drawing doodles, Scroll Reveal, Filters, Waitlist & Access Code

window.__initArticSite = function(root) {
  root = root || document;
  const cfg = window.ARTIC_ACCESS_CONFIG || {
    validCodes: ['ARTIC2026', 'FOUNDER', 'CREATIVE'],
    appUrl: 'https://articapp.ahaduddin.com',
    waitlistWebhookUrl: '',
  };

  const normalizedCodes = new Set(
    (cfg.validCodes || []).map((c) => String(c).trim().toUpperCase())
  );

  // 1. Self-drawing SVG doodles with staggered stroke delays
  const drawSvgs = root.querySelectorAll('.doodle-draw');
  drawSvgs.forEach((svg) => {
    const strokes = svg.querySelectorAll('path, circle, rect, line');
    strokes.forEach((el, idx) => {
      el.setAttribute('pathLength', '100');
      el.style.setProperty('--draw-delay', `${Math.min(idx * 55, 900)}ms`);
    });

    if (svg.hasAttribute('data-draw-immediate')) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => svg.classList.add('is-drawn'));
      });
    } else if ('IntersectionObserver' in window) {
      const drawObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              svg.classList.add('is-drawn');
              drawObserver.unobserve(svg);
            }
          });
        },
        { threshold: 0.15 }
      );
      drawObserver.observe(svg);
    } else {
      svg.classList.add('is-drawn');
    }
  });

  // 2. Subtle scroll reveal for cards
  const reveals = root.querySelectorAll('.reveal');
  if (reveals.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Features page category filter
  const filterBtns = root.querySelectorAll('[data-feature-filter]');
  const featureCards = root.querySelectorAll('[data-feature-category]');
  if (filterBtns.length > 0 && featureCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-feature-filter');
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        featureCards.forEach((card) => {
          const cardCat = card.getAttribute('data-feature-category');
          card.classList.toggle('is-hidden', cat !== 'all' && cardCat !== cat);
        });
      });
    });
  }

  // 4. Waitlist forms (on #access and inside modal)
  const waitlistForms = root.querySelectorAll('[data-waitlist-form]');
  waitlistForms.forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const roleSelect = form.querySelector('select');
      const submitBtn = form.querySelector('button[type="submit"]');
      const feedback = form.querySelector('[data-form-feedback]');
      if (!emailInput || !feedback) return;

      const email = emailInput.value.trim().toLowerCase();
      const role = roleSelect ? roleSelect.value : 'Designer';
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!emailOk) {
        feedback.textContent = 'Enter a valid email address.';
        feedback.className = 'form-feedback is-error';
        return;
      }

      if (!cfg.waitlistWebhookUrl) {
        feedback.textContent = 'Waitlist is not connected yet. Try again soon.';
        feedback.className = 'form-feedback is-error';
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      feedback.textContent = 'Sending...';
      feedback.className = 'form-feedback';

      try {
        const res = await fetch(cfg.waitlistWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, role }),
        });
        const data = await res.json().catch(() => null);
        if (!res.ok) {
          feedback.textContent = (data && data.error) || 'Could not submit right now. Try again.';
          feedback.className = 'form-feedback is-error';
          return;
        }
        feedback.textContent = 'You are on the list. Access code coming soon.';
        feedback.className = 'form-feedback is-success';
        emailInput.value = '';
      } catch {
        feedback.textContent = 'Could not reach Artic right now. Try again.';
        feedback.className = 'form-feedback is-error';
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  });

  // 5. Access Code forms (on #access and inside modal)
  const codeForms = root.querySelectorAll('[data-code-form]');
  codeForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="text"]');
      const feedback = form.querySelector('[data-form-feedback]');
      if (!input || !feedback) return;

      const entered = input.value.trim().toUpperCase();
      if (normalizedCodes.has(entered)) {
        feedback.textContent = 'Code accepted. Opening Artic...';
        feedback.className = 'form-feedback is-success';
        setTimeout(() => {
          window.location.href = cfg.appUrl;
        }, 450);
      } else {
        feedback.textContent = 'Code did not match. Join the waitlist below.';
        feedback.className = 'form-feedback is-error';
      }
    });
  });

  // 6. Access Modal & Smooth-scroll triggers
  const modal = root.getElementById('access-modal');
  const modalTabs = modal ? modal.querySelectorAll('[data-modal-tab]') : [];
  const modalPanels = modal ? modal.querySelectorAll('[data-modal-panel]') : [];

  function switchModalTab(tabName) {
    modalTabs.forEach((t) => {
      const active = t.getAttribute('data-modal-tab') === tabName;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    modalPanels.forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('data-modal-panel') === tabName);
    });
  }

  function openModal(tabName = 'waitlist') {
    if (!modal) return;
    switchModalTab(tabName);
    modal.classList.add('is-open');
    const activePanel = modal.querySelector('.modal-panel.is-active');
    const firstInput = activePanel ? activePanel.querySelector('input') : null;
    if (firstInput) setTimeout(() => firstInput.focus(), 40);
  }

  function closeModal() {
    if (modal) modal.classList.remove('is-open');
  }

  if (modal) {
    modalTabs.forEach((t) => {
      t.addEventListener('click', () => switchModalTab(t.getAttribute('data-modal-tab')));
    });
    const closeBtn = modal.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });
  }

  root.querySelectorAll('[data-open-access]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      const mode = trigger.getAttribute('data-open-access') || 'waitlist';
      const homeAccessSection = root.getElementById('access');
      if (homeAccessSection) {
        e.preventDefault();
        homeAccessSection.scrollIntoView({ behavior: 'smooth' });
        if (mode === 'code') {
          const codeInput = homeAccessSection.querySelector('[data-code-input]');
          if (codeInput) setTimeout(() => codeInput.focus(), 350);
        } else {
          const emailInput = homeAccessSection.querySelector('input[type="email"]');
          if (emailInput) setTimeout(() => emailInput.focus(), 350);
        }
      } else if (modal) {
        e.preventDefault();
        openModal(mode);
      }
    });
  });

  // 7. 3-Slide Visual-First Feature Carousel (Layout -> Order -> Brand)
  const carousel = root.querySelector('[data-feature-carousel]');
  if (carousel) {
    const tabs = Array.from(carousel.querySelectorAll('[data-carousel-tab]'));
    const dots = Array.from(carousel.querySelectorAll('[data-carousel-dot]'));
    const slides = Array.from(carousel.querySelectorAll('[data-carousel-slide]'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    let currentSlide = 0;
    let isDraggingSeq = false;
    let userInteracted = false;

    function goToSlide(idx, fromUser = false) {
      if (fromUser) userInteracted = true;
      currentSlide = (idx + slides.length) % slides.length;
      tabs.forEach((t, i) => {
        const active = i === currentSlide;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      dots.forEach((d, i) => d.classList.toggle('is-active', i === currentSlide));
      slides.forEach((s, i) => {
        const active = i === currentSlide;
        s.classList.toggle('is-active', active);
        const vid = s.querySelector('video');
        if (!vid) return;
        if (active) {
          if (!vid.getAttribute('src') && vid.dataset.src) {
            vid.setAttribute('src', vid.dataset.src);
            vid.load();
          }
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }

    tabs.forEach((tab, idx) => tab.addEventListener('click', () => goToSlide(idx, true)));
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1, true));

    carousel.addEventListener('keydown', (e) => {
      if (isDraggingSeq) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(currentSlide - 1, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(currentSlide + 1, true);
      }
    });

    // Touch swipe on carousel stage (ignored when dragging a seq grip handle)
    let touchStartX = null;
    let touchStartY = null;
    carousel.addEventListener('touchstart', (e) => {
      if (e.target.closest('[data-seq-grip]') || isDraggingSeq) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      if (touchStartX === null || isDraggingSeq) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goToSlide(dx < 0 ? currentSlide + 1 : currentSlide - 1, true);
      }
    }, { passive: true });

    // Slide 02: Pointer drag-and-drop + accessible up/down nudges (01_Main locked, 02-04 auto-renumber)
    const seqList = carousel.querySelector('[data-seq-list]');
    const filmstrip = carousel.querySelector('[data-seq-filmstrip]');
    if (seqList && filmstrip) {
      function syncSeqUI() {
        const cards = Array.from(seqList.querySelectorAll('.seq-card'));
        const miniFrames = [];
        cards.forEach((card, idx) => {
          const num = String(idx + 1).padStart(2, '0');
          const baseName = card.getAttribute('data-seq-base') || '';
          const fullName = `${num}_${baseName}`;
          const label = card.querySelector('[data-seq-label]');
          if (label) label.textContent = fullName;

          const upBtn = card.querySelector('[data-seq-up]');
          const downBtn = card.querySelector('[data-seq-down]');
          if (upBtn) upBtn.disabled = idx <= 1; // 01_Main locked at index 0
          if (downBtn) downBtn.disabled = idx === cards.length - 1;

          const thumbSvg = card.querySelector('.seq-thumb svg');
          const isMain = card.classList.contains('is-locked');
          miniFrames.push(
            `<div class="seq-mini-frame${isMain ? ' is-main' : ''}">` +
              (thumbSvg ? thumbSvg.outerHTML : '') +
              `<span class="seq-mini-code">${fullName}</span>` +
            `</div>`
          );
        });
        filmstrip.innerHTML = miniFrames.join('');
      }

      seqList.addEventListener('click', (e) => {
        const upBtn = e.target.closest('[data-seq-up]');
        const downBtn = e.target.closest('[data-seq-down]');
        if (!upBtn && !downBtn) return;
        userInteracted = true;
        const card = e.target.closest('.seq-card');
        if (!card || card.classList.contains('is-locked')) return;
        const cards = Array.from(seqList.querySelectorAll('.seq-card'));
        const idx = cards.indexOf(card);
        if (upBtn && idx > 1) {
          seqList.insertBefore(card, cards[idx - 1]);
          syncSeqUI();
        } else if (downBtn && idx < cards.length - 1) {
          seqList.insertBefore(cards[idx + 1], card);
          syncSeqUI();
        }
      });

      seqList.addEventListener('pointerdown', (e) => {
        const grip = e.target.closest('[data-seq-grip]');
        if (!grip) return;
        const card = grip.closest('.seq-card');
        if (!card || card.classList.contains('is-locked')) return;
        e.preventDefault();
        userInteracted = true;
        isDraggingSeq = true;

        const cards = Array.from(seqList.querySelectorAll('.seq-card'));
        const startIdx = cards.indexOf(card);
        const startY = e.clientY;
        const rects = cards.map((c) => c.getBoundingClientRect());
        const stepH = rects.length > 1 ? rects[1].top - rects[0].top : card.offsetHeight + 12;
        let targetIdx = startIdx;

        card.classList.add('is-dragging');
        grip.setPointerCapture(e.pointerId);

        function onMove(ev) {
          const dy = ev.clientY - startY;
          const minDy = (1 - startIdx) * stepH;
          const maxDy = (cards.length - 1 - startIdx) * stepH;
          const clampedDy = Math.max(minDy, Math.min(maxDy, dy));
          card.style.transform = `translateY(${clampedDy}px)`;

          targetIdx = Math.max(1, Math.min(cards.length - 1, Math.round(startIdx + clampedDy / stepH)));
          cards.forEach((other, i) => {
            if (other === card || other.classList.contains('is-locked')) return;
            let shift = 0;
            if (startIdx < targetIdx && i > startIdx && i <= targetIdx) shift = -stepH;
            else if (startIdx > targetIdx && i >= targetIdx && i < startIdx) shift = stepH;
            other.style.transform = shift ? `translateY(${shift}px)` : '';
          });
        }

        function onEnd() {
          isDraggingSeq = false;
          card.classList.remove('is-dragging');
          cards.forEach((c) => { c.style.transform = ''; });
          if (targetIdx !== startIdx) {
            const refNode = targetIdx > startIdx ? cards[targetIdx].nextSibling : cards[targetIdx];
            seqList.insertBefore(card, refNode);
            syncSeqUI();
          }
          grip.removeEventListener('pointermove', onMove);
          grip.removeEventListener('pointerup', onEnd);
          grip.removeEventListener('pointercancel', onEnd);
        }

        grip.addEventListener('pointermove', onMove);
        grip.addEventListener('pointerup', onEnd);
        grip.addEventListener('pointercancel', onEnd);
      });

      syncSeqUI();
    }

    // Slide 03: One-click Brand Kit reskin
    const bkWorkspace = carousel.querySelector('[data-brand-kit]');
    const bkPills = Array.from(carousel.querySelectorAll('[data-bk-choice]'));
    if (bkWorkspace && bkPills.length > 0) {
      bkPills.forEach((pill) => {
        pill.addEventListener('click', () => {
          userInteracted = true;
          const kit = pill.getAttribute('data-bk-choice');
          bkWorkspace.setAttribute('data-brand-kit', kit);
          bkPills.forEach((p) => {
            const active = p === pill;
            p.classList.toggle('is-active', active);
            p.setAttribute('aria-pressed', String(active));
          });
        });
      });
    }
    const lazyVideos = root.querySelectorAll('video[data-lazy-video]');
    if (lazyVideos.length > 0 && 'IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            const slide = vid.closest('[data-carousel-slide]');
            if (slide && !slide.classList.contains('is-active')) return;
            if (entry.isIntersecting) {
              if (!vid.getAttribute('src') && vid.dataset.src) {
                vid.setAttribute('src', vid.dataset.src);
                vid.load();
              }
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          });
        },
        { rootMargin: '250px 0px' }
      );
      lazyVideos.forEach((v) => videoObserver.observe(v));
    }
  }
};

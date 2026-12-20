/* ==========================================================================
   FLANDRE — Sanctuaire de l'Apôtre
   Interactions: nav, mobile menu, hymn audio, gallery filters, lightbox,
   candle altar, reveals, parallax, cursor glow.
   ========================================================================== */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;
  const body = doc.body;
  root.classList.remove('no-js');
  root.classList.add('js');
  const $ = (selector, context = doc) => context.querySelector(selector);
  const $$ = (selector, context = doc) => Array.from(context.querySelectorAll(selector));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  const prefersReduced = () => reducedMotion.matches;

  /* ------------------------------------------------------------------------
     Shared: header, scroll progress, active nav, parallax, back to top
     ------------------------------------------------------------------------ */
  const header = $('#site-header');
  const progressBar = $('#scroll-progress-bar');
  const toTop = $('#to-top');
  const heroMedia = $('.hero__media');
  const navLinks = $$('.nav-link');
  const sectionIds = ['apostle', 'relics', 'vow', 'sanctuary', 'chronicle'];
  const sections = sectionIds.map((id) => doc.getElementById(id)).filter(Boolean);

  let menuOpen = false;
  let lightboxOpen = false;

  function updateScrollUI() {
    const y = window.scrollY || root.scrollTop || 0;
    const viewportHeight = window.innerHeight || 1;
    const max = Math.max(1, root.scrollHeight - viewportHeight);

    if (header) header.classList.toggle('is-scrolled', y > 34);

    if (progressBar) {
      const progress = Math.min(1, Math.max(0, y / max));
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (toTop) {
      const show = y > 720 && !menuOpen && !lightboxOpen;
      toTop.hidden = !show;
    }

    let current = '';
    for (const section of sections) {
      if (section.offsetTop - 150 <= y) current = section.id;
    }
    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    if (heroMedia) {
      if (!prefersReduced() && window.innerWidth > 720) {
        heroMedia.style.transform = `translate3d(0, ${(Math.min(y, viewportHeight) * 0.16).toFixed(1)}px, 0)`;
      } else {
        heroMedia.style.transform = '';
      }
    }
  }

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScrollUI();
      scrollTicking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const main = $('#main');
  const footer = $('.site-footer');

  function focusableIn(roots) {
    return roots
      .flatMap((rootEl) => (rootEl ? $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', rootEl) : []))
      .filter((el) => !el.hidden && el.getClientRects().length > 0 && el.getAttribute('aria-hidden') !== 'true');
  }

  function trapFocusIn(roots, event) {
    const items = focusableIn(roots);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && doc.activeElement === first) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && doc.activeElement === last) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  }

  function openMenu() {
    if (menuOpen || !mobileMenu || !menuToggle) return;
    menuOpen = true;
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    if (header) header.classList.add('is-menu-open');
    body.classList.add('menu-open');
    root.classList.add('menu-open');
    mobileMenu.hidden = false;
    requestAnimationFrame(() => mobileMenu.classList.add('is-open'));
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    if (toTop) toTop.inert = true;
    const firstLink = $('.mobile-menu__link', mobileMenu);
    if (firstLink) firstLink.focus({ preventScroll: true });
    updateScrollUI();
  }

  function closeMenu(restoreFocus = true, immediate = false) {
    if (!menuOpen || !mobileMenu || !menuToggle) return;
    menuOpen = false;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    if (header) header.classList.remove('is-menu-open');
    body.classList.remove('menu-open');
    root.classList.remove('menu-open');

    const finish = () => {
      mobileMenu.hidden = true;
      mobileMenu.classList.remove('is-open');
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      if (toTop) toTop.inert = false;
      if (restoreFocus && menuToggle) menuToggle.focus({ preventScroll: true });
      updateScrollUI();
    };

    if (immediate) {
      finish();
      return;
    }

    mobileMenu.classList.remove('is-open');
    window.setTimeout(finish, prefersReduced() ? 0 : 340);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      if (menuOpen) closeMenu(true);
      else openMenu();
    });

    $$('.mobile-menu__link', mobileMenu).forEach((link) => {
      link.addEventListener('click', () => closeMenu(false, true));
    });
  }

  /* ------------------------------------------------------------------------
     Ambient hymn (Web Audio, generated — no audio files)
     ------------------------------------------------------------------------ */
  const soundToggle = $('#sound-toggle');
  const soundLabel = $('#sound-toggle-label');
  let audioCtx = null;
  let pad = null;
  let audioOn = false;

  function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) throw new Error('Web Audio unavailable');
    audioCtx = new AudioCtor();
    return audioCtx;
  }

  function buildPad(ctx) {
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 820;
    filter.Q.value = 0.7;

    const bus = ctx.createGain();
    bus.gain.value = 0.22;
    bus.connect(filter);

    // D minor-ish open fifths: D2, A2, D3, A3, D4, F4.
    const notes = [73.42, 110.0, 146.83, 220.0, 293.66, 349.23];
    const gains = [0.17, 0.12, 0.11, 0.085, 0.055, 0.04];
    const types = ['sine', 'triangle', 'sine', 'sine', 'sine', 'sine'];

    const oscillators = notes.map((frequency, index) => {
      const osc = ctx.createOscillator();
      osc.type = types[index];
      osc.frequency.value = frequency;
      osc.detune.value = index % 2 === 0 ? -4 : 4;
      const gain = ctx.createGain();
      gain.gain.value = gains[index];
      osc.connect(gain);
      gain.connect(bus);
      osc.start();
      return osc;
    });

    // A slow breathing filter movement.
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.065;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 240;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // A simple cathedral-like feedback delay.
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.54;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    filter.connect(master);

    return {
      master,
      oscillators,
      lfo,
      start() {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(0.0001, now);
        master.gain.exponentialRampToValueAtTime(0.062, now + 2.8);
      },
      stop() {
        const now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(Math.max(0.0001, master.gain.value || 0.062), now);
        master.gain.linearRampToValueAtTime(0.0001, now + 1.2);
        window.setTimeout(() => {
          try {
            oscillators.forEach((osc) => osc.stop());
            lfo.stop();
          } catch (error) {
            /* already stopped */
          }
        }, 1450);
      },
    };
  }

  function playChime(frequency, when = 0, volume = 0.075) {
    if (!audioOn || !audioCtx) return;
    const ctx = audioCtx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const t = ctx.currentTime + 0.02 + when;
    const gain = ctx.createGain();
    const overtone = ctx.createGain();
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    osc2.type = 'sine';
    osc2.frequency.value = frequency * 2.005;
    overtone.gain.value = 0.24;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    osc.connect(gain);
    osc2.connect(overtone);
    overtone.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + 2.5);
    osc2.stop(t + 2.5);
  }

  function setSoundButtonState(on) {
    if (!soundToggle) return;
    soundToggle.classList.toggle('is-on', on);
    soundToggle.setAttribute('aria-pressed', String(on));
    soundToggle.setAttribute(
      'aria-label',
      on ? 'Hymn on. Silence ambient hymn.' : 'Hymn off. Play ambient hymn.'
    );
    if (soundLabel) soundLabel.textContent = on ? 'Silence' : 'Hymn';
  }

  async function toggleSound() {
    if (!soundToggle) return;
    try {
      ensureAudioContext();
      if (audioCtx.state === 'suspended') await audioCtx.resume();
    } catch (error) {
      soundToggle.classList.add('is-unavailable');
      soundToggle.disabled = true;
      soundToggle.setAttribute('aria-label', 'Ambient hymn unavailable in this browser.');
      if (soundLabel) soundLabel.textContent = 'Hymn';
      return;
    }

    if (!audioOn) {
      audioOn = true;
      pad = buildPad(audioCtx);
      pad.start();
      setSoundButtonState(true);
      playChime(523.25);
    } else {
      audioOn = false;
      const oldPad = pad;
      pad = null;
      if (oldPad) oldPad.stop();
      setSoundButtonState(false);
    }
  }

  if (soundToggle) soundToggle.addEventListener('click', toggleSound);

  doc.addEventListener('visibilitychange', () => {
    if (!audioCtx || !audioOn) return;
    if (doc.hidden) audioCtx.suspend().catch(() => {});
    else audioCtx.resume().catch(() => {});
  });

  /* ------------------------------------------------------------------------
     Hero motes
     ------------------------------------------------------------------------ */
  function initMotes() {
    const host = $('#hero-motes');
    if (!host || prefersReduced()) return;
    const count = window.innerWidth < 720 ? 12 : 24;
    const fragment = doc.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const mote = doc.createElement('span');
      mote.className = 'mote';
      const style = mote.style;
      style.setProperty('--x', `${(Math.random() * 100).toFixed(2)}%`);
      style.setProperty('--y', `${(Math.random() * 96).toFixed(2)}%`);
      style.setProperty('--size', `${(6 + Math.random() * 7).toFixed(1)}px`);
      style.setProperty('--dur', `${(10 + Math.random() * 10).toFixed(1)}s`);
      style.setProperty('--delay', `${(-Math.random() * 14).toFixed(1)}s`);
      style.setProperty('--dx', `${(Math.random() * 46 - 23).toFixed(1)}px`);
      style.setProperty('--dy', `${(-16 - Math.random() * 46).toFixed(1)}px`);
      style.setProperty('--o', `${(0.2 + Math.random() * 0.45).toFixed(2)}`);
      fragment.appendChild(mote);
    }
    host.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     Cursor glow
     ------------------------------------------------------------------------ */
  function initCursorGlow() {
    const glow = $('#cursor-glow');
    if (!glow || !finePointer.matches || prefersReduced()) return;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let raf = null;

    function tick() {
      currentX += (targetX - currentX) * 0.13;
      currentY += (targetY - currentY) * 0.13;
      glow.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = null;
      }
    }

    window.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType !== 'mouse') return;
        targetX = event.clientX;
        targetY = event.clientY;
        body.classList.add('has-cursor');
        if (!raf) raf = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => body.classList.remove('has-cursor'));
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((item) => observer.observe(item));

    // Safety net for elements already inside the viewport if the observer is delayed.
    window.setTimeout(() => {
      items.forEach((item) => {
        if (item.classList.contains('is-visible')) return;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) item.classList.add('is-visible');
      });
    }, 1200);
  }

  /* ------------------------------------------------------------------------
     Gallery filters
     ------------------------------------------------------------------------ */
  const galleryGrid = $('#gallery-grid');
  const galleryCards = galleryGrid ? $$('.art-card', galleryGrid) : [];
  const filterButtons = $$('.filter-btn');
  const galleryStatus = $('#gallery-status');

  function getVisibleCards() {
    return galleryCards.filter((card) => !card.hidden);
  }

  function updateFilterCounts() {
    filterButtons.forEach((button) => {
      const filter = button.dataset.filter;
      const count = filter === 'all' ? galleryCards.length : galleryCards.filter((card) => card.dataset.category === filter).length;
      const badge = $('.filter-btn__count', button);
      if (badge) badge.textContent = String(count);
    });
  }

  function applyFilter(filterName) {
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filterName;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const reduce = prefersReduced();
    let shown = 0;
    galleryCards.forEach((card, index) => {
      const show = filterName === 'all' || card.dataset.category === filterName;
      card.hidden = !show;
      if (!show) return;
      shown += 1;
      if (!reduce && typeof card.animate === 'function') {
        card.animate([{ opacity: 0.35 }, { opacity: 1 }], {
          duration: 280,
          easing: 'ease-out',
          fill: 'both',
        });
      }
    });

    if (galleryStatus) {
      const label = filterName === 'all' ? 'all' : filterName === 'official' ? 'official' : filterName === 'skin' ? 'skin' : 'fan art';
      galleryStatus.textContent =
        filterName === 'all' ? `Showing all ${shown} artworks.` : `Showing ${shown} ${label} artwork${shown === 1 ? '' : 's'}.`;
    }
  }

  if (filterButtons.length && galleryCards.length) {
    updateFilterCounts();
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        if (!filter) return;
        applyFilter(filter);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = $('#lightbox');
  const lightboxStage = $('.lightbox__stage', lightbox || doc);
  const lightboxImg = $('#lightbox-img');
  const lightboxLoader = $('#lightbox-loader');
  const lightboxError = $('#lightbox-error');
  const lightboxErrorLink = $('#lightbox-error-link');
  const lightboxTitle = $('#lightbox-title');
  const lightboxCaption = $('#lightbox-caption');
  const lightboxArtist = $('#lightbox-artist');
  const lightboxCategory = $('#lightbox-category');
  const lightboxCount = $('#lightbox-count');
  const lightboxSource = $('#lightbox-source');
  const lightboxPost = $('#lightbox-post');
  const lightboxClose = $('#lightbox-close');
  const lightboxPrev = $('#lightbox-prev');
  const lightboxNext = $('#lightbox-next');
  const lightboxStrip = $('#lightbox-strip');
  const lightboxFrame = $('#lightbox-frame');
  const lightboxAnnouncer = $('#lightbox-announcer');
  const LIGHTBOX_PLACEHOLDER =
    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

  const categoryLabels = { official: 'Official', skin: 'Skin', fanart: 'Fan Art' };
  let activeCards = [];
  let activeIndex = 0;
  let lastFocusBeforeLightbox = null;
  let imageToken = 0;

  function cardData(card) {
    return {
      slug: card.dataset.slug || '',
      title: card.dataset.title || 'Untitled',
      artist: card.dataset.artist || 'Unknown artist',
      caption: card.dataset.caption || '',
      category: card.dataset.category || 'official',
      sourceLabel: card.dataset.sourceLabel || '',
      sourceUrl: card.dataset.sourceUrl || '',
      postUrl: card.dataset.postUrl || '',
      full: card.dataset.full || '',
      thumb: card.dataset.thumb || '',
      alt: card.dataset.alt || '',
      width: card.dataset.width || '',
      height: card.dataset.height || '',
    };
  }

  function buildStrip() {
    if (!lightboxStrip) return;
    lightboxStrip.innerHTML = '';
    const fragment = doc.createDocumentFragment();
    activeCards.forEach((card, index) => {
      const data = cardData(card);
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = 'lightbox__thumb';
      button.dataset.index = String(index);
      button.setAttribute('aria-label', `View ${data.title} by ${data.artist}`);
      const img = doc.createElement('img');
      img.src = data.thumb;
      img.alt = '';
      img.width = 64;
      img.height = 44;
      img.loading = 'lazy';
      img.decoding = 'async';
      button.appendChild(img);
      button.addEventListener('click', () => {
        activeIndex = index;
        renderLightbox();
      });
      fragment.appendChild(button);
    });
    lightboxStrip.appendChild(fragment);
  }

  function updateStripActive() {
    if (!lightboxStrip) return;
    const buttons = $$('.lightbox__thumb', lightboxStrip);
    buttons.forEach((button, index) => {
      const active = index === activeIndex;
      button.classList.toggle('is-active', active);
      if (active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    const activeButton = buttons[activeIndex];
    if (activeButton) {
      const targetLeft = activeButton.offsetLeft - (lightboxStrip.clientWidth - activeButton.clientWidth) / 2;
      lightboxStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  }

  function renderLightbox() {
    if (!activeCards.length || !lightboxImg) return;
    activeIndex = ((activeIndex % activeCards.length) + activeCards.length) % activeCards.length;
    const data = cardData(activeCards[activeIndex]);

    if (lightboxTitle) lightboxTitle.textContent = data.title;
    if (lightboxCaption) lightboxCaption.textContent = data.caption;
    if (lightboxArtist) lightboxArtist.textContent = `By ${data.artist}`;
    if (lightboxCategory) lightboxCategory.textContent = categoryLabels[data.category] || data.category;
    if (lightboxCount) lightboxCount.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(activeCards.length).padStart(2, '0')}`;
    if (lightboxAnnouncer) {
      lightboxAnnouncer.textContent = `Artwork ${activeIndex + 1} of ${activeCards.length}: ${data.title}, by ${data.artist}.`;
    }

    if (lightboxSource) {
      lightboxSource.hidden = !data.sourceUrl;
      lightboxSource.href = data.sourceUrl || '#';
    }
    if (lightboxPost) {
      lightboxPost.hidden = !data.postUrl;
      lightboxPost.href = data.postUrl || '#';
    }

    const token = ++imageToken;
    if (lightboxError) lightboxError.hidden = true;
    if (lightboxLoader) lightboxLoader.hidden = false;
    lightboxImg.classList.remove('is-loaded');
    lightboxImg.alt = data.alt;
    lightboxImg.width = Number(data.width) || 0;
    lightboxImg.height = Number(data.height) || 0;
    lightboxImg.onload = () => {
      if (token !== imageToken) return;
      lightboxImg.classList.add('is-loaded');
      if (lightboxLoader) lightboxLoader.hidden = true;
    };
    lightboxImg.onerror = () => {
      if (token !== imageToken) return;
      lightboxImg.classList.remove('is-loaded');
      if (lightboxLoader) lightboxLoader.hidden = true;
      if (lightboxError) lightboxError.hidden = false;
      if (lightboxErrorLink) lightboxErrorLink.href = data.sourceUrl || data.postUrl || '#';
    };
    lightboxImg.src = data.full;

    updateStripActive();

    [activeIndex - 1, activeIndex + 1].forEach((neighbor) => {
      if (neighbor < 0 || neighbor >= activeCards.length) return;
      const neighborData = cardData(activeCards[neighbor]);
      if (!neighborData.full) return;
      const preload = new Image();
      preload.src = neighborData.full;
    });
  }

  function setBackgroundInert(inert) {
    [header, main, footer, mobileMenu, toTop].forEach((element) => {
      if (!element) return;
      try {
        element.inert = inert;
      } catch (error) {
        /* older browser */
      }
    });
  }

  function openLightbox(card) {
    if (!lightbox || !card) return;
    activeCards = getVisibleCards();
    const index = activeCards.indexOf(card);
    if (index < 0) return;
    activeIndex = index;
    lastFocusBeforeLightbox = doc.activeElement;
    lightboxOpen = true;
    buildStrip();
    lightbox.hidden = false;
    body.classList.add('lightbox-open');
    root.classList.add('lightbox-open');
    setBackgroundInert(true);
    renderLightbox();
    if (lightboxClose) lightboxClose.focus({ preventScroll: true });
    updateScrollUI();
  }

  function closeLightbox() {
    if (!lightboxOpen || !lightbox) return;
    lightboxOpen = false;
    imageToken += 1;
    lightbox.hidden = true;
    lightboxImg.src = LIGHTBOX_PLACEHOLDER;
    lightboxImg.classList.remove('is-loaded');
    if (lightboxError) lightboxError.hidden = true;
    if (lightboxLoader) lightboxLoader.hidden = false;
    body.classList.remove('lightbox-open');
    root.classList.remove('lightbox-open');
    setBackgroundInert(false);
    if (lastFocusBeforeLightbox && typeof lastFocusBeforeLightbox.focus === 'function') {
      lastFocusBeforeLightbox.focus({ preventScroll: true });
    }
    lastFocusBeforeLightbox = null;
    updateScrollUI();
  }

  function stepLightbox(direction) {
    if (!lightboxOpen || !activeCards.length) return;
    activeIndex += direction;
    renderLightbox();
  }

  if (lightbox && galleryGrid) {
    galleryGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest ? event.target.closest('.art-card__btn') : null;
      if (!trigger) return;
      const card = trigger.closest('.art-card');
      if (card && !card.hidden) openLightbox(card);
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    const backdrop = $('[data-lightbox-close]', lightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));

    let touchStartX = 0;
    let touchStartY = 0;
    let touchActive = false;
    lightbox.addEventListener(
      'touchstart',
      (event) => {
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
        touchActive = true;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (event) => {
        if (!touchActive || !event.changedTouches.length) return;
        touchActive = false;
        const deltaX = event.changedTouches[0].clientX - touchStartX;
        const deltaY = event.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 46 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
          stepLightbox(deltaX < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Candle altar
     ------------------------------------------------------------------------ */
  const CANDLE_KEY = 'flandre-sanctuary-candles-v2';
  const ALTAR_TOTAL = 12;
  const CHIME_NOTES = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
  const candleGrid = $('#candle-grid');
  const altar = $('#altar');
  const altarStatus = $('#altar-status');
  const altarRestored = $('#altar-restored');
  const altarStorage = $('#altar-storage');
  const altarReduced = $('#altar-reduced');
  const candleCount = $('#candle-count');
  const lightNextButton = $('#light-next');
  const resetAltarButton = $('#reset-altar');
  const litCandles = new Set();
  let storageAvailable = true;
  let restoredCount = 0;

  function markStorageUnavailable() {
    storageAvailable = false;
    if (altarStorage) altarStorage.hidden = false;
  }

  try {
    const probeKey = '__flandre_storage_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    const saved = window.localStorage.getItem(CANDLE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        parsed.forEach((value) => {
          if (Number.isInteger(value) && value >= 0 && value < ALTAR_TOTAL) litCandles.add(value);
        });
      }
    }
    restoredCount = litCandles.size;
  } catch (error) {
    markStorageUnavailable();
  }

  function saveCandles() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(CANDLE_KEY, JSON.stringify(Array.from(litCandles).sort((a, b) => a - b)));
    } catch (error) {
      markStorageUnavailable();
    }
  }

  function buildCandles() {
    if (!candleGrid) return;
    const fragment = doc.createDocumentFragment();
    for (let index = 0; index < ALTAR_TOTAL; index++) {
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = 'candle';
      button.dataset.index = String(index);
      button.innerHTML =
        '<span class="candle__glow" aria-hidden="true"></span>' +
        '<span class="candle__flame" aria-hidden="true"></span>' +
        '<span class="candle__body" aria-hidden="true"><span class="candle__wick"></span></span>' +
        '<span class="candle__holder" aria-hidden="true"></span>';
      button.addEventListener('click', () => toggleCandle(index));
      fragment.appendChild(button);
    }
    candleGrid.appendChild(fragment);
  }

  function applyCandleState() {
    if (!candleGrid) return;
    const buttons = $$('.candle', candleGrid);
    buttons.forEach((button, index) => {
      const on = litCandles.has(index);
      button.classList.toggle('is-lit', on);
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute(
        'aria-label',
        `Candle ${index + 1}, ${on ? 'lit. Blow out this candle.' : 'unlit. Light this candle.'}`
      );
    });
    const count = litCandles.size;
    if (candleCount) candleCount.textContent = String(count);
    if (altar) altar.classList.toggle('is-full', count === ALTAR_TOTAL);
    if (altarStatus) {
      altarStatus.textContent =
        count === 0
          ? 'The altar is dark. Light the first candle.'
          : count === ALTAR_TOTAL
            ? 'The altar is full of light. Twelve small prayers, all for her.'
            : count === 1
              ? 'One candle is lit. May its light find her.'
              : `${count} candles are lit. May their light find her.`;
    }
    if (lightNextButton) {
      const full = count === ALTAR_TOTAL;
      lightNextButton.disabled = full;
      lightNextButton.setAttribute('aria-disabled', String(full));
      const label = lightNextButton.querySelector('span');
      if (label) {
        label.textContent = full
          ? 'All 12 candles lit'
          : count === 0
            ? 'Light the first candle'
            : 'Light another candle';
      }
      lightNextButton.setAttribute(
        'aria-label',
        full ? 'All twelve candles are lit' : count === 0 ? 'Light the first candle' : 'Light another candle'
      );
    }
    if (resetAltarButton) {
      resetAltarButton.disabled = count === 0;
      resetAltarButton.setAttribute('aria-disabled', String(count === 0));
      const label = resetAltarButton.querySelector('span');
      if (label) label.textContent = 'Blow out all';
      resetAltarButton.setAttribute('aria-label', 'Blow out all candles');
    }
  }

  function makeSpark(originX, originY, options) {
    if (!altar || prefersReduced()) return;
    const spark = doc.createElement('span');
    spark.className = 'spark';
    spark.setAttribute('aria-hidden', 'true');
    spark.style.left = `${originX}px`;
    spark.style.top = `${originY}px`;
    spark.style.setProperty('--dx', `${options.dx}px`);
    spark.style.setProperty('--dy', `${options.dy}px`);
    spark.style.setProperty('--s', `${options.size}px`);
    spark.style.setProperty('--d', `${options.delay}ms`);
    altar.appendChild(spark);
    window.setTimeout(() => spark.remove(), 1900);
  }

  function burstFromCandle(button, count = 10) {
    if (!altar || !button || prefersReduced()) return;
    const altarRect = altar.getBoundingClientRect();
    const rect = button.getBoundingClientRect();
    const originX = rect.left + rect.width / 2 - altarRect.left;
    const originY = rect.top + rect.height * 0.34 - altarRect.top;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const distance = 28 + Math.random() * 62;
      makeSpark(originX, originY, {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 24,
        size: 3 + Math.random() * 4,
        delay: Math.random() * 120,
      });
    }
  }

  function celebrateAltar() {
    if (!altar || prefersReduced()) return;
    const rect = altar.getBoundingClientRect();
    for (let i = 0; i < 34; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 60 + Math.random() * 200;
      makeSpark(rect.width / 2, rect.height * 0.58, {
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 80,
        size: 3 + Math.random() * 6,
        delay: Math.random() * 340,
      });
    }
    if (audioOn && audioCtx) {
      [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => playChime(frequency, index * 0.14, 0.05));
    }
  }

  function toggleCandle(index) {
    if (index < 0 || index >= ALTAR_TOTAL) return;
    if (altarRestored) altarRestored.hidden = true;
    const wasLit = litCandles.has(index);
    const wasFull = litCandles.size === ALTAR_TOTAL;
    if (wasLit) litCandles.delete(index);
    else litCandles.add(index);
    saveCandles();
    applyCandleState();

    if (!wasLit) {
      const button = candleGrid ? candleGrid.querySelector(`.candle[data-index="${index}"]`) : null;
      burstFromCandle(button, 9);
      if (audioOn && audioCtx) playChime(CHIME_NOTES[index % CHIME_NOTES.length], 0, 0.06);
      if (!wasFull && litCandles.size === ALTAR_TOTAL) celebrateAltar();
    }
  }

  function lightNextCandle() {
    if (litCandles.size >= ALTAR_TOTAL) return;
    for (let index = 0; index < ALTAR_TOTAL; index++) {
      if (!litCandles.has(index)) {
        toggleCandle(index);
        if (lightNextButton && lightNextButton.disabled && resetAltarButton) {
          resetAltarButton.focus({ preventScroll: true });
        }
        return;
      }
    }
  }

  function resetAltar() {
    if (!litCandles.size) return;
    if (altarRestored) altarRestored.hidden = true;
    litCandles.clear();
    saveCandles();
    applyCandleState();
    if (resetAltarButton && resetAltarButton.disabled && lightNextButton) {
      lightNextButton.focus({ preventScroll: true });
    }
  }

  if (candleGrid) {
    buildCandles();
    applyCandleState();
    if (altarRestored && restoredCount > 0) {
      altarRestored.hidden = false;
      altarRestored.textContent =
        restoredCount === ALTAR_TOTAL
          ? 'Welcome back. All twelve of your candles are still burning.'
          : `Welcome back. ${restoredCount} of your candles are still burning.`;
    }
    if (altarReduced) altarReduced.hidden = !prefersReduced();
    if (lightNextButton) lightNextButton.addEventListener('click', lightNextCandle);
    if (resetAltarButton) resetAltarButton.addEventListener('click', resetAltar);
  }

  /* ------------------------------------------------------------------------
     Keyboard handling (lightbox first, then mobile menu)
     ------------------------------------------------------------------------ */
  doc.addEventListener('keydown', (event) => {
    if (lightboxOpen && lightbox) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepLightbox(1);
        return;
      }
      if (event.key === 'Home') {
        event.preventDefault();
        if (activeCards.length) {
          activeIndex = 0;
          renderLightbox();
        }
        return;
      }
      if (event.key === 'End') {
        event.preventDefault();
        if (activeCards.length) {
          activeIndex = activeCards.length - 1;
          renderLightbox();
        }
        return;
      }
      if (event.key === 'Tab') {
        trapFocusIn([lightbox], event);
        return;
      }
      return;
    }

    if (menuOpen && header && mobileMenu) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key === 'Tab') {
        trapFocusIn([header, mobileMenu], event);
      }
    }
  });

  /* ------------------------------------------------------------------------
     Breakpoints / reduced motion changes
     ------------------------------------------------------------------------ */
  function handleResize() {
    if (menuOpen && window.innerWidth > 1020) closeMenu(true, true);
    updateScrollUI();
  }
  window.addEventListener('resize', handleResize, { passive: true });

  const onMotionPreferenceChange = () => {
    if (altarReduced) altarReduced.hidden = !prefersReduced();
    if (prefersReduced()) {
      $$('[data-reveal]').forEach((item) => item.classList.add('is-visible'));
      if (heroMedia) heroMedia.style.transform = '';
    }
  };
  if (typeof reducedMotion.addEventListener === 'function') {
    reducedMotion.addEventListener('change', onMotionPreferenceChange);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initMotes();
  initCursorGlow();
  initReveals();
  updateScrollUI();
  window.addEventListener('load', updateScrollUI, { once: true, passive: true });
  window.__flandreReady = true;
})();

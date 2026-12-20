import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'research', 'qa');
fs.mkdirSync(outDir, { recursive: true });

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    let rel = decodeURIComponent(url.pathname);
    if (rel === '/') rel = '/index.html';
    const file = path.join(root, rel);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found: ' + rel);
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(file).pipe(res);
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end(String(error));
  }
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
const baseURL = `http://127.0.0.1:${port}/`;

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--force-color-profile=srgb', '--hide-scrollbars'],
});

const report = { baseURL, console: [], pageErrors: [], failedRequests: [], badResponses: [], checks: {}, metrics: {} };

function attach(page, label) {
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      report.console.push({ page: label, type: msg.type(), text: msg.text() });
    }
  });
  page.on('pageerror', (error) => report.pageErrors.push({ page: label, message: String(error) }));
  page.on('requestfailed', (request) => {
    report.failedRequests.push({ page: label, url: request.url(), error: request.failure()?.errorText || 'unknown' });
  });
  page.on('response', (response) => {
    if (response.status() >= 400) report.badResponses.push({ page: label, url: response.url(), status: response.status() });
  });
}

async function scrollThrough(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.8));
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(700);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(450);
}

/* ------------------------------ Desktop ------------------------------ */
const desktop = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: 'en-US',
  colorScheme: 'dark',
});
const page = await desktop.newPage();
attach(page, 'desktop');
await page.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);
await page.screenshot({ path: path.join(outDir, 'desktop-hero.png') });

report.metrics.desktop = await page.evaluate(() => {
  const q = (selector) => document.querySelector(selector);
  const rect = (selector) => {
    const el = q(selector);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
  };
  return {
    title: document.title,
    description: q('meta[name="description"]')?.content || '',
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    heroTitle: rect('.hero__title'),
    heroContent: rect('.hero__content'),
    heroImage: rect('.hero__img'),
    galleryGrid: rect('.gallery-grid'),
    headerHeight: rect('.site-header')?.height,
    fontChecks: {
      cinzelDecorative: document.fonts.check('700 32px "Cinzel Decorative"'),
      cormorant: document.fonts.check('500 24px "Cormorant Garamond"'),
      manrope: document.fonts.check('600 16px "Manrope"'),
      pinyon: document.fonts.check('400 32px "Pinyon Script"'),
    },
    cardCount: document.querySelectorAll('.art-card').length,
    creditCount: document.querySelectorAll('.credits__item').length,
    h1Count: document.querySelectorAll('h1').length,
    h2Count: document.querySelectorAll('h2').length,
    h3Count: document.querySelectorAll('h3').length,
    imgCount: document.querySelectorAll('img').length,
    heroCover: (() => {
      const hero = q('.hero')?.getBoundingClientRect();
      const img = q('.hero__img')?.getBoundingClientRect();
      if (!hero || !img) return null;
      return {
        covers:
          img.top <= hero.top + 1 && img.bottom >= hero.bottom - 1 && img.left <= hero.left + 1 && img.right >= hero.right - 1,
        hero: { top: Math.round(hero.top), bottom: Math.round(hero.bottom), height: Math.round(hero.height) },
        img: { top: Math.round(img.top), bottom: Math.round(img.bottom), height: Math.round(img.height) },
      };
    })(),
    lang: document.documentElement.lang,
    mainCount: document.querySelectorAll('main').length,
    lightboxRole: q('#lightbox')?.getAttribute('role'),
    lightboxModal: q('#lightbox')?.getAttribute('aria-modal'),
    externalLinksMissingRel: Array.from(document.querySelectorAll('a[target="_blank"]')).filter(
      (a) => !/(noopener|noreferrer)/.test(a.getAttribute('rel') || '')
    ).length,
  };
});

// Scroll through to trigger lazy images, reveals.
await scrollThrough(page);
await page.waitForTimeout(600);
await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true });

report.checks.imagesAfterScroll = await page.evaluate(() => {
  const images = Array.from(document.querySelectorAll('img'));
  const broken = images
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => ({ src: img.getAttribute('src'), alt: img.getAttribute('alt') }));
  const noAlt = images.filter((img) => !img.hasAttribute('alt')).map((img) => img.getAttribute('src'));
  return { total: images.length, broken, noAlt };
});

report.checks.anchors = await page.evaluate(() => {
  const bad = [];
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (id && !document.getElementById(id)) bad.push(a.getAttribute('href'));
  });
  return { bad };
});

report.checks.reveals = await page.evaluate(() => {
  const all = Array.from(document.querySelectorAll('[data-reveal]'));
  return { total: all.length, hidden: all.filter((el) => !el.classList.contains('is-visible')).length };
});

await page.evaluate(() => window.scrollTo({ top: document.getElementById('sanctuary').offsetTop + 120, behavior: 'instant' }));
await page.waitForTimeout(450);
report.checks.navActive = await page.evaluate(() => {
  const active = Array.from(document.querySelectorAll('.nav-link.is-active'));
  return {
    activeCount: active.length,
    activeLabel: active.map((el) => el.textContent.trim()),
    ariaCurrent: active.map((el) => el.getAttribute('aria-current')),
    progress: document.querySelector('#scroll-progress-bar')?.style.transform,
    toTopVisible: !document.querySelector('#to-top')?.hidden,
    scrollY: Math.round(window.scrollY),
    sanctuaryTop: Math.round(document.getElementById('sanctuary').offsetTop),
  };
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);

report.checks.typography = await page.evaluate(() => {
  const pick = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return null;
    const cs = getComputedStyle(el);
    return { fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, lineHeight: cs.lineHeight, color: cs.color };
  };
  return {
    heroTitle: pick('.hero__title'),
    sectionTitle: pick('.section-title'),
    body: pick('.apostle__text p'),
    nav: pick('.nav-link'),
    kicker: pick('.kicker'),
    button: pick('.button--gold'),
    artTitle: pick('.art-card__title'),
    artArtist: pick('.art-card__artist'),
    footerLegal: pick('.footer__legal p'),
  };
});

report.checks.overflow = await page.evaluate(() => {
  const docWidth = document.documentElement.scrollWidth;
  const winWidth = window.innerWidth;
  const offenders = [];
  if (docWidth > winWidth + 1) {
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > winWidth + 2 || r.left < -2)) {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed' && style.position !== 'absolute') {
          offenders.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), left: Math.round(r.left), right: Math.round(r.right) });
        }
      }
    });
  }
  return { docWidth, winWidth, offenders: offenders.slice(0, 20) };
});

// Gallery filter checks
const filterCounts = await page.evaluate(() => {
  const cards = Array.from(document.querySelectorAll('.art-card'));
  return {
    all: cards.length,
    official: cards.filter((c) => c.dataset.category === 'official').length,
    skin: cards.filter((c) => c.dataset.category === 'skin').length,
    fanart: cards.filter((c) => c.dataset.category === 'fanart').length,
  };
});
await page.click('.filter-btn[data-filter="fanart"]');
await page.waitForTimeout(500);
const fanartVisible = await page.evaluate(() => Array.from(document.querySelectorAll('.art-card')).filter((c) => !c.hidden).length);
await page.click('.filter-btn[data-filter="official"]');
await page.waitForTimeout(500);
const officialVisible = await page.evaluate(() => Array.from(document.querySelectorAll('.art-card')).filter((c) => !c.hidden).length);
await page.click('.filter-btn[data-filter="all"]');
await page.waitForTimeout(500);
const allVisible = await page.evaluate(() => Array.from(document.querySelectorAll('.art-card')).filter((c) => !c.hidden).length);

report.checks.galleryFilters = { filterCounts, fanartVisible, officialVisible, allVisible };

// Lightbox checks — open from a real click so focus restoration is tested.
const firstCardButton = page.locator('.art-card__btn').first();
await firstCardButton.scrollIntoViewIfNeeded();
await firstCardButton.click();
await page.waitForTimeout(900);
report.checks.lightboxOpen = await page.evaluate(() => {
  const lb = document.querySelector('#lightbox');
  const img = document.querySelector('#lightbox-img');
  return {
    hidden: lb.hidden,
    title: document.querySelector('#lightbox-title')?.textContent,
    count: document.querySelector('#lightbox-count')?.textContent,
    imgLoaded: img.complete && img.naturalWidth > 0,
    bodyLocked: document.body.classList.contains('lightbox-open'),
    focused: document.activeElement?.id || document.activeElement?.className,
    stripCount: document.querySelectorAll('.lightbox__thumb').length,
    ariaModal: lb.getAttribute('aria-modal'),
    role: lb.getAttribute('role'),
    announcer: document.querySelector('#lightbox-announcer')?.textContent,
    sourceVisible: !document.querySelector('#lightbox-source')?.hidden,
    postVisible: !document.querySelector('#lightbox-post')?.hidden,
  };
});
await page.screenshot({ path: path.join(outDir, 'desktop-lightbox.png') });
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(500);
const afterRight = await page.evaluate(() => ({
  title: document.querySelector('#lightbox-title')?.textContent,
  count: document.querySelector('#lightbox-count')?.textContent,
  announcer: document.querySelector('#lightbox-announcer')?.textContent,
  imgLoaded: (() => {
    const img = document.querySelector('#lightbox-img');
    return img.complete && img.naturalWidth > 0;
  })(),
}));
await page.keyboard.press('End');
await page.waitForTimeout(500);
const afterEnd = await page.evaluate(() => ({
  title: document.querySelector('#lightbox-title')?.textContent,
  count: document.querySelector('#lightbox-count')?.textContent,
}));
await page.keyboard.press('Home');
await page.waitForTimeout(500);
const afterHome = await page.evaluate(() => ({
  title: document.querySelector('#lightbox-title')?.textContent,
  count: document.querySelector('#lightbox-count')?.textContent,
}));
await page.keyboard.press('Escape');
await page.waitForTimeout(400);
const afterEscape = await page.evaluate(() => ({
  hidden: document.querySelector('#lightbox').hidden,
  bodyLocked: document.body.classList.contains('lightbox-open'),
  focusedClass: document.activeElement?.className || document.activeElement?.tagName,
  focusRestoredToCard: Boolean(document.activeElement?.classList?.contains('art-card__btn')),
}));
report.checks.lightboxNav = { afterRight, afterEnd, afterHome, afterEscape };

// Lightbox count respects the active filter (should show 11 fan-art works).
await page.click('.filter-btn[data-filter="fanart"]');
await page.waitForTimeout(550);
await page.locator('.art-card:not([hidden]) .art-card__btn').first().click();
await page.waitForTimeout(800);
report.checks.lightboxFiltered = await page.evaluate(() => ({
  count: document.querySelector('#lightbox-count')?.textContent,
  stripCount: document.querySelectorAll('.lightbox__thumb').length,
  title: document.querySelector('#lightbox-title')?.textContent,
  postVisible: !document.querySelector('#lightbox-post')?.hidden,
  sourceVisible: !document.querySelector('#lightbox-source')?.hidden,
}));
await page.keyboard.press('Escape');
await page.waitForTimeout(350);
await page.click('.filter-btn[data-filter="all"]');
await page.waitForTimeout(500);

// Candle altar checks
await page.evaluate(() => document.querySelector('.candle')?.click());
await page.waitForTimeout(500);
const afterOne = await page.evaluate(() => ({
  count: document.querySelector('#candle-count')?.textContent,
  status: document.querySelector('#altar-status')?.textContent,
  pressed: document.querySelector('.candle')?.getAttribute('aria-pressed'),
  isLit: document.querySelector('.candle')?.classList.contains('is-lit'),
}));
await page.click('#light-next');
await page.waitForTimeout(300);
const afterNext = await page.evaluate(() => document.querySelector('#candle-count')?.textContent);
// Light the rest by clicking candles directly
await page.evaluate(() => {
  document.querySelectorAll('.candle').forEach((c) => {
    if (!c.classList.contains('is-lit')) c.click();
  });
});
await page.waitForTimeout(700);
const afterFull = await page.evaluate(() => ({
  count: document.querySelector('#candle-count')?.textContent,
  status: document.querySelector('#altar-status')?.textContent,
  full: document.querySelector('#altar')?.classList.contains('is-full'),
  nextDisabled: document.querySelector('#light-next')?.disabled,
  stored: localStorage.getItem('flandre-sanctuary-candles-v2'),
}));
await page.screenshot({ path: path.join(outDir, 'desktop-altar-full.png') });
await page.click('#reset-altar');
await page.waitForTimeout(350);
const afterReset = await page.evaluate(() => ({
  count: document.querySelector('#candle-count')?.textContent,
  status: document.querySelector('#altar-status')?.textContent,
  stored: localStorage.getItem('flandre-sanctuary-candles-v2'),
}));
report.checks.altar = { afterOne, afterNext, afterFull, afterReset };

// Sound toggle checks
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);
const audioAvailable = await page.evaluate(() => typeof (window.AudioContext || window.webkitAudioContext) === 'function');
await page.click('#sound-toggle');
await page.waitForTimeout(700);
const soundOn = await page.evaluate(() => ({
  pressed: document.querySelector('#sound-toggle')?.getAttribute('aria-pressed'),
  cls: document.querySelector('#sound-toggle')?.className,
  label: document.querySelector('#sound-toggle-label')?.textContent,
  labelAria: document.querySelector('#sound-toggle')?.getAttribute('aria-label'),
}));
await page.click('#sound-toggle');
await page.waitForTimeout(500);
const soundOff = await page.evaluate(() => ({
  pressed: document.querySelector('#sound-toggle')?.getAttribute('aria-pressed'),
  label: document.querySelector('#sound-toggle-label')?.textContent,
}));
report.checks.sound = { audioAvailable, soundOn, soundOff };

// Count computed contrast-relevant colors via axe-like simple check not included; report key colors.
report.checks.colors = await page.evaluate(() => {
  const sels = ['.section-lede', '.section-lede--ink', '.art-card__artist', '.gallery-credit', '.footer__legal p', '.footer__bottom', '.sources__desc', '.vow__source', '.lightbox__hint', '.facts__note', '.tenets p'];
  return sels.map((sel) => {
    const el = document.querySelector(sel);
    if (!el) return { sel, missing: true };
    const cs = getComputedStyle(el);
    return { sel, color: cs.color, background: cs.backgroundColor, fontSize: cs.fontSize };
  });
});

report.checks.contrast = await page.evaluate(() => {
  const parse = (value) => {
    const m = String(value).match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(',').map((v) => parseFloat(v.trim()));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const hex = (h) => {
    const n = parseInt(h.replace('#', ''), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  };
  const blend = (fg, bg) => {
    const a = fg.a == null ? 1 : fg.a;
    return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a), a: 1 };
  };
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const ratio = (a, b) => {
    const la = lum(a);
    const lb = lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  const pairs = [
    ['section lede (dark)', '.section-lede', '#0c0b10'],
    ['section lede (paper)', '.section-lede--ink', '#eee5d3'],
    ['gallery artist', '.art-card__artist', '#fbf7ee'],
    ['gallery credit', '.gallery-credit', '#f2eadb'],
    ['gallery bar note', '.gallery-bar__note', '#f2eadb'],
    ['gallery index/category', '.art-card__meta', '#fbf7ee'],
    ['gallery category', '.art-card__cat', '#fbf7ee'],
    ['footer legal', '.footer__legal p', '#050608'],
    ['footer bottom', '.footer__bottom', '#050608'],
    ['sources description', '.sources__desc', '#0a0a0e'],
    ['vow source note', '.vow__source', '#0a0a0e'],
    ['lightbox hint', '.lightbox__hint', '#030406'],
    ['facts note', '.facts__note', '#090a0d'],
    ['tenets body', '.tenets p', '#0a0a0e'],
    ['footer nav', '.footer__nav a', '#050608'],
    ['footer colophon', '.footer__colophon', '#050608'],
    ['brand subtitle', '.brand__sub', '#07080a'],
    ['timeline body', '.timeline__body p', '#0b0b10'],
    ['noscript note', '.noscript-note', '#eee5d3'],
  ];
  return pairs.map(([label, sel, bgHex]) => {
    const el = document.querySelector(sel);
    if (!el) return { label, sel, missing: true };
    const fg = parse(getComputedStyle(el).color);
    const bg = hex(bgHex);
    if (!fg) return { label, sel, color: getComputedStyle(el).color, missing: true };
    const ratioValue = ratio(blend(fg, bg), bg);
    return { label, sel, ratio: Math.round(ratioValue * 100) / 100, passAA: ratioValue >= 4.5, fontSize: getComputedStyle(el).fontSize, color: getComputedStyle(el).color };
  });
});

await desktop.close();

/* ------------------------------ Mobile ------------------------------ */
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'en-US',
  colorScheme: 'dark',
});
const mpage = await mobile.newPage();
attach(mpage, 'mobile');
await mpage.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
await mpage.evaluate(() => document.fonts.ready);
await mpage.waitForTimeout(1200);
await mpage.screenshot({ path: path.join(outDir, 'mobile-hero.png') });
report.metrics.mobile = await mpage.evaluate(() => {
  const r = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.x), y: Math.round(b.y), width: Math.round(b.width), height: Math.round(b.height) };
  };
  return {
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    scrollHeight: document.documentElement.scrollHeight,
    heroTitle: r('.hero__title'),
    heroContent: r('.hero__content'),
    heroImg: r('.hero__img'),
    menuToggle: r('#menu-toggle'),
    primaryNavDisplay: getComputedStyle(document.querySelector('.primary-nav')).display,
  };
});
await scrollThrough(mpage);
await mpage.waitForTimeout(500);
await mpage.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true });
report.checks.mobileOverflow = await mpage.evaluate(() => {
  const docWidth = document.documentElement.scrollWidth;
  const winWidth = window.innerWidth;
  const offenders = [];
  if (docWidth > winWidth + 1) {
    document.querySelectorAll('body *').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width > 0 && (b.right > winWidth + 2 || b.left < -2)) {
        const style = getComputedStyle(el);
        if (style.position !== 'fixed' && style.position !== 'absolute') {
          offenders.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), left: Math.round(b.left), right: Math.round(b.right) });
        }
      }
    });
  }
  return { docWidth, winWidth, offenders: offenders.slice(0, 20) };
});
await mpage.evaluate(() => window.scrollTo(0, 0));
await mpage.waitForTimeout(300);
await mpage.click('#menu-toggle');
await mpage.waitForTimeout(450);
const menuOpen = await mpage.evaluate(() => ({
  hidden: document.querySelector('#mobile-menu').hidden,
  open: document.querySelector('#mobile-menu').classList.contains('is-open'),
  expanded: document.querySelector('#menu-toggle').getAttribute('aria-expanded'),
  focused: document.activeElement?.textContent?.trim().slice(0, 40),
  bodyLocked: document.body.classList.contains('menu-open'),
  menuHeight: document.querySelector('#mobile-menu').getBoundingClientRect().height,
  viewportHeight: window.innerHeight,
}));
await mpage.screenshot({ path: path.join(outDir, 'mobile-menu.png') });
await mpage.keyboard.press('Escape');
await mpage.waitForTimeout(500);
const menuClosed = await mpage.evaluate(() => ({
  hidden: document.querySelector('#mobile-menu').hidden,
  expanded: document.querySelector('#menu-toggle').getAttribute('aria-expanded'),
  bodyLocked: document.body.classList.contains('menu-open'),
  focused: document.activeElement?.id,
}));
report.checks.mobileMenu = { menuOpen, menuClosed };

// Mobile lightbox
await mpage.evaluate(() => document.querySelector('.art-card__btn').click());
await mpage.waitForTimeout(800);
report.checks.mobileLightbox = await mpage.evaluate(() => {
  const lb = document.querySelector('#lightbox');
  const stage = document.querySelector('.lightbox__stage').getBoundingClientRect();
  const img = document.querySelector('#lightbox-img');
  return {
    hidden: lb.hidden,
    stage: { x: Math.round(stage.x), y: Math.round(stage.y), width: Math.round(stage.width), height: Math.round(stage.height) },
    viewport: { width: window.innerWidth, height: window.innerHeight },
    imgLoaded: img.complete && img.naturalWidth > 0,
    captionHeight: Math.round(document.querySelector('.lightbox__caption').getBoundingClientRect().height),
  };
});
await mpage.screenshot({ path: path.join(outDir, 'mobile-lightbox.png') });
await mpage.keyboard.press('Escape');
await mpage.waitForTimeout(300);

await mobile.close();

/* ------------------------------ Tablet ------------------------------ */
const tablet = await browser.newContext({ viewport: { width: 834, height: 1112 }, deviceScaleFactor: 1, locale: 'en-US', colorScheme: 'dark' });
const tpage = await tablet.newPage();
attach(tpage, 'tablet');
await tpage.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
await tpage.evaluate(() => document.fonts.ready);
await tpage.waitForTimeout(1000);
await scrollThrough(tpage);
await tpage.waitForTimeout(400);
await tpage.screenshot({ path: path.join(outDir, 'tablet-full.png'), fullPage: true });
report.metrics.tablet = await tpage.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  primaryNavDisplay: getComputedStyle(document.querySelector('.primary-nav')).display,
  menuToggleDisplay: getComputedStyle(document.querySelector('#menu-toggle')).display,
  galleryColumns: getComputedStyle(document.querySelector('.gallery-grid')).columnCount,
  altarColumns: getComputedStyle(document.querySelector('.altar__candles')).gridTemplateColumns.split(' ').length,
}));
await tablet.close();

/* ------------------------------ 320px ------------------------------ */
const small = await browser.newContext({
  viewport: { width: 320, height: 720 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'en-US',
  colorScheme: 'dark',
});
const spage = await small.newPage();
attach(spage, 'small-320');
await spage.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
await spage.evaluate(() => document.fonts.ready);
await spage.waitForTimeout(1000);
await spage.screenshot({ path: path.join(outDir, 'mobile-320-hero.png') });
report.metrics.small320 = await spage.evaluate(() => {
  const title = document.querySelector('.hero__title');
  const hero = document.querySelector('.hero')?.getBoundingClientRect();
  const img = document.querySelector('.hero__img')?.getBoundingClientRect();
  const content = document.querySelector('.hero__content')?.getBoundingClientRect();
  const t = title?.getBoundingClientRect();
  return {
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    heroTitle: t ? { x: Math.round(t.x), width: Math.round(t.width), height: Math.round(t.height), scrollWidth: title.scrollWidth, clientWidth: title.clientWidth } : null,
    heroTitleFits: title ? title.scrollWidth <= title.clientWidth + 1 : null,
    heroContent: content ? { x: Math.round(content.x), width: Math.round(content.width) } : null,
    heroCover: hero && img ? img.top <= hero.top + 1 && img.bottom >= hero.bottom - 1 && img.left <= hero.left + 1 && img.right >= hero.right - 1 : null,
    menuToggle: (() => {
      const r = document.querySelector('#menu-toggle')?.getBoundingClientRect();
      return r ? { x: Math.round(r.x), width: Math.round(r.width) } : null;
    })(),
  };
});
await spage.evaluate(() => document.querySelector('.art-card__btn')?.click());
await spage.waitForTimeout(700);
report.checks.smallLightbox = await spage.evaluate(() => ({
  hidden: document.querySelector('#lightbox').hidden,
  stage: (() => {
    const r = document.querySelector('.lightbox__stage').getBoundingClientRect();
    return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
  })(),
  viewport: { width: window.innerWidth, height: window.innerHeight },
  imgLoaded: (() => {
    const img = document.querySelector('#lightbox-img');
    return img.complete && img.naturalWidth > 0;
  })(),
}));
await spage.keyboard.press('Escape');
await small.close();

/* ------------------------------ Reduced motion ------------------------------ */
const reduced = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce', locale: 'en-US', colorScheme: 'dark' });
const rpage = await reduced.newPage();
attach(rpage, 'reduced-motion');
await rpage.goto(baseURL, { waitUntil: 'networkidle', timeout: 60000 });
await rpage.waitForTimeout(1000);
report.checks.reducedMotion = await rpage.evaluate(() => ({
  altarReducedVisible: !document.querySelector('#altar-reduced')?.hidden,
  altarReducedText: document.querySelector('#altar-reduced')?.textContent.trim(),
  revealsHidden: Array.from(document.querySelectorAll('[data-reveal]')).filter((el) => getComputedStyle(el).opacity === '0').length,
  motes: document.querySelectorAll('.mote').length,
  heroMediaTransform: getComputedStyle(document.querySelector('.hero__media')).transform,
  marqueeAnimation: getComputedStyle(document.querySelector('.marquee__track')).animationName,
}));
await reduced.close();

/* ------------------------------ JS failure ------------------------------ */
const jsfail = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: 'en-US',
  colorScheme: 'dark',
});
await jsfail.route('**/app.js', (route) => route.abort());
const fpage = await jsfail.newPage();
attach(fpage, 'js-failure');
await fpage.goto(baseURL, { waitUntil: 'load', timeout: 60000 });
await fpage.waitForTimeout(3300);
await fpage.screenshot({ path: path.join(outDir, 'js-failure-mobile.png') });
report.checks.jsFailure = await fpage.evaluate(() => ({
  htmlClass: document.documentElement.className,
  hasNoJsClass: document.documentElement.classList.contains('no-js'),
  hasJsClass: document.documentElement.classList.contains('js'),
  revealOpacity: getComputedStyle(document.querySelector('.section-head[data-reveal]')).opacity,
  galleryVisible: Array.from(document.querySelectorAll('.art-card')).filter((el) => el.getBoundingClientRect().height > 0).length,
  filtersDisplay: getComputedStyle(document.querySelector('.filters')).display,
  galleryBarDisplay: getComputedStyle(document.querySelector('.gallery-bar')).display,
  primaryNavDisplay: getComputedStyle(document.querySelector('.primary-nav')).display,
  menuToggleDisplay: getComputedStyle(document.querySelector('#menu-toggle')).display,
  staticCandleDisplay: getComputedStyle(document.querySelector('.altar__static-candle')).display,
  altarCandlesDisplay: getComputedStyle(document.querySelector('.altar__candles')).display,
  headerPosition: getComputedStyle(document.querySelector('.site-header')).position,
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
await jsfail.close();

/* ------------------------------ No JS ------------------------------ */
const nojs = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false, locale: 'en-US', colorScheme: 'dark' });
const npage = await nojs.newPage();
await npage.goto(baseURL, { waitUntil: 'load', timeout: 60000 });
await npage.waitForTimeout(1000);
await npage.screenshot({ path: path.join(outDir, 'nojs-hero.png') });
report.checks.noJs = {
  galleryCards: await npage.locator('.art-card').count(),
  visibleCards: await npage.locator('.art-card:visible').count(),
  credits: await npage.locator('.credits__item').count(),
  primaryNavVisible: await npage.locator('.primary-nav').isVisible(),
  filtersVisible: await npage.locator('.filters').isVisible(),
  galleryBarVisible: await npage.locator('.gallery-bar').isVisible(),
  staticCandleVisible: await npage.locator('.altar__static-candle').isVisible(),
  altarCandlesVisible: await npage.locator('.altar__candles').isVisible(),
  menuToggleVisible: await npage.locator('#menu-toggle').isVisible(),
  classes: await npage.locator('html').getAttribute('class'),
};
await nojs.close();

/* ------------------------------ file:// double-click path ------------------------------ */
const fileCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', colorScheme: 'dark' });
const filePage = await fileCtx.newPage();
attach(filePage, 'file-url');
await filePage.goto('file:///D:/deepseek/flandre/index.html', { waitUntil: 'load', timeout: 60000 });
await filePage.evaluate(() => document.fonts.ready);
await filePage.waitForTimeout(1300);
report.checks.fileUrl = await filePage.evaluate(() => {
  const images = Array.from(document.querySelectorAll('img'));
  return {
    title: document.title,
    cards: document.querySelectorAll('.art-card').length,
    creditItems: document.querySelectorAll('.credits__item').length,
    fonts: {
      cinzelDecorative: document.fonts.check('700 32px "Cinzel Decorative"'),
      cormorant: document.fonts.check('500 24px "Cormorant Garamond"'),
      manrope: document.fonts.check('600 16px "Manrope"'),
    },
    brokenImages: images.filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.getAttribute('src')).slice(0, 10),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    stylesLoaded: getComputedStyle(document.querySelector('.hero')).position,
  };
});
await filePage.locator('.art-card__btn').first().scrollIntoViewIfNeeded();
await filePage.locator('.art-card__btn').first().click();
await filePage.waitForTimeout(900);
report.checks.fileLightbox = await filePage.evaluate(() => ({
  hidden: document.querySelector('#lightbox').hidden,
  imgLoaded: (() => {
    const img = document.querySelector('#lightbox-img');
    return img.complete && img.naturalWidth > 0;
  })(),
}));
await filePage.keyboard.press('Escape');
await filePage.waitForTimeout(300);
await filePage.evaluate(() => document.querySelector('.candle')?.click());
await filePage.waitForTimeout(400);
report.checks.fileAltar = await filePage.evaluate(() => ({
  count: document.querySelector('#candle-count')?.textContent,
  stored: (() => {
    try {
      return localStorage.getItem('flandre-sanctuary-candles-v2');
    } catch (error) {
      return 'storage-error';
    }
  })(),
}));
await fileCtx.close();

await browser.close();
server.close();

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

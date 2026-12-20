// Builds data/gallery.json and research/credits.md from research/asset-plan.json
// and the dimensions/byte sizes recorded by research/process-images.ps1.
//
// Run from anywhere:  node research/build-manifest.cjs
// Output is UTF-8 without BOM. Slugs, titles and attributions are copied verbatim
// from asset-plan.json and are never rewritten here.
'use strict';

const fs = require('fs');
const path = require('path');

const researchDir = __dirname;
const projectRoot = path.resolve(researchDir, '..');
const planPath = path.join(researchDir, 'asset-plan.json');
const processedPath = path.join(researchDir, 'processed-images.json');
const galleryPath = path.join(projectRoot, 'data', 'gallery.json');
const creditsPath = path.join(researchDir, 'credits.md');

function fail(message) {
  throw new Error('[build-manifest] ' + message);
}

function readJson(file) {
  // Tolerate a UTF-8 BOM: asset-plan.json is hand-edited by the lead and may carry one.
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  return JSON.parse(text);
}

function abs(rel) {
  return path.join(projectRoot, ...rel.split('/'));
}

function assertFile(rel, label) {
  const file = abs(rel);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    fail(`${label} not found on disk: ${rel}`);
  }
  return file;
}

function mdCell(value) {
  return String(value).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

function postLink(postUrl) {
  if (!postUrl) return '—';
  const safebooru = /^https?:\/\/safebooru\.donmai\.us\/posts\/(\d+)/i.exec(postUrl);
  if (safebooru) return `[Safebooru #${safebooru[1]}](${postUrl})`;
  const danbooru = /^https?:\/\/(?:danbooru\.donmai\.us|danbooru\.donmai\.us)\/posts\/(\d+)/i.exec(postUrl);
  if (danbooru) return `[Danbooru #${danbooru[1]}](${postUrl})`;
  const id = /\/posts\/(\d+)/.exec(postUrl);
  return `[Post${id ? ' #' + id[1] : ''}](${postUrl})`;
}

const plan = readJson(planPath);
const processed = readJson(processedPath);

if (!plan.hero || !plan.featured || !Array.isArray(plan.items)) {
  fail('asset-plan.json must contain hero, featured and items.');
}
if (plan.items.length !== 20) fail(`expected 20 items in asset-plan.json, got ${plan.items.length}`);
if (!processed.hero || !processed.featured || !Array.isArray(processed.items)) {
  fail('processed-images.json is missing hero/featured/items; run research/process-images.ps1 first.');
}
if (processed.items.length !== plan.items.length) fail('processed-images.json item count differs from asset-plan.json.');

const procItems = new Map(processed.items.map((it) => [it.slug, it]));
const planSlugs = plan.items.map((it) => it.slug);
const procSlugs = processed.items.map((it) => it.slug);
if (JSON.stringify(planSlugs) !== JSON.stringify(procSlugs)) {
  fail('processed-images.json is out of sync with asset-plan.json (slug order mismatch). Re-run research/process-images.ps1.');
}

// ---- Item entries ---------------------------------------------------------------
const items = plan.items.map((p) => {
  const proc = procItems.get(p.slug);
  if (!proc) fail(`no processed image data for slug "${p.slug}"`);
  if (proc.raw !== p.raw) fail(`raw mismatch for "${p.slug}": plan ${p.raw}, processed ${proc.raw}`);
  if (!proc.full || !proc.thumb) fail(`processed data for "${p.slug}" lacks full/thumb sizes.`);

  const full = `assets/images/full/${p.slug}.jpg`;
  const thumb = `assets/images/thumbs/${p.slug}.jpg`;
  const fullFile = assertFile(full, `full image for "${p.slug}"`);
  const thumbFile = assertFile(thumb, `thumb image for "${p.slug}"`);
  if (fs.statSync(fullFile).size !== proc.full.bytes) fail(`full file size changed on disk for "${p.slug}" since processing; re-run the pipeline.`);
  if (fs.statSync(thumbFile).size !== proc.thumb.bytes) fail(`thumb file size changed on disk for "${p.slug}" since processing; re-run the pipeline.`);

  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    artist: p.artist,
    sourceLabel: p.sourceLabel,
    sourceUrl: p.sourceUrl,
    postUrl: p.postUrl || null,
    alt: p.alt,
    caption: p.caption,
    full,
    thumb,
    width: proc.full.width,
    height: proc.full.height,
  };
});

// ---- Hero ------------------------------------------------------------------------
const heroPlan = plan.hero;
const heroProc = processed.hero;
const heroItem = plan.items.find((it) => it.raw === heroPlan.raw);
for (const rel of ['assets/images/hero.jpg', 'assets/images/hero-mobile.jpg', 'assets/images/og.jpg']) {
  assertFile(rel, 'hero asset');
}
if (heroProc.hero.width !== heroPlan.fullWidth) fail(`hero width ${heroProc.hero.width} != plan fullWidth ${heroPlan.fullWidth}`);
if (heroProc.mobile.width !== heroPlan.mobileWidth) fail(`hero-mobile width ${heroProc.mobile.width} != plan mobileWidth ${heroPlan.mobileWidth}`);
if (heroProc.og.width !== 1200 || heroProc.og.height !== 630) fail(`og.jpg is ${heroProc.og.width}x${heroProc.og.height}, expected 1200x630`);

const hero = {
  src: 'assets/images/hero.jpg',
  mobileSrc: 'assets/images/hero-mobile.jpg',
  ogSrc: 'assets/images/og.jpg',
  title: heroPlan.title,
  artist: heroPlan.artist,
  sourceLabel: heroPlan.sourceLabel,
  sourceUrl: heroPlan.sourceUrl,
  postUrl: heroPlan.postUrl || null,
  width: heroProc.hero.width,
  height: heroProc.hero.height,
  mobileWidth: heroProc.mobile.width,
  mobileHeight: heroProc.mobile.height,
  ogWidth: heroProc.og.width,
  ogHeight: heroProc.og.height,
  alt: heroItem ? heroItem.alt : `Fan illustration of Flandre by ${heroPlan.artist}.`,
  caption: heroItem ? heroItem.caption : null,
};

// ---- Featured --------------------------------------------------------------------
const featPlan = plan.featured;
const featProc = processed.featured;
assertFile('assets/images/featured-skin.jpg', 'featured asset');
const featItem = plan.items.find((it) => it.raw === featPlan.raw);
if (featProc.height > 1500) fail(`featured-skin.jpg is ${featProc.height}px tall, max is 1500`);

const featured = {
  src: 'assets/images/featured-skin.jpg',
  title: featPlan.title,
  artist: featPlan.artist,
  sourceLabel: featPlan.sourceLabel,
  sourceUrl: featPlan.sourceUrl,
  width: featProc.width,
  height: featProc.height,
  alt: featItem ? featItem.alt : `Official skin artwork of Flandre by ${featPlan.artist}.`,
  caption: featItem ? featItem.caption : null,
};

const manifest = { hero, featured, items };

// Sanity: required keys, plan fidelity, unique slugs.
const requiredItemKeys = ['slug', 'title', 'category', 'artist', 'sourceLabel', 'sourceUrl', 'postUrl', 'alt', 'caption', 'full', 'thumb', 'width', 'height'];
const seen = new Set();
for (const item of items) {
  for (const key of requiredItemKeys) {
    if (!(key in item)) fail(`item "${item.slug}" is missing required key "${key}"`);
  }
  if (seen.has(item.slug)) fail(`duplicate slug "${item.slug}"`);
  seen.add(item.slug);
  if (!Number.isInteger(item.width) || !Number.isInteger(item.height) || item.width <= 0 || item.height <= 0) {
    fail(`bad dimensions for "${item.slug}"`);
  }
  if (Math.max(item.width, item.height) > 1600) fail(`full image for "${item.slug}" exceeds 1600 px: ${item.width}x${item.height}`);
  if (Math.max(item.width, item.height) < 1600 && item.width < 1600 && item.height < 1600) {
    // Allowed: raw was smaller than 1600 and was not upscaled. Just record which ones.
  }
}
for (const key of ['src', 'mobileSrc', 'ogSrc', 'title', 'artist', 'sourceLabel', 'sourceUrl', 'postUrl', 'width', 'height']) {
  if (!(key in hero)) fail(`hero is missing required key "${key}"`);
}
for (const key of ['src', 'title', 'artist', 'sourceLabel', 'sourceUrl', 'width', 'height']) {
  if (!(key in featured)) fail(`featured is missing required key "${key}"`);
}

// ---- Write gallery.json ----------------------------------------------------------
const jsonText = JSON.stringify(manifest, null, 2) + '\n';
fs.mkdirSync(path.dirname(galleryPath), { recursive: true });
fs.writeFileSync(galleryPath, jsonText, 'utf8');
// Round-trip check: parse what we actually wrote, byte-for-byte.
const written = fs.readFileSync(galleryPath);
if (written[0] === 0xef && written[1] === 0xbb && written[2] === 0xbf) fail('gallery.json has a UTF-8 BOM');
const parsed = JSON.parse(written.toString('utf8'));
if (JSON.stringify(parsed) !== JSON.stringify(manifest)) fail('gallery.json round-trip mismatch');

// ---- Write credits.md ------------------------------------------------------------
const officialItems = items.filter((it) => it.category === 'official' || it.category === 'skin');
const fanItems = items.filter((it) => it.category === 'fanart');
const catLabel = (c) => ({ official: 'Official art', skin: 'Skin', fanart: 'Fan art' }[c] || c);

function creditsTable(rows, startIndex) {
  const lines = [
    '| # | Title | Artist | Type | Source | Post |',
    '|---:|---|---|---|---|---|',
  ];
  rows.forEach((it, i) => {
    lines.push(
      `| ${startIndex + i} | **${mdCell(it.title)}** (\`${it.slug}\`) | ${mdCell(it.artist)} | ${catLabel(it.category)} | [${mdCell(it.sourceLabel)}](${it.sourceUrl}) | ${postLink(it.postUrl)} |`
    );
  });
  return lines.join('\n');
}

const credits = [
  '# Image Credits',
  '',
  '*Flandre — The Apostle at Rest* is a non-commercial fan shrine. Every image in the gallery is the work of its original artist or rights holder, reproduced here with credit and a link to the original source. Images are stored locally as compressed derivatives; the gallery follows the order below.',
  '',
  '## Official art',
  '',
  '© Manjuu / Yongshi / Yostar; Azur Lane is a trademark of its owners.',
  '',
  'Official character artwork, skins and promotional visuals are shown for identification, commentary and fan appreciation. All rights in these works remain with Manjuu, Yongshi, Yostar and their licensors; this site claims no ownership over them.',
  '',
  '## Fan art',
  '',
  'Each fan work belongs to its artist; shown non-commercially with credit.',
  '',
  'Fan illustrations are linked to the original post on Pixiv or X and, where available, to a Safebooru mirror. If you are an artist and would like a work removed or a credit corrected, please get in touch with the site maintainer.',
  '',
  '## Official art & skins',
  '',
  creditsTable(officialItems, 1),
  '',
  '## Fan art',
  '',
  creditsTable(fanItems, officialItems.length + 1),
  '',
  'The slug in parentheses after each title names the local files: `assets/images/full/<slug>.jpg` and `assets/images/thumbs/<slug>.jpg`.',
  '',
  '## Derived images',
  '',
  `- \`assets/images/hero.jpg\`, \`assets/images/hero-mobile.jpg\` and \`assets/images/og.jpg\` are resized/cropped derivatives of **${heroPlan.title}** by ${heroPlan.artist} ([${heroPlan.sourceLabel}](${heroPlan.sourceUrl}), ${postLink(heroPlan.postUrl)}). The social-share image is a centre crop of the hero framing.`,
  `- \`assets/images/featured-skin.jpg\` is a re-encoded derivative (same 1000x1500 framing, capped at 1500 px tall) of **${featPlan.title}** by ${featPlan.artist} ([${featPlan.sourceLabel}](${featPlan.sourceUrl})).`,
  '- Gallery `full/` and `thumbs/` files are aspect-preserving downscales of their listed sources (or native-size re-encodes where the source is already within the size limit); no gallery image is cropped. Transparent PNG areas, if any, were flattened onto the site\'s warm cream background (`#f5f0e6`).',
  '',
  '## Fan-project disclaimer',
  '',
  'This is an unofficial, non-commercial fan project. It is not affiliated with, sponsored by, or endorsed by Manjuu, Yongshi, Yostar, or any other rights holder. Azur Lane, Flandre, and all related names, characters, artwork, logos and trademarks are the property of their respective owners. All artwork is reproduced for fan appreciation and commentary; no copyright infringement is intended. All trademarks belong to their owners.',
  '',
].join('\n');

fs.writeFileSync(creditsPath, credits, 'utf8');
const creditsBytes = fs.readFileSync(creditsPath);
if (creditsBytes[0] === 0xef && creditsBytes[1] === 0xbb && creditsBytes[2] === 0xbf) fail('credits.md has a UTF-8 BOM');

// ---- Console summary -------------------------------------------------------------
const fullTotal = items.reduce((s, it) => s + fs.statSync(abs(it.full)).size, 0);
const thumbTotal = items.reduce((s, it) => s + fs.statSync(abs(it.thumb)).size, 0);
console.log('[build-manifest] wrote', path.relative(projectRoot, galleryPath), `(${written.length} bytes)`);
console.log('[build-manifest] wrote', path.relative(projectRoot, creditsPath), `(${creditsBytes.length} bytes)`);
console.log(`[build-manifest] items=${items.length} (official=${officialItems.length}, fanart=${fanItems.length}); full=${fullTotal} B; thumbs=${thumbTotal} B`);
console.log(`[build-manifest] hero=${hero.width}x${hero.height} mobile=${hero.mobileWidth}x${hero.mobileHeight} og=${hero.ogWidth}x${hero.ogHeight}; featured=${featured.width}x${featured.height}`);

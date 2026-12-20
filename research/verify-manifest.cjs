// Independently verifies data/gallery.json and research/credits.md.
// - JSON.parse round-trip, UTF-8 without BOM
// - plan fidelity: slugs, order, titles, categories, artists, sources, alts, captions
// - every referenced image exists and its real JPEG dimensions match the manifest
// - budget / dimension rules (full <= 1600 px & <= 900 KB, thumb <= 720 px & <= 250 KB,
//   hero 2000 wide, hero-mobile 1200 wide, og 1200x630, featured <= 1500 tall)
// - no orphan files, all 44 outputs accounted for
// - credits.md contains the required notes, disclaimer, all 20 works and their links
// Writes research/verification-manifest.json and exits non-zero on any failure.
'use strict';

const fs = require('fs');
const path = require('path');

const researchDir = __dirname;
const root = path.resolve(researchDir, '..');
const planPath = path.join(researchDir, 'asset-plan.json');
const processedPath = path.join(researchDir, 'processed-images.json');
const galleryPath = path.join(root, 'data', 'gallery.json');
const creditsPath = path.join(researchDir, 'credits.md');
const reportPath = path.join(researchDir, 'verification-manifest.json');

const issues = [];
const checks = [];
function check(ok, message) {
  checks.push({ name: message, ok: !!ok, detail: ok ? '' : message });
  if (!ok) issues.push(message);
  return !!ok;
}
function abs(rel) { return path.join(root, ...rel.split('/')); }
function readJson(file) { return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')); }
function round(n, d = 2) { return Math.round(n * 10 ** d) / 10 ** d; }

// --- Minimal JPEG parser: dimensions from SOF + SOI/EOI + APP2 ICC presence -------
function parseJpeg(buf, rel) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return { error: 'missing SOI', rel };
  if (buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) return { error: 'missing EOI', rel };
  let i = 2;
  let width = null;
  let height = null;
  let icc = false;
  const sofMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    if (marker === 0xda || marker === 0xd9) break;
    const len = buf.readUInt16BE(i + 2);
    if (len < 2) break;
    if (sofMarkers.has(marker) && i + 9 <= buf.length) {
      height = buf.readUInt16BE(i + 5);
      width = buf.readUInt16BE(i + 7);
    }
    if (marker === 0xe2) {
      const seg = buf.subarray(i + 4, i + 2 + len);
      if (seg.toString('ascii', 0, 12) === 'ICC_PROFILE\0') icc = true;
    }
    i += 2 + len;
  }
  if (!width || !height) return { error: 'no SOF dimensions', rel };
  return { rel, width, height, icc, bytes: buf.length };
}

const plan = readJson(planPath);
const processed = readJson(processedPath);
const galleryBytes = fs.readFileSync(galleryPath);
const creditsBytes = fs.readFileSync(creditsPath);

// --- Encoding checks ---------------------------------------------------------------
check(!(galleryBytes[0] === 0xef && galleryBytes[1] === 0xbb && galleryBytes[2] === 0xbf), 'gallery.json starts with a UTF-8 BOM');
check(!(creditsBytes[0] === 0xef && creditsBytes[1] === 0xbb && creditsBytes[2] === 0xbf), 'credits.md starts with a UTF-8 BOM');
check(galleryBytes.toString('utf8').includes('\u2014'), 'gallery.json does not look like UTF-8 (em dash missing)');

// --- JSON.parse (explicit requirement) ---------------------------------------------
let manifest;
try {
  manifest = JSON.parse(galleryBytes.toString('utf8'));
  check(true, 'gallery.json JSON.parse');
} catch (e) {
  issues.push('gallery.json failed JSON.parse: ' + e.message);
  manifest = null;
}

function record(name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: detail || '' });
  if (!ok) issues.push(`${name}${detail ? ': ' + detail : ''}`);
  return !!ok;
}

if (manifest) {
  record('top-level hero/featured/items', manifest.hero && manifest.featured && Array.isArray(manifest.items), `items=${manifest.items ? manifest.items.length : 'n/a'}`);
  const items = manifest.items || [];

  // --- Item schema + plan fidelity -------------------------------------------------
  const requiredItemKeys = ['slug', 'title', 'category', 'artist', 'sourceLabel', 'sourceUrl', 'postUrl', 'alt', 'caption', 'full', 'thumb', 'width', 'height'];
  record('20 gallery items', items.length === 20, `got ${items.length}`);
  record('items in plan order', JSON.stringify(items.map((i) => i.slug)) === JSON.stringify(plan.items.map((i) => i.slug)));
  for (let i = 0; i < plan.items.length; i++) {
    const p = plan.items[i];
    const it = items[i];
    if (!it) { check(false, `missing item at index ${i} (${p.slug})`); continue; }
    const missing = requiredItemKeys.filter((k) => !(k in it));
    check(missing.length === 0, `item ${p.slug} missing keys: ${missing.join(', ')}`);
    check(it.slug === p.slug, `item ${i} slug ${it.slug} != plan ${p.slug}`);
    check(it.title === p.title, `item ${p.slug} title mismatch`);
    check(it.category === p.category, `item ${p.slug} category mismatch`);
    check(it.artist === p.artist, `item ${p.slug} artist mismatch`);
    check(it.sourceLabel === p.sourceLabel, `item ${p.slug} sourceLabel mismatch`);
    check(it.sourceUrl === p.sourceUrl, `item ${p.slug} sourceUrl mismatch`);
    check(it.alt === p.alt, `item ${p.slug} alt mismatch`);
    check(it.caption === p.caption, `item ${p.slug} caption mismatch`);
    if (p.postUrl) check(it.postUrl === p.postUrl, `item ${p.slug} postUrl mismatch`);
    else check(it.postUrl === null, `item ${p.slug} postUrl should be null, got ${JSON.stringify(it.postUrl)}`);
    check(it.full === `assets/images/full/${p.slug}.jpg`, `item ${p.slug} full path mismatch: ${it.full}`);
    check(it.thumb === `assets/images/thumbs/${p.slug}.jpg`, `item ${p.slug} thumb path mismatch: ${it.thumb}`);
    check(Number.isInteger(it.width) && Number.isInteger(it.height) && it.width > 0 && it.height > 0, `item ${p.slug} bad width/height`);
  }
  check(new Set(items.map((i) => i.slug)).size === items.length, 'duplicate slugs in items');

  // --- Hero schema + attribution ---------------------------------------------------
  const hero = manifest.hero || {};
  const heroReq = ['src', 'mobileSrc', 'ogSrc', 'title', 'artist', 'sourceLabel', 'sourceUrl', 'postUrl', 'width', 'height'];
  record('hero required keys', heroReq.every((k) => k in hero), heroReq.filter((k) => !(k in hero)).join(', '));
  record('hero attribution matches plan', hero.title === plan.hero.title && hero.artist === plan.hero.artist && hero.sourceLabel === plan.hero.sourceLabel && hero.sourceUrl === plan.hero.sourceUrl && hero.postUrl === plan.hero.postUrl);
  record('hero asset paths', hero.src === 'assets/images/hero.jpg' && hero.mobileSrc === 'assets/images/hero-mobile.jpg' && hero.ogSrc === 'assets/images/og.jpg');

  // --- Featured schema + attribution ----------------------------------------------
  const feat = manifest.featured || {};
  const featReq = ['src', 'title', 'artist', 'sourceLabel', 'sourceUrl', 'width', 'height'];
  record('featured required keys', featReq.every((k) => k in feat), featReq.filter((k) => !(k in feat)).join(', '));
  record('featured attribution matches plan', feat.title === plan.featured.title && feat.artist === plan.featured.artist && feat.sourceLabel === plan.featured.sourceLabel && feat.sourceUrl === plan.featured.sourceUrl);
  record('featured asset path', feat.src === 'assets/images/featured-skin.jpg');

  // --- Actual files: existence, JPEG parse, dimensions, budgets --------------------
  const images = [];
  function inspect(rel, role, expectedW, expectedH, opts = {}) {
    const file = abs(rel);
    if (!fs.existsSync(file)) {
      check(false, `${role}: missing file ${rel}`);
      images.push({ rel, role, exists: false });
      return null;
    }
    const buf = fs.readFileSync(file);
    const parsed = parseJpeg(buf, rel);
    const rec = { rel, role, exists: true, bytes: buf.length, ...parsed };
    images.push(rec);
    if (parsed.error) { check(false, `${role}: ${rel} invalid JPEG (${parsed.error})`); return rec; }
    check(parsed.width === expectedW && parsed.height === expectedH, `${role}: ${rel} actual ${parsed.width}x${parsed.height} != manifest ${expectedW}x${expectedH}`);
    if (opts.maxBytes) check(buf.length <= opts.maxBytes, `${role}: ${rel} ${buf.length} B > ${opts.maxBytes} B budget`);
    if (opts.maxLong) check(Math.max(parsed.width, parsed.height) <= opts.maxLong, `${role}: ${rel} longest ${Math.max(parsed.width, parsed.height)} > ${opts.maxLong}`);
    if (opts.exactWidth) check(parsed.width === opts.exactWidth, `${role}: ${rel} width ${parsed.width} != ${opts.exactWidth}`);
    if (opts.maxHeight) check(parsed.height <= opts.maxHeight, `${role}: ${rel} height ${parsed.height} > ${opts.maxHeight}`);
    return rec;
  }

  const heroRec = inspect(hero.src, 'hero', hero.width, hero.height, { exactWidth: 2000 });
  const mobileRec = inspect(hero.mobileSrc, 'hero-mobile', hero.mobileWidth, hero.mobileHeight, { exactWidth: 1200 });
  const ogRec = inspect(hero.ogSrc, 'og', 1200, 630, { exactWidth: 1200, maxHeight: 630 });
  if (ogRec && !ogRec.error) check(ogRec.height === 630, `og: height ${ogRec.height} != 630`);
  const featRec = inspect(feat.src, 'featured', feat.width, feat.height, { maxHeight: 1500 });
  check(hero.width === 2000 && hero.height === 1125, `hero manifest dims ${hero.width}x${hero.height} != 2000x1125`);
  check(hero.mobileWidth === 1200 && hero.mobileHeight === 675, `hero mobile dims ${hero.mobileWidth}x${hero.mobileHeight} != 1200x675`);
  check(hero.ogWidth === 1200 && hero.ogHeight === 630, `hero og dims ${hero.ogWidth}x${hero.ogHeight} != 1200x630`);

  // Gallery images + dimensions against plan/processed
  const procMap = new Map(processed.items.map((p) => [p.slug, p]));
  let fullBytes = 0;
  let thumbBytes = 0;
  const fullDims = [];
  const thumbDims = [];
  for (const it of items) {
    const proc = procMap.get(it.slug);
    if (!proc) { check(false, `no processed record for ${it.slug}`); continue; }
    const f = inspect(it.full, `full:${it.slug}`, it.width, it.height, { maxBytes: 900000, maxLong: 1600 });
    const t = inspect(it.thumb, `thumb:${it.slug}`, proc.thumb.width, proc.thumb.height, { maxBytes: 250000, maxLong: 720 });
    if (f && !f.error) {
      fullBytes += f.bytes;
      fullDims.push({ w: f.width, h: f.height });
      check(f.width === proc.full.width && f.height === proc.full.height, `full:${it.slug} dims differ from processed record`);
      check(Math.max(f.width, f.height) <= Math.max(proc.rawWidth, proc.rawHeight), `full:${it.slug} upscaled relative to raw`);
      if (Math.max(proc.rawWidth, proc.rawHeight) <= 1600) {
        check(f.width === proc.rawWidth && f.height === proc.rawHeight, `full:${it.slug} should equal raw dims (raw <= 1600, no upscale)`);
      } else {
        check(Math.max(f.width, f.height) === 1600, `full:${it.slug} longest side ${Math.max(f.width, f.height)} != 1600`);
      }
    }
    if (t && !t.error) {
      thumbBytes += t.bytes;
      thumbDims.push({ w: t.width, h: t.height });
      if (f && !f.error) check(t.width <= f.width && t.height <= f.height, `thumb:${it.slug} larger than full`);
    }
  }

  // --- Orphans / expected file sets -------------------------------------------------
  const slugs = plan.items.map((p) => p.slug).sort();
  const fullFiles = fs.readdirSync(path.join(root, 'assets', 'images', 'full')).sort();
  const thumbFiles = fs.readdirSync(path.join(root, 'assets', 'images', 'thumbs')).sort();
  const expFull = slugs.map((s) => s + '.jpg');
  const expThumb = slugs.map((s) => s + '.jpg');
  record('full/ has exactly the 20 planned JPEGs', JSON.stringify(fullFiles) === JSON.stringify(expFull), `actual=${fullFiles.length}`);
  record('thumbs/ has exactly the 20 planned JPEGs', JSON.stringify(thumbFiles) === JSON.stringify(expThumb), `actual=${thumbFiles.length}`);

  // --- Totals and limit summary -----------------------------------------------------
  const allBytes = images.filter((r) => r.exists).reduce((s, r) => s + r.bytes, 0);
  check(images.length === 44, `expected 44 inspected images, got ${images.length}`);
  record('full total <= 900 KB each', items.every((it) => fs.statSync(abs(it.full)).size <= 900000));
  record('thumb total <= 250 KB each', items.every((it) => fs.statSync(abs(it.thumb)).size <= 250000));
  record('full+thumbs total under 15 MB target', (fullBytes + thumbBytes) < 15 * 1024 * 1024, `${round((fullBytes + thumbBytes) / (1024 * 1024), 2)} MB`);

  // --- credits.md -------------------------------------------------------------------
  const credits = creditsBytes.toString('utf8');
  record('credits: official art note', credits.includes('© Manjuu / Yongshi / Yostar; Azur Lane is a trademark of its owners.'));
  record('credits: fan art note', credits.includes('Each fan work belongs to its artist; shown non-commercially with credit.'));
  record('credits: fan-project disclaimer', /unofficial, non-commercial fan project/i.test(credits) && /not affiliated with/i.test(credits) && /no copyright infringement is intended/i.test(credits));
  record('credits: derived images section', /## Derived images/.test(credits) && credits.includes('assets/images/hero.jpg') && credits.includes('assets/images/og.jpg') && credits.includes('assets/images/featured-skin.jpg'));
  let creditRowsOk = true;
  for (const p of plan.items) {
    const rowOk = credits.includes(`**${p.title}**`) && credits.includes(`(\`${p.slug}\`)`) && credits.includes(p.artist) && credits.includes(`[${p.sourceLabel}](${p.sourceUrl})`);
    if (!rowOk) { check(false, `credits: missing/incomplete row for ${p.slug}`); creditRowsOk = false; }
    if (p.postUrl) {
      const postOk = credits.includes(p.postUrl) && credits.includes(`Safebooru #${(p.postUrl.match(/\/posts\/(\d+)/) || [])[1]}`);
      if (!postOk) { check(false, `credits: missing Safebooru post link for ${p.slug}`); creditRowsOk = false; }
    }
  }
  record('credits: all 20 works with title, artist, source and post links', creditRowsOk);
  const tableRows = credits.split('\n').filter((l) => /^\| \d+ \|/.test(l));
  record('credits: 20 table rows', tableRows.length === 20, `rows=${tableRows.length}`);
  record('credits: hero work credited', credits.includes('**The Apostle at Rest**') && credits.includes('Safebooru #11804153'));

  // --- Report -----------------------------------------------------------------------
  const report = {
    generator: 'research/verify-manifest.cjs',
    generatedAt: new Date().toISOString(),
    passed: issues.length === 0,
    issueCount: issues.length,
    issues,
    checks,
    jsonParse: { ok: !issues.some((i) => i.includes('JSON.parse')), bytes: galleryBytes.length, bom: false },
    counts: {
      items: items.length,
      inspectedImages: images.length,
      full: fullDims.length,
      thumbs: thumbDims.length,
      hero: heroRec && !heroRec.error ? 1 : 0,
      heroMobile: mobileRec && !mobileRec.error ? 1 : 0,
      og: ogRec && !ogRec.error ? 1 : 0,
      featured: featRec && !featRec.error ? 1 : 0,
    },
    dimensions: {
      hero: heroRec && !heroRec.error ? `${heroRec.width}x${heroRec.height}` : null,
      heroMobile: mobileRec && !mobileRec.error ? `${mobileRec.width}x${mobileRec.height}` : null,
      og: ogRec && !ogRec.error ? `${ogRec.width}x${ogRec.height}` : null,
      featured: featRec && !featRec.error ? `${featRec.width}x${featRec.height}` : null,
      fullMaxLongest: fullDims.length ? Math.max(...fullDims.map((d) => Math.max(d.w, d.h))) : null,
      thumbMaxLongest: thumbDims.length ? Math.max(...thumbDims.map((d) => Math.max(d.w, d.h))) : null,
      fullDims,
      thumbDims,
    },
    totals: {
      fullBytes,
      thumbBytes,
      fullPlusThumbBytes: fullBytes + thumbBytes,
      allOutputBytes: allBytes,
      fullMB: round(fullBytes / (1024 * 1024)),
      thumbMB: round(thumbBytes / (1024 * 1024)),
      fullPlusThumbMB: round((fullBytes + thumbBytes) / (1024 * 1024)),
      allOutputMB: round(allBytes / (1024 * 1024)),
    },
    budgets: { fullBytes: 900000, thumbBytes: 250000 },
    images,
  };
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log('=== Manifest / credits verification (JSON.parse) ===');
  console.log(`checks: ${checks.filter((c) => c.ok).length}/${checks.length} passed; issues: ${issues.length}`);
  console.log(`items=${items.length}; images inspected=${images.length} (full=${fullDims.length}, thumbs=${thumbDims.length}, hero/mobile/og/featured=4)`);
  console.log(`hero=${report.dimensions.hero}; hero-mobile=${report.dimensions.heroMobile}; og=${report.dimensions.og}; featured=${report.dimensions.featured}`);
  console.log(`full max longest=${report.dimensions.fullMaxLongest}; thumbs max longest=${report.dimensions.thumbMaxLongest}`);
  console.log(`full=${fullBytes} B (${report.totals.fullMB} MB); thumbs=${thumbBytes} B (${report.totals.thumbMB} MB); full+thumbs=${fullBytes + thumbBytes} B (${report.totals.fullPlusThumbMB} MB); all outputs=${allBytes} B (${report.totals.allOutputMB} MB)`);
  console.log(`report: ${path.relative(root, reportPath)}`);
  if (issues.length) {
    console.log('ISSUES:');
    for (const i of issues) console.log(' - ' + i);
    console.log('RESULT: FAIL');
    process.exit(1);
  }
  console.log('RESULT: PASS');
} else {
  fs.writeFileSync(reportPath, JSON.stringify({ generator: 'research/verify-manifest.cjs', passed: false, issues }, null, 2) + '\n', 'utf8');
  console.log('RESULT: FAIL');
  process.exit(1);
}

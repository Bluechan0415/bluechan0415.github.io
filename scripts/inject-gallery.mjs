import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const dataPath = path.join(root, 'data', 'gallery.json');
const indexPath = path.join(root, 'index.html');

if (!fs.existsSync(dataPath)) {
  console.error('Missing data/gallery.json — run the image curator first.');
  process.exit(1);
}

const gallery = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const items = Array.isArray(gallery.items) ? gallery.items : [];

if (!items.length) {
  console.error('data/gallery.json has no items.');
  process.exit(1);
}

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const categoryLabel = (category) =>
  category === 'skin' ? 'Skin' : category === 'fanart' ? 'Fan Art' : 'Official';

const normalizePath = (p) => String(p || '').replace(/\\/g, '/').replace(/^\.?\//, '');

const cards = items
  .map((item, index) => {
    const slug = escapeHtml(item.slug);
    const title = escapeHtml(item.title);
    const artist = escapeHtml(item.artist);
    const category = escapeHtml(item.category);
    const label = escapeHtml(categoryLabel(item.category));
    const alt = escapeHtml(item.alt);
    const caption = escapeHtml(item.caption);
    const sourceLabel = escapeHtml(item.sourceLabel);
    const sourceUrl = escapeHtml(item.sourceUrl);
    const postUrl = escapeHtml(item.postUrl || '');
    const full = escapeHtml(normalizePath(item.full || `assets/images/full/${item.slug}.jpg`));
    const thumb = escapeHtml(normalizePath(item.thumb || `assets/images/thumbs/${item.slug}.jpg`));
    const width = Number(item.width) || 0;
    const height = Number(item.height) || 0;
    return `            <figure
              class="art-card"
              data-slug="${slug}"
              data-category="${category}"
              data-title="${title}"
              data-artist="${artist}"
              data-caption="${caption}"
              data-source-label="${sourceLabel}"
              data-source-url="${sourceUrl}"
              data-post-url="${postUrl}"
              data-full="${full}"
              data-thumb="${thumb}"
              data-alt="${alt}"
              data-width="${width}"
              data-height="${height}"
            >
              <button
                class="art-card__btn"
                type="button"
                aria-label="View “${title}” by ${artist} in the artwork viewer"
              >
                <span class="art-card__frame">
                  <img
                    class="art-card__img"
                    src="${thumb}"
                    alt="${alt}"
                    width="${width}"
                    height="${height}"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </button>
              <figcaption class="art-card__cap">
                <span class="art-card__meta">
                  <span class="art-card__index">${String(index + 1).padStart(2, '0')}</span>
                  <span class="art-card__cat">${label}</span>
                </span>
                <span class="art-card__title">${title}</span>
                <span class="art-card__artist">Art by ${artist}</span>
              </figcaption>
            </figure>`;
  })
  .join('\n\n');

const creditItems = items
  .map((item) => {
    const title = escapeHtml(item.title);
    const artist = escapeHtml(item.artist);
    const sourceLabel = escapeHtml(item.sourceLabel);
    const sourceUrl = escapeHtml(item.sourceUrl);
    return `            <li class="credits__item">
              <span class="credits__work"><span class="credits__work-title">${title}</span> <span class="credits__work-by">by ${artist}</span></span>
              <a href="${sourceUrl}" target="_blank" rel="noopener noreferrer">${sourceLabel} <span aria-hidden="true">↗</span></a>
            </li>`;
  })
  .join('\n');

let html = fs.readFileSync(indexPath, 'utf8');

const gridPattern = /(<div class="gallery-grid" id="gallery-grid">)[\s\S]*?(<\/div>\s*\n\s*<p class="gallery-credit")/;
const creditsPattern = /(<ul class="credits__list">)[\s\S]*?(<\/ul>\s*\n\s*<\/details>)/;

if (html.includes('<!-- GALLERY_CARDS -->')) {
  html = html.replace('<!-- GALLERY_CARDS -->', cards);
} else if (gridPattern.test(html)) {
  html = html.replace(gridPattern, `$1\n${cards}\n          $2`);
} else {
  console.error('index.html is missing the gallery grid or <!-- GALLERY_CARDS --> marker.');
  process.exit(1);
}

if (html.includes('<!-- CREDIT_ITEMS -->')) {
  html = html.replace('<!-- CREDIT_ITEMS -->', creditItems);
} else if (creditsPattern.test(html)) {
  html = html.replace(creditsPattern, `$1\n${creditItems}\n          $2`);
} else {
  console.error('index.html is missing the credits list or <!-- CREDIT_ITEMS --> marker.');
  process.exit(1);
}

const counts = {
  all: items.length,
  official: items.filter((item) => item.category === 'official').length,
  skin: items.filter((item) => item.category === 'skin').length,
  fanart: items.filter((item) => item.category === 'fanart').length,
};

for (const [key, value] of Object.entries(counts)) {
  const re = new RegExp(`(data-count-for="${key}">)\\d+(<)`);
  html = html.replace(re, `$1${value}$2`);
}

html = html.replace(
  /(<p class="sr-only" id="gallery-status" role="status" aria-live="polite">)[^<]*(<\/p>)/,
  `$1Showing all ${counts.all} artworks.$2`
);

fs.writeFileSync(indexPath, html, 'utf8');
console.log(`Injected ${items.length} gallery cards and ${items.length} credit items into index.html.`);
console.log(`Counts: all=${counts.all}, official=${counts.official}, skin=${counts.skin}, fanart=${counts.fanart}`);

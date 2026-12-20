import fs from 'node:fs';

const altBySlug = {
  'official-base':
    'Official full-body artwork of Flandre: silver-white low twintails, white coat and hat, white high-leg leotard, black thighhighs with garters, black boots, and wing-like rigging behind her.',
  'official-rigging':
    'Official ship-introduction visual of Flandre in her white coat and hat, her winged battleship rigging behind her.',
  'official-debut-square':
    'Square official portrait of Flandre standing in her white coat and hat, smiling slightly, with her rigging behind her.',
  'official-keyvisual':
    'Wide official debut key visual of Flandre in her white coat and hat, her winged rigging framing the scene.',
  'official-expressions':
    "Official expression sheet: Flandre's face in a range of moods, from a bright open smile and a blush to closed eyes and a furrowed brow.",
  'official-concept':
    "NAMYO's official concept sheet: Flandre floats against a white background in a long white coat over a white leotard, black thighhighs, and garter straps.",
  'skin-forgiven':
    'Official skin artwork of Flandre in a black frilled maid dress and white apron, fallen on a café floor with a broom and a spill, tears in her eyes.',
  'skin-promo-one':
    "Official promotional visual for Flandre's maid skin, If Love is a Sin, Thou Art Forgiven: Flandre in her black-and-white maid dress, tearful and flustered.",
  'skin-promo-two':
    "Official promotional visual for Flandre's maid skin, If Love is a Sin, Thou Art Forgiven: Flandre in her maid headdress, blushing and tearful.",
  'apostle-at-rest':
    'Flandre sits hugging her knees in a bright blue-violet hall, her white coat, hat, and red bow catching the light.',
  'prayer-before-dust':
    'In a maid dress and white tights, Flandre sits on the floor holding the hem of her skirt, a red ribbon in her braid, smiling gently.',
  'not-yet-worthy':
    'Flandre, dressed as a maid, sits on the floor with a tearful, wobbly smile, white tights and a red bow.',
  'spilled-light':
    'Seen from the side, Flandre in her maid dress sits on the floor beside a sparkling spill, tears welling in her eyes.',
  'bucket-of-sorrows':
    'In a maid dress, Flandre holds a wooden bucket and looks up with brimming eyes and a light blush.',
  'commanders-hands':
    "The Commander pinches a blushing Flandre's cheek; she raises both hands, eyes wide and cheeks flushed.",
  'sisters-in-repose':
    'Flandre and Marco Polo sit close together on a bed in a playful, teasing moment; Marco Polo leans in with a wink.',
  'beneath-cloudless-sky':
    'Flandre, Anchorage, and Unicorn gather under a bright blue sky, petals drifting around them; Unicorn holds a winged unicorn plush.',
  'golden-hour-spun':
    'Flandre stands at a DJ turntable with sunglasses and one hand raised, a little chick beside her under party lights.',
  'commanders-table':
    'Flandre shares a table of ice cream and sweets with Dunkerque, Prinz Rupprecht, and the Commander; doughnuts and sparkles crowd the table.',
  'earnest-offering':
    'Flandre in her maid headdress lifts the hem of her apron with a shy blush, lips parted.',
};

const heroAlt = 'Flandre sits hugging her knees in a bright blue-violet hall, her white coat, hat, and red bow catching the light.';
const featuredAlt =
  'Official skin artwork of Flandre in a black frilled maid dress and white apron, fallen on a café floor with a broom and a spill, tears in her eyes.';

const planPath = 'D:/deepseek/flandre/research/asset-plan.json';
const galleryPath = 'D:/deepseek/flandre/data/gallery.json';

const plan = JSON.parse(fs.readFileSync(planPath, 'utf8').replace(/^\uFEFF/, ''));
plan.hero.alt = heroAlt;
plan.featured.alt = featuredAlt;
for (const item of plan.items) {
  if (altBySlug[item.slug]) item.alt = altBySlug[item.slug];
}
fs.writeFileSync(planPath, JSON.stringify(plan, null, 2) + '\n', 'utf8');

const gallery = JSON.parse(fs.readFileSync(galleryPath, 'utf8'));
gallery.hero.alt = heroAlt;
gallery.featured.alt = featuredAlt;
for (const item of gallery.items) {
  if (altBySlug[item.slug]) item.alt = altBySlug[item.slug];
}
fs.writeFileSync(galleryPath, JSON.stringify(gallery, null, 2) + '\n', 'utf8');

console.log(`Updated ${Object.keys(altBySlug).length} item alts plus hero/featured in plan and gallery.`);

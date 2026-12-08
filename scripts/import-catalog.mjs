// Imports the Shop Weekly catalog from the owner's public read-only API (https://shop-weekly.com/llms.txt)
// into lib/catalog.json and public/products/*.webp.
//
// Usage: npm run import:catalog                          (re-uses images already downloaded)
//        npm run import:catalog -- --refresh-images      (re-download every image)
//
// Weekly / term / credit / sale fields are never read into the output. One full price per product;
// compareAt is always null (kept in the schema, never rendered).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://shop-weekly.com/api/public';
const USER_AGENT = 'ShopWeeklyRebuild/1.0 (site owner migration)';
const MIN_INTERVAL_MS = 350; // under 3 requests per second
const RETRIES = 2; // retry a failed request twice, then log and skip
const IMAGE_DIR = path.join(ROOT, 'public', 'products');
const OUT_FILE = path.join(ROOT, 'lib', 'catalog.json');
const REFRESH_IMAGES = process.argv.includes('--refresh-images');

// Carrier-risk exclusion terms (matched case-insensitively against name and category).
const EXCLUDED_TERMS = [
  'gift card', 'prepaid card', 'cash', 'vape', 'e-cig', 'nicotine', 'tobacco', 'cbd', 'thc', 'hemp',
  'kratom', 'alcohol', 'wine', 'beer', 'liquor', 'whiskey', 'firearm', 'gun', 'ammo', 'ammunition',
  'holster', 'crossbow', 'pepper spray', 'taser', 'stun gun', 'supplement', 'medical', 'blood pressure',
  'glucose', 'cpap', 'hearing aid', 'pregnancy test', 'lottery', 'casino',
];

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Whole-word match (optional plural "s") so "cash" does not hit "cashmere" and "gun" does not hit "gunmetal".
// Products where a term appears only inside another word are listed separately for review.
const termRegex = (t) => new RegExp(`(?<![a-z0-9])${escapeRegex(t)}s?(?![a-z0-9])`, 'i');
const TERM_MATCHERS = EXCLUDED_TERMS.map((t) => ({ term: t, re: termRegex(t) }));

// Allow-list: these phrases are removed from the text before the exclusion terms are checked,
// so e.g. "massage gun" does not trigger the "gun" filter. Still whole-word matching.
const ALLOWED_PHRASES = ['massage gun'];
const ALLOW_MATCHERS = ALLOWED_PHRASES.map(
  (p) => new RegExp(`(?<![a-z0-9])${escapeRegex(p)}s?(?![a-z0-9])`, 'gi'),
);
const stripAllowed = (text) => ALLOW_MATCHERS.reduce((t, re) => t.replace(re, ' '), String(text ?? ''));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastRequestAt = 0;

async function throttle() {
  const wait = lastRequestAt + MIN_INTERVAL_MS - Date.now();
  if (wait > 0) await sleep(wait);
  lastRequestAt = Date.now();
}

async function request(url, kind) {
  let lastError;
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    await throttle();
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: kind === 'json' ? 'application/json' : 'image/*' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return kind === 'json' ? await res.json() : Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastError = err;
      if (attempt < RETRIES) await sleep(1000 * (attempt + 1));
    }
  }
  console.warn(`  ! giving up on ${url}: ${lastError?.message ?? lastError}`);
  return null;
}

const getJson = (url) => request(url, 'json');
const getBuffer = (url) => request(url, 'buffer');

function findExclusion(item) {
  const haystacks = [stripAllowed(item.name), stripAllowed(item.category)];
  for (const { term, re } of TERM_MATCHERS) {
    if (haystacks.some((h) => re.test(h))) return term;
  }
  return null;
}

// Terms that appear only inside another word (kept products worth a quick look).
function substringOnlyHits(item) {
  const text = stripAllowed(`${item.name ?? ''} ${item.category ?? ''}`).toLowerCase();
  return TERM_MATCHERS.filter((m) => text.includes(m.term) && !m.re.test(text)).map((m) => m.term);
}

function slugify(name) {
  const base = String(name)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['\u2019"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (base.length <= 80) return base || 'product';
  const cut = base.slice(0, 80);
  return cut.slice(0, Math.max(cut.lastIndexOf('-'), 20)).replace(/-+$/, '') || 'product';
}

const round2 = (n) => Number(Number(n).toFixed(2));

const OPTION_LABELS = [
  [/^colou?r/i, 'color', 'colors'],
  [/^(memory|ram)/i, 'memory size', 'memory sizes'],
  [/storage|capacity/i, 'storage size', 'storage sizes'],
  [/size/i, 'size', 'sizes'],
];

function optionLabel(key, count) {
  for (const [re, one, many] of OPTION_LABELS) if (re.test(key)) return count === 1 ? one : many;
  const k = String(key).toLowerCase();
  if (count === 1) return k;
  return /[^aeiou]y$/.test(k) ? `${k.slice(0, -1)}ies` : `${k}s`;
}

// Builds { versions: string[], options: string } from family.versions (weekly/total fields are ignored).
function describeVersions(family) {
  const list = Array.isArray(family?.versions) ? family.versions : [];
  if (list.length === 0) return { versions: [], options: '' };

  const names = list
    .map((v) => {
      const vals = v && typeof v.options === 'object' && v.options ? Object.values(v.options) : [];
      return vals.map(String).join(' / ') || String(v?.name ?? '').trim();
    })
    .filter(Boolean);
  const versions = [...new Set(names)];

  const distinct = new Map(); // option key -> Set(values)
  for (const v of list) {
    for (const [k, val] of Object.entries(v?.options ?? {})) {
      if (!distinct.has(k)) distinct.set(k, new Set());
      distinct.get(k).add(String(val));
    }
  }
  const varying = [...distinct.entries()].filter(([, set]) => set.size > 1);
  const options =
    varying.length > 0 && varying.length <= 3
      ? varying.map(([k, set]) => `${set.size} ${optionLabel(k, set.size)}`).join(', ')
      : `${list.length} versions`;
  return { versions, options };
}

async function saveImage(url, slug) {
  const rel = `/products/${slug}.webp`;
  const file = path.join(IMAGE_DIR, `${slug}.webp`);
  if (!REFRESH_IMAGES) {
    try {
      await fs.access(file);
      return rel;
    } catch {
      /* not downloaded yet */
    }
  }
  if (!url) return null;
  const buf = await getBuffer(url);
  if (!buf) return null;
  try {
    const tmp = `${file}.tmp`;
    await sharp(buf).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(tmp);
    await fs.rename(tmp, file);
    return rel;
  } catch (err) {
    console.warn(`  ! image conversion failed for ${slug}: ${err.message}`);
    return null;
  }
}

async function dirSize(dir) {
  let total = 0;
  for (const f of await fs.readdir(dir)) total += (await fs.stat(path.join(dir, f))).size;
  return total;
}

const fmtBytes = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${(n / 1024).toFixed(0)} KB`);


async function main() {
  await fs.mkdir(IMAGE_DIR, { recursive: true });
  await fs.mkdir(path.dirname(OUT_FILE), { recursive: true });

  // 1. Loop all pages
  console.log('Fetching product list...');
  const first = await getJson(`${API}/products?page=1`);
  if (!first || !Array.isArray(first.items)) throw new Error('Could not load page 1 of the product API.');
  const pages = first.pages ?? 1;
  console.log(`  total=${first.total} pages=${pages} per_page=${first.per_page}`);
  const raw = [...first.items];
  for (let p = 2; p <= pages; p++) {
    const data = await getJson(`${API}/products?page=${p}`);
    if (data?.items) raw.push(...data.items);
    else console.warn(`  ! page ${p} skipped`);
    console.log(`  page ${p}/${pages}`);
  }
  console.log(`Fetched ${raw.length} items.`);

  // 2. Exclusion filter
  const excluded = [];
  const candidates = [];
  const seenIds = new Set();
  for (const item of raw) {
    if (!item?.id || seenIds.has(item.id)) continue;
    seenIds.add(item.id);
    const term = findExclusion(item);
    if (term) excluded.push({ name: item.name, category: item.category, term });
    else candidates.push(item);
  }

  console.log(`\nExcluded products (${excluded.length}):`);
  for (const e of excluded) console.log(`  - ${e.name}  [${e.category}]  matched "${e.term}"`);

  const nearMisses = candidates
    .map((i) => ({ name: i.name, terms: substringOnlyHits(i) }))
    .filter((x) => x.terms.length > 0);
  if (nearMisses.length > 0) {
    console.log(`\nKept, term appears only inside another word (${nearMisses.length}):`);
    for (const n of nearMisses) console.log(`  - ${n.name}  (${n.terms.join(', ')})`);
  }

  // 3. Stable unique slugs (sorted by name, then id, so slugs do not change between runs)
  candidates.sort((a, b) => String(a.name).localeCompare(String(b.name)) || String(a.id).localeCompare(String(b.id)));
  const usedSlugs = new Set();
  const slugFor = (name) => {
    const base = slugify(name);
    let slug = base;
    for (let n = 2; usedSlugs.has(slug); n++) slug = `${base}-${n}`;
    usedSlugs.add(slug);
    return slug;
  };

  // 4. Build catalog
  console.log(`\nBuilding catalog for ${candidates.length} products (images + family versions)...`);
  const catalog = [];
  let skippedBadPrice = 0;
  let i = 0;
  for (const item of candidates) {
    i++;
    const total = item.price?.total;
    if (typeof total !== 'number' || !Number.isFinite(total) || total <= 0) {
      skippedBadPrice++;
      console.warn(`  ! skipping "${item.name}": no valid price`);
      continue;
    }
    const price = round2(total);
    // One price per product (the current price). No strikethrough / sale pricing on this site.
    const compareAt = null;

    let versions = [];
    let options = '';
    if (item.family) {
      const detail = await getJson(`${API}/products/${encodeURIComponent(item.id)}`);
      ({ versions, options } = describeVersions(detail?.family));
    }

    const slug = slugFor(item.name);
    const image = await saveImage(item.image, slug);

    catalog.push({
      id: item.id,
      slug,
      name: item.name,
      brand: item.brand || null,
      category: item.category,
      price,
      compareAt,
      inStock: item.in_stock !== false,
      options,
      versions,
      image,
    });
    if (i % 25 === 0) console.log(`  ${i}/${candidates.length}`);
  }

  catalog.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  await fs.writeFile(OUT_FILE, `${JSON.stringify(catalog, null, 2)}\n`);

  // 5. Summary
  const perCategory = new Map();
  for (const p of catalog) perCategory.set(p.category, (perCategory.get(p.category) ?? 0) + 1);
  const missing = catalog.filter((p) => !p.image);
  const size = await dirSize(IMAGE_DIR);

  console.log('\n===== Catalog summary =====');
  console.log(`Total kept:      ${catalog.length}`);
  console.log(`Total excluded:  ${excluded.length}`);
  if (skippedBadPrice) console.log(`Skipped (no valid price): ${skippedBadPrice}`);
  console.log('Per category:');
  for (const [cat, n] of [...perCategory.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    console.log(`  ${cat}: ${n}`);
  }
  console.log(`Missing images:  ${missing.length}`);
  for (const p of missing) console.log(`  - ${p.name}`);
  console.log(`public/products: ${fmtBytes(size)}`);
  console.log(`Wrote ${path.relative(ROOT, OUT_FILE)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});


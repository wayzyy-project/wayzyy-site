// Post-build SEO checks over the prerendered HTML in dist/ (or the dir given as argv[2]).
// Per page: <title>, meta description, canonical, one <h1>, parseable JSON-LD.
// Also: every sitemap URL has a built page, and none canonicalises to the homepage by mistake.
// Also: pages mapped in docs/chatgpt-queries.md should carry their query's words in <title> and <h1>
// (warning by default; failure with SEO_STRICT=1; seed rows are skipped unless CHECK_SEED=1).
// Run: npm run check:seo   (exits 1 on any failure)
const fs = require('fs');
const path = require('path');

const dist = path.resolve(process.argv[2] || 'dist');
const SKIP = ['assets', 'app', 'audio'];
const problems = [];
const warnings = [];
const pages = {}; // route -> html

function walk(dir, rel = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) {
      if (!rel && SKIP.includes(e.name)) continue;
      walk(path.join(dir, e.name), `${rel}/${e.name}`);
    } else if (e.name === 'index.html') {
      pages[rel || '/'] = fs.readFileSync(path.join(dir, e.name), 'utf8');
    }
  }
}
walk(dist);

const one = (re, s) => (s.match(re) || [])[1];
for (const [route, html] of Object.entries(pages)) {
  const fail = (m) => problems.push(`${route}: ${m}`);
  if (!one(/<title>([^<]+)<\/title>/i, html)) fail('missing <title>');
  if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html)) fail('missing meta description');
  const canonical = one(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i, html);
  if (!canonical) fail('missing canonical');
  else if (route !== '/' && canonical.replace(/\/$/, '') === 'https://wayzyy.com') fail('canonical points to the homepage');
  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) fail(`expected 1 <h1>, found ${h1s}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { fail('JSON-LD does not parse'); }
  }
}

const sm = path.join(dist, 'sitemap.xml');
if (fs.existsSync(sm)) {
  for (const m of fs.readFileSync(sm, 'utf8').matchAll(/<loc>https:\/\/wayzyy\.com([^<]*)<\/loc>/g)) {
    const route = m[1].replace(/\/$/, '') || '/';
    // shortcut: property and place pages are rendered by api/ functions, not prerendered; check them live, not here.
    if (/^\/property\//.test(route) || /\/stays(\/|$)/.test(route)) continue;
    if (!pages[route]) problems.push(`sitemap URL has no built page: ${route}`);
  }
} else problems.push('dist/sitemap.xml not found');

// ChatGPT query alignment: docs/chatgpt-queries.md maps queries to pages.
const queryMap = path.resolve(__dirname, '..', 'docs', 'chatgpt-queries.md');
if (fs.existsSync(queryMap)) {
  const STOP = new Set(['a', 'an', 'the', 'is', 'in', 'of', 'to', 'for', 'and', 'or', 'on', 'at', 'it', 'are', 'do', 'does', 'can', 'i']);
  const decode = (s) =>
    s.replace(/<[^>]*>/g, '')
      .replace(/&amp;/g, '&')
      .replace(/&#x27;|&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .toLowerCase();
  const includeSeed = !!process.env.CHECK_SEED;
  const strict = !!process.env.SEO_STRICT;
  let mapped = 0;
  for (const line of fs.readFileSync(queryMap, 'utf8').split('\n')) {
    if (!line.trim().startsWith('|')) continue;
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    const [query, route, , status = ''] = cells;
    if (!query || !route || !route.startsWith('/')) continue; // header, separator, malformed
    if (!includeSeed && /seed|unverified/i.test(status)) continue;
    mapped++;
    const key = route.replace(/\/$/, '') || '/';
    const html = pages[key];
    const warn = (m) => warnings.push(`${key}: ${m} (query "${query}")`);
    if (!html) { warn('mapped page has no built page'); continue; }
    const title = decode(one(/<title>([^<]*)<\/title>/i, html) || '');
    const h1 = decode(one(/<h1[^>]*>([\s\S]*?)<\/h1>/i, html) || '');
    const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !STOP.has(t));
    const missingTitle = tokens.filter((t) => !title.includes(t));
    const missingH1 = tokens.filter((t) => !h1.includes(t));
    if (missingTitle.length) warn(`title misses: ${missingTitle.join(', ')}`);
    if (missingH1.length) warn(`H1 misses: ${missingH1.join(', ')}`);
  }
  console.log(`Query alignment: ${mapped} mapped page(s) checked.`);
  if (strict) problems.push(...warnings);
  else if (warnings.length) console.warn(`Query alignment warnings (set SEO_STRICT=1 to fail):\n${warnings.join('\n')}`);
}

console.log(`Checked ${Object.keys(pages).length} pages.`);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('SEO checks passed.');

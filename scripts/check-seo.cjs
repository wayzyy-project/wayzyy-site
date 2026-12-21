// Post-build SEO checks over the prerendered HTML in dist/ (or the dir given as argv[2]).
// Per page: <title>, meta description, canonical, one <h1>, parseable JSON-LD.
// Also: every sitemap URL has a built page, and none canonicalises to the homepage by mistake.
// Also: pages mapped in docs/chatgpt-queries.md should carry their query's words in <title> and <h1>
// (warning by default; failure with SEO_STRICT=1; seed rows are skipped unless CHECK_SEED=1).
// Also: blog titles in src/lib/blogPosts.ts should start with the slug's primary keyword (warning only, never fails).
// Also (opt-in, CHECK_OUTBOUND=1): external links on /blog pages are requested to find dead links,
// redirects to another site or a site root, parked domains and "closed" pages. Warnings by default;
// OUTBOUND_STRICT=1 makes dead links fail the run.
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

// Keyword-first titles: warning only (some titles are intentionally editorial), never added to `problems`.
const blogPostsFile = path.resolve(__dirname, '..', 'src', 'lib', 'blogPosts.ts');
if (fs.existsSync(blogPostsFile)) {
  const KW_STOP = new Set(['a', 'an', 'the', 'is', 'in', 'of', 'to', 'for', 'and', 'or', 'on', 'at', 'with', 'how', 'what', 'vs']);
  const sig = (s) => s.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !KW_STOP.has(t));
  const titleWarnings = [];
  let checkedTitles = 0;
  for (const block of fs.readFileSync(blogPostsFile, 'utf8').match(/\{[^{}]*\}/g) || []) {
    const slug = (block.match(/\bslug:\s*["'`]([^"'`]+)["'`]/) || [])[1];
    const title = (block.match(/\btitle:\s*"([^"]+)"/) || block.match(/\btitle:\s*'([^']+)'/) || block.match(/\btitle:\s*`([^`]+)`/) || [])[1];
    if (!slug || !title) continue;
    checkedTitles++;
    const want = sig(slug).slice(0, 2);
    const got = sig(title).slice(0, 2);
    if (want.length && want.join(' ') !== got.join(' ')) {
      titleWarnings.push(`${slug}: title "${title}" does not start with "${want.join(' ')}"`);
    }
  }
  console.log(`Keyword-first titles: ${checkedTitles} blog title(s) checked.`);
  if (titleWarnings.length) {
    console.warn(`Title keyword warnings (informational only, never fails):\n${titleWarnings.join('\n')}`);
  }
}

console.log(`Checked ${Object.keys(pages).length} pages.`);

// Outbound link check (opt-in): dead links and defunct/parked destinations on our own blog pages.
// A site that still loads is not proof the company is alive, so we also look for parking hosts,
// redirects to another site or a site root, and "closed" wording near the top of the page.
const OWN_HOSTS = new Set(['wayzyy.com']);
const OUTBOUND_TIMEOUT_MS = 10000;
const OUTBOUND_CONCURRENCY = 8;
const UA = 'Mozilla/5.0 (compatible; WayzyyLinkCheck/1.0; +https://wayzyy.com)';
const PARKING_HOSTS = /(^|\.)(sedo\.com|hugedomains\.com|dan\.com|afternic\.com|godaddy\.com|parkingcrew\.net|bodis\.com|above\.com|domainmarket\.com|undeveloped\.com|squadhelp\.com)$/i;
const CLOSED_TEXT = /domain (name )?(is |may be )?for sale|this domain (is|may be) for sale|buy this domain|domain is parked|parked (free|domain)|no longer (available|in business|operating|accepting)|has (been )?(permanently )?(closed|shut down|discontinued)|(permanently|temporarily) closed|ceased (operations|trading)|we have (closed|ceased|shut)|website is no longer/i;
const OFFICIAL_HOST = /(\.gov\.in|\.nic\.in|\.gov)$/i;
const DEAD_ERROR_CODES = new Set(['ENOTFOUND', 'ECONNREFUSED', 'EAI_AGAIN']);

function stripWww(h) {
  return h.replace(/^www\./i, '').toLowerCase();
}

function collectOutboundLinks() {
  const links = new Map(); // url -> Set(routes)
  for (const [route, html] of Object.entries(pages)) {
    if (!/^\/blog(\/|$)/.test(route)) continue;
    for (const m of html.matchAll(/<a\s[^>]*?href="(https?:\/\/[^"]+)"/gi)) {
      const url = m[1].replace(/&amp;/g, '&').replace(/#.*$/, '');
      let host;
      try { host = stripWww(new URL(url).hostname); } catch { continue; }
      if (OWN_HOSTS.has(host)) continue;
      if (!links.has(url)) links.set(url, new Set());
      links.get(url).add(route);
    }
  }
  return links;
}

async function request(url, method) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), OUTBOUND_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
    });
    let text = '';
    if (method === 'GET' && res.ok) text = (await res.text()).slice(0, 200000);
    else if (res.body) await res.body.cancel().catch(() => {});
    return { status: res.status, finalUrl: res.url || url, text };
  } finally {
    clearTimeout(timer);
  }
}

function errorKind(err) {
  const code = (err && err.cause && err.cause.code) || (err && err.code);
  if (err && err.name === 'AbortError') return { level: 'warn', msg: 'timed out' };
  if (DEAD_ERROR_CODES.has(code)) return { level: 'dead', msg: `unreachable (${code})` };
  return { level: 'warn', msg: `request failed (${code || (err && err.message) || 'unknown error'})` };
}

function visibleText(html) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .slice(0, 3000);
  return `${title} ${body}`;
}

async function checkUrl(url) {
  const issues = [];
  let host = '';
  try { host = new URL(url).hostname; } catch { return [{ level: 'warn', msg: 'invalid URL' }]; }

  let r = null;
  let headErr = null;
  try { r = await request(url, 'HEAD'); } catch (e) { headErr = e; }

  // Many servers mishandle HEAD, so confirm any failure with a GET before reporting.
  if (!r || r.status >= 400) {
    try {
      r = await request(url, 'GET');
    } catch (e) {
      return [errorKind(e || headErr)];
    }
  } else if (r.status < 400 && !OFFICIAL_HOST.test(host)) {
    // HEAD is fine; fetch the page once to look for "closed" or parked wording.
    try {
      const g = await request(url, 'GET');
      if (g.status < 400) r = g;
    } catch { /* keep the HEAD result */ }
  }

  if (r.status === 404 || r.status === 410 || r.status >= 500) {
    issues.push({ level: 'dead', msg: `HTTP ${r.status}` });
    return issues;
  }
  if (r.status >= 400) {
    // 401/403/429/999 etc. are usually bot protection, not a dead page.
    issues.push({ level: 'warn', msg: `HTTP ${r.status} (may be bot protection; check by hand)` });
    return issues;
  }

  try {
    const o = new URL(url);
    const f = new URL(r.finalUrl);
    if (stripWww(o.hostname) !== stripWww(f.hostname)) {
      const parked = PARKING_HOSTS.test(f.hostname);
      issues.push({
        level: 'warn',
        msg: `${parked ? 'redirects to a parking/marketplace host' : 'redirects to another host'}: ${r.finalUrl}`,
      });
    } else if (o.pathname.replace(/\/$/, '') !== '' && f.pathname.replace(/\/$/, '') === '') {
      issues.push({ level: 'warn', msg: `redirects to the site root: ${r.finalUrl}` });
    }
  } catch { /* ignore URL parse problems */ }

  if (r.text && !OFFICIAL_HOST.test(host)) {
    const m = visibleText(r.text).match(CLOSED_TEXT);
    if (m) issues.push({ level: 'warn', msg: `page text suggests closed or parked ("${m[0]}")` });
  }
  return issues;
}

async function checkOutbound() {
  if (typeof fetch !== 'function') {
    console.warn('Outbound check skipped: global fetch needs Node 18+.');
    return;
  }
  const links = collectOutboundLinks();
  const urls = [...links.keys()];
  console.log(`Outbound check: ${urls.length} unique external link(s) on /blog pages.`);
  const results = new Array(urls.length);
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const i = next++;
      results[i] = await checkUrl(urls[i]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(OUTBOUND_CONCURRENCY, urls.length) }, worker));

  const strict = !!process.env.OUTBOUND_STRICT;
  const lines = [];
  urls.forEach((url, i) => {
    for (const issue of results[i] || []) {
      const where = [...links.get(url)].slice(0, 3).join(', ');
      const line = `${issue.level === 'dead' ? 'DEAD' : 'CHECK'} ${url} - ${issue.msg} [${where}]`;
      lines.push(line);
      if (issue.level === 'dead' && strict) problems.push(`outbound: ${line}`);
    }
  });
  if (lines.length) {
    console.warn(`Outbound link findings (set OUTBOUND_STRICT=1 to fail on dead links):\n${lines.join('\n')}`);
  } else {
    console.log('Outbound check: no dead or suspicious external links found.');
  }
}

async function main() {
  if (process.env.CHECK_OUTBOUND) await checkOutbound();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log('SEO checks passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

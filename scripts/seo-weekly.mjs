// Weekly Search Console report: last 7 days vs the 7 before, per page, plus the PRs merged in the last 14 days.
// Posts the report as a comment on one open issue labelled "seo-weekly" (created on first run).
// Env: GSC_SERVICE_ACCOUNT (service account JSON key), GSC_SITE (default sc-domain:wayzyy.com),
//      GITHUB_TOKEN + GITHUB_REPOSITORY (set by Actions). Without GITHUB_TOKEN it prints the report instead.
// Run: node scripts/seo-weekly.mjs   (no AI involved, so no tokens used)
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

const day = (d, n) => new Date(d.getTime() + n * 864e5).toISOString().slice(0, 10);

// Search Console data lags ~3 days, so the window ends 3 days ago.
export function windows(today = new Date()) {
  return { cur: [day(today, -9), day(today, -3)], prev: [day(today, -16), day(today, -10)] };
}

// rows: [{keys:[page], clicks, impressions, position}] -> per-page diff, biggest click change first
export function compare(curRows, prevRows) {
  const m = new Map();
  for (const [k, rows] of [['cur', curRows], ['prev', prevRows]])
    for (const r of rows) {
      const p = m.get(r.keys[0]) || { page: r.keys[0], cur: { clicks: 0, impressions: 0 }, prev: { clicks: 0, impressions: 0 } };
      p[k] = { clicks: r.clicks, impressions: r.impressions, position: r.position };
      m.set(r.keys[0], p);
    }
  return [...m.values()]
    .map((p) => ({ ...p, dClicks: p.cur.clicks - p.prev.clicks, dImpr: p.cur.impressions - p.prev.impressions }))
    .sort((a, b) => Math.abs(b.dClicks) - Math.abs(a.dClicks) || Math.abs(b.dImpr) - Math.abs(a.dImpr));
}

const sum = (rows, f) => rows.reduce((s, r) => s + r[f], 0);
const sign = (n) => (n > 0 ? `+${n}` : `${n}`);
const short = (u) => u.replace(/^https?:\/\/[^/]+/, '') || '/';

export function report({ w, curRows, prevRows, prs }) {
  const diff = compare(curRows, prevRows);
  const [c, p] = [sum(curRows, 'clicks'), sum(prevRows, 'clicks')];
  const [ci, pi] = [sum(curRows, 'impressions'), sum(prevRows, 'impressions')];
  const row = (d) => `| ${short(d.page)} | ${d.cur.clicks} | ${d.prev.clicks} | ${sign(d.dClicks)} | ${d.cur.impressions} | ${sign(d.dImpr)} |`;
  const head = '| Page | Clicks | Before | Change | Impressions | Change |\n|---|---|---|---|---|---|';
  const up = diff.filter((d) => d.dClicks > 0).slice(0, 10);
  const down = diff.filter((d) => d.dClicks < 0).slice(0, 5);
  return [
    `## ${w.cur[0]} to ${w.cur[1]} (vs ${w.prev[0]} to ${w.prev[1]})`,
    `**Clicks:** ${c} (${sign(c - p)} from ${p}) · **Impressions:** ${ci} (${sign(ci - pi)} from ${pi})`,
    '### Biggest gains', up.length ? `${head}\n${up.map(row).join('\n')}` : '_None._',
    '### Biggest drops', down.length ? `${head}\n${down.map(row).join('\n')}` : '_None._',
    '### PRs merged in the last 14 days',
    prs.length ? prs.map((x) => `- #${x.number} ${x.title} (merged ${x.merged_at.slice(0, 10)})`).join('\n') : '_None._',
    '_Search Console usually takes 2 to 4 weeks to show the effect of a change._',
  ].join('\n\n');
}

async function googleToken(key) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({
    iss: key.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  })}`;
  const sig = crypto.createSign('RSA-SHA256').update(unsigned).sign(key.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  if (!r.ok) throw new Error(`Google token: ${r.status} ${await r.text()}`);
  return (await r.json()).access_token;
}

async function gsc(token, site, [startDate, endDate]) {
  const r = await fetch(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ startDate, endDate, dimensions: ['page'], rowLimit: 1000 }),
  });
  if (!r.ok) throw new Error(`Search Console: ${r.status} ${await r.text()}`);
  return (await r.json()).rows || [];
}

async function gh(path, init = {}) {
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}${path}`, {
    ...init, headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', ...init.headers },
  });
  if (!r.ok) throw new Error(`GitHub ${path}: ${r.status} ${await r.text()}`);
  return r.json();
}

async function main() {
  if (!process.env.GSC_SERVICE_ACCOUNT) throw new Error('GSC_SERVICE_ACCOUNT is not set');
  const key = JSON.parse(process.env.GSC_SERVICE_ACCOUNT);
  const site = process.env.GSC_SITE || 'sc-domain:wayzyy.com';
  const w = windows();
  const token = await googleToken(key);
  const [curRows, prevRows] = await Promise.all([gsc(token, site, w.cur), gsc(token, site, w.prev)]);

  const since = day(new Date(), -14);
  const prs = process.env.GITHUB_TOKEN
    ? (await gh('/pulls?state=closed&sort=updated&direction=desc&per_page=50')).filter((x) => x.merged_at && x.merged_at >= since)
    : [];
  const body = report({ w, curRows, prevRows, prs });
  if (!process.env.GITHUB_TOKEN) return console.log(body);

  const open = await gh('/issues?labels=seo-weekly&state=open&per_page=1');
  const issue = open[0] || (await gh('/issues', { method: 'POST', body: JSON.stringify({
    title: 'SEO weekly report', labels: ['seo-weekly'],
    body: 'A Search Console summary is added here every Monday by `.github/workflows/seo-weekly.yml`.',
  }) }));
  await gh(`/issues/${issue.number}/comments`, { method: 'POST', body: JSON.stringify({ body }) });
  console.log(`Posted to issue #${issue.number}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main().catch((e) => { console.error(e.message); process.exit(1); });

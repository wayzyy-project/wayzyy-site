import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, report, windows } from '../scripts/seo-weekly.mjs';

const r = (page: string, clicks: number, impressions: number) => ({ keys: [page], clicks, impressions, position: 5 });

test('compare merges both weeks and sorts by click change', () => {
  const d = compare([r('https://wayzyy.com/a', 10, 100), r('https://wayzyy.com/new', 3, 30)], [r('https://wayzyy.com/a', 2, 50), r('https://wayzyy.com/gone', 5, 40)]);
  assert.deepEqual(d.map((x) => [x.page.slice(18), x.dClicks]), [['/a', 8], ['/gone', -5], ['/new', 3]]);
});

test('windows are 7 days each, back to back, ending 3 days ago', () => {
  assert.deepEqual(windows(new Date('2026-12-28T12:00:00Z')), { cur: ['2026-12-19', '2026-12-25'], prev: ['2026-12-12', '2026-12-18'] });
});

test('report shows totals, gains, drops and PRs', () => {
  const md = report({
    w: windows(new Date('2026-12-28T12:00:00Z')),
    curRows: [r('https://wayzyy.com/a', 10, 100)], prevRows: [r('https://wayzyy.com/b', 4, 20)],
    prs: [{ number: 49, title: 'GEO pass', merged_at: '2026-12-18T10:00:00Z' }],
  });
  assert.match(md, /\*\*Clicks:\*\* 10 \(\+6 from 4\)/);
  assert.match(md, /\| \/a \| 10 \| 0 \| \+10 \|/);
  assert.match(md, /\| \/b \| 0 \| 4 \| -4 \|/);
  assert.match(md, /- #49 GEO pass \(merged 2026-12-18\)/);
});

import { routeMap, impact, impactLine } from '../scripts/seo-weekly.mjs';

test('routeMap maps page files to their routes', () => {
  const app = `const A = lazy(() => import("./pages/blog/IsAirbnbLegalInGoa"));
const P = lazy(() => import("./pages/Property"));
<Route path="/blog/is-airbnb-legal-in-goa" element={<A />} />
<Route path="/stay/:id" element={<P />} />`;
  assert.deepEqual(routeMap(app), { 'src/pages/blog/IsAirbnbLegalInGoa': '/blog/is-airbnb-legal-in-goa' });
});

test('impact compares 4 weeks before and after each merge with the whole site', () => {
  const row = (page: string, date: string, clicks: number) => ({ keys: [page, date], clicks, impressions: clicks * 10 });
  const rows = [
    row('/a', '2026-11-10', 10), row('/a', '2026-11-20', 20), // before / after a 2026-11-15 merge
    row('/b', '2026-11-10', 90), row('/b', '2026-11-20', 90),
    row('/a', '2026-11-15', 99), // merge day is left out
  ];
  rows.push(row('/new', '2026-11-20', 7)); // new article: no impressions before its merge
  const i = impact(rows, [{ number: 49, merged_at: '2026-11-15T08:00:00Z', pages: ['/a', '/new'] }]);
  assert.deepEqual([i.updated, i.pBefore, i.pAfter, i.newPages, i.newClicks], [1, 10, 20, 1, 7]);
  assert.deepEqual([i.sBefore, i.sAfter], [100, 117]);
  assert.match(impactLine(i), /New pages:\*\* 1, with 7 clicks/);
  assert.match(impactLine(i), /\(\+100%\), while the whole site went \+17%.*better than the site/);
  assert.equal(impact(rows, []), null);
});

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

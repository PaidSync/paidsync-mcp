import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../search-term-review/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('keeps a converting query out of negative suggestions', () => {
  const fixture = read('../search-term-review/fixtures/sample.json');
  assert.deepEqual(analyze(fixture), read('../search-term-review/expected/sample.json'));
  fixture.rows.push({ campaign: 'Other', query: 'jobs', spend: 1, clicks: 1, conversions: 1 });
  const result = analyze(fixture);
  assert.equal(result.reviewCandidates.some(row => row.query === 'jobs'), false);
  assert.ok(result.protectedConvertingQueries.includes('jobs'));
});

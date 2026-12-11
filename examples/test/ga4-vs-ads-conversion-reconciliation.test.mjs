import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../ga4-vs-ads-conversion-reconciliation/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('explains metadata gaps without forcing conversion equality', () => {
  assert.deepEqual(analyze(read('../ga4-vs-ads-conversion-reconciliation/fixtures/sample.json')),
    read('../ga4-vs-ads-conversion-reconciliation/expected/sample.json'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../cross-platform-spend-reconciliation/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('reconciles spend within each currency', () => {
  assert.deepEqual(analyze(read('../cross-platform-spend-reconciliation/fixtures/sample.json')),
    read('../cross-platform-spend-reconciliation/expected/sample.json'));
});

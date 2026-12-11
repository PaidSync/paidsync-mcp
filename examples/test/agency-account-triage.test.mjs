import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../agency-account-triage/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('ranks accounts by visible issues with stable tie order', () => {
  assert.deepEqual(analyze(read('../agency-account-triage/fixtures/sample.json')),
    read('../agency-account-triage/expected/sample.json'));
});

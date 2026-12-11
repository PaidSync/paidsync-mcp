import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../budget-pacing-change-preview/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('previews before and after budget without applying', () => {
  assert.deepEqual(analyze(read('../budget-pacing-change-preview/fixtures/sample.json')),
    read('../budget-pacing-change-preview/expected/sample.json'));
});

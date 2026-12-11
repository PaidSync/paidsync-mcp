import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { analyze } from '../meta-creative-fatigue/analyze.mjs';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
test('warns on sparse data and flags only supported fatigue cases', () => {
  assert.deepEqual(analyze(read('../meta-creative-fatigue/fixtures/sample.json')),
    read('../meta-creative-fatigue/expected/sample.json'));
});

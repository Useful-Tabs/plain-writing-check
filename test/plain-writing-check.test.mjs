import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkDraft } from '../src/index.mjs';

test('a plain draft passes', () => assert.deepEqual(checkDraft('The export runs at noon. Reply if that time is wrong.'), []));
test('stock phrases are flagged', () => {
  const flags = checkDraft('Great question! We leverage a seamless pipeline.');
  assert.ok(flags.includes('chatbot filler'), flags.join('; '));
  assert.ok(flags.includes('an inflated word'), flags.join('; '));
});
test('empty input has nothing to flag', () => assert.deepEqual(checkDraft(''), []));

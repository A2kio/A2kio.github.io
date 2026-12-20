import assert from 'node:assert/strict';
import { test } from 'node:test';
import { copy } from './site.ts';

test('both languages list the same things', () => {
  for (const key of ['facts', 'bio', 'skills', 'projects', 'sayings'] as const) assert.equal(copy.cs[key].length, copy.en[key].length, key);
});

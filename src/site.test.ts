import assert from 'node:assert/strict';
import { test } from 'node:test';
import { copy } from './site.ts';

test('menu labels only use letters the pixel font (Silkscreen) has', () => {
  for (const t of Object.values(copy))
    for (const label of [...Object.values(t.menu), ...t.projects.map((p) => p.title)])
      assert.doesNotMatch(label, /[čďěňřťů]/i, label);
});

test('both languages list the same things', () => {
  for (const key of ['facts', 'bio', 'skills', 'projects'] as const) assert.equal(copy.cs[key].length, copy.en[key].length, key);
});

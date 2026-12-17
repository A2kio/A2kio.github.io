import assert from 'node:assert/strict';
import { test } from 'node:test';
import { constellations, figures, randomConstellation } from './constellations.ts';

test('every line joins two stars that exist', () => {
  for (const [key, { stars, lines }] of Object.entries({ ...constellations, ...figures })) {
    assert.ok(stars.length <= 4, `${key}: the home page draws 4 stars`);
    for (const i of lines.flat()) assert.ok(i < stars.length, `${key}: star ${i}`);
  }
});

test('random constellations are connected and uncrowded', () => {
  for (let n = 0; n < 2000; n++) {
    const { stars, lines } = randomConstellation(3 + (n % 2));
    assert.equal(stars.length, 3 + (n % 2));
    assert.deepEqual(lines.map((l) => l[1]), stars.slice(1).map((_, i) => i + 1));
    for (const [a, b] of lines) {
      assert.ok(a < b);
      assert.ok(Math.hypot(stars[a][1] - stars[b][1], stars[a][2] - stars[b][2]) > 0.2);
    }
  }
});

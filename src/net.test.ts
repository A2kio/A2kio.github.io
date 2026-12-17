import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createNet, forward, makeData, SIZES, train } from './net.ts';

const seeded = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

test('the network on the Work page learns', () => {
  for (let seed = 1; seed <= 10; seed++) {
    const random = seeded(seed * 1000);
    const data = makeData(64, random);
    const net = createNet(SIZES, random);
    for (let i = 0; i < 600; i++) train(net, data);
    const right = data.filter((s) => forward(net, s.x).at(-1)![0] > 0.5 === (s.y === 1)).length;
    assert.ok(right / data.length > 0.97, `seed ${seed}: ${right} of ${data.length}`);
  }
});

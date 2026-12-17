/** A small fully connected network: tanh hidden layers, one sigmoid output, trained by gradient descent. */
export interface Net {
  w: number[][][]; // w[layer][to][from]
  b: number[][];
  vw: number[][][]; // momentum
  vb: number[][];
}
/** Neurons per layer of the one on the Work page. */
export const SIZES = [2, 4, 3, 1];
export type Sample = { x: [number, number]; y: 0 | 1 };

export function createNet(sizes: number[], random = Math.random): Net {
  const shape = (fill: (from: number) => number) =>
    sizes.slice(1).map((to, l) => Array.from({ length: to }, () => Array.from({ length: sizes[l] }, () => fill(sizes[l]))));
  const zeros = () => sizes.slice(1).map((to) => Array<number>(to).fill(0));
  return { w: shape((from) => ((random() * 2 - 1) * 1.7) / Math.sqrt(from)), b: zeros(), vw: shape(() => 0), vb: zeros() };
}

/** Activations of every layer, input first. */
export function forward(net: Net, x: number[]): number[][] {
  const out = [x];
  net.w.forEach((layer, l) => {
    const z = layer.map((row, j) => row.reduce((sum, w, i) => sum + w * out[l][i], net.b[l][j]));
    out.push(l === net.w.length - 1 ? z.map((v) => 1 / (1 + Math.exp(-v))) : z.map(Math.tanh));
  });
  return out;
}

/** One pass over the data, then one update. Returns the mean loss before the update. */
export function train(net: Net, data: Sample[], rate = 0.12, momentum = 0.9): number {
  const gw = net.w.map((layer) => layer.map((row) => row.map(() => 0)));
  const gb = net.b.map((row) => row.map(() => 0));
  let loss = 0;
  for (const { x, y } of data) {
    const a = forward(net, x);
    const p = a[a.length - 1][0];
    loss -= Math.log(Math.max(1e-9, y ? p : 1 - p));
    let delta = [p - y];
    for (let l = net.w.length - 1; l >= 0; l--) {
      delta.forEach((d, j) => {
        gb[l][j] += d;
        a[l].forEach((v, i) => (gw[l][j][i] += d * v));
      });
      delta = a[l].map((v, i) => (1 - v * v) * delta.reduce((sum, d, j) => sum + d * net.w[l][j][i], 0));
    }
  }
  const step = rate / data.length;
  net.w.forEach((layer, l) =>
    layer.forEach((row, j) => {
      row.forEach((_, i) => (row[i] += net.vw[l][j][i] = momentum * net.vw[l][j][i] - step * gw[l][j][i]));
      net.b[l][j] += net.vb[l][j] = momentum * net.vb[l][j] - step * gb[l][j];
    }),
  );
  return loss / data.length;
}

/** Points to tell apart: 1 is a disc in the middle, 0 a ring around it. */
export const makeData = (count = 64, random = Math.random): Sample[] =>
  Array.from({ length: count }, (_, i) => {
    const y = (i % 2) as 0 | 1;
    const r = y ? random() * 0.42 : 0.68 + random() * 0.27, a = random() * Math.PI * 2;
    return { x: [Math.cos(a) * r, Math.sin(a) * r], y };
  });

export interface Constellation {
  /** name, x, y (both -1..1, y down) */
  stars: [string, number, number][];
  lines: [number, number][];
}

/** One simple shape per page, at most 4 stars each. The big one on the home page steps through them, though phones skip Crux. */
export const constellations = {
  crux: {
    stars: [['Gacrux', 0.02, -0.95], ['Acrux', -0.02, 0.95], ['Mimosa', -0.75, -0.1], ['Imai', 0.75, -0.3]],
    lines: [[0, 1], [2, 3]],
  },
  triangulum: {
    stars: [['Mothallah', -0.8, 0.6], ['Deltotum', 0.75, 0.75], ['Apdu', 0.1, -0.8]],
    lines: [[0, 1], [1, 2], [2, 0]],
  },
  aries: {
    stars: [['Hamal', -0.85, -0.45], ['Sheratan', 0.35, 0], ['Mesarthim', 0.8, 0.7]],
    lines: [[0, 1], [1, 2]],
  },
  corvus: {
    stars: [['Algorab', -0.6, -0.6], ['Gienah', 0.6, -0.75], ['Minkar', 0.8, 0.6], ['Kraz', -0.7, 0.75]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
} satisfies Record<string, Constellation>;

/** The corner of the home page steps through these. Real positions. */
export const figures: Record<string, Constellation> = {
  // The Great Diamond, across the spring sky.
  diamond: {
    stars: [['Arcturus', -0.71, -0.23], ['Cor Caroli', 0.06, -1.00], ['Denebola', 0.71, -0.04], ['Spica', -0.22, 1.00]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0]],
  },
  // The Crab, an upside-down Y.
  cancer: {
    stars: [['Asellus Australis', -0.18, 0.08], ['Iota Cancri', -0.22, -1.00], ['Acubens', -0.51, 0.73], ['Tarf', 0.51, 1.00]],
    lines: [[0, 1], [0, 2], [0, 3]],
  },
  // The handle of the Big Dipper.
  handle: {
    stars: [['Alioth', 0.16, -0.42], ['Megrez', 1.00, -0.57], ['Mizar', -0.49, -0.26], ['Alkaid', -1.00, 0.57]],
    lines: [[1, 0], [0, 2], [2, 3]],
  },
  // The Summer Triangle.
  summer: {
    stars: [['Vega', 0.73, -0.64], ['Deneb', -0.73, -1.00], ['Altair', -0.14, 1.00]],
    lines: [[0, 1], [1, 2], [2, 0]],
  },
};

export type Sky = keyof typeof constellations;

/** Scatters a few stars without crowding and joins each to its nearest neighbour. */
export function randomConstellation(count: number): Constellation {
  const stars: Constellation['stars'] = [];
  const lines: Constellation['lines'] = [];
  // The required gap shrinks with every try, so this always ends.
  for (let gap = 1.2; stars.length < count; gap *= 0.99) {
    const x = Math.random() * 2 - 1;
    const y = Math.random() * 2 - 1;
    const gaps = stars.map((s) => Math.hypot(s[1] - x, s[2] - y));
    const nearest = Math.min(...gaps);
    if (Math.hypot(x, y) > 1 || nearest < gap) continue;
    if (stars.length) lines.push([gaps.indexOf(nearest), stars.length]);
    stars.push(['', x, y]);
  }
  return { stars, lines };
}

// Draws the mother church of Linguaglossa, Santa Maria delle Grazie: the yellow front with its stone pilasters, lava portals and curled gable, the bell tower with its clock, the nave, the aisles and the transept.
//   node site/scripts/art/etna-linguaglossa.mjs .cache/etna/linguaglossa.glb
// All positions are meters east and north of 37.8441614, 15.1415141, and heights are above the square at the main door (535.8 m above the sea in the survey).
// Outlines and gutter heights are from the region's survey, Carta Tecnica 1:2000 (Regione Siciliana, CC BY 4.0). They agree with OpenStreetMap's way 102487261.
// Estimated from openly licensed photos of the square: everything on the front and the tower. No photo of the other sides was found, so their windows are guesses.
import { arch, ccw, circle, DARK, IRON, pairs, stones } from "./taormina-stone.mjs";

const { PI, cos, sin } = Math, k = stones(17), { s } = k;
const WALL = "plaster #e3cc92", SIDE = "plaster #dcc795", STONE = "stone #a8987b", EDGE = "stone #b9aa8c", LAVA = "stone #4b4a4b", LIGHT = "stone #5c5a59", MARBLE = "stone #ece8de", WOOD = "paint #5a3023", TILE = "tile #b08a68", GLASS = "glass #6f8290", TOWER = "plaster #ead9ad", TRIM = "stone #d9cdb2";
const LOW = -7, AISLE = 10.8, NAVE = 15.9, CROSS = 19.4, TOP = 17.7;
const W = [-6.5, -29.1], E = [14.6, -29], f = k.face(W, E), L = f.l, M = L / 2, U0 = 5.5, U1 = L - 5.5;
const inside = (g, thick) => ({ p: (x, y) => g.p(g.l - x, y, -thick) });

/** A curved line from a list of spots on a circle: center, radius, and the turn in degrees from and to. */
const bow = (x, y, rx, ry, a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = ((a + ((b - a) * i) / n) * PI) / 180; return [x + rx * cos(t), y + ry * sin(t)]; });
/** A cornice: three ledges, each further out than the one below. */
const cornice = (x0, x1, y, m = STONE, z = 0, g = f) => { for (const [a, b, out] of [[0, 0.2, 0.2], [0.2, 0.42, 0.34], [0.42, 0.62, 0.55]]) k.block(m, g, x0 - out * 0.6, x1 + out * 0.6, y + a, y + b, z - 0.1, z + out); };
/** A pilaster with a foot and a capital. */
const pilaster = (x0, x1, y0, y1, out = 0.22) => { k.block(STONE, f, x0, x1, y0, y1, 0, out); k.block(EDGE, f, x0 - 0.12, x1 + 0.12, y0, y0 + (y0 < 1 ? 1.5 : 0.5), 0, out + 0.12); k.block(EDGE, f, x0 - 0.1, x1 + 0.1, y1 - 0.45, y1 - 0.3, 0, out + 0.1); k.block(EDGE, f, x0 - 0.16, x1 + 0.16, y1 - 0.18, y1, 0, out + 0.16); for (let y = y0 + 2; y < y1 - 1; y += 0.7) if (k.random() > 0.35) k.block(k.random() > 0.5 ? "stone #9b8b70" : "stone #b3a489", f, x0 + 0.05, x1 - 0.05, y, y + 0.55, out - 0.05, out + 0.02); };
/** A small stone obelisk on a block. */
const spike = (x, y, h = 1.3) => { k.block(EDGE, f, x - 0.38, x + 0.38, y, y + 0.55, -0.55, 0.25); k.block(STONE, f, x - 0.46, x + 0.46, y + 0.55, y + 0.67, -0.63, 0.33); const c = f.p(x, 0, -0.15); k.turned(EDGE, [c[0], -c[2]], [[y + 0.67, 0.2], [y + 0.85, 0.34], [y + 0.95, 0.24], [y + 0.67 + h * 0.8, 0.13], [y + 0.67 + h, 0.02]], 8); };
/** A window in a frame of lava with a curved hood. */
const framed = (x, half, y0, y1, { bow: round = false } = {}) => { const o = round ? arch(x, half, y0, y1, { n: 10 }) : [[x - half, y0], [x + half, y0], [x + half, y1], [x - half, y1]]; k.reveal(LAVA, f, o, -0.35, 0.02); k.sheet(GLASS, f, o, [], -0.35); for (let i = 1; i < 4; i++) k.block(IRON, f, x - half + (i * half) / 2 - 0.025, x - half + (i * half) / 2 + 0.025, y0, y1 - (round ? half * 0.3 : 0), -0.33, -0.28); for (let y = y0 + 0.6; y < y1 - 0.3; y += 0.6) k.block(IRON, f, x - half, x + half, y - 0.02, y + 0.02, -0.33, -0.28);
  const g = half + 0.38; k.sheet(LAVA, f, [[x - g, y0 - 0.15], [x + g, y0 - 0.15], [x + g, y1 + 0.4], [x - g, y1 + 0.4]], [o], 0.14); for (const j of [-1, 1]) k.block(LAVA, f, j < 0 ? x - g : x + half + 0.02, j < 0 ? x - half - 0.02 : x + g, y0 - 0.15, y1 + 0.4, 0, 0.14); k.block(LAVA, f, x - g - 0.18, x + g + 0.18, y0 - 0.4, y0 - 0.15, 0, 0.34); k.block(LAVA, f, x - g - 0.15, x + g + 0.15, y1 + 0.4, y1 + 0.58, 0, 0.34); k.slab(LIGHT, f, [[x - g, y1 + 0.58], [x + g, y1 + 0.58], ...bow(x, y1 + 0.58, g, 0.62, 0, 180)], 0, 0.2); k.band(LAVA, f, bow(x, y1 + 0.62, g + 0.05, 0.68, 0, 180), 0.18, 0.42); return o; };

// ---- The front ----
{
  const doors = [[3.2, 0.95, 3.4], [L - 3.2, 0.95, 3.4]], holes = doors.map(([x, h, y]) => [[x - h, 0.001], [x + h, 0.001], [x + h, y], [x - h, y]]), MAIN = [[M - 1.45, 0.001], [M + 1.45, 0.001], [M + 1.45, 5.5], [M - 1.45, 5.5]], low = doors.map(([x]) => framed(x, 0.72, 5, 7.1, { bow: true })), high = framed(M, 0.95, 11.9, 15.2);
  const side = (j) => bow(M + j * (U1 - M + 3.1), TOP - 2.1, 3.1, 4.3, j > 0 ? 180 : 0, j > 0 ? 270 : -90, 10);
  // The upper wall sweeps down to both sides in a curve.
  k.sheet(WALL, f, [[0, LOW], [L, LOW], [L, AISLE], ...side(1).reverse(), [U1, TOP], [U0, TOP], ...side(-1), [0, AISLE]], [...holes, MAIN, ...low, high]); k.sheet(SIDE, inside(f, 0.5), [[0, AISLE - 1], [L, AISLE - 1], [L, AISLE], [L - 4, AISLE + 1], [U1, TOP], [U0, TOP], [4, AISLE + 1], [0, AISLE]]);
  for (const j of [-1, 1]) k.band(STONE, f, side(j), 0.35, 0.75, -0.5);
  for (const x of [0.05, 5.15, L - 6.55, L - 1.45]) pilaster(x, x + 1.4, 0, 9.9); k.block(STONE, f, 0, L, 9.9, 10.25, 0, 0.3); cornice(0, L, 10.25); for (const x of [U0, U1 - 1.25]) pilaster(x, x + 1.25, 10.87, TOP - 0.55);
  k.block(STONE, f, U0, U1, TOP - 0.55, TOP - 0.3, 0, 0.3); cornice(U0, U1, TOP - 0.3);
  // The curled gable: two stone waves that climb to a block with an iron cross.
  const y = TOP + 0.32; for (const j of [-1, 1]) { const wave = [[M + j * 3.6, y], [M + j * 3.3, y + 0.25], [M + j * 2.6, y + 0.5], [M + j * 2, y + 1], [M + j * 1.55, y + 1.65], [M + j * 1.15, y + 1.75], [M + j * 0.9, y + 1.35], [M + j * 0.9, y]]; k.slab(WALL, f, wave, -0.45, 0.05); k.sheet(WALL, { p: (u, v) => f.p(-u, v, -0.45) }, wave.map(([u, v]) => [-u, v])); k.band(STONE, f, wave.slice(0, 7), 0.24, 0.65, -0.5); spike(j < 0 ? U0 + 0.62 : U1 - 0.62, y); spike(j < 0 ? 2.6 : L - 2.6, 10.87, 1.2); spike(j < 0 ? 0.5 : L - 0.5, 10.87, 0.9); }
  k.block(EDGE, f, M - 0.62, M + 0.62, y, y + 1.9, -0.55, 0.2); k.block(STONE, f, M - 0.8, M + 0.8, y + 1.9, y + 2.12, -0.7, 0.38); s.bar(IRON, f.p(M, y + 2.1, -0.15), f.p(M, y + 4.5, -0.15), 0.07); s.bar(IRON, f.p(M - 0.75, y + 3.6, -0.15), f.p(M + 0.75, y + 3.6, -0.15), 0.07); for (const [a, b] of [[-0.75, 3.6], [0.75, 3.6], [0, 4.45]]) { const o = circle(M + a, y + b, 0.16, 8); k.band(IRON, f, [...o, o[0]], 0.05, 0.06, -0.18); }
  // Side doors in lava, each with a marble coat of arms under its window.
  for (const [i, [x, h, t]] of doors.entries()) { k.reveal(LAVA, f, holes[i], -0.4, 0.02); k.sheet(WOOD, f, holes[i], [], -0.4); for (const j of [-1, 1]) k.block(LAVA, f, x + j * (h + 0.22) - 0.22, x + j * (h + 0.22) + 0.22, 0, t, 0, 0.18); k.block(LAVA, f, x - h - 0.44, x + h + 0.44, t, t + 0.42, 0, 0.2); k.block(LIGHT, f, x - h - 0.6, x + h + 0.6, t + 0.42, t + 0.6, 0, 0.38); k.slab(MARBLE, f, circle(x, t + 1.02, 0.36, 12), 0, 0.2); k.block(WOOD, f, x - 0.03, x + 0.03, 0, t, -0.4, -0.35); }
  // The main portal: steps of lava pilasters, a ledge, and a gable that is broken by a lava panel with a marble relief.
  k.reveal(LAVA, f, MAIN, -0.6, 0.02); k.sheet(WOOD, f, MAIN, [], -0.6); k.block("paint #43241a", f, M - 0.04, M + 0.04, 0, 5.5, -0.6, -0.54); for (const [u, a, b] of [[-0.75, 0.5, 1.9], [0.75, 0.5, 1.9], [-0.75, 2.2, 3.6], [0.75, 2.2, 3.6], [-0.75, 3.9, 5.2], [0.75, 3.9, 5.2]]) k.block("paint #6b3b2a", f, M + u - 0.5, M + u + 0.5, a, b, -0.6, -0.55);
  for (const j of [-1, 1]) { for (const [a, w, z] of [[1.72, 0.27, 0.22], [2.3, 0.33, 0.42]]) { k.block(LAVA, f, M + j * a - w, M + j * a + w, 0, 5.5, 0, z); k.block(LIGHT, f, M + j * a - w - 0.07, M + j * a + w + 0.07, 0, 0.9, 0, z + 0.08); k.block(LIGHT, f, M + j * a - w - 0.07, M + j * a + w + 0.07, 5.2, 5.5, 0, z + 0.1); } k.band(LAVA, f, bow(M + j * 2.75, 6.75, 1.5, 1.35, j > 0 ? 90 : 90, j > 0 ? 180 : 0, 8), 0.3, 0.6); k.slab(LIGHT, f, [[M + j * 2.7, 6.75], [M + j * 1.3, 6.75], ...bow(M + j * 2.75, 6.75, 1.4, 1.25, j > 0 ? 180 : 0, 90, 8)], 0, 0.4); }
  k.block(LAVA, f, M - 2.7, M + 2.7, 5.5, 6.3, 0, 0.45); k.block(LIGHT, f, M - 2.95, M + 2.95, 6.3, 6.75, 0, 0.75); k.slab(LAVA, f, [[M - 1.2, 6.75], [M + 1.2, 6.75], [M + 1.2, 8.3], [M + 1.75, 8.5], [M + 1.5, 9.2], [M + 0.8, 9.3], [M + 0.4, 9.65], [M - 0.4, 9.65], [M - 0.8, 9.3], [M - 1.5, 9.2], [M - 1.75, 8.5], [M - 1.2, 8.3]], 0, 0.3); k.block(MARBLE, f, M - 0.62, M + 0.62, 7.3, 8.5, 0.28, 0.44); k.slab(MARBLE, f, circle(M, 8.6, 0.34, 10), 0.28, 0.42);
  k.block(EDGE, f, -0.1, L + 0.1, LOW, 0.16, 0, 0.75);
}

// ---- The nave, the aisles, the transept and the choir ----
const q = (p, y) => k.at(...p, y), P = { sw: W, se: E, nw: [-6.5, 9.6], ne: [14, 10.5], nsw: [-1, -29.1], nse: [8.6, -29.1], nnw: [-1.1, 9.8], nne: [8.5, 10.2] };
/** Small round-headed windows along a wall. */
const row = (g, xs, half, y0, y1) => xs.map((x) => { const o = arch(x, half, y0, y1, { n: 8 }); k.reveal(TRIM, g, o, -0.25, 0.02); k.sheet(GLASS, g, o, [], -0.25); k.band(TRIM, g, [o[1], ...o.slice(2), o[0]], 0.18, 0.08); return o; });
const wall = (a, b, y0, y1, xs = [], win = []) => { const g = k.face(a, b); k.sheet(SIDE, g, [[0, y0], [g.l, y0], [g.l, y1], [0, y1]], row(g, xs, ...win)); k.block(TRIM, g, 0, g.l, y1 - 0.25, y1 + 0.05, -0.2, 0.28); return g; };
wall(P.se, P.ne, LOW, AISLE, [6, 13, 20, 27, 34], [0.55, 6.2, 8.4]); wall(P.nw, P.sw, LOW, AISLE, [4, 11, 18, 31], [0.55, 6.2, 8.4]);
wall(P.nse, P.nne, AISLE, NAVE, [5, 11.5, 18, 24.5, 31], [0.6, 13, 15]); wall(P.nnw, P.nsw, AISLE, NAVE, [8, 14.5, 21, 27.5, 34], [0.6, 13, 15]);
s.quad(TILE, q(P.se, AISLE), q(P.ne, AISLE), q(P.nne, 12.6), q(P.nse, 12.6)); s.quad(TILE, q(P.nw, AISLE), q(P.sw, AISLE), q(P.nsw, 12.6), q(P.nnw, 12.6));
{ const a = [3.8, -28.6], b = [3.7, 10], R = 17.7; s.quad(TILE, q(P.nse, NAVE), q(P.nne, NAVE), q(b, R), q(a, R)); s.quad(TILE, q(P.nnw, NAVE), q(P.nsw, NAVE), q(a, R), q(b, R)); s.bar(TILE, q(a, R + 0.03), q(b, R + 0.03), 0.3, 0.16); }
{
  const T = [[-8.8, 9.7], [16.1, 10.5], [16, 20.2], [-8.8, 19.8]]; pairs(ccw(T)).forEach(([a, b], i) => wall(a, b, LOW, CROSS, i % 2 ? [5] : i ? [4, 21] : [], [0.8, 11.5, 15]));
  const a = [-8.8, 14.75], b = [16.05, 15.3], R = CROSS + 1.9; s.quad(TILE, q(T[0], CROSS), q(T[1], CROSS), q(b, R), q(a, R)); s.quad(TILE, q(T[2], CROSS), q(T[3], CROSS), q(a, R), q(b, R)); s.tri(SIDE, q(T[1], CROSS), q(T[2], CROSS), q(b, R)); s.tri(SIDE, q(T[3], CROSS), q(T[0], CROSS), q(a, R)); s.bar(TILE, q(a, R + 0.03), q(b, R + 0.03), 0.3, 0.16);
  const C = [[-1.2, 19.9], [8.5, 20], [8.5, 26], [-1.3, 25.7]]; pairs(ccw(C)).forEach(([c, d], i) => { if (i) wall(c, d, LOW, 18.3, i === 2 ? [] : [3], [0.7, 11.5, 14.5]); }); const m = [3.65, 25.85], o = [3.65, 20]; s.quad(TILE, q(C[1], 18.3), q(C[2], 18.3), q(m, 19.7), q(o, 19.7)); s.quad(TILE, q(C[3], 18.3), q(C[0], 18.3), q(o, 19.7), q(m, 19.7)); s.tri(SIDE, q(C[2], 18.3), q(C[3], 18.3), q(m, 19.7));
}

// ---- The bell tower, with the clock under the bells and a small dome ----
{
  const O = [[-10, -17.8], [-6, -18.9], [-4.9, -15.2], [-8.8, -14]], c = [-7.43, -16.48], grow = (d) => ccw(O).map(([x, y]) => { const r = Math.hypot(x - c[0], y - c[1]); return [c[0] + ((x - c[0]) * (r + d)) / r, c[1] + ((y - c[1]) * (r + d)) / r]; });
  const ledge = (y, d = 0.35, h = 0.3) => k.prism(TRIM, grow(d), y, y + h);
  for (const [a, b] of pairs(ccw(O))) {
    const g = k.face(a, b), m = g.l / 2, bell = arch(m, 0.72, 20.3, 23.6, { n: 12 }); k.sheet(TOWER, g, [[0, LOW], [g.l, LOW], [g.l, 24.9], [0, 24.9]], [bell]); k.reveal(TRIM, g, bell, -0.7, 0.02); k.sheet(DARK, g, bell, [], -0.7); k.band(TRIM, g, [bell[1], ...bell.slice(2), bell[0]], 0.22, 0.12);
    for (const x of [0.38, g.l - 0.38]) { k.block(TRIM, g, x - 0.33, x + 0.33, 12.6, 18.9, 0, 0.12); k.block(TRIM, g, x - 0.33, x + 0.33, 19.3, 24.5, 0, 0.14); } for (let i = 0; i < 6; i++) k.block(TRIM, g, m - 0.62 + i * 0.25 - 0.05, m - 0.62 + i * 0.25 + 0.05, 20.3, 21.1, -0.1, 0); k.block(TRIM, g, m - 0.8, m + 0.8, 21.1, 21.22, -0.15, 0.1);
    k.turned("metal #6d6046", [g.p(m, 0, -0.45)[0], -g.p(m, 0, -0.45)[2]], [[21.6, 0.42], [21.8, 0.34], [22.3, 0.26], [22.55, 0.08]], 10);
    k.slab(TRIM, g, circle(m, 17, 0.82, 24), 0, 0.12); k.slab("paint #f0ede4", g, circle(m, 17, 0.62, 24), 0.1, 0.16); k.slab(IRON, g, [[m - 0.03, 17], [m + 0.03, 17], [m + 0.03, 17.5], [m - 0.03, 17.5]], 0.16, 0.19); k.slab(IRON, g, [[m, 16.97], [m + 0.34, 16.97], [m + 0.34, 17.03], [m, 17.03]], 0.16, 0.19);
    for (let y = 0.4; y < 11.5; y += 0.55) k.block(y % 1.1 < 0.55 ? "stone #e2d6b8" : "stone #d6caa9", g, 0.04, g.l - 0.04, y, y + 0.5, 0, 0.05);
  }
  ledge(12.1); ledge(18.9); ledge(24.5, 0.3, 0.2); ledge(24.7, 0.55, 0.35); k.turned(TOWER, c, [[25, 1.95], [26.1, 1.95]], 8, 0.9); k.turned(TRIM, c, [[26.1, 2.12], [26.35, 2.12]], 8, 0.9); k.turned("stone #d4c69f", c, [[26.35, 1.85], [26.95, 1.72], [27.5, 1.35], [27.9, 0.8], [28.05, 0.5]], 16); k.turned(TRIM, c, [[28, 0.5], [28.15, 0.36], [28.9, 0.36], [29, 0.52], [29.15, 0.5], [29.5, 0.2], [29.8, 0.02]], 10); s.bar(IRON, q(c, 29.7), q(c, 30.6), 0.06);
}

// The model's own spot is the square, 3 m south of the main door.
const spot = f.p(M, 0, 3); k.save(process.argv[2], ".cache/etna/linguaglossa.glb", [spot[0], -spot[2]]);
console.log("Its spot:", (37.8441614 - spot[2] / 111320).toFixed(7), (15.1415141 + spot[0] / (111320 * cos((37.844 * PI) / 180))).toFixed(7));

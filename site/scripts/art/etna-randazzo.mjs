// Draws the Basilica di Santa Maria Assunta in Randazzo: the tower of black lava and pale limestone with its spire, the front with its toothed walls, the nave and aisles, the north transept with its three arches, the dome and the apse.
//   node site/scripts/art/etna-randazzo.mjs .cache/etna/randazzo.glb
// All positions are meters east and north of 37.8790974, 14.9493187, and heights are above the terrace at the main door (751.1 m above the sea in the survey).
// Outlines are from OpenStreetMap's way 51994237 and the region's survey, Carta Tecnica 1:2000 (Regione Siciliana, CC BY 4.0). The survey also gives the heights of the aisles (15.3 m), the nave (19.3), the tower under its spire (27.3) and the dome (28.5).
// Estimated from openly licensed photos of the west and north sides: the levels of the tower, the spire, all openings, the transept's height and the lantern. No photo of the south side and the apse was found, so their walls stay plain.
import { arch, ccw, circle, DARK, IRON, pairs, stones } from "./taormina-stone.mjs";

const { PI, cos, sin, abs, round } = Math, k = stones(41), { s } = k;
const LAVA = "ashlar #55534f", BLOCK = ["ashlar #5f5d59", "ashlar #4a4845", "ashlar #6a6762", "ashlar #444240"], BAND = "stone #6f6b64", PALE = "stone #d8ccb3", DEEP = "stone #b8ab92", TILE = "tile #8f7257", METAL = "metal #7f928c", CREAM = "plaster #e0c78c", GLASS = "glass #3c3d3c", WOOD = "paint #5b3a27", STUD = "metal #55595b";
const LOW = -6, AISLE = 15.3, NAVE = 19.3, RIDGE = 21.4, BODY = 18, NORTH = 13;
const NW = [-25.7, 3.6], SW = [-22.3, -17], front = k.face(NW, SW), MID = 10.05;
const inside = (f, thick) => ({ p: (x, y) => f.p(f.l - x, y, -thick) });

/** A pointed opening. Its outline starts with the two feet. */
const gothic = (x, half, y0, y1, n = 12) => arch(x, half, y0, y1, { n, point: half * 0.55 });
/** The same opening, wider on all sides but the foot. */
const wider = (x, half, y0, y1, d) => { const o = gothic(x, half + d, y0, y1 + d); return [o[1], ...o.slice(2), o[0]]; };
/** Pale stones of many lengths beside an opening or a corner. */
const teeth = (f, x, side, y0, y1, z = 0) => k.quoins([PALE, DEEP, PALE], f, x, side, y0, y1, { h: 0.38, long: 0.42, short: 0.24, out: 0.04 + z });
/** An opening under a pointed arch of pale stone. */
const window = (f, x, half, y0, y1, { deep = 0.5, back = DARK, trim = 0.22, sill = true } = {}) => { const o = gothic(x, half, y0, y1); k.reveal(PALE, f, o, -deep, 0.02); k.sheet(back, f, o, [], -deep); k.band(PALE, f, wider(x, half, y0, y1, trim / 2), trim, 0.1); if (sill) k.block(PALE, f, x - half - trim - 0.1, x + half + trim + 0.1, y0 - 0.2, y0, 0, 0.16); return o; };
/** A round window with six small openings around one. */
const wheel = (f, x, y, r) => { const o = circle(x, y, r, 24), shut = (q) => [...q, q[0]]; k.reveal(PALE, f, o, -0.25, 0.05); k.sheet(GLASS, f, o, [], -0.25); k.band(PALE, f, shut(circle(x, y, r + 0.12, 24)), 0.28, 0.12); for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI; k.band(PALE, f, shut(circle(x + r * 0.62 * cos(a), y + r * 0.62 * sin(a), r * 0.3, 10)), r * 0.16, 0.1, -0.22); } k.band(PALE, f, shut(circle(x, y, r * 0.26, 10)), r * 0.16, 0.1, -0.22); return o; };
/** A row of small hanging arches under a ledge, as on all the building's cornices. `y` may climb. */
const hung = (f, x0, x1, y, { step = 0.62, drop = 0.55, out = 0.18, top = 0.22 } = {}) => { const h = typeof y === "function" ? y : () => y, n = Math.max(2, round((x1 - x0) / step)), w = (x1 - x0) / n; k.slab(PALE, f, [[x0 - 0.05, h(x0)], [x1 + 0.05, h(x1)], [x1 + 0.05, h(x1) + top], [x0 - 0.05, h(x0) + top]], 0, out + 0.12); k.slab(PALE, f, [[x0, h(x0) - 0.16], [x1, h(x1) - 0.16], [x1, h(x1)], [x0, h(x0)]], 0, out); for (let i = 0; i <= n; i++) { const x = x0 + i * w; k.slab(PALE, f, [[x - 0.11, h(x) - drop * 0.75], [x, h(x) - drop], [x + 0.11, h(x) - drop * 0.75], [x + 0.17, h(x) - 0.14], [x - 0.17, h(x) - 0.14]], 0, out - 0.03); } };
/** Upright teeth with a notch on top, along a wall top that may climb. */
const swallows = (f, x0, x1, y, n, { w = 0.5, h = 0.95, thick = 0.4 } = {}) => { const up = typeof y === "function" ? y : () => y; for (let i = 0; i < n; i++) { const x = x0 + w / 2 + ((x1 - x0 - w) * i) / (n - 1), b = up(x); k.slab(PALE, f, [[x - w / 2, b - 0.15], [x + w / 2, b - 0.15], [x + w / 2, b + h], [x, b + h * 0.72], [x - w / 2, b + h]], -thick, 0.06); k.sheet(PALE, { p: (u, v) => f.p(-u, v, -thick) }, [[-x - w / 2, b - 0.15], [-x + w / 2, b - 0.15], [-x + w / 2, b + h], [-x, b + h * 0.72], [-x - w / 2, b + h]]); } };
/** A portal: rings of pale stone that step back, small columns beside them, a pointed hood and a knot on top. */
const portal = (f, x, half, y1, { rings = 3, door = WOOD, z = 0, deep = 0.9 } = {}) => {
  const o = gothic(x, half, 0, y1, 16); k.reveal(DEEP, f, o, z - deep, z + 0.02); k.sheet(door, f, o, [], z - deep);
  for (let i = 0; i < rings; i++) k.band(i % 2 ? DEEP : PALE, f, wider(x, half, 0, y1, 0.12 + i * 0.24), 0.24, 0.12 + i * 0.1, z);
  const r = half + rings * 0.24; k.band(PALE, f, wider(x, r, y1 - half - 0.3, y1 + rings * 0.24, 0.16).slice(1, -1), 0.2, 0.55, z);
  for (const j of [-1, 1]) { k.block(PALE, f, x + j * (half + rings * 0.12) - rings * 0.15, x + j * (half + rings * 0.12) + rings * 0.15, y1 - half * 1.7 - 0.3, y1 - half * 1.7, z, z + 0.5); k.block(PALE, f, x + j * (half + rings * 0.12) - rings * 0.14, x + j * (half + rings * 0.12) + rings * 0.14, 0, 0.35, z, z + 0.5); }
  const t = y1 + rings * 0.24 + 0.35; k.slab(PALE, f, [[x - 0.14, t - 0.3], [x + 0.14, t - 0.3], [x + 0.32, t + 0.25], [x, t + 0.85], [x - 0.32, t + 0.25]], z, z + 0.4);
  return o;
};
/** Courses of lava stones in slightly different grays. */
const courses = (f, x0, x1, y0, y1, clear, z = 0) => k.rubble(BLOCK, f, x0, x1, y0, y1, { each: 1.05, share: 0.55, clear, z: z - 0.02 });
const near = (list) => (x, y) => list.some(([u, w, a, b]) => abs(x - u) < w + 0.75 && y > a - 0.5 && y < b + 0.6);
const lift = (o) => o.map(([x, y]) => [x, Math.max(y, 0.001)]);

// ---- The west front ----
const SHOULDER = 5.15, crest = (x) => { const d = Math.min(x, front.l - x); return d < SHOULDER ? AISLE + d * 0.36 : 19 + (d - SHOULDER) * 0.42; };
{
  const f = front, c = [[2.65, 1.05, 0, 4.7], [f.l - 2.65, 1.05, 0, 4.7], [2.9, 0.75, 10.2, 11.7], [f.l - 2.9, 0.75, 10.2, 11.7], [5.35, 0.32, 4.6, 6.9], [f.l - 5.35, 0.32, 4.6, 6.9], [5.35, 0.32, 9.6, 11.9], [f.l - 5.35, 0.32, 9.6, 11.9]];
  const holes = [lift(portal(f, 2.65, 1.05, 4.7, { rings: 2, door: STUD, deep: 0.5 })), lift(portal(f, f.l - 2.65, 1.05, 4.7, { rings: 2, door: STUD, deep: 0.5 })), wheel(f, 2.9, 10.95, 0.62), wheel(f, f.l - 2.9, 10.95, 0.62), ...c.slice(4).map(([x, h, a, b]) => window(f, x, h, a, b, { trim: 0.2 }))];
  k.sheet(LAVA, f, [[0, LOW], [f.l, LOW], [f.l, crest(f.l)], [f.l - SHOULDER + 0.001, crest(f.l - SHOULDER + 0.001)], [f.l - SHOULDER, 19], [MID, 21.1], [SHOULDER, 19], [SHOULDER - 0.001, crest(SHOULDER - 0.001)], [0, crest(0)]], holes); courses(f, 0.1, 6, -1, 14.4, near(c)); courses(f, f.l - 6, f.l - 0.1, -1, 14.4, near(c));
  for (const [a, b, n] of [[0, SHOULDER - 0.02, 8], [f.l - SHOULDER + 0.02, f.l, 8], [SHOULDER, 6.3, 3], [13.8, f.l - SHOULDER, 3]]) { hung(f, a, b, (x) => crest(x) - 0.25); swallows(f, a, b, crest, n); }
  // The back of the wall where it stands above the roofs.
  k.sheet(LAVA, inside(f, 0.4), [[0, 13.5], [f.l, 13.5], [f.l, crest(0)], [f.l - SHOULDER, 17.1], [f.l - SHOULDER, 19], [f.l / 2, 21.1], [SHOULDER, 19], [SHOULDER, 17.1], [0, crest(0)]]);
}

// ---- The tower: a porch below, two floors with twin openings, the belfry and the spire ----
{
  const H = 3.25, C = 2.95, O = H + 0.55, PIER = 1.75, corner = (i, j, r = H) => { const q = front.p(MID + i * r, 0, C + j * r); return [q[0], -q[2]]; };
  // The walls in order: west, south, east and north, each seen from outside.
  const walls = [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]].map(([a, b]) => k.face(corner(...a), corner(...b))), L = 2 * H, m = L / 2, FLOORS = [9.6, 14.3, 18.6], GABLE = 24.6, TOP = 26.6;
  walls.forEach((f, side) => {
    const back = side === 2, foot = back ? 17 : LOW, holes = [];
    if (!back) holes.push(lift(portal(f, m, side ? 0.95 : 1.5, side ? 5.2 : 6.3, { rings: side ? 2 : 4, z: 0.05, deep: side ? 0.7 : 1.5, door: side ? DARK : WOOD })));
    for (const [n, y] of FLOORS.slice(0, 2).entries()) if (!back) for (const j of [-1, 1]) { holes.push(window(f, m + j * 0.85, 0.5, y + 0.55, y + 3.1 - n * 0.1, { deep: 0.9, trim: 0.26, sill: false })); k.band(PALE, f, wider(m + j * 0.85, 0.72, y + 2.1, y + 3.35, 0.1).slice(1, -1), 0.16, 0.22); }
    // The belfry: three openings on thin columns under one large pointed arch with a wheel in it.
    for (const j of [-1, 0, 1]) holes.push(window(f, m + j * 0.9, 0.34, FLOORS[2] + 0.6, FLOORS[2] + 2.9, { deep: 1, trim: 0.18, sill: false })); k.band(PALE, f, wider(m, 1.55, FLOORS[2] + 0.5, FLOORS[2] + 4.5, 0.15).slice(1, -1), 0.34, 0.3); holes.push(wheel(f, m, FLOORS[2] + 3.62, 0.33));
    k.sheet(LAVA, f, [[0, foot], [L, foot], [L, GABLE], [m, TOP], [0, GABLE]], holes);
    const c = [[m, side ? 1.6 : 2.6, 0, 7.6], [m, 1.5, 9.8, 13.2], [m, 1.5, 14.5, 17.6], [m, 1.9, 18.8, 23.6]]; if (!back) courses(f, PIER - 0.5, L - PIER + 0.5, 0, 24.3, near(c));
    for (const [n, y] of FLOORS.entries()) { if (back && n < 2) continue; if (!n) hung(f, PIER - 0.55, L - PIER + 0.55, y, { step: 0.4, drop: 0.45, out: 0.16 }); else k.block(PALE, f, 0, L, y - 0.05, y + 0.22, 0, 0.2); k.block(PALE, f, PIER - 0.55, L - PIER + 0.55, y + 0.4, y + 0.55, 0, 0.14); }
    if (!side) { k.block("stone #ece6da", f, m - 0.62, m + 0.62, 8.15, 8.75, 0, 0.1); k.slab("paint #e9e6dd", f, circle(m, 18.02, 0.5, 20), 0, 0.14); k.slab(IRON, f, [[m - 0.03, 18], [m + 0.03, 18], [m + 0.03, 18.4], [m - 0.03, 18.4]], 0.14, 0.17); k.slab(IRON, f, [[m, 17.99], [m + 0.28, 17.99], [m + 0.28, 18.05], [m, 18.05]], 0.14, 0.17); }
    k.slab(PALE, f, [[m, 13.35], [m + 0.3, 13.75], [m, 14.15], [m - 0.3, 13.75]], 0, 0.12);
    for (const [a, b] of [[0.5, m], [m, L - 0.5]]) { const up = (x) => TOP - 0.1 - (abs(x - m) * (TOP - GABLE)) / m; hung(f, a, b, up, { step: 0.5, drop: 0.7, out: 0.24, top: 0.3 }); }
  });
  k.lid(DEEP, [[-1, 1], [1, 1], [1, -1], [-1, -1]].map((q) => corner(...q)), GABLE);
  // A pier at each corner that steps back on every floor, and a small turret on it.
  for (const [i, j] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
    const box = (a, b, y0, y1, m0) => k.prism(m0, [[a, a], [b, a], [b, b], [a, b]].map(([u, v]) => corner(i * u, j * v, 1)), y0, y1);
    const steps = [[LOW, 9.6, 0], [9.6, 14.3, 0.1], [14.3, 18.6, 0.2], [18.6, 21.4, 0.35]]; for (const [a, b, d] of steps) { box(O - PIER + 0.1, O - d, a, b, LAVA); box(O - PIER, O - d + 0.14, b - 0.22, b + 0.06, BAND); }
    const q = corner(i, j, O - 0.95); k.turned(PALE, q, [[21.4, 0.72], [21.6, 0.58], [24.9, 0.55], [25, 0.72], [25.25, 0.72], [25.3, 0.46], [26.8, 0.44], [26.9, 0.6], [27.1, 0.6], [27.15, 0.36], [28.1, 0.26], [28.25, 0.34], [28.4, 0.2], [29, 0.02]], 8, 0.5);
  }
  // The spire has eight sides, pale ribs and rings, and small gables at its foot.
  const q = corner(0, 0), side = (y, r) => circle(0, 0, r, 8).map(([x, z]) => { const a = PI / 8 + Math.atan2(z, x); return [q[0] + r * cos(a), q[1] + r * sin(a), y]; }), at = ([e, n, y]) => k.at(e, n, y), R = [[GABLE, 2.35], [27.4, 1.85], [30, 1.25], [32.6, 0.72], [35.4, 0.14]];
  for (let n = 0; n < 4; n++) { const a = side(...R[n]), b = side(...R[n + 1]); a.forEach((p, i) => { const j = (i + 1) % 8; s.quad(i % 2 ? DEEP : "stone #c7bba2", at(p), at(a[j]), at(b[j]), at(b[i])); s.bar(PALE, at(p), at(b[i]), 0.2); }); k.turned(PALE, q, [[R[n + 1][0] - 0.1, R[n + 1][1] + 0.13], [R[n + 1][0] + 0.12, R[n + 1][1] + 0.1]], 8, 0.5); }
  for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI, e = q[0] + 1.75 * cos(a), n = q[1] + 1.75 * sin(a); s.bar(PALE, k.at(e, n, 26.3), k.at(e, n, 28.2), 0.5); k.turned(PALE, [e, n], [[28.2, 0.38], [28.9, 0.02]], 4); }
  k.turned(PALE, q, [[35.3, 0.14], [35.5, 0.3], [35.75, 0.3], [35.95, 0.05]], 10); s.bar(IRON, k.at(...q, 35.9), k.at(...q, 37.1), 0.07); { const u = corner(0.35, 0, 1), v = corner(-0.35, 0, 1); s.bar(IRON, k.at(...u, 36.7), k.at(...v, 36.7), 0.07); }
}

// ---- The aisles and the nave ----
const q = (p, y) => k.at(...p, y), NE = [-0.1, 7.9], SE = [2.1, -12.7], nNW = [-24.9, -1.3], nNE = [0.7, 2.8], nSW = [-23.4, -11.3], nSE = [2.1, -7.1];
{
  const north = k.face(NE, NW), south = k.face(SW, SE), DOOR = [15.2, 1.15, 0, 4.9], wins = [3, 7.5, 12, 18.6, 23].map((x) => [x, 0.34, 9.6, 11.4]);
  const holes = [lift(portal(north, DOOR[0], DOOR[1], DOOR[3], { rings: 3, door: STUD, deep: 0.6 })), ...wins.map(([x, h, a, b]) => window(north, x, h, a, b, { trim: 0.18, sill: false, back: GLASS }))]; k.sheet(LAVA, north, [[0, LOW], [north.l, LOW], [north.l, AISLE], [0, AISLE]], holes); courses(north, 0.1, north.l - 0.1, -1, 14.9, near([DOOR, ...wins]));
  const sw = [3.5, 8.5, 13.5, 18.5, 23].map((x) => [x, 0.34, 9.6, 11.4]); k.sheet(LAVA, south, [[0, LOW], [south.l, LOW], [south.l, AISLE], [0, AISLE]], sw.map(([x, h, a, b]) => window(south, x, h, a, b, { trim: 0.18, sill: false, back: GLASS }))); courses(south, 0.1, south.l - 0.1, -1, 14.9, near(sw));
  for (const f of [north, south]) { k.block(BAND, f, 0, f.l, AISLE - 0.15, AISLE + 0.15, -0.3, 0.3); for (let i = 0; i < 9; i++) k.block(BAND, f, 1.4 + i * 2.9, 1.7 + i * 2.9, AISLE - 0.5, AISLE - 0.25, 0, 0.75); }
  s.quad(TILE, q(SW, AISLE + 0.1), q(SE, AISLE + 0.1), q(nSE, 17), q(nSW, 17)); s.quad(TILE, q(NE, AISLE + 0.1), q(NW, AISLE + 0.1), q(nNW, 17), q(nNE, 17));
  for (const f of [k.face(nNE, nNW), k.face(nSW, nSE)]) { const w = [4, 9, 14, 19].map((x) => window(f, x, 0.32, 17.45, 18.65, { trim: 0.14, sill: false, back: GLASS, deep: 0.3 })); k.sheet(LAVA, f, [[0, 16], [f.l, 16], [f.l, NAVE], [0, NAVE]], w); k.block(BAND, f, 0, f.l, NAVE - 0.05, NAVE + 0.15, -0.2, 0.25); }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r0 = mid(nNW, nSW), r1 = mid(nNE, nSE); s.quad(TILE, q(nSW, NAVE + 0.1), q(nSE, NAVE + 0.1), q(r1, RIDGE), q(r0, RIDGE)); s.quad(TILE, q(nNE, NAVE + 0.1), q(nNW, NAVE + 0.1), q(r0, RIDGE), q(r1, RIDGE)); s.bar(TILE, q(r0, RIDGE + 0.03), q(r1, RIDGE + 0.03), 0.3, 0.16);
  s.tri(LAVA, q(nSE, NAVE), q(nNE, NAVE), q(r1, RIDGE));
}

// ---- The crossing with its dome, the north transept and the apse ----
{
  const body = [SE, [19.2, -10.1], [15.6, 10.5], NE], block = [[15.6, 10.5], [13.5, 23], [2.8, 21.2], [4.9, 8.7]];
  for (const [a, b] of pairs(ccw(body))) { const f = k.face(a, b); k.sheet(LAVA, f, [[0, LOW], [f.l, LOW], [f.l, BODY], [0, BODY]]); courses(f, 0.1, f.l - 0.1, 0, BODY - 0.5, () => false); k.block(BAND, f, 0, f.l, BODY - 0.25, BODY + 0.1, -0.3, 0.3); } k.lid(TILE, body, BODY);
  for (const [n, [a, b]] of pairs(ccw(block)).entries()) {
    const f = k.face(a, b); if (n === 3) continue;
    // The north side is the one with three wide round arches and two windows with small gables.
    const arches = n === 1 ? [2.1, f.l / 2, f.l - 2.1].map((x) => [x, 1.25, 0.001, 4.4]) : [], wins = (n === 1 ? [2.6, f.l - 2.6] : [f.l / 2]).map((x) => [x, 0.55, 7.3, 9.3]);
    const holes = [...arches.map(([x, h, y0, y1]) => { const o = arch(x, h, y0, y1); k.reveal(BAND, f, o, -1, 0.02); k.sheet(DARK, f, o, [], -1); k.band(BAND, f, [o[1], ...o.slice(2), o[0]], 0.4, 0.1); for (let i = 0; i < 9; i++) k.block(IRON, f, x - h + 0.14 + i * (h / 4.5), x - h + 0.18 + i * (h / 4.5), 0, 2.1, -0.3, -0.26); k.block(IRON, f, x - h, x + h, 1.95, 2, -0.3, -0.25); return o; }), ...wins.map(([x, h, y0, y1]) => { const o = [[x - h, y0], [x + h, y0], [x + h, y1], [x - h, y1]]; k.reveal(BAND, f, o, -0.35, 0.02); k.sheet("paint #6b4630", f, o, [], -0.35); k.band(BAND, f, [...o, o[0]], 0.26, 0.12); k.slab(BAND, f, [[x - h - 0.4, y1 + 0.35], [x + h + 0.4, y1 + 0.35], [x, y1 + 0.85]], 0, 0.35); for (let i = 1; i < 4; i++) k.block(IRON, f, x - h + (i * h) / 2 - 0.02, x - h + (i * h) / 2 + 0.02, y0, y1, -0.1, -0.06); return o; })];
    k.sheet(LAVA, f, [[0, LOW], [f.l, LOW], [f.l, NORTH], [0, NORTH]], holes); courses(f, 0.1, f.l - 0.1, -1, NORTH - 0.6, near([...arches, ...wins])); for (const y of [6.3, NORTH - 0.35]) k.block(BAND, f, -0.15, f.l + 0.15, y, y + 0.35, 0, y > 7 ? 0.45 : 0.2);
  }
  k.lid(TILE, block, NORTH);
  const inner = block.map(([x, y]) => [9.2 + (x - 9.2) * 0.82, 14 + (y - 14) * 0.82]); k.prism(LAVA, inner, NORTH, NORTH + 1.9, TILE); for (const [x, y] of [[13.3, 22.7], [3.1, 21]]) k.turned(BAND, [x, y], [[NORTH, 0.5], [NORTH + 0.5, 0.42], [NORTH + 0.7, 0.2], [NORTH + 0.9, 0.32], [NORTH + 1.2, 0.3], [NORTH + 1.45, 0.02]], 10);
  const D = [6.5, -1], DRUM = 24.4; k.turned(CREAM, D, [[BODY, 5.05], [20, 5.05], [DRUM - 0.7, 5.05]], 32); k.turned("plaster #ecd9a8", D, [[DRUM - 0.7, 5.15], [DRUM - 0.5, 5.3], [DRUM - 0.1, 5.5], [DRUM + 0.05, 5.5], [DRUM + 0.3, 5.1]], 32);
  for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * 2 * PI, c = [D[0] + 5.03 * cos(a), D[1] + 5.03 * sin(a)], t = [-sin(a), cos(a)], f = k.face([c[0] - t[0] * 0.7, c[1] - t[1] * 0.7], [c[0] + t[0] * 0.7, c[1] + t[1] * 0.7]); k.block("plaster #ecd9a8", f, 0, 1.4, 20.3, 22.9, -0.3, 0.1); k.block(GLASS, f, 0.25, 1.15, 20.55, 22.6, 0, 0.13); }
  k.turned(METAL, D, [[DRUM + 0.25, 5], ...Array.from({ length: 8 }, (_, i) => { const a = ((i + 1) / 9) * (PI / 2); return [DRUM + 0.25 + 4.1 * sin(a), 5 * cos(a)]; }), [28.6, 0.9]], 32); for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * PI, g = Array.from({ length: 7 }, (_, j) => { const b = (j / 7) * (PI / 2) * 0.95; return k.at(D[0] + 5.03 * cos(b) * cos(a), D[1] + 5.03 * cos(b) * sin(a), DRUM + 0.28 + 4.1 * sin(b)); }); for (let j = 0; j < 6; j++) s.bar("metal #6f817b", g[j], g[j + 1], 0.1); }
  k.turned(CREAM, D, [[28.3, 1.25], [28.7, 1.25], [28.75, 0.95], [30.9, 0.95], [31, 1.25], [31.25, 1.25]], 16); for (let i = 0; i < 6; i++) { const a = (i / 6) * 2 * PI, c = [D[0] + 0.94 * cos(a), D[1] + 0.94 * sin(a)], t = [-sin(a) * 0.24, cos(a) * 0.24], f = k.face([c[0] - t[0], c[1] - t[1]], [c[0] + t[0], c[1] + t[1]]); k.block(DARK, f, 0, 0.48, 29.1, 30.6, -0.1, 0.03); }
  k.turned(METAL, D, [[31.25, 1.05], [31.8, 0.8], [32.2, 0.35], [32.5, 0.12], [32.7, 0.25], [32.95, 0.03]], 16); s.bar(IRON, k.at(...D, 32.9), k.at(...D, 34.2), 0.07); s.bar(IRON, k.at(D[0], D[1] - 0.35, 33.75), k.at(D[0], D[1] + 0.35, 33.75), 0.07);
  const apse = [[18.2, -4.5], [20.5, -3.9], [22.4, -2.4], [23.5, 0], [23.6, 1.8], [22.6, 3.8], [20.8, 5], [19, 5.6], [16.5, 5.4]]; for (let i = 0; i + 1 < apse.length; i++) { const f = k.face(apse[i], apse[i + 1]); k.sheet(LAVA, f, [[0, LOW], [f.l, LOW], [f.l, 13], [0, 13]]); courses(f, 0.05, f.l - 0.05, 0, 12.4, () => false); k.block(BAND, f, 0, f.l, 12.75, 13.05, -0.2, 0.25); s.tri(TILE, f.p(0, 13, 0.2), f.p(f.l, 13, 0.2), k.at(17.4, 0.4, 15.2)); }
}

// The model's own spot is the terrace before the main door, 7.5 m west of the front.
const spot = front.p(MID, 0, 7.5); k.save(process.argv[2], ".cache/etna/randazzo.glb", [spot[0], -spot[2]]);
console.log("Its spot:", (37.8790974 - spot[2] / 111320).toFixed(7), (14.9493187 + spot[0] / (111320 * cos((37.879 * PI) / 180))).toFixed(7));

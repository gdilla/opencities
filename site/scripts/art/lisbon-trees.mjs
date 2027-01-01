// The trees of Arroios and the old parish of Penha de França in Lisbon, each where it really stands. OpenStreetMap has few of them, so the long rows along Avenida Almirante Reis and other streets were missing.
//   node site/scripts/art/lisbon-trees.mjs
// Run it again after `npm run new` or `npm run houses`. It changes only trees.bin and the numbers of trees in place.json, and a second run changes nothing.
// Where the trees come from, and what is estimated, is in places/pt/lisbon/SOURCES.md.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { boxOf, inside, project } from "../../../packages/opencities/src/builder/geo.mjs";
import { shapeOf } from "../../../packages/opencities/src/builder/plants.mjs";
import { withShape } from "../../../packages/opencities/src/engine/tree-shapes.mjs";

const folder = fileURLToPath(new URL("../../../places/pt/lisbon/", import.meta.url)), read = (f) => JSON.parse(readFileSync(f, "utf8"));
const { area, species, listed, seen } = read(fileURLToPath(new URL("./lisbon-trees.json", import.meta.url)));
const text = readFileSync(`${folder}place.json`, "utf8"), place = JSON.parse(text), { to } = project(place.center);
const edges = (r) => r.map((p, i) => [p, r[(i + 1) % r.length]]);
/** The nearest spot on a line from p to q. */
const nearest = ([x, y], [[ax, ay], [bx, by]]) => { const u = bx - ax, v = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * u + (y - ay) * v) / (u * u + v * v || 1))); return [ax + t * u, ay + t * v]; };
const away = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

// The streets on the border have trees on both sides, so 12 m more than the parishes belong to it. Everything here counts in half meters.
const border = area.map(([lat, lon]) => to({ lat, lon })), rim = edges(border), [x0, y0, x1, y1] = boxOf(border);
const ours = (q) => q[0] > x0 - 24 && q[0] < x1 + 24 && q[1] > y0 - 24 && q[1] < y1 + 24 && (inside(q, border) || rim.some((e) => away(q, nearest(q, e)) < 24));

// The spots are the real ones, also where our streets or houses are drawn over them. The site moves those trees aside when it is prepared (`clearTrees` in builder/curbs.mjs).
const shapes = species.map((name) => (name ? shapeOf(name) : 0)), fresh = new Map();
for (const [lat, lon, tall, kind] of [...listed, ...seen]) { const q = to({ lat, lon }), key = q.join(); if (ours(q) && !fresh.has(key)) fresh.set(key, [...q, withShape(Math.round(tall * 10), shapes[kind])]); }

// Trees that the map knows come first in the file, and `mappedTrees` says how many they are.
const file = readFileSync(`${folder}trees.bin`), old = Array.from({ length: file.length / 6 }, (_, i) => [0, 2, 4].map((k) => file.readInt16LE(i * 6 + k))), { mappedTrees } = place.counts;
const stay = (list) => list.filter((t) => !ours(t)), known = [...stay(old.slice(0, mappedTrees)), ...fresh.values()], all = [...known, ...stay(old.slice(mappedTrees))], out = Buffer.alloc(all.length * 6);
all.forEach((t, i) => t.forEach((v, k) => out.writeInt16LE(v, i * 6 + k * 2)));
writeFileSync(`${folder}trees.bin`, out);
writeFileSync(`${folder}place.json`, text.replace(/"trees": \d+/, `"trees": ${all.length}`).replace(/"mappedTrees": \d+/, `"mappedTrees": ${known.length}`));
console.log(`${old.length} trees became ${all.length}. ${fresh.size} stand in Arroios and Penha de França now.`);

// The ground under Arroios and Penha de França in Lisbon as the national laser scan measured it. The coarse heights of the map count rows of buildings as hills, so streets climbed up to 15 m too much, and streets on the ground stood on ramps beside the viaducts of Rua Pascoal de Melo and Avenida General Roçadas.
//   node site/scripts/art/lisbon-ground.mjs
// Run it again after `npm run new` or `npm run roads` for Lisbon. It changes only heights in scene.json: of the ground, the raised roads and their posts. A second run changes nothing.
// Where the heights come from is in places/pt/lisbon/SOURCES.md.
import { readFileSync, writeFileSync } from "node:fs";
import { stepsOf } from "../../../packages/opencities/src/builder/ground.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8")), file = "../../../places/pt/lisbon/scene.json";
const { ground, raised } = read("./lisbon-ground.json"), scene = read(file), { across, half, steps } = scene.hills;
// The heights are for this grid. On another one they would land in the wrong spots.
if (across !== 362 || half !== 5775) throw new Error("Lisbon's ground has another grid now, so lisbon-ground.json must be made again.");
let sum = 0, moved = 0, lifted = 0;
const up = steps.map((s) => (sum += s) / 10);
for (const [row, first, ...heights] of ground) heights.forEach((z, i) => { const k = row * across + first + i; if (Math.abs(up[k] - z) > 0.01) { up[k] = z; moved++; } });
scene.hills.steps = stepsOf(up, 0);
/** Gives one spot of a raised road its height. The map counts in half meters. */
const lift = (list, k) => { const z = raised[`${list[k]},${list[k + 1]}`]; if (z !== undefined && list[k + 2] !== Math.round(z * 20) / 10) { list[k + 2] = Math.round(z * 20) / 10; lifted++; } };
for (const deck of scene.decks) for (let k = 1; k < deck.length; k += 3) lift(deck, k);
for (const post of scene.posts) lift(post, 0);
writeFileSync(new URL(file, import.meta.url), JSON.stringify(scene));
console.log(`${moved} heights of the ground and ${lifted} of raised roads are new.`);

// Gives the buildings of Arroios and the old parish of Penha de França in Lisbon the roofs that the national laser scan measured.
//   node site/scripts/art/lisbon-roofs.mjs
// Run it again after `npm run new` or `npm run houses` for Lisbon, and after lisbon-heights.mjs. It changes only buildings in scene.json.
// Where the shapes and colors come from is in places/pt/lisbon/SOURCES.md.
import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8")), file = "../../../places/pt/lisbon/scene.json";
const { colors, roofs } = read("./lisbon-roofs.json"), scene = read(file);

/** Above the numbers that the map gives to buildings with sections, as `withoutWindows` in builder/windowless.mjs does it. */
const OWN = 100_000;
// On a second run the sections of the first one are replaced, and keep their building's number.
const before = new Map(scene.parts.filter((p) => p[8] >= OWN && roofs[p[9]]).map((p) => [p[9], p[8]]));
const parts = scene.parts.filter((p) => !before.has(p[9])), gone = [...(scene.gone ?? [])], old = new Set(gone), buildings = [];
const drawn = (id, number) => { for (const [top, roof, rise, turn, color, ...ring] of roofs[id]) parts.push([top, 0, roof, rise, turn, 0, "", colors[color], number, id, ...ring]); };
for (const [id, number] of before) drawn(id, number);

let at = -1, filled = 0;
scene.buildings.forEach((b, i) => {
  do at++; while (old.has(at));
  if (!b[0] || !roofs[b[0]]) return void buildings.push(b);
  // Its number stays taken, so no other building changes its look.
  gone.push(at);
  if (i < scene.filled) filled++;
  drawn(b[0], OWN + at);
});
if (scene.filled !== undefined) scene.filled -= filled;
writeFileSync(new URL(file, import.meta.url), JSON.stringify({ ...scene, buildings, parts, gone: gone.sort((a, b) => a - b) }));
const count = new Set(parts.filter((p) => p[8] >= OWN && roofs[p[9]]).map((p) => p[9])).size;
console.log(`${count} of ${Object.keys(roofs).length} buildings have their measured roof, in ${parts.length} sections on the whole map.`);

// Gives the buildings of Arroios and the old parish of Penha de França in Lisbon the roofs that the national laser scan measured.
//   node site/scripts/art/lisbon-roofs.mjs
// Run it again after `npm run new` or `npm run houses` for Lisbon, and after lisbon-heights.mjs. It changes only buildings in scene.json.
// Where the shapes and colors come from is in places/pt/lisbon/SOURCES.md.
import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8")), file = "../../../places/pt/lisbon/scene.json";
const { colors, roofs } = read("./lisbon-roofs.json"), scene = read(file);

/** Above the numbers that the map gives to buildings with sections, as `withoutWindows` in builder/windowless.mjs does it. */
const OWN = 100_000;
const parts = [], gone = [...(scene.gone ?? [])], old = new Set(gone), buildings = [], done = new Set();
/** An empty list is an outline where both the scan and the photo show open ground. */
const draw = (id, number, look, wall) => { for (const [top, roof, rise, turn, color, ...ring] of roofs[id]) parts.push([top, 0, roof, rise, turn, look, wall, colors[color], number, id, ...ring]); done.add(id); };

// A building that has sections already, from the map or from an earlier run, keeps its number, its windows and the color of its walls.
for (const p of scene.parts) if (!roofs[p[9]]) parts.push(p); else if (!done.has(p[9])) draw(p[9], p[8], p[5], p[6]);

let at = -1, filled = 0;
scene.buildings.forEach((b, i) => {
  do at++; while (old.has(at));
  if (!b[0] || !roofs[b[0]]) return void buildings.push(b);
  // Its number stays taken, so no other building changes its look.
  gone.push(at);
  if (i < scene.filled) filled++;
  if (!done.has(b[0])) draw(b[0], OWN + at, 0, "");
});
if (scene.filled !== undefined) scene.filled -= filled;
writeFileSync(new URL(file, import.meta.url), JSON.stringify({ ...scene, buildings, parts, gone: gone.sort((a, b) => a - b) }));
console.log(`${done.size} buildings have their measured roof. The whole map has ${parts.length} sections.`);

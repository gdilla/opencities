import { inside, METERS, middle } from "../geo.mjs";
import { tiers, tooTall } from "../lazio.mjs";
import { beyondTown, flownIn, footOf, groundFrom, ISLAND, islandSpots, oldGrid, roofIn, TOWNS, townLines, townSpots, townVolumes } from "../sicily.mjs";
import { uphill } from "./it-taormina.mjs";

/** The old middles of the towns around the mountain, drawn roughly by hand as [latitude, longitude, meters around]: Bronte, Maletto, Randazzo, Linguaglossa, Castiglione di Sicilia, Sant'Alfio, Milo and Zafferana Etnea. */
const MIDDLES = [[37.7880, 14.8335, 480], [37.8290, 14.8665, 260], [37.8775, 14.9485, 420], [37.8425, 15.1415, 380], [37.8825, 15.1220, 300], [37.7445, 15.1400, 260], [37.7240, 15.1160, 200], [37.6925, 15.1045, 320]];
const round = ([lat, lon, m]) => Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return [lon + (Math.cos(a) * m) / (METERS * Math.cos((lat * Math.PI) / 180)), lat + (Math.sin(a) * m) / METERS]; });
const usual = roofIn(MIDDLES.map(round), "canal");
/** Always the same number from 0 to 1 for a house and a question about it. */
const roll = ([lon, lat], salt) => { const x = Math.sin(lon * 91733.7 + lat * 47911.3 + salt * 78.233) * 43758.5453; return x - Math.floor(x); };
const CANAL = ["#b39377", "#a7896e", "#bc9d82", "#a98a70"];
/** The usual typical roof is steep with windows in it, as in a large city. The houses here have a low gable of clay tiles instead. An outline far from a rectangle has no room for a ridge, so it stays flat. */
const roof = (tags, line, m) => {
  const q = usual(tags, line, m); if (q.roof !== "canal" || q.church) return q;
  const at = middle(line), flat = { ...q, roof: "flat" }, kx = METERS * Math.cos((at[1] * Math.PI) / 180), p = line.map(([x, y]) => [(x - at[0]) * kx, (y - at[1]) * METERS]);
  let long = 0, d = [1, 0], size = 0; p.forEach(([x, y], i) => { const [u, v] = p[(i + 1) % p.length], l = Math.hypot(u - x, v - y); size += (x * v - u * y) / 2; if (l > long) [long, d] = [l, [(u - x) / l, (v - y) / l]]; });
  const span = (a, b) => { const s = p.map(([x, y]) => x * a + y * b); return Math.max(...s) - Math.min(...s); }, l = span(d[0], d[1]), w = span(-d[1], d[0]), narrow = Math.min(l, w);
  if (m < 2.5 || narrow < 3 || narrow > 18 || Math.abs(size) < l * w * 0.66 || roll(at, 1) > 0.85) return flat;
  return { eaves: m, rise: Math.round(Math.max(0.8, Math.min(2.6, narrow * 0.17)) * 2) / 2, shape: 3, across: 0, color: CANAL[Math.floor(roll(at, 2) * CANAL.length)], wall: null, year: null };
};

/** Italy's old grid is this far from UTM zone 33 here, in meters. It was found by laying the corners of the region's buildings over OpenStreetMap's in nine towns, which agree to about 2 m. */
const turn = oldGrid([2020000.95, -0.9]);
const reads = new Map();
/** The ground of the surveys, only to count how tall a building is from it. They are from 2003 and 2012, and the summit has grown since, so the map's own ground stays the usual one. */
const ground = (box, say) => {
  const key = String(box);
  if (!reads.has(key)) reads.set(key, Promise.all([townSpots(box, turn), townVolumes(box, turn, say).then(footOf), townLines(box, turn), islandSpots(box)]).then((lists) => groundFrom(lists.flat())));
  return reads.get(key);
};
/** The towns' own map, and from the island's map the buildings that it leaves out, most of them on farms. The island's map alone made old houses on a ridge, as in Castiglione, up to 50 m tall, because it has few heights between them. For the same reason it says that some huts and barns are 50 to 118 m tall, so nothing above `BARN` counts there and the building gets a usual height. In the towns' map two sheds of 95 m are wrong, and nothing else is above 36. */
const BARN = 12, TALL = 60;
const outlines = async (box, say) => { const town = await townVolumes(box, turn, say), at = await ground(box, say); return [...town, ...(await beyondTown(town, box, at))].map((q) => uphill(q, at)).filter((q) => q.m <= (q.island ? BARN : TALL)); };

/** The highest rim of the summit craters, measured by drone on September 12, 2024: https://www.ct.ingv.it/joomlatools-files/docman-files/multidisciplinari/BollettinoSettimanaleEtna20240917.pdf, page 18. The world's heights are about 100 m too low there. Raising the ground around several craters at once goes 7 m over, so it stops here. */
const SUMMIT = 3403;
export const settle = (up) => up.map((v) => Math.min(v, SUMMIT));

/** A bridge 7 m long at the top of a steep street in Bronte, over a low passage. A usual bridge clears 6.6 m, and on a street this steep the ramps down from it ran for 350 m between walls, with every side street. Three short bridges on the hill of Roccella Valdemone did the same to its streets. */
const roadSurvey = () => Object.assign(() => undefined, { low: new Set([1282123778, 790277234, 790277236, 455923051]) });

// Mount Etna with the towns on its slopes. The heights stop at the gutter, so `roof` puts a typical one on top, and the panel never shows the total.
export default {
  box: [37.65, 14.8, 37.95, 15.18], outlines, sections: (pieces, ...rest) => tiers(pieces.filter((q) => !q.island), ...rest), doubt: flownIn(2003), wrong: tooTall, towers: true, roof, volcano: true, settle, roadSurvey,
  source: { ...TOWNS, used: "Heights of buildings that the map has no height for, up to the gutter" },
  groundSource: { ...ISLAND, used: "Heights of the buildings that the towns' map leaves out" },
};

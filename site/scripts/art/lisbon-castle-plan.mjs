// The plan of Castelo de São Jorge, shared by lisbon-castle-ground.mjs and lisbon-castle.mjs, in meters east and north of AT.
// The castle's corners are read from Direção-Geral do Território's aerial photo of 2025 (25 cm per pixel), and the long walls around the terraces are OpenStreetMap's (w83388539, w662602964).
const { hypot, max, min } = Math;
export const AT = [38.7139, -9.1335];
/** From a spot in the enlarged photo, 6.25 cm per pixel, to meters. */
export const px = ([x, y]) => [x * 0.0625 - 59.5, 60.15 - y * 0.0625];
export const pxs = (...list) => list.map(px);

/** The outer face of the barbican, at the top of its slope, from its north end around the southeast corner to Torre do Paço. */
export const BARBICAN = pxs([1572, 590], [1535, 700], [1535, 805], [1542, 1080], [1560, 1300], [1586, 1448], [1322, 1484], [1306, 1462], [1032, 1508], [1000, 1538], [836, 1558], [800, 1535], [466, 1432]);
/** The long wall under the western and southern terraces, from the couraça to the south gate. */
export const TERRACE = [[-38, 45.5], [-43.7, 32.2], [-51.2, 7.2], [-55.8, -6], [-59.3, -25.8], [-61.9, -46.8], [-62, -67.1], [-62.7, -76.8], [-73.5, -77.5], [-69, -139.3], [-62.5, -138.4], [-57.8, -162.1], [-46.6, -170.3], [-34.1, -177.7], [-23.5, -192.7], [-13, -204.7], [3.2, -225.5]];
/** The wall around the archaeological site, in the east. */
export const SITE = [[134.8, -5.3], [137.1, 36.4], [134.9, 41.7], [129.9, 47.4], [117, 48.6]];
/** Walls with earth behind them. */
export const HELD = [{ line: BARBICAN }, { line: TERRACE }, { line: SITE }];

export const near = (line, [x, y]) => { let d = Infinity; for (let i = 0; i + 1 < line.length; i++) { const [a, b] = line[i], [c, e] = line[i + 1], t = max(0, min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2 || 1))); d = min(d, hypot(x - a - (c - a) * t, y - b - (e - b) * t)); } return d; };
/** Where the ground is fine: the castle hill down to the streets around it. */
export const inBox = ([x, y]) => x > -165 && x < 205 && y > -265 && y < 150;

/** The same walls in short pieces, each with the height of the terrace behind it in meters above the sea, from the laser scan. */
export const TERRACE_WALL = [[-38.0, 45.5, 91.5], [-43.7, 32.2, 91.8], [-47.5, 19.7, 91.9], [-51.2, 7.2, 91.9], [-55.8, -6.0, 92.0], [-59.3, -25.8, 92.2], [-60.6, -36.3, 92.3], [-61.9, -46.8, 92.3], [-62.0, -67.1, 92.2], [-62.7, -76.8, 92.2], [-73.5, -77.5, 92.0], [-72.4, -93.0, 92.0], [-71.2, -108.4, 91.9], [-70.1, -123.9, 91.4], [-69.0, -139.3, 90.8], [-62.5, -138.4, 90.8], [-60.1, -150.2, 90.2], [-57.8, -162.1, 89.7], [-46.6, -170.3, 88.7], [-34.1, -177.7, 89.1], [-23.5, -192.7, 87.1], [-13.0, -204.7, 87.1], [-4.9, -215.1, 87.1], [3.2, -225.5, 87.1]];
export const SITE_WALL = [[134.8, -5.3, 88.4], [135.6, 8.6, 87.9], [136.3, 22.5, 87.8], [137.1, 36.4, 88.7], [134.9, 41.7, 87.8], [129.9, 47.4, 88.7], [117, 48.6, 88.7]];

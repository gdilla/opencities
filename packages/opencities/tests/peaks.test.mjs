import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { flatten, sightAt } from "../src/engine/data.ts";

test("summits are asked for wherever they are raised, also when a scan supplies the trees", async () => {
  const folder = mkdtempSync(join(tmpdir(), "peaks-")), real = globalThis.fetch, capeTown = [-33.93, 18.42], boston = [42.36, -71.06];
  process.env.OPENCITIES_CACHE = folder;
  let asked = "";
  globalThis.fetch = async (_, { body }) => { asked += new URLSearchParams(body).get("data"); return new Response(JSON.stringify({ elements: [] })); };
  try {
    const { readMap } = await import("../src/builder/scene.mjs");
    const summits = async (center, kind, trees) => { asked = ""; await readMap(center, 1000, kind, { trees }); return asked.match(/"natural"[^\]]*peak/g)?.length ?? 0; };
    assert.equal(await summits(capeTown, "city", false), 1);
    assert.equal(await summits(capeTown, "city", true), 1, "never twice");
    assert.equal(await summits(boston, "park", false), 1);
    assert.equal(await summits(boston, "city", false), 0);
  } finally { globalThis.fetch = real; rmSync(folder, { recursive: true }); }
});

test("a volcano's summit counts as one, and its crater lake doesn't", async () => {
  const { isSummit, match } = await import("../src/builder/sights.mjs");
  assert.ok(isSummit({ natural: "peak" }) && isSummit({ natural: "volcano" }));
  assert.ok(!isSummit({ natural: "water" }) && !isSummit(undefined));
  const etna = { kind: "peak", name: "Etna", x: 0, y: 0 }, node = { id: 1, lat: 0, lon: 0, tags: { natural: "volcano", name: "Etna" } };
  assert.equal(match([etna], [node], [0, 0]).get(etna), node);
});

test("a volcano's spot raises the ground only where a place says that it marks the rim", async () => {
  const { raisesVolcano } = await import("../src/builder/records.mjs"), command = readFileSync(new URL("../bin/opencities.mjs", import.meta.url), "utf8");
  assert.ok(raisesVolcano([37.8, 14.986]), "Etna");
  assert.ok(!raisesVolcano([35.425, 138.745]), "Mount Fuji's spot is in its crater");
  assert.match(command, /raisesVolcano\(center\) \? isSummit\(e\.tags\) : e\.tags\?\.natural === "peak"/);
  assert.match(command, /old\?\.wildGrass !== undefined/, "a park that turned its wild grass off keeps it off when it is built again");
});

test("two peaks with one name each open their own page", () => {
  // Eryri has a Tryfan of 918 m and another of 595 m.
  const center = [53.078, -4.06], sights = { n1: { kind: "peak", name: "Tryfan", at: [53.1149, -3.9976] }, n2: { kind: "peak", name: "Tryfan", at: [53.0995, -4.0962] }, n3: { kind: "fall", name: "Tryfan", at: [53.1149, -3.9976] } };
  const flat = flatten(center);
  assert.equal(sightAt(sights, center, "peak", "Tryfan", flat([53.1149, -3.9975])), "n1");
  assert.equal(sightAt(sights, center, "peak", "Tryfan", flat([53.0995, -4.0961])), "n2");
  assert.equal(sightAt(sights, center, "peak", "Glyder Fawr", [0, 0]), undefined);
});

# Lessons from Lisbon

- **Rossio's waves** follow the outline of the streets on the map. If `npm run roads` moves them, `site/scripts/art/lisbon-rossio.mjs` stops and says so.
- **Pink Street, Rua Nova do Carvalho, passes under Rua do Alecrim.** The map calls that short passage a tunnel, and the builder used to leave tunnels out, so the street climbed to the bridge. Since pull request 1469 it stays on the ground. If the roads are read again, check that it still does, and run `site/scripts/art/lisbon-pink-street.mjs` again.
- **The castle hill is measured.** The world's ground heights were up to 20 m wrong there, and the rest of the old town has the same kind of errors. After `npm run new` or `npm run houses`, run these in `site/scripts/art/` in this order: `lisbon-castle-ground.mjs`, `lisbon-castle-heights.mjs`, `lisbon-castle-roofs.mjs`, `lisbon-castle-trees.mjs`, and `lisbon-castle.mjs places/pt/lisbon`. Each changes nothing the second time.
- **Roofs beside the castle** are in `lisbon-castle-roofs.json`, also for houses that the map doesn't draw yet. Run its script after `npm run houses` adds them.

# Throwdown

A one-thumb 3D throwing game for phones (portrait). Drag up and let go to throw. No levels and no unlocks: pick a map, pick an item, and throw.

- **17 items**: pencil, ruler, CD, chisel, chef's knife, cleaver, dart, snowball, javelin, machete, sharpened pole, throwing knife, axe, kunai, shuriken (throws three), plunger, katana.
- **8 maps**, each with its own target:
  - **The Pub**: dartboard with real sectors, doubles and trebles
  - **Archery Meadow**: archery target
  - **Lumber Camp**: log end in the rain
  - **Training Yard**: knock-down dummies
  - **Frozen Lake**: stacked ice blocks
  - **Temple Gong**: metal gong
  - **Desert Range**: steel poppers
  - **Circus Act**: a person strapped to a board
- Targets break apart: boards splinter into pieces, ice shatters into real fractured shards, the gong dents and can drop off its chains, and dummies lose limbs.
- Each target respawns after it is destroyed. Use ↻ to reset a map and the distance button to change how far away you stand.
- The circus person is cartoon only: items bounce off, they shout and get dizzy, and you lose points.
- Sound effects are real recordings from CC0 packs (see `sfx/CREDITS.txt`), with synthesised layers on top.

## Build

```
npm install
npm run build   # bundles src/ into game.js
```

Then serve the folder over HTTPS (for example GitHub Pages) and "Add to Home Screen" on the phone.

## Files

- `src/items.js`: the throwable items, their stats and 3D models
- `src/targets.js`: breakable targets (dartboard, archery, log, dummies, ice, gong, poppers, circus board)
- `src/maps.js`: the 8 maps, their scenery, weather and ambience
- `src/scenery.js`: shared scenery pieces (trees, buildings, people...)
- `src/fx.js`: particles, decals, debris physics, grass, rain, snow and other effects
- `src/sound.js`: sample playback and synthesised sounds
- `src/lib.js`: materials, textures and the wind-sway shader
- `src/main.js`: game loop, throwing physics, hits, menus and HUD
- `sfx/`: sound files

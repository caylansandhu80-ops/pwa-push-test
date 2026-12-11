# Throwdown

A one-thumb 3D throwing game for phones (portrait). Drag up and let go to throw.

- **49 items** in 7 tiers (Desk drawer → Legendary & silly). Each has Power, Accuracy, Spin and Weight stats, and does one of four things on a hit: sticks, knocks, slices or returns.
- **26 places**, each with its own target and setting, and 10 levels of rising difficulty (distance, size, movement, wind, people in the way).
- Stars unlock new places. Coins buy new items in the Locker.
- People are never hurt: hitting one makes them yell "OI!" and costs you coins.

## Build

```
npm install
npm run build   # bundles src/ into game.js
```

Then serve the folder over HTTPS (for example GitHub Pages) and "Add to Home Screen" on the phone.

## Files

- `src/items.js`: every throwable item, its stats and its 3D model
- `src/targets.js`: target models (boards, bottles, dummies, people...)
- `src/locations.js`: the 26 places, their scenery and level layouts
- `src/main.js`: game loop, throwing physics, hits, menus and HUD
- `src/audio.js`: synthesised sound effects
- `src/save.js`: progress saved on the phone
